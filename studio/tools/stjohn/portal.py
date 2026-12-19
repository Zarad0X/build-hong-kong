import sys
import bpy
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from carving import pointed, shaft, sweep, roll, polygon, export

# Western porch. Origin at the threshold, recessed internal face at d = −0.59.
# Alternating rolls and hollows, three different planes of the reveal.
mould = [(-.33,-.62),(.34,-.62),(.34,-.49),(.3,-.44),(.29,-.37),(.24,-.31),
         (.24,-.25),(.18,-.23),(.14,-.14),(.10,-.13),(.08,-.06),(.03,-.02),
         (.02,.025),(-.04,.06),(-.09,.055),(-.12,.018),(-.15,.03),
         (-.18,.115),(-.23,.155),(-.29,.15),(-.33,.09)]
sweep(pointed(0, 3.21, 3.21, 2.07, 32), mould)
for radius, d, r in [(1.82,-.34,.054),(2.02,-.12,.064),(2.31,.143,.045)]:
    roll(pointed(0,3.21,3.21,radius,28),r,d,False,8)
for sign in (-1, 1):
    for x, d in [(1.84,-.35),(2.28,.032)]:
        shaft(sign*x,d,[(0,.213),(.13,.214),(.18,.178),(.21,.186),(.26,.19),
                        (.29,.138),(.39,.107),(.45,.089),(2.81,.089),(2.88,.14),
                        (2.93,.128),(3.04,.187),(3.09,.18),(3.13,.22),(3.21,.222)],12)
    # Diagonal chevrons follow the diagonal bevel of the jamb.
    for k in range(17):
        y=.38+k*.149
        a,b=(1.944,2.162) if k%2 else (2.162,1.944)
        polygon([(a*sign,y),(b*sign,y+.125),(b*sign,y+.173),(a*sign,y+.053)],-.31,-.024)
    for x in (1.938,2.166):
        shaft(sign*x,-.081,[(.23,.053),(2.99,.053)],8)
    shaft(sign*2.052,-.198,[(0,.216),(.24,.214),(.34,.17),(2.88,.17),(3.04,.226),(3.21,.228)])
export("Portal")
