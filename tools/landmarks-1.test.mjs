// One shard of the per-landmark checks; see landmark-checks.mjs.
import {checkLandmarks, checkShared} from "./landmark-checks.mjs";

checkLandmarks(0);
checkShared();
