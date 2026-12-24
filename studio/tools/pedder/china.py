import sys
from pathlib import Path
from math import sin, cos, pi
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
bpy.ops.wm.read_factory_settings(use_empty=True)
from sections import strip, export

# Folded return with a warm metal nose and recessed glazing channels.
strip([[(x,y,d) for x,d in [(-.151,-.027),(.151,-.027),(.151,.088),(.121,.123),
       (.112,.209),(.103,.21),(.092,.285),(.041,.336),(-.041,.336),(-.092,.285),
       (-.103,.21),(-.112,.209),(-.121,.123),(-.151,.088)]] for y in [0,1]])
export("ChinaCasing")
