"""Evidence-based, approximate model of the Blue House in Wan Chai.

Run: python3 building.py --out model
Coordinates in the authoring data: X runs along the facade, Y is up,
and Z points toward Stone Nullah Lane. Distances are in metres.
"""
import argparse
import json
import math
from pathlib import Path
import xml.etree.ElementTree as ET

# Front span from OSM way 405793051. Height bands from survey SNL-E-01.
# Setbacks, facade widths and the north/south floor offset are approximations.
WIDTH = 16.85
WEST_WALL = 0.0
REAR = -10.35
BALCONY = 1.68
LEVELS = (0.0, 5.0, 8.7, 12.4, 16.1)
STEP = -0.48
LEFT, RIGHT = -WIDTH / 2, WIDTH / 2
SPLIT, GREY = 0.0, 4.85
PALETTE = {
    "blue": "#127fc0", "blue_dark": "#126a9d", "blue_trim": "#277fb2",
    "white": "#f0ece5", "grey": "#cbc9c3", "sage": "#326e68",
    "iron": "#1d6387", "handrail": "#836452", "glass": "#314f5c",
    "glass_lit": "#56727a", "wood": "#5a3a2c", "tile": "#89867a",
    "roof": "#746e65", "roof_trim": "#4c5356", "stone": "#96938a",
    "jade": "#476c58", "pipe": "#364a51", "brass": "#af915b",
}
SOURCES = {
    "footprint": "https://www.openstreetmap.org/way/405793051",
    "survey": "https://www.heritage.gov.hk/filemanager/heritage/en/content_101/ResourceKit_BlueHouseCluster.pdf#page=84",
    "photos": "https://www.discoverhongkong.com/eng/place-to-go/travel.guide-the-blue-house.html",
}


