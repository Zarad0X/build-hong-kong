import sys
import bpy
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from carving import sweep, polygon, roll, export, pi, sin, cos

# The wheel meets all four arms. Open quadrants and tapering granite shaft.
polygon([(-.303,0),(-.184,2.79),(-1.127,2.79),(-1.127,3.241),(-.192,3.241),
         (-.202,4.171),(.202,4.171),(.192,3.241),(1.127,3.241),(1.127,2.79),
         (.184,2.79),(.303,0)],-.216,.216)
for s in (-1,1):
    for t in (-1,1):
        roll([(0,3.01),(.461*s,3.01),(.794*s,3.01)],.047,t*.211)
        roll([(.181*s,.12),(.117*s,2.79),(.117*s,3.89)],.036,t*.21)
sweep([(.792*cos(i*pi/32),3.01+.792*sin(i*pi/32)) for i in range(64)],
      [(-.093,-.098),(.065,-.098),(.092,-.066),(.092,.066),(.065,.098),(-.093,.098)],True)
export("Cross",.012)
