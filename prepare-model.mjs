import {createHash} from "node:crypto";
import {writeFile, mkdir, cp} from "node:fs/promises";
await cp("site","web-dist",{recursive:true});
const dir="web-dist/models/whisper-small/onnx";
await mkdir(dir,{recursive:true});
const revision="36050c46d777d46dc4b5f43f6d90574fc38f8732";
for(const [name,hash] of Object.entries({
 "encoder_model_quantized.onnx":"a43a83f3c5361cd591cfa7c36f14b43cf7cb22f47a415cc14a8d557be800fa92",
 "decoder_model_merged_quantized.onnx":"ec07c3cbb64172c39791e26ee870a65ac22b458c36722bfe2776b3dbf741e0c9"
})){
 for(let i=0;i<3;i++){
  try{
   const r=await fetch("https://huggingface.co/onnx-community/whisper-small/resolve/"+revision+"/onnx/"+name+"?download=true",{signal:AbortSignal.timeout(60000)});
   if(!r.ok)throw Error(String(r.status));
   const data=Buffer.from(await r.arrayBuffer());
   if(createHash("sha256").update(data).digest("hex")!==hash)throw Error("Unexpected model digest");
   await writeFile(dir+"/"+name,data);
   console.log(name,data.length);
   break;
  }catch(e){if(i===2)throw e;await new Promise(resolve=>setTimeout(resolve,2000))}
 }
}
