const fs = require("fs");
const path = require("path");
const dir = "assets/touge/fuji";
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith(".webp")) continue;
  const b = fs.readFileSync(path.join(dir, f));
  const fourcc = b.toString("ascii", 12, 16);
  let info = "";
  if (fourcc === "VP8X") {
    const flags = b[20];
    const w = 1 + (b[24] | (b[25] << 8) | (b[26] << 16));
    const h = 1 + (b[27] | (b[28] << 8) | (b[29] << 16));
    info = `VP8X flags=0x${flags.toString(16)} alpha=${!!(flags & 0x10)} size=${w}x${h}`;
  } else if (fourcc === "VP8L") {
    const bits = b.readUInt32LE(21);
    info = `VP8L alpha=${!!((bits >> 28) & 1)}`;
  } else info = fourcc;
  console.log(f.padEnd(20), info);
}
