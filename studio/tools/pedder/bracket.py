import sys
from pathlib import Path
from math import sin, cos, pi
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
bpy.ops.wm.read_factory_settings(use_empty=True)
from sections import strip, export
from relief import leaf, stroke

# The corbel over the first window, with a hollow oval cartouche and rolled ends.
rows = []
for j in range(56):
    a = 2*pi*j/56
    rows.append([(sin(a)*w*(1+.119*cos(a)), cos(a)*h,
                 d+.123*cos(a)) for w,h,d in [
                     (.38,.726,.0),(.414,.743,.217),(.398,.734,.276),
                     (.344,.681,.309),(.305,.582,.336),(.293,.557,.379),
                     (.266,.525,.394),(.245,.501,.364),(.231,.476,.302),
                     (.197,.441,.277),(.132,.331,.271),(.054,.181,.292),(.041,.15,.035)]])
strip(rows, True)
strip([[(w*sin(j*pi/22),h*cos(j*pi/22),z) for j in range(44)]
       for w,h,z in [(.33,.655,-.11),(.33,.655,.121),(.213,.467,.211),(.101,.226,.298),(.014,.028,.314)]])
for s in (-1,1):
    for t in (-1,1):
        points=[]
        for j in range(37):
            a = j/36*1.84*pi
            r = .116*(1-j/43)
            points.append((s*(.121-r*cos(a)), t*(.606+r*sin(a)),.363+t*.09))
        stroke(points,lambda a: .041-.026*a)
        leaf((s*.154,t*.615,.325+t*.1),(s*.309,t*.31,.302+t*.05),s*t*.052,.049,.056)
    leaf((0,s*.739,.292+s*.108),(0,s*.447,.391+s*.082),.0,.063,.076)
export('PedderConsole')
