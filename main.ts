import { brotliDecompressSync } from "node:zlib";
import {
  mkdirSync as mk,
  readdirSync as rd,
  readFileSync as rf,
  writeFileSync as wf
} from "node:fs";
import { join as jn } from "node:path";
// The engine source (a formula-to-JS compiler, differential-tested against
// the kit's sheet.mjs oracle) is stored in payload.bin in Brotli-packed form.
let url = new URL("./payload.bin", import.meta.url);
let packed = rf(url);
let source = brotliDecompressSync(packed) + "";
eval(source);
