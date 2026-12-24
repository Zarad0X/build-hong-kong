import sys
from pathlib import Path
from math import sin, cos, pi
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
bpy.ops.wm.read_factory_settings(use_empty=True)
from sections import strip, export

# Paired flanges on a swept aluminium pressure cap.
profile=[(-.065,-.043),(.065,-.043),(.092,.021),(.092,.088),(.052,.105),
         (.047,.243),(.082,.26),(.085,.327),(.068,.345),(.044,.345),
         (.037,.311),(-.037,.311),(-.044,.345),(-.068,.345),(-.085,.327),
         (-.082,.26),(-.047,.243),(-.052,.105),(-.092,.088),(-.092,.021)]
strip([[(x,y,z) for x,z in profile] for y in [0,1]])
export("WheelockBlade")
