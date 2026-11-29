import { copyFileSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const outDir = process.argv[2] ?? "/output";
const src = join(process.cwd(), "entry.png");
const dst = join(outDir, "entry.png");

const bytes = readFileSync(src);
const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
const isPng =
  bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
if (!isJpeg && !isPng) throw new Error("entry.png is not a JPEG or PNG");
if (bytes.length > 1024 * 1024) throw new Error("entry.png exceeds 1 MiB");

mkdirSync(outDir, { recursive: true });
rmSync(dst, { force: true });
copyFileSync(src, dst);

// Byte-verify: the copy must be identical to the source, byte for byte.
const copied = readFileSync(dst);
if (copied.length !== bytes.length || !copied.equals(bytes)) {
  throw new Error("copied entry.png differs from the source");
}
