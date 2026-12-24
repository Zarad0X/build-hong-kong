import sys
import bpy
from pathlib import Path
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
bpy.ops.wm.read_factory_settings(use_empty=True)
from sections import strip, export

# A flared, rebated precast reveal. Nominal bay 2.40 by 2.72 m.
strip([[(s*x,y,z) for s,y in [(-1,b),(1,b),(1,t),(-1,t)]]
       for x,b,t,z in [(1.2,0,2.72,0),(1.2,0,2.72,.49),
                       (1.176,.024,2.696,.525),(.984,.477,2.39,.525),
                       (.951,.51,2.351,.492),(.888,.596,2.302,.209),
                       (.888,.596,2.302,.18),(.862,.622,2.276,.16),
                       (.862,.622,2.276,0)]],True)
strip([[(x,y,z) for y,z in [(.44,.5),(.484,.61),(.458,.637),
                              (.409,.637),(.409,.58),(.373,.563),(.373,.5)]]
       for x in [-1.01,1.01]])
export('PrinceReveal')
