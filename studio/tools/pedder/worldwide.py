import sys
import bpy
from pathlib import Path
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
bpy.ops.wm.read_factory_settings(use_empty=True)
from sections import curved, export

# Projecting black anodised spandrel cover and stepped window sill.
curved([(.901,-.425),(1.016,-.425),(1.038,-.39),(1.038,-.315),
        (1.017,-.315),(1.017,-.276),(1.038,-.276),(1.038,.324),
        (1.086,.34),(1.091,.383),(1.075,.405),(1.025,.428),
        (1.025,.511),(.901,.511)],24,4)
export('WorldwideBelt')
