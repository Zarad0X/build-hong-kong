import sys
import bpy
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from carving import vertices, shaft, polygon, roll, export, pi, sin, cos

# Corner tabernacle with four gabled cheeks and a crocketed finial.
shaft(0,0,[(0,.68),(.15,.68),(.22,.576),(.99,.576),(1.29,.44),
           (2.75,.156),(2.84,.17),(2.926,.154),(3.026,.085)],8)
for i in range(4):
    t=i*pi/2
    start=len(vertices)
    polygon([(-.381,.214),(.381,.214),(.381,.84),(0,1.48),(-.381,.84)],.351,.553)
    roll([(-.455,.814),(0,1.56),(.455,.814)],.066,.594,False,8)
    roll([(-.315,.88),(0,1.396),(.315,.88)],.023,.552)
    for s in (-1,1):
        for k in range(3):
            x=s*(.362-k*.112)
            shaft(x,.594,[(.94+k*.186,.032),(1.04+k*.186,.078),(1.112+k*.186,.019)],6)
    # Curled stone leaf around the cap.
    polygon([(-.046,2.935),(.046,2.935),(.127,3.148),(.045,3.27),
             (0,3.151),(-.064,3.285),(-.111,3.13)],.058,.219)
    for j in range(start,len(vertices)):
        x,y,z=vertices[j]
        vertices[j]=(x*cos(t)-y*sin(t),x*sin(t)+y*cos(t),z)
for i in range(5):
    y=1.43+i*.318
    r=.46-i*.063
    shaft(0,0,[(y,r-.03),(y+.023,r),(y+.063,r-.018)])
shaft(0,0,[(2.91,.146),(3.12,.128),(3.3,.149),(3.398,.069),(3.465,.012)])
export("Spire")
