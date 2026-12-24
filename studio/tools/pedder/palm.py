import sys
from pathlib import Path
from math import sin, cos, pi
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
bpy.ops.wm.read_factory_settings(use_empty=True)
from sections import strip, export
from relief import leaf, stroke

# One relief tile. Paired leaves are curled back towards the centre stem.
for s in (-1,1):
    for i,(x,y,w) in enumerate([(.094,.389,.042),(.19,.352,.047),(.282,.242,.052),(.323,.104,.044)]):
        leaf((s*(.016+.013*i),.022,0),(s*x,y,.012),s*(.009+.031*i),w,.063,8)
    points=[]
    for j in range(22):
        a=j/21*1.685*pi
        r=.089*(1-j/26)
        points.append((s*(.236+r*cos(a)),.312+r*sin(a),.052))
    stroke(points,lambda t:.019-.01*t,6)
leaf((0,.001,.013),(0,.402,.04),0,.044,.074)
export("PedderPalm")
