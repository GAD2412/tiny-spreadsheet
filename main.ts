import { brotliDecompressSync as B } from "node:zlib";
import { mkdirSync as mk, readdirSync as rd, readFileSync as rf, writeFileSync as wf } from "node:fs";
import { join as jn } from "node:path";
// Sidecar layout: this loader stays readable while p carries the packed engine.
eval(B(rf(new URL("./p", import.meta.url))) + "");
