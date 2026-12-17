import {pipeline,env} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.6/dist/transformers.min.js'
env.allowLocalModels=false
env.backends.onnx.wasm.numThreads=1
let generator
onmessage=async({data})=>{
 try{
 generator??=await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{
 device:'wasm',dtype:'q4',progress_callback:p=>{
 if(p.file?.endsWith('.onnx')&&p.progress)postMessage({progress:Math.floor(p.progress)})}})
 postMessage({progress:100})
 const result=await generator(data,{do_sample:false,max_new_tokens:52,return_full_text:false})
 postMessage({text:result[0].generated_text.at(-1).content})
 }catch(e){postMessage({error:String(e)})}
}
