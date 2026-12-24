import sys
from pathlib import Path
from math import sin, cos, pi
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
bpy.ops.wm.read_factory_settings(use_empty=True)
from sections import strip, export
from relief import stroke

# S-shaped iron infill with two inward scrolls and a tapered centre stem.
for side in (-1,1):
    p=[]
    for j in range(34):
        a=j*pi*1.92/33
        r=.137*(1-j/39)
        p.append((side*(.0+r*cos(a)),side*(.103+r*sin(a)),.011))
    stroke(p,lambda t:.011-t*.004,6)
stroke([(-.137,.103,.011),(-.142,.014,.012),(-.091,-.027,.011),
        (.091,.027,.011),(.142,-.014,.01),(.137,-.103,.011)],lambda t:.011,6)
export("PedderScroll")
