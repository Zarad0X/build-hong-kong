import sys
import bpy
from pathlib import Path
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
bpy.ops.wm.read_factory_settings(use_empty=True)
from sections import strip, export

# Continuous folded wing around the inside corner of a cruciform plan.
# The two perpendicular, deep stone returns stop at a narrow shadow joint.
points=[(-.14,-.14),(5.81,-.14),(5.92,-.06),(5.92,.49),(5.85,.57),
        (5.54,.57),(5.54,.43),(5.45,.43),(5.45,.49),(.69,.49),(.57,.53),
        (.49,.68),(.49,5.45),(.43,5.45),(.43,5.54),(.57,5.54),
        (.57,5.85),(.5,5.92),(-.06,5.92),(-.14,5.81)]
strip([[(x*k,y,z*k) for x,z in points] for k,y in [(.993,0),(1,.035),(1,3.36),(.993,3.395)]])
export('AlexandraFin')