def build_building():
    parts, joints = [], []

    def box(name, category, color, size, center, joint=None, rotation=0):
        parts.append(dict(name=name, cat=category, color=color, shape="box",
                          size=size, pos=center, joint=joint, rotation=rotation))

    def prism(name, category, color, vertices, size, center, plane):
        parts.append(dict(name=name, cat=category, color=color, shape="prism",
                          polygon=vertices, length=size, pos=center, plane=plane))

    def panel(name, category, color, x0, x1, y0, y1, front, depth=.27, joint=None):
        if x1 - x0 > .001 and y1 - y0 > .001:
            box(name, category, color, (x1-x0,y1-y0,depth),
                ((x0+x1)/2,(y0+y1)/2,front-depth/2),joint)

    def wall_with_openings(name, paint, x0, x1, y0, y1, front, openings):
        cursor = x0
        for i, (a,b,sill,head) in enumerate(openings):
            prefix = f"{name}_{i}"
            panel(prefix+"_pier", "shell", paint, cursor,a,y0,y1,front)
            panel(prefix+"_sill", "shell", paint, a,b,y0,sill,front)
            panel(prefix+"_lintel", "shell", paint, a,b,head,y1,front)
            cursor = b
        panel(name+"_end", "shell", paint, cursor,x1,y0,y1,front)

    def leaf_profiles(name, paint, x0, x1, bottom, top, front, joint=None, glass="glass"):
        stile = .047
        lower = bottom + (top-bottom)*.25
        for side, x in (("left", x0),("right", x1-stile)):
            panel(name+"_"+side,"doors",paint,x,x+stile,bottom,top,front,.074,joint)
        panel(name+"_base","doors",paint,x0+stile,x1-stile,bottom,lower,front,.064,joint)
        panel(name+"_inset","doors",paint,x0+stile+.065,x1-stile-.065,
              bottom+.11,lower-.07,front+.012,.014,joint)
        for row in range(4):
            y = lower + (top-lower-stile)*row/3
            panel(f"{name}_rail{row}","doors",paint,x0+stile,x1-stile,y,y+stile,front,.074,joint)
            if row < 3:
                pane_height = (top-lower-stile)/3
                panel(f"{name}_pane{row}","doors",glass,x0+stile,x1-stile,
                      y+stile,y+pane_height,front-.025,.024,joint)

    def french_doors(name, cx, y0, width, height, front, paint):
        a,b = cx-width/2,cx+width/2
        y1=y0+height
        frame=.075
        leaf_top=y1-.44
        for side, x in (("L",a),("R",b-frame)):
            panel(name+"_frame_"+side,"doors",paint,x,x+frame,y0,y1,front+.04,.13)
        for label,y in (("transom",leaf_top),("head",y1-frame)):
            panel(name+"_"+label,"doors",paint,a+frame,b-frame,y,y+frame,front+.04,.13)
        panel(name+"_transom_divider","doors",paint,cx-.025,cx+.025,leaf_top+frame,y1-frame,front+.04,.10)
        for idx,(x0,x1) in enumerate(((a+frame,cx-.025),(cx+.025,b-frame))):
            panel(f"{name}_fanlight{idx}","doors","glass_lit",x0,x1,leaf_top+frame,y1-frame,front-.025,.04)
        for side,hinge,direction in (("L",a+frame+.012,-1),("R",b-frame-.012,1)):
            key = name+"_"+side
            local = (0.,width/2-frame-.037) if direction < 0 else (-width/2+frame+.037,0.)
            joints.append(dict(name=key, pos=(hinge,y0+.018,front+.085), direction=direction, max_deg=64))
            leaf_profiles(key,paint,*local,0.,leaf_top-y0-.032,.034,key)
            handle = local[1]-.095 if direction < 0 else local[0]+.095
            box(key+"_handle","doors","brass",(.035,.10,.075),(handle,.94,.061),key)

    def member(name, paint, x0, y0, x1, y1, z, thickness=.023):
        box(name,"iron",paint,(math.hypot(x1-x0,y1-y0),thickness,thickness),
            ((x0+x1)/2,(y0+y1)/2,z),rotation=math.atan2(y1-y0,x1-x0))

    def balcony(name,x0,x1,y, paint, posts, occupied):
        z0,z1=-.075,BALCONY
        panel(name+"_slab","balcony","white",x0,x1,y-.25,y,z1,z1-z0)
        panel(name+"_fascia","balcony","white",x0-.04,x1+.04,y-.135,y-.085,z1+.045,.095)
        for idx,x in enumerate(posts):
            corbel=[(-.08,0),(1.55,0),(1.35,-.15),(.29,-.68),(-.08,-.68)]
            prism(f"{name}_corbel{idx}","balcony","white",corbel,.17,(x,y-.247,0),"zy")
        if not occupied:
            return
        y1=y+.99
        panel(name+"_rail_top","iron","handrail",x0,x1,y1-.037,y1,z1+.004,.085)
        panel(name+"_rail_lower","iron","iron",x0,x1,y+.125,y+.153,z1-.015,.038)
        for idx in range(math.ceil((x1-x0)/.19)+1):
            x=min(x0+idx*.19,x1)
            member(f"{name}_picket{idx}","iron",x,y+.15,x,y1-.035,z1-.04)
        for idx,x in enumerate(posts):
            box(f"{name}_upright{idx}","iron","iron",(.047,3.45,.047),(x,y+1.72,z1-.105))
            if not x0+.42 < x < x1-.42:
                continue
            # The motif is traced schematically from the balcony photographs.
            for ring in range(20):
                a,b=ring*math.tau/20,(ring+1)*math.tau/20
                member(f"{name}_motif{idx}_{ring}","iron",x+.32*math.cos(a),y+.53+.29*math.sin(a),
                       x+.32*math.cos(b),y+.53+.29*math.sin(b),z1-.009,.029)
        for sign,x in (("left",x0),("right",x1)):
            box(name+"_return_top_"+sign,"iron","handrail",(.06,.044,z1),(x,y1-.023,z1/2))
            for i in range(1,8):
                box(f"{name}_return_{sign}{i}","iron","iron",(.023,.84,.023),(x,y+.52,i*.207))

    def flank(name,x,inward,paint,levels,north):
        for floor in range(4):
            y0,y1=levels[floor:floor+2]
            targets=[(-1.85,2.0 if floor==1 and north else .97)]
            if floor>0:
                targets += [(-6.2,.97),(-9.15,.78)]
            holes=sorted((zc-w/2,zc+w/2,y0+.86,min(y1-.4,y0+2.68)) for zc,w in targets)
            def side_panel(label,a,b,sill,head,color,depth=.28,offset=0,cat="shell"):
                if b>a and head>sill:
                    box(f"{name}_{floor}_{label}",cat,color,(depth,head-sill,b-a),
                        (x+inward*depth/2-inward*offset,(sill+head)/2,(a+b)/2))
            cursor=REAR
            for idx,(a,b,sill,head) in enumerate(holes):
                side_panel(f"pier{idx}",cursor,a,y0,y1,paint)
                side_panel(f"below{idx}",a,b,y0,sill,paint)
                side_panel(f"above{idx}",a,b,head,y1,paint)
                side_panel(f"glass{idx}",a,b,sill,head,"glass",.06,-.075,"doors")
                side_panel(f"ledge{idx}",a-.09,b+.09,sill-.08,sill,"white",.36,.15,"balcony")
                side_panel(f"hood{idx}",a-.09,b+.09,head,head+.074,paint,.37,.14,"balcony")
                for i in range(5):
                    z=a+(b-a)*i/4
                    side_panel(f"window_stile{idx}_{i}",z-.021,z+.021,sill,head,paint,.095,.035,"doors")
                for i in range(7):
                    yy=sill+(head-sill)*i/6
                    side_panel(f"window_bar{idx}_{i}",a,b,yy-.02,yy+.02,paint,.095,.037,"doors")
                cursor=b
            side_panel("end",cursor,.01,y0,y1,paint)
            if floor:
                side_panel("stringcourse",REAR,.04,y0-.155,y0-.077,"white",.26,.115,"balcony")

    # L0–L2: four storeys separated into two staggered facade sections.
    north = (LEVELS[0], *(round(v+STEP,2) for v in LEVELS[1:]))
    south = LEVELS
    for segment,x0,x1,paint,doors,levels in (
        ("north",LEFT,SPLIT,"blue",(-7.02,-4.26,-1.52),north),
        ("south_blue",SPLIT,GREY,"blue",(1.34,3.69),south),
        ("south_grey",GREY,RIGHT,"grey",(6.50,),south)
    ):
        for floor in range(4):
            y0,y1=levels[floor:floor+2]
            name=f"{segment}_{floor}"
            panel(name+"_floor","floors","tile",x0,x1,y0-.22,y0,WEST_WALL,-REAR-.05)
            panel(name+"_rear","shell",paint,x0,x1,y0,y1,REAR+.32,.32)
            if floor:
                opening = [(cx-.62,cx+.62,y0+.035,y0+2.78) for cx in doors]
                wall_with_openings(name,paint,x0,x1,y0,y1,WEST_WALL,opening)
                for idx,cx in enumerate(doors):
                    french_doors(f"{name}_door{idx+1}",cx,y0+.035,1.24,2.745,0.,
                                 "sage" if paint=="grey" else "blue_trim")
            else:
                starts = {"north": [(-7.95,-5.64),(-5.33,-4.42),(-4.05,-.64)],
                          "south_blue":[(.66,4.23)], "south_grey":[(5.18,7.92)]}
                holes=[(a,b,.052,3.0 if b-a<1 else 3.62) for a,b in starts[segment]]
                wall_with_openings(name,paint,x0,x1,y0,y1,WEST_WALL,holes)
                for idx,(a,b,y,head) in enumerate(holes):
                    storefront = "sage" if paint == "grey" else "wood"
                    if segment=="north" and idx==0:
                        storefront="jade"
                    panel(f"{name}_storefront{idx}","doors",storefront,a,b,y,head,-.10,.08)
                    for j in range(1,5):
                        x=a+(b-a)*j/5
                        panel(f"{name}_display{idx}_{j}","doors","glass",x-.17,x+.17,
                              y+.46,head-.49,-.016,.034)
        roof=levels[-1]
        d=-REAR
        for x in (x0,x1-.18):
            prism(f"{segment}_gable_{x:.2f}","roof",paint,[(REAR,0),(REAR*.51,1.16),(0,0)],
                  .18,(x,roof,0),"zy")
        prism(segment+"_roof","roof","roof",
              [(REAR-.08,0),(REAR*.51,1.18),(.07,0),(.07,.14),(REAR*.51,1.34),(REAR-.08,.14)],
              x1-x0, (x0,roof,0),"zy")
        panel(segment+"_parapet","roof",paint,x0-.02,x1+.02,roof-.01,roof+.78,.07,.31)
        panel(segment+"_coping","roof","blue_dark" if paint=="blue" else "white",
              x0-.03,x1+.03,roof+.72,roof+.82,.11,.36)

    for levels,x0,x1,key,posts in (
        (north,LEFT-.08,0,"north",[-8.18,-6.92,-4.13,-1.4,-.14]),
        (south,0,RIGHT+.08,"south",[.13,1.45,3.69,5.95,8.18])
    ):
        for floor,y in enumerate(levels[1:],1):
            balcony(f"{key}_balcony_{floor}",x0,x1,y,"iron",posts,floor<4)
    flank("north_end",LEFT,1,"blue",north,True)
    flank("south_end",RIGHT,-1,"grey",south,False)

    for idx,x in enumerate((-5.6,-.21,4.78)):
        box(f"rainwater_pipe_{idx}","iron","pipe",(.105,15.2,.105),(x,7.68,.105))
    # Lower north entrance. A modest green tiled hood is visible in street photos.
    x=-6.85
    for idx in range(3):
        box(f"north_entry_step_{idx}","balcony","stone",(2.53,.095,.40),(x,.05+idx*.09,.56-idx*.18))
    for delta in (-1.2,1.2):
        box(f"north_entry_post_{delta}","balcony","stone",(.19,2.77,.23),(x+delta,1.5,.27))
    prism("north_entry_tiled_hood","roof","jade",[(0,0),(1.0,0),(1.0,.10),(0,.40)],
          2.79,(x-1.395,3.06,.105),"zy")
    for idx in range(22):
        box(f"hood_tile_{idx}","roof","jade",(.043,.067,.97),(x-1.34+idx*.127,3.24,.61))
    return dict(parts=parts,joints=joints,palette=PALETTE,levels=LEVELS,
                north_levels=north,width=WIDTH,depth=-REAR,sources=SOURCES)


