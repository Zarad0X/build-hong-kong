// Orthotropic road and railway deck; transverse Vierendeel frames are 4.5 m apart.
window.buildTsingMaDeck=({
  T,map,group,spans,landings,traffic,lights,section,spec,upper,m,mat,box,beam,face,label,
  lamp,v,inst,cylGeo,cube,mix,pi,random
})=>{
  const {westEnd,eastEnd,maWan,tsingYi}=spec;
  const road=group("tsingma_upper_carriageways",spans),rail=group("tsingma_railway_and_lower_roads",spans),
    fair=group("tsingma_steel_fairings",spans),steel=group("tsingma_truss_and_crossframes",spans);
  const lp=group("tsingma_deck_fittings",spans),support=group("tsingma_approach_piers",landings);
  const chambers=group("tsingma_anchorage_exteriors",landings);
  const inside=group("tsingma_lower_light",spans);
  const fairSides=[[-13.40,-7.60],[-20.49,-3.32],[-20.54,-2.91],[-18.10,-.22]];
  const roadMaterial=mat("#2c3130",.82),whiteGlass=mat("#81989a",.26,{metalness:.31});
  const navy=mat("#3d5e79",.53,{metalness:.42}),trainStripe=mat("#75a69f",.58,{metalness:.25});
  const trainSign=mat("#d9dcd5",.49,{emissive:"#cfb889",emissiveIntensity:.15});
  const buffers=mat("#454c4a",.91),ties=mat("#aaa69b",.93,{map:m.concrete.map,bumpMap:m.concrete.bumpMap,bumpScale:.017});
  const cars=["#d2d2c5","#746b67","#555e6b","#82908d","#a15b4f","#bfa96c"].map(c=>mat(c,.46,{metalness:.27}));
  const deckTop=8.4;

  function sloped(p,paint,x,X,z,Z,shift,h=upper){
    if(z>=Z||x>=X)return;
    const ps=[v(x,h(x)+shift,z),v(X,h(X)+shift,z),v(X,h(X)+shift,Z),v(x,h(x)+shift,Z)];
    face(p,paint,ps,ps.map(a=>[a.x*.18,a.z*.38]),true);
  }
  function edge(p,paint,x,X,z,lo,hi,h=upper,opposite=false){
    face(p,paint,[v(x,h(x)+lo,z),v(X,h(X)+lo,z),v(X,h(X)+hi,z),v(x,h(x)+hi,z)],null,opposite);
  }
  function run(p,m,x,X,z,shift,h,w,d,geo,grade=upper){
    beam(p,m,v(x,grade(x)+shift,z),v(X,grade(X)+shift,z),w??h,d??h,geo);
  }
  function girder(p,x,X,z,y,w,d,grade){
    run(p,m.truss,x,X,z,y,.32,w,d,cube,grade);
    run(p,m.flange,x,X,z,y-.202,.105,w*.393,d*1.47,cube,grade);
    run(p,m.flange,x,X,z,y+.226,.11,w*.394,d*1.44,cube,grade);
  }
  function marking(p,m,x,X,z,y,w,grade){
    sloped(p,m,x,X,z-w*.5,z+w*.5,y,grade);
  }

  function module(g,a,b,grade,{cut=false,small=false}={}){
    const {up,down,frame,cover}=g;
    for(const s of [-1,1]){
      const Z=q=>q*s;
      const span=(p,m,x,X,z,Z,shift)=>sloped(p,m,x,X,Math.min(z,Z),Math.max(z,Z),shift,grade);
      const cuts=Math.ceil((b-a)/(small?34.0:9.0));
      for(let k=0;k<cuts;k++){
        const x=mix(a,b,k/cuts),X=mix(a,b,(k+1)/cuts);
        const topGone=cut&&s===1&&x<4.50;
        if(!topGone){
          span(up,m.road,x,X,Z(1.78),Z(18.11),0);
          edge(up,m.steelDeck,x,X,Z(18.12),-.318,0,grade,s<0);
          edge(up,m.steelDeck,x,X,Z(1.76),-.315,0,grade,s>0);
          span(up,m.gutter,x,X,Z(16.87),Z(18.10),.009);
          span(up,m.gutter,x,X,Z(1.79),Z(2.72),.010);
          // Underside of each carriageway and the exposed ribs through the centre.
          const p=[v(x,grade(x)-.271,Z(1.76)),v(X,grade(X)-.271,Z(1.76)),v(X,grade(X)-.271,Z(18.22)),v(x,grade(x)-.271,Z(18.22))];
          face(frame,m.steelDeck,p,p.map(a=>[a.x*.20,a.z*.48]),s<0);
        }
        if(!cut||x>5||s<0){
          const path=fairSides.map(([z,y])=>[z*(s<0?1:-1),y]);
          for(let i=1;i<path.length;i++){
            const [z,y]=path[i-1],[Z,Y]=path[i];
            const p=[v(x,grade(x)+y,z),v(x,grade(x)+Y,Z),v(X,grade(X)+Y,Z),v(X,grade(X)+y,z)];
            const paint=i===1?m.fairingLow:m.fairing;
            face(cover,paint,p,[[x*.087,z*.39],[x*.087,Z*.39],[X*.087,Z*.39],[X*.087,z*.39]],s>0);
          }
        }

        span(down,m.steelDeck,x,X,Z(1.36),Z(7.41),-7.02);
        span(down,m.lowerRoad,x,X,Z(7.42),Z(13.36),-6.82);
        const p=[v(x,grade(x)-7.47,Z(1.34)),v(X,grade(X)-7.47,Z(1.34)),v(X,grade(X)-7.47,Z(13.38)),v(x,grade(x)-7.47,Z(13.38))];
        face(frame,m.steelDeck,p,p.map(p=>[p.x*.39,p.z*.49]),s<0);
        edge(down,m.truss,x,X,Z(13.39),-7.47,-6.81,grade,s<0);
        edge(down,m.flange,x,X,Z(1.35),-7.47,-7.02,grade,s>0);
        if(!topGone){
          for(const z of [2.98,16.61]){
            marking(up,m.stripe,x,X,Z(z),.021,.176,grade);
          }
          for(const z of [7.52,12.02]){
            if(k%2===0)marking(up,m.stripe,x+.05,mix(x,X,.48),Z(z),.024,.154,grade);
          }
        }
        for(const z of [7.84,12.96]){
          marking(down,z<8?m.yellow:m.stripe,x,X,Z(z),-6.797,.142,grade);
        }
        for(const z of [3.67-.718,3.67+.718]){
          run(down,m.dark,x,X,Z(z),-6.857,.147,.145,.105,cube,grade);
          run(down,m.galvanized,x,X,Z(z),-6.773,.045,.046,.071,cube,grade);
        }
        if(!small){
          run(frame,m.iron,x,X,Z(2.17),-7.67,.149,.12,.158,cube,grade);
          run(frame,m.iron,x,X,Z(7.10),-7.67,.158,.11,.164,cube,grade);
          run(frame,m.flange,x,X,Z(12.86),-7.55,.117,.146,.199,cube,grade);
          run(down,m.hanger,x,X,Z(3.67),-1.45,.026,.026,.026,cylGeo,grade);
          run(down,m.galvanized,x,X,Z(3.67),-1.17,.021,.015,.017,cylGeo,grade);
        }
        if(!topGone)for(const z of [1.85,17.99]){
          run(up,m.galvanized,x,X,Z(z),1.054,.092,.086,.103,cube,grade);
          if(!small)for(const dy of [.31,.51,.74])run(up,m.iron,x,X,Z(z),dy,.029,.026,.026,cylGeo,grade);
        }
      }
      const xGrid=Math.ceil(a/4.5)*4.5;
      for(let x=xGrid;x<b-.035;x+=small?9:4.5){
        const y=grade(x),cutNear=cut&&s===1&&x<4.50,step=4.5;
        for(const z of [7.5,13.4]){
          const Z=s*z;
          box(frame,m.truss,x,y-3.94,Z,.342,7.33,.428);
          if(!small){
            box(frame,m.flange,x-.16,y-3.94,Z,.080,7.37,.63);
            box(frame,m.flange,x+.16,y-3.94,Z,.080,7.37,.63);
            box(frame,m.iron,x,y-6.92,Z,.58,.44,.55);
          }
        }
        beam(frame,m.truss,v(x,y-7.32,s*1.35),v(x,y-7.32,s*13.42),.36,.423);
        beam(frame,m.truss,v(x,y-7.31,s*13.4),v(x,y-3.12,s*20.12),.24,.27);
        if(!cutNear){
          beam(frame,m.truss,v(x,y-.38,s*1.8),v(x,y-.38,s*18.19),.39,.45);
          beam(frame,m.truss,v(x,y-.38,s*18.2),v(x,y-3.08,s*20.13),.24,.28);
        }
        if(!small){
          const next=Math.min(x+step,b);
          if(next-x>.006){
            const Y=grade(next);
            for(const z of [13.37,14.21]){
              beam(frame,m.web,v(x,y-6.85,s*z),v(next,Y-.62,s*z),.218,.23);
              if(z<14)beam(frame,m.web,v(x,y-.62,s*z),v(next,Y-6.85,s*z),.151,.16);
            }
            if(!cutNear){
              for(let z=2.23;z<17.93;z+=.76){
                run(frame,m.flange,x,next,s*z,-.385,.125,.128,.104,cube,grade);
              }
            }
            for(let z=1.65;z<13.37;z+=.72){
              run(frame,m.flange,x,next,s*z,-7.54,.092,.151,.101,cube,grade);
            }
            for(const z of [1.45,6.88]){
              beam(frame,m.web,v(x,y-7.61,s*z),v(next,Y-7.53,s*(z===1.45?6.88:1.45)),.12,.12);
            }
          }
          for(const z of [7.64,13.25]){
            box(down,m.yellow,x,y-6.38,s*z,.19,.77,.14);
          }
          beam(down,m.flange,v(x,y-1.05,s*1.98),v(x,y-1.25,s*4.84),.088,.09,cylGeo);
        }
        if(!cutNear)for(const z of [1.84,18.0]){
          box(up,m.galvanized,x,y+.55,s*z,.138,1.11,.119);
          box(up,m.gutter,x,y+.087,s*z,.32,.171,.37);
        }
      }
      if(!small)for(let x=a+.36;x<b-.1;x+=cut?.62:.78){
        const Y=grade(x);
        box(down,ties,x,Y-6.957,s*3.67,.226,.122,2.27);
        box(down,m.flange,x,Y-6.85,s*(3.67+.719),.13,.081,.219);
        box(down,m.flange,x,Y-6.85,s*(3.67-.719),.13,.081,.219);
      }
    }
    const grid=Math.ceil(a/4.5)*4.5;
    for(let x=grid;x<b;x+=small?9:4.5){
      const y=grade(x);
      beam(frame,m.web,v(x,y-7.38,-1.38),v(x,y-7.38,1.38),.238,.256);
      if(!small){
        for(const s of [-1,1]){
          const n=Math.min(x+4.5,b);
          if(n>x+.009)beam(frame,m.truss,v(x,y-7.38,s*1.31),v(n,grade(n)-7.38,-s*1.31),.092,.093);
        }
      }
    }
  }
  module({up:road,down:rail,frame:steel,cover:fair},westEnd,eastEnd,upper,{small:map});
  for(let x=westEnd;x<eastEnd;x+=36){
    const next=Math.min(x+36,eastEnd);
    for(const s of [-1,1])for(const [z,y] of [[13.39,-.60],[13.39,-7.21],[7.45,-.59],[7.45,-7.22]]){
      girder(steel,x,next,s*z,y,.319,.333,upper);
    }
    if(!map)for(const s of [-1,1]){
      beam(fair,m.galvanized,v(x,upper(x)-7.53,s*13.51),v(x+.025,upper(x)-3.25,s*20.47),.024,.039);
    }
  }

  function abutment(x,side){
    const w=side<0?55:68,floor=upper(x);
    const extent=side<0?45:52;
    const start=x+side*extent*.52;
    box(chambers,m.foot,start,floor-18.7,0,extent,32.6,w);
    box(chambers,m.concrete,start,floor-8.9,0,extent+.80,3.4,w+.20);
    for(const s of [-1,1]){
      const z=s*(side<0?25.8:31.2);
      const y=side<0?34:54.0;
      const ps=[v(x-side*13,y-4,z-s*4.9),v(x-side*13,y-4,z+s*4.9),
        v(x+side*21,y+12.4,z+s*6.05),v(x+side*21,y+12.4,z-s*6.05)];
      face(chambers,m.cab,ps,ps.map(a=>[a.x*.19,a.z*.20]),side<0);
      for(const q of [-1,1]){
        face(chambers,m.concrete,[v(x-side*13,y-18,z+q*4.9),ps[q>0?1:0],
          ps[q>0?2:3],v(x+side*21,y-18,z+q*6.05)],null,side*q>0);
      }
      box(chambers,m.cab,x+side*11,y-2.74,z,31.5,6.44,11.89);
      if(!map){
        box(chambers,m.dark,x+side*19.5,y+1.27,z+s*5.99,2.37,2.67,.112);
        box(chambers,m.galvanized,x+side*19.53,y+1.25,z+s*6.066,1.98,2.33,.092);
        for(let j=0;j<6;j++)box(chambers,m.iron,x+side*19.53,y+.45+j*.29,z+s*6.14,1.91,.036,.043);
      }
    }
    // Two lower lanes and two rail lines meet the landward section at separate heights.
    for(const s of [-1,1]){
      box(chambers,m.bearing,x-side*.24,floor-3.94,s*10.21,.16,4.83,4.92);
      box(chambers,m.bearing,x-side*.26,floor-3.92,s*3.70,.14,5.25,4.03);
      box(chambers,m.cab,x-side*.76,floor-1.20,s*10.29,.61,.53,5.61);
    }
  }
  abutment(westEnd,-1);abutment(eastEnd,1);
  for(const [i,x] of [spec.westPier1,spec.westPier2,...spec.supports].entries()){
    const floor=upper(x),isWest=i<2;
    const natural=[27.4,3.7,12.3,25.8,31.23,46.9][i];
    const z=15.55+(i>3?(i-3)*1.32:0);
    const y=floor-8.45;
    for(const s of [-1,1]){
      box(support,m.foot,x,natural-1.28,s*z,12.1,3.80,11.0);
      box(support,m.concrete,x,(y+natural)/2,s*z,isWest?6.63:5.31,y-natural,5.13);
      box(support,m.cab,x,y-.56,s*z,7.41,1.21,6.29);
      box(support,m.bearing,x,y+.219,s*z,2.15,.43,2.14);
    }
    box(support,m.concrete,x,y-1.66,0,7.71,3.12,2*z+5.54);
  }

  function roadLamp(p,x,z,s,y=upper(x)){
    if(map)return;
    box(p,m.cab,x,y+.22,z,.51,.42,.53);
    beam(p,m.galvanized,v(x,y+.38,z),v(x,y+9.33,z),.096,.096,cylGeo);
    const end=v(x+.82,y+10.01,z-s*1.61);
    beam(p,m.galvanized,v(x,y+9.11,z),v(x+.52,y+9.91,z-s*.79),.070,.070,cylGeo);
    beam(p,m.galvanized,v(x+.52,y+9.91,z-s*.79),end,.061,.061,cylGeo);
    box(p,m.galvanized,end.x,y+10.049,end.z,.67,.154,.316);
    box(p,m.lamp,end.x,y+9.948,end.z,.58,.057,.268);
    box(lights,m.guide,end.x,y+10.03,end.z,.83,.275,.46);
  }
  if(!map){
    for(let x=-1161;x<976;x+=36){
      roadLamp(lp,x,1.88,1);roadLamp(lp,x+8,-1.88,-1);
      for(const s of [-1,1]){
        box(inside,m.lamp,x,upper(x)-.73,s*10.27,1.81,.083,.23);
        box(lights,m.guide,x,upper(x)-1.01,s*19.69,.45,.26,.38);
      }
    }
    for(const x of [99.5,108.5,118,127,136,145,154])lamp(inside,x,upper(x)-1.13,9.76,36,18,"#f5e8b0");
    for(const x of [-1044,-681,669,859]){
      for(const s of [-1,1]){
        box(lp,m.dark,x,upper(x)+1.68,s*18.21,1.85,.56,.38);
        beam(lp,m.galvanized,v(x,upper(x)+.04,s*18.25),v(x,upper(x)+1.60,s*18.25),.047,.047,cylGeo);
      }
    }
    for(const x of [611.8,-1028.5]){
      const y=upper(x);
      for(const s of [-1,1])beam(lp,m.iron,v(x,y,s*17.33),v(x,y+7.27,s*17.33),.268,.317);
      beam(lp,m.iron,v(x,y+6.90,-17.39),v(x,y+6.90,17.39),.411,.312);
      for(const s of [-1,1])box(lp,m.dark,x,y+6.66,s*10.8,.60,2.02,10.6);
      label(lp,x-.315,y+6.69,-10.8,10.05,1.75,["青衣  九龍","Tsing Yi · Kowloon"],{rotate:-pi/2,bg:"#315a4a",size:.74});
      label(lp,x+.315,y+6.69,10.8,10.05,1.75,["機場  大嶼山","Airport · Lantau"],{rotate:pi/2,bg:"#315a4a",size:.74});
    }
  }
  function train(p,start,z,cars,grade,compact=false){
    for(let d=0;d<cars;d++){
      const x=start+d*23.63,y=grade(x)-6.64;
      const nose=d===0||d===cars-1,r=nose?d===0?-1:1:0;
      box(p,m.dark,x,y+.46,z,22.65,.71,2.84);
      box(p,navy,x-r*.32,y+1.96,z,nose?21.51:22.93,2.59,3.12);
      box(p,m.cladding,x-r*.36,y+3.31,z,nose?21.04:22.65,.40,2.82);
      box(p,m.galvanized,x-r*.35,y+3.52,z,nose?20.99:22.13,.075,2.38);
      for(const s of [-1,1]){
        const Z=z+s*1.57;
        box(p,trainStripe,x-r*.32,y+1.21,Z,nose?21.44:22.91,.30,.053);
        for(let k=0;k<8;k++){
          const u=x+(k-3.5)*2.48;
          box(p,m.dark,u,y+2.16,Z,1.92,1.09,.062);
          box(p,k%3===0?whiteGlass:m.glass,u,y+2.143,Z+s*.038,1.811,.942,.029);
          if(!compact&&k%7===0){
            box(p,m.galvanized,u,y+1.39,Z,2.032,2.62,.066);
            box(p,m.blueGlass,u,y+2.15,Z+s*.040,1.876,1.08,.027);
            box(p,navy,u,y+1.42,Z+s*.060,.047,2.47,.036);
          }
        }
      }
      for(const k of [-1,1]){
        box(p,m.iron,x+k*7.9,y+.274,z,2.59,.364,2.73);
        for(const s of [-1,1])for(const r of [-1,1]){
          const X=x+k*7.90+r*.78;
          beam(p,buffers,v(X,y+.286,z+s*.60),v(X,y+.286,z+s*.82),.329,.329,cylGeo);
        }
      }
      if(nose){
        // Curved cab with a raked glazing band and separate corner light clusters.
        const profile=[[.60,1.16,11.35],[.91,1.30,11.63],[1.48,1.31,11.68],
          [1.64,1.30,11.66],[1.93,1.29,11.61],[2.65,1.25,11.37],
          [2.97,1.19,11.09],[3.22,1.02,10.94],[3.44,.74,10.65]];
        const front=(a,f)=>{
          const [h,w,X]=a;
          return v(x+r*(X-.43*Math.abs(f)**2),y+h,z+f*w);
        };
        for(let j=1;j<profile.length;j++){
          const pa=profile[j-1],pb=profile[j];
          const paint=j===3?m.red:j===5||j===6?m.glass:j>6?m.cladding:navy;
          for(let k=0;k<10;k++){
            const f=k/5-1,F=(k+1)/5-1;
            face(p,paint,[front(pa,f),front(pb,f),front(pb,F),front(pa,F)],null,r<0);
          }
          for(const s of [-1,1]){
            const A=front(pa,s),B=front(pb,s);
            face(p,j>6?m.cladding:navy,[v(x+r*10.03,A.y,z+s*(j>6?1.39:1.56)),A,B,
              v(x+r*10.03,B.y,z+s*(j>6?1.39:1.56))],null,s===r);
          }
        }
        for(const s of [-1,1]){
          const a=front([1.10,1.29,11.67],s*.75);
          box(p,m.dark,a.x,a.y,a.z,.12,.34,.58,r*s*.22);
          box(p,trainSign,a.x+r*.066,a.y+.035,a.z-s*.094,.065,.141,.227,r*s*.22);
          box(p,m.redLamp,a.x+r*.052,a.y-.042,a.z+s*.146,.044,.098,.139,r*s*.22);
        }
        const dst=front([2.80,1.22,11.31],0);
        box(p,m.dark,dst.x+r*.025,dst.y,dst.z,.07,.246,.67);
        box(p,trainSign,dst.x+r*.065,dst.y,dst.z,.035,.058,.39);
        box(p,buffers,x+r*11.64,y+.575,z,.58,.229,.454);
      }
      if(d!==cars-1)box(p,buffers,x+11.80,y+1.77,z,1.20,2.28,2.41);
    }
  }
  if(!map){
    const showTrain=group("tsingma_airport_express_train",traffic);
    train(showTrain,141,3.67,8,upper);
    const r=random(635);
    function vehicle(x,z,sign,index){
      const y=upper(x);
      const long=index%7===2||index%9===1,L=long?8.47:4.27,w=long?2.24:1.74;
      const color=cars[index%cars.length];
      if(long){
        box(traffic,color,x+sign*2.12,y+.96,z,3.45,1.41,w);
        box(traffic,m.cladding,x-sign*1.26,y+1.56,z,6.28,2.66,w-.04);
        box(traffic,m.blueGlass,x+sign*3.88,y+1.76,z,.058,.69,w-.174);
      }else{
        box(traffic,color,x,y+.404,z,L,.495,w);
        box(traffic,m.glass,x-sign*.27,y+.827,z,2.61,.53,w-.238);
        box(traffic,color,x-sign*.19,y+1.088,z,2.42,.103,w-.309);
      }
      for(const s of [-1,1])for(const a of [-1,1]){
        const X=x+s*L*.305;
        beam(traffic,roadMaterial,v(X,y+.296,z+a*(w*.5-.16)),v(X,y+.296,z+a*(w*.5+.074)),.277,.277,cylGeo);
        box(traffic,s===sign?m.lamp:m.red,x+s*L*.499,y+.54,z+a*w*.275,.064,.141,.32);
      }
    }
    for(const s of [-1,1]){
      for(let j=0;j<38;j++){
        const x=-1130+j*55.78+(r()-.5)*44,idx=Math.floor(r()*3);
        vehicle(x,s*(5.28+idx*4.48),-s,j+(s===1?3:1));
      }
    }

    const upperCut=group("tsingma_section_highway",section),lowerCut=group("tsingma_section_rail",section),
      crossCut=group("tsingma_section_steel",section),shellCut=group("tsingma_section_wind_fairings",section);
    const height=()=>deckTop;
    module({up:upperCut,down:lowerCut,frame:crossCut,cover:shellCut},-18,18,height,{cut:true});
    for(const s of [-1,1])for(const [z,y] of [[13.39,-.60],[13.39,-7.21],[7.45,-.59],[7.45,-7.22]]){
      girder(crossCut,-18,18,s*z,y,.327,.337,height);
    }
    train(lowerCut,1.5,-3.67,1,height,true);
    for(const s of [-1,1])for(let i=0;i<4;i++){
      const x=16.6-i*1.08;
      box(crossCut,m.flange,x,deckTop-6.90,s*12.8,.13,.72,.63);
    }
  }
  return {setPreviewView(id){inside.visible=id==="rail";}};
};
