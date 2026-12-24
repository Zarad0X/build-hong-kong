import sys
from pathlib import Path
from math import sin, cos, pi
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
bpy.ops.wm.read_factory_settings(use_empty=True)
from sections import strip, export

# Soffit, drip and double rolled lip of the glass arcade, 3.6 m nominal bay.
strip([[((3.31+u)*cos(a),-2.91+(3.47+u)*sin(a),z)
        for u,z in [(-.124,-.088),(.021,-.088),(.065,-.039),(.065,.032),
                    (.043,.057),(.015,.058),(.015,.126),(-.006,.142),(-.059,.142),
                    (-.073,.113),(-.058,.091),(-.058,.042),(-.124,.042)]]
       for a in [pi/2+(i/40-.5)*1.15 for i in range(41)]])
export("CentralBow")