def validate(model):
    parts=model["parts"]
    joints={j["name"]:j for j in model["joints"]}
    assert len({p["name"] for p in parts})==len(parts), "Duplicate part"
    assert all(p["color"] in PALETTE for p in parts), "Invalid material"
    assert all(p["joint"] is None or p["joint"] in joints for p in parts if p["shape"]=="box")
    assert all(min(p["size"])>0 for p in parts if p["shape"]=="box")
    assert len(joints)==36
    assert all(0<j["max_deg"]<90 and abs(j["direction"])==1 for j in joints.values())
    for j in joints.values():
        # All moving geometry sits outside the wall and inside the balcony edge.
        for part in (p for p in parts if p.get("joint")==j["name"]):
            assert j["pos"][2]+part["pos"][2]-part["size"][2]/2>0
            radius=abs(part["pos"][0])+part["size"][0]/2+abs(part["pos"][2])+part["size"][2]/2
            assert j["pos"][2]+radius<BALCONY-.15


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out",type=Path,default=Path("model"))
    options=parser.parse_args()
    model=build_building()
    validate(model)
    options.out.mkdir(parents=True,exist_ok=True)
    (options.out/"building.json").write_text(json.dumps(model,separators=(",",":"))+"\n")
    print(f"{len(model['parts'])} geometry pieces, {len(model['joints'])} hinges")
