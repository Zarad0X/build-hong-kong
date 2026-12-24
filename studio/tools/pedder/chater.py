import sys
import bpy
from pathlib import Path
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
bpy.ops.wm.read_factory_settings(use_empty=True)
from sections import curved, export

# Radial silver pressure cap with a blade, drip and rolled edge.
curved([(.904,-.083),(1.017,-.083),(1.036,-.062),(1.036,-.021),
        (1.119,-.021),(1.127,-.008),(1.127,.021),(1.036,.021),
        (1.036,.082),(1.021,.097),(.904,.097)],24,5)
export('ChaterReturn')
