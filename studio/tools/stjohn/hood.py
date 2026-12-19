import sys
import bpy
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from carving import pointed, shaft, sweep, roll, export

# Profile of the limestone hood mould over the louvred openings. Radius 1.
sweep(pointed(0,0,3,1,22),[(-.166,-.034),(.14,-.034),(.14,.052),(.116,.086),
                          (.098,.089),(.071,.165),(.02,.161),(-.016,.104),
                          (-.032,.089),(-.068,.09),(-.104,.181),(-.14,.183),(-.166,.136)])
roll(pointed(0,0,3,1.118,22),.043,.19,False,8)
for s in [-1,1]:
    shaft(s*1.127,.107,[(2.77,.045),(2.92,.128),(2.97,.144),(3,.146)])
    shaft(s*.906,.066,[(0,.102),(.14,.098),(.23,.067),(2.84,.067),(2.92,.089),(3,.091)])
export("Hood")
