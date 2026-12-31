// Rebuild the deployable directory from public files and pinned model revisions.
// Large model weights are fetched here instead of committing them to Git.
import { createHash } from "node:crypto";
import { mkdir, cp, readFile, rename, rm } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
await cp("site", "web-dist", { recursive: true });
const reazon = JSON.parse(await readFile("site/asr/reazon.json", "utf8"));
const whisper = {
  "encoder_model_quantized.onnx":
    "a43a83f3c5361cd591cfa7c36f14b43cf7cb22f47a415cc14a8d557be800fa92",
  "decoder_model_merged_quantized.onnx":
    "ec07c3cbb64172c39791e26ee870a65ac22b458c36722bfe2776b3dbf741e0c9",
};
async function stage(dir, repo, revision, { name, bytes, sha256 }) {
  if (!/^[a-f0-9]{40}$/.test(revision) || !/^[\w-][\w.-]*$/.test(name))
    throw Error("Bad model path");
  await mkdir(dir, { recursive: true });
  const dest = dir + "/" + name;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const url =
        "https://huggingface.co/" +
        repo +
        "/resolve/" +
        revision +
        "/" +
        (repo.includes("whisper") ? "onnx/" : "") +
        name +
        "?download=true";
      const res = await fetch(url, { signal: AbortSignal.timeout(120000) });
      if (!res.ok || !res.body) throw Error(name + " HTTP " + res.status);
      const hash = createHash("sha256");
      let size = 0;
      await pipeline(
        res.body,
        async function* (source) {
          for await (const chunk of source) {
            size += chunk.length;
            hash.update(chunk);
            yield chunk;
          }
        },
        createWriteStream(dest + ".part"),
      );
      if ((bytes && size !== bytes) || hash.digest("hex") !== sha256)
        throw Error("Unexpected digest for " + name);
      await rename(dest + ".part", dest);
      console.log("Verified", name, size);
      return;
    } catch (error) {
      await rm(dest + ".part", { force: true });
      if (attempt === 3) throw error;
      await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
    }
  }
}
await Promise.all([
  (async () => {
    for (const file of reazon.files)
      await stage(
        "web-dist/asr/" + reazon.revision,
        "reazon-research/reazonspeech-k2-v2",
        reazon.revision,
        file,
      );
  })(),
  (async () => {
    for (const [name, sha256] of Object.entries(whisper))
      await stage(
        "web-dist/models/whisper-small/onnx",
        "onnx-community/whisper-small",
        "36050c46d777d46dc4b5f43f6d90574fc38f8732",
        { name, sha256 },
      );
  })(),
]);
