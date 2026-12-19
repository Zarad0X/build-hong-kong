import sys
import bpy
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from carving import pointed, shaft, sweep, roll, export, sin, cos, pi

# Five lights, paired subsidiary foils and the cusped wheel above.
sweep(pointed(0,2.92,8.22,2.74,28),
      [(-.24,0),(.23,0),(.23,.084),(.2,.102),(.14,.102),(.1,.158),(.062,.174),
       (.03,.165),(-.02,.111),(-.05,.112),(-.12,.245),(-.17,.26),(-.21,.236),(-.24,.18)])
roll(pointed(0,2.94,8.22,2.86,25),.047,.267)
for j in range(-2,3):
    x=j*1.016
    spring=8.26-.2*abs(j)
    sweep(pointed(x,2.91,spring,.508,12),
          [(-.077,.023),(.078,.023),(.076,.132),(.046,.174),(.017,.184),
           (0,.179),(-.018,.189),(-.043,.183),(-.076,.132)])
    roll(pointed(x,spring,spring,.423,12),.029,.162)
    for s in (-1,1):
        roll([(x+s*.463,spring-.27),(x+s*.428,spring+.115),
              (x+s*.32,spring+.194),(x+s*.188,spring+.167),
              (x+s*.131,spring+.32),(x+s*.151,spring+.471)],.036,.15)
for j in range(-2,2):
    shaft((j+.5)*1.016,.161,[(2.9,.112),(3.13,.078),(3.16,.055),(7.83,.055),(7.89,.082),(7.916,.082)])

def foil(x,y,r,n,phase):
    circle=[(x+r*cos(i*pi/27),y+r*sin(i*pi/27)) for i in range(54)]
    roll(circle,.053 if n>5 else .043,.132,True)
    points=[]
    for i in range(n*8):
        t=2*pi*i/(n*8)
        u=r*(.688+.258*(.5-.5*cos(t*n))**.39)
        points.append((x+u*cos(t+phase),y+u*sin(t+phase)))
        if i%8==0:
            roll([(x+v*r*cos(t+phase),y+v*r*sin(t+phase)) for v in [.992,.686,.622]],min(r*.08,.044),.18)
    roll(points,.058 if n>5 else .038,.161,True)
foil(0,10.233,1.272,12,pi/12)
for s in (-1,1):
    foil(s*1.582,9.032,.55,4,pi/4)
    foil(s*.845,8.799,.295,3,pi/2)
    for line in [[(.515,8.2),(.55,8.486),(.912,9.112),(1.222,9.716)],
                 [(2.04,7.916),(2.032,8.274),(2.075,8.76),(2.166,9.111)],
                 [(1.568,9.558),(1.439,9.952),(1.329,10.269),(1.164,10.826)],
                 [(.04,11.48),(.156,11.583),(.44,11.569)]]:
        roll([(s*x,y) for x,y in line],.054,.15)
export("East")
