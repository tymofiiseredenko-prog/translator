var uf=Object.create;var xc=Object.defineProperty;var lf=Object.getOwnPropertyDescriptor;var df=Object.getOwnPropertyNames;var pf=Object.getPrototypeOf,cf=Object.prototype.hasOwnProperty;var vr=(v=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(v,{get:(y,S)=>(typeof require<"u"?require:y)[S]}):v)(function(v){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+v+'" is not supported')});var Mt=(v,y,S)=>()=>{if(S)throw S[0];try{return v&&(y=v(v=0)),y}catch(I){throw S=[I],I}};var kc=(v,y)=>()=>{try{return y||v((y={exports:{}}).exports,y),y.exports}catch(S){throw y=0,S}};var hf=(v,y,S,I)=>{if(y&&typeof y=="object"||typeof y=="function")for(let z of df(y))!cf.call(v,z)&&z!==S&&xc(v,z,{get:()=>y[z],enumerable:!(I=lf(y,z))||I.enumerable});return v};var Sc=(v,y,S)=>(S=v!=null?uf(pf(v)):{},hf(y||!v||!v.__esModule?xc(S,"default",{value:v,enumerable:!0}):S,v));var ys=kc((zc,_s)=>{"use strict";var ff=(()=>{var v=Object.defineProperty,y=Object.getOwnPropertyDescriptor,S=Object.getOwnPropertyNames,I=Object.prototype.hasOwnProperty,z=(e=>typeof vr<"u"?vr:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof vr<"u"?vr:t)[r]}):e)(function(e){if(typeof vr<"u")return vr.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),x=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(i){throw r=[i],i}},O=(e,t)=>{for(var r in t)v(e,r,{get:t[r],enumerable:!0})},D=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of S(t))!I.call(e,n)&&n!==r&&v(e,n,{get:()=>t[n],enumerable:!(i=y(t,n))||i.enumerable});return e},B=e=>D(v({},"__esModule",{value:!0}),e),N,R,W,j,F,J,Y,ae=x(()=>{"use strict";N=new Map,R=[],W=new WeakMap,j=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=N.get(e);if(i===void 0)N.set(e,{backend:t,priority:r});else{if(i.priority>r)return;if(i.priority===r&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let n=R.indexOf(e);n!==-1&&R.splice(n,1);for(let s=0;s<R.length;s++)if(N.get(R[s]).priority<=r){R.splice(s,0,e);return}R.push(e)}return}throw new TypeError("not a valid backend")},F=async e=>{let t=N.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let i=t.backend,n=W.get(i);t.initPromise=n?n.then(async()=>i.init(e),async()=>i.init(e)):i.init(e),W.set(i,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(i){return r||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},J=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),i=r.length===0?R:r,n,s=[],a=new Set;for(let u of i){let l=await F(u);typeof l=="string"?s.push({name:u,err:l}):(n||(n=l),n===l&&a.add(u))}if(!n)throw new Error(`no available backend found. ERR: ${s.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:l}of s)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${l}`);let o=t.filter(u=>a.has(typeof u=="string"?u:u.name));return[n,new Proxy(e,{get:(u,l)=>l==="executionProviders"?o:Reflect.get(u,l)})]},Y=async()=>{let e=[];for(let r of R){if(typeof N.get(r).backend.createLoraAdapterHandler!="function")continue;let i=await F(r);if(typeof i!="string")return i;e.push({name:r,err:i})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),we=x(()=>{"use strict";ae()}),xe,Te=x(()=>{"use strict";xe="1.31.1"}),De,te,ye=x(()=>{"use strict";Te(),De="warning",te={wasm:{},webgl:{},webgpu:{},versions:{common:xe},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);De=e}},get logLevel(){return De}},Object.defineProperty(te,"logLevel",{enumerable:!0})}),oe,ge=x(()=>{"use strict";ye(),oe=te}),Me,Pe,ze,Ce,Oe,de,Ie=x(()=>{"use strict";ye(),Me=(e,t)=>{(typeof te.trace>"u"?!te.wasm.trace:!te.trace)||console.timeStamp(`${e}::ORT::${t}`)},Pe=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],i=!1;for(let n=0;n<r.length;n++){if(i&&!r[n].includes("TRACE_FUNC")){let s=`FUNC_${e}::${r[n].trim().split(" ")[1]}`;t&&(s+=`::${t}`),Me("CPU",s);return}r[n].includes("TRACE_FUNC")&&(i=!0)}},ze=e=>{(typeof te.trace>"u"?!te.wasm.trace:!te.trace)||Pe("BEGIN",e)},Ce=e=>{(typeof te.trace>"u"?!te.wasm.trace:!te.trace)||Pe("END",e)},Oe=e=>{(typeof te.trace>"u"?!te.wasm.trace:!te.trace)||console.time(`ORT::${e}`)},de=e=>{(typeof te.trace>"u"?!te.wasm.trace:!te.trace)||console.timeEnd(`ORT::${e}`)}}),Xe,lt=x(()=>{"use strict";ae(),Ie(),Xe=class Tc{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(ze(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await Y(),i=await r.createLoraAdapterHandler(t);return Ce(),new Tc(r,i)}async release(){return this.handler.dispose()}}}),dt,Je,Rt=x(()=>{"use strict";dt=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let i=r.getContext("2d");if(i!=null){let n,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],s=e.dims[3]):(n=e.dims[3],s=e.dims[2]);let a=t?.format!==void 0?t.format:"RGB",o=t?.norm,u,l;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?l=[0,0,0,0]:typeof o.bias=="number"?l=[o.bias,o.bias,o.bias,o.bias]:(l=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(l[3]=o.bias[3]));let d=s*n,p=0,c=d,f=d*2,h=-1;a==="RGBA"?(p=0,c=d,f=d*2,h=d*3):a==="RGB"?(p=0,c=d,f=d*2):a==="RBG"&&(p=0,f=d,c=d*2);for(let _=0;_<s;_++)for(let w=0;w<n;w++){let g=(e.data[p++]-l[0])*u[0],m=(e.data[c++]-l[1])*u[1],$=(e.data[f++]-l[2])*u[2],b=h===-1?255:(e.data[h++]-l[3])*u[3];i.fillStyle="rgba("+g+","+m+","+$+","+b+")",i.fillRect(w,_,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},Je=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(r!=null){let n,s,a;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],s=e.dims[1],a=e.dims[3]):(n=e.dims[3],s=e.dims[2],a=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t?.norm,l,d;u===void 0||u.mean===void 0?l=[255,255,255,255]:typeof u.mean=="number"?l=[u.mean,u.mean,u.mean,u.mean]:(l=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(l[3]=u.mean[3])),u===void 0||u.bias===void 0?d=[0,0,0,0]:typeof u.bias=="number"?d=[u.bias,u.bias,u.bias,u.bias]:(d=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(d[3]=u.bias[3]));let p=s*n;if(t!==void 0&&(t.format!==void 0&&a===4&&t.format!=="RGBA"||a===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let c=4,f=0,h=1,_=2,w=3,g=0,m=p,$=p*2,b=-1;o==="RGBA"?(g=0,m=p,$=p*2,b=p*3):o==="RGB"?(g=0,m=p,$=p*2):o==="RBG"&&(g=0,$=p,m=p*2),i=r.createImageData(n,s);for(let k=0;k<s*n;f+=c,h+=c,_+=c,w+=c,k++)i.data[f]=(e.data[g++]-d[0])*l[0],i.data[h]=(e.data[m++]-d[1])*l[1],i.data[_]=(e.data[$++]-d[2])*l[2],i.data[w]=b===-1?255:(e.data[b++]-d[3])*l[3]}else throw new Error("Can not access image data");return i}}),gt,We,Ne,Be,Ge,at,Lt=x(()=>{"use strict";pt(),gt=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:i}=t,n=t.norm??{mean:255,bias:0},s,a;typeof n.mean=="number"?s=[n.mean,n.mean,n.mean,n.mean]:s=[n.mean[0],n.mean[1],n.mean[2],n.mean[3]??255],typeof n.bias=="number"?a=[n.bias,n.bias,n.bias,n.bias]:a=[n.bias[0],n.bias[1],n.bias[2],n.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",l=r*i,d=u==="RGBA"?new Float32Array(l*4):new Float32Array(l*3),p=4,c=0,f=1,h=2,_=3,w=0,g=l,m=l*2,$=-1;o==="RGB"&&(p=3,c=0,f=1,h=2,_=-1),u==="RGBA"?$=l*3:u==="RBG"?(w=0,m=l,g=l*2):u==="BGR"&&(m=0,g=l,w=l*2);for(let b=0;b<l;b++,c+=p,h+=p,f+=p,_+=p)d[w++]=(e[c]+a[0])/s[0],d[g++]=(e[f]+a[1])/s[1],d[m++]=(e[h]+a[2])/s[2],$!==-1&&_!==-1&&(d[$++]=(e[_]+a[3])/s[3]);return u==="RGBA"?new it("float32",d,[1,4,r,i]):new it("float32",d,[1,3,r,i])},We=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,n=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,s=typeof e=="string",a,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},l=d=>typeof HTMLCanvasElement<"u"&&d instanceof HTMLCanvasElement||d instanceof OffscreenCanvas?d.getContext("2d"):null;if(r){let d=u();d.width=e.width,d.height=e.height;let p=l(d);if(p!=null){let c=e.height,f=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(c=t.resizedHeight,f=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=c,o.width=f}else o.tensorFormat="RGBA",o.height=c,o.width=f;p.drawImage(e,0,0),a=p.getImageData(0,0,f,c).data}else throw new Error("Can not access image data")}else if(i){let d,p;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(d=t.resizedHeight,p=t.resizedWidth):(d=e.height,p=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=d,o.width=p,t!==void 0){let c=u();c.width=p,c.height=d;let f=l(c);if(f!=null)f.putImageData(e,0,0),a=f.getImageData(0,0,p,d).data;else throw new Error("Can not access image data")}else a=e.data}else if(n){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let d=u();d.width=e.width,d.height=e.height;let p=l(d);if(p!=null){let c=e.height,f=e.width;return p.drawImage(e,0,0,f,c),a=p.getImageData(0,0,f,c).data,o.height=c,o.width=f,gt(a,o)}else throw new Error("Can not access image data")}else{if(s)return new Promise((d,p)=>{let c=u(),f=l(c);if(!e||!f)return p();let h=new Image;h.crossOrigin="Anonymous",h.src=e,h.onload=()=>{c.width=h.width,c.height=h.height,f.drawImage(h,0,0,c.width,c.height);let _=f.getImageData(0,0,c.width,c.height);o.height=c.height,o.width=c.width,d(gt(_.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(a!==void 0)return gt(a,o);throw new Error("Input data provided is not supported - aborted tensor creation")},Ne=(e,t)=>{let{width:r,height:i,download:n,dispose:s}=t,a=[1,i,r,4];return new it({location:"texture",type:"float32",texture:e,dims:a,download:n,dispose:s})},Be=(e,t)=>{let{dataType:r,dims:i,download:n,dispose:s}=t;return new it({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:i,download:n,dispose:s})},Ge=(e,t)=>{let{dataType:r,dims:i,download:n,dispose:s}=t;return new it({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:i,download:n,dispose:s})},at=(e,t,r)=>new it({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),ft,bt,Ft,Tr,Nr=x(()=>{"use strict";ft=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),bt=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Ft=!1,Tr=()=>{if(!Ft){Ft=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,i=typeof r<"u"&&r.from;e&&(ft.set("int64",BigInt64Array),bt.set(BigInt64Array,"int64")),t&&(ft.set("uint64",BigUint64Array),bt.set(BigUint64Array,"uint64")),i?(ft.set("float16",r),bt.set(r,"float16")):ft.set("float16",Uint16Array)}}}),Ir,sr,Ur=x(()=>{"use strict";pt(),Ir=e=>{let t=1;for(let r=0;r<e.length;r++){let i=e[r];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${r}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${i}`);t*=i}return t},sr=(e,t)=>{switch(e.location){case"cpu":return new it(e.type,e.data,t);case"cpu-pinned":return new it({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new it({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new it({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new it({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),it,pt=x(()=>{"use strict";Rt(),Lt(),Nr(),Ur(),it=class{constructor(e,t,r){Tr();let i,n;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,n=e.dims,e.location){case"cpu-pinned":{let a=ft.get(i);if(!a)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof a))throw new TypeError(`buffer should be of type ${a.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let a,o;if(typeof e=="string")if(i=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");a=t}else{let u=ft.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?a=u.from(t,BigInt):a=u.from(t)}else if(t instanceof u)a=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")a=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)a=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")i="string",a=e;else if(u==="boolean")i="bool",a=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",a=Uint8Array.from(e);else{let u=bt.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=u,a=e}if(o===void 0)o=[a.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");n=o,this.cpuData=a,this.dataLocation="cpu"}let s=Ir(n);if(this.cpuData&&s!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(s/2)===this.cpuData.length))throw new Error(`Tensor's size(${s}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=n,this.size=s}static async fromImage(e,t){return We(e,t)}static fromTexture(e,t){return Ne(e,t)}static fromGpuBuffer(e,t){return Be(e,t)}static fromMLTensor(e,t){return Ge(e,t)}static fromPinnedBuffer(e,t,r){return at(e,t,r)}toDataURL(e){return dt(this,e)}toImageData(e){return Je(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return sr(this,e)}}}),Ve,ot=x(()=>{"use strict";pt(),Ve=it}),ar,Li=x(()=>{"use strict";ae(),lt(),ot(),Ie(),ar=class Ic{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,i){ze(),Oe("InferenceSession.run");let n={},s={};if(typeof t!="object"||t===null||t instanceof Ve||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let a=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof Ve)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");a=!1;for(let d of r){if(typeof d!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(d)===-1)throw new RangeError(`'fetches' contains invalid output name: ${d}.`);n[d]=null}if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let d=!1,p=Object.getOwnPropertyNames(r);for(let c of this.outputNames)if(p.indexOf(c)!==-1){let f=r[c];(f===null||f instanceof Ve)&&(d=!0,a=!1,n[c]=f)}if(d){if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else s=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let d of this.inputNames)if(typeof t[d]>"u")throw new Error(`input '${d}' is missing in 'feeds'.`);if(a)for(let d of this.outputNames)n[d]=null;let o;if(s.activeLoraAdapters!==void 0){if(!Array.isArray(s.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=s.activeLoraAdapters.map(d=>{if(!(d instanceof Xe))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(d.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return d.handler})}let u=await this.handler.run(t,n,s,o),l={};for(let d in u)if(Object.hasOwnProperty.call(u,d)){let p=u[d];p instanceof Ve?l[d]=p:l[d]=new Ve(p.type,p.data,p.dims)}return de("InferenceSession.run"),Ce(),l}async release(){return this.handler.dispose()}static async create(t,r,i,n){ze(),Oe("InferenceSession.create");let s,a={};if(typeof t=="string"){if(s=t,typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(s=t,typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let d=t,p=0,c=t.byteLength;if(typeof r=="object"&&r!==null)a=r;else if(typeof r=="number"){if(p=r,!Number.isSafeInteger(p))throw new RangeError("'byteOffset' must be an integer.");if(p<0||p>=d.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${d.byteLength}).`);if(c=t.byteLength-p,typeof i=="number"){if(c=i,!Number.isSafeInteger(c))throw new RangeError("'byteLength' must be an integer.");if(c<=0||p+c>d.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${d.byteLength-p}].`);if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");s=new Uint8Array(d,p,c)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await J(a),l=await o.createInferenceSessionHandler(s,u);return de("InferenceSession.create"),Ce(),new Ic(l,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Er,ui=x(()=>{"use strict";Li(),Er=ar}),zr,qt=x(()=>{"use strict";lt(),zr=Xe}),or=x(()=>{"use strict"}),Zt=x(()=>{"use strict"}),Lr=x(()=>{"use strict"}),Cr=x(()=>{"use strict"}),xt={};O(xt,{InferenceSession:()=>Er,LoraAdapter:()=>zr,TRACE:()=>Me,TRACE_EVENT_BEGIN:()=>Oe,TRACE_EVENT_END:()=>de,TRACE_FUNC_BEGIN:()=>ze,TRACE_FUNC_END:()=>Ce,Tensor:()=>Ve,env:()=>oe,registerBackend:()=>j});var ct=x(()=>{"use strict";we(),ge(),ui(),qt(),ot(),or(),Zt(),Ie(),Lr(),Cr()}),Fr=x(()=>{"use strict"}),ur={};O(ur,{default:()=>$e});var Bt,K,$e,Ue=x(()=>{"use strict";sc(),yt(),kt(),Bt="ort-wasm-proxy-worker",K=globalThis.self?.name===Bt,K&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":Ar(r.wasm).then(()=>{rs(r).then(()=>{postMessage({type:t})},i=>{postMessage({type:t,err:i})})},i=>{postMessage({type:t,err:i})});break;case"init-ep":{let{epName:i,env:n}=r;is(n,i).then(()=>{postMessage({type:t})},s=>{postMessage({type:t,err:s})});break}case"copy-from":{let{buffer:i}=r,n=Ei(i);postMessage({type:t,out:n});break}case"create":{let{model:i,options:n}=r;ss(i,n).then(s=>{postMessage({type:t,out:s})},s=>{postMessage({type:t,err:s})});break}case"release":as(r),postMessage({type:t});break;case"run":{let{sessionId:i,inputIndices:n,inputs:s,outputIndices:a,options:o}=r;us(i,n,s,a,new Array(a.length).fill(null),o).then(u=>{u.some(l=>l[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:u},ds([...s,...u]))},u=>{postMessage({type:t,err:u})});break}case"end-profiling":ls(r),postMessage({type:t});break;default:}}catch(i){postMessage({type:t,err:i})}}),$e=K?null:e=>new Worker(e??qe,{type:"classic",name:Bt})}),he,He,qe,Wt,_e,nt,lr,Re,qr,Gt,Wr,je,_t,kt=x(()=>{"use strict";Fr(),he=typeof location>"u"?void 0:location.origin,He=()=>typeof document<"u"?document.currentScript?.src:typeof self<"u"?self.location?.href:void 0,qe=He(),Wt=()=>{if(qe&&!qe.startsWith("blob:"))return qe.substring(0,qe.lastIndexOf("/")+1)},_e=(e,t)=>{try{let r=t??qe;return(r?new URL(e,r):new URL(e)).origin===he}catch{return!1}},nt=(e,t)=>{let r=t??qe;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},lr=(e,t)=>`${t??"./"}${e}`,Re=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},qr=async e=>(await import(e)).default,Gt=(Ue(),B(ur)).default,Wr=async()=>{if(!qe)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(_e(qe))return[void 0,Gt()];let e=await Re(qe);return[e,Gt(e)]},je=void 0,_t=async(e,t,r,i)=>{let n=je&&!(e||t);if(n)if(qe)n=_e(qe)||i&&!r;else if(i&&!r)n=!0;else throw new Error("cannot determine the script source URL.");if(n)return[void 0,je];{let s="ort-wasm-simd-threaded.jsep.mjs",a=e??nt(s,t),o=r&&a&&!_e(a,t),u=o?await Re(a):a??lr(s,t);return[o?u:void 0,await qr(u)]}}}),St,Dt,Tt,Vt,Yt,Gr,ut,Ar,be,yt=x(()=>{"use strict";kt(),Dt=!1,Tt=!1,Vt=!1,Yt=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Gr=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},ut=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Ar=async e=>{if(Dt)return Promise.resolve();if(Tt)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Vt)throw new Error("previous call to 'initializeWebAssembly()' failed.");Tt=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!ut())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Gr())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=Yt();r>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let n=e.wasmPaths,s=typeof n=="string"?n:void 0,a=n?.mjs,o=a?.href??a,u=n?.wasm,l=u?.href??u,d=e.wasmBinary,[p,c]=await _t(o,s,r>1,!!d||!!l),f=!1,h=[];if(t>0&&h.push(new Promise(_=>{setTimeout(()=>{f=!0,_()},t)})),h.push(new Promise((_,w)=>{let g={numThreads:r};if(d)g.wasmBinary=d,g.locateFile=m=>m;else if(l||s)g.locateFile=m=>l??s+m;else if(o&&o.indexOf("blob:")!==0)g.locateFile=m=>new URL(m,o).href;else if(p){let m=Wt();m&&(g.locateFile=$=>m+$)}c(g).then(m=>{Tt=!1,Dt=!0,St=m,_(),p&&URL.revokeObjectURL(p)},m=>{Tt=!1,Vt=!0,w(m)})})),await Promise.race(h),f)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},be=()=>{if(Dt&&St)return St;throw new Error("WebAssembly is not initialized yet.")}}),wt,Mr,ve,Vr=x(()=>{"use strict";yt(),wt=(e,t)=>{let r=be(),i=r.lengthBytesUTF8(e)+1,n=r._malloc(i);return r.stringToUTF8(e,n,i),t.push(n),n},Mr=(e,t,r,i)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([n,s])=>{let a=t?t+n:n;if(typeof s=="object")Mr(s,a+".",r,i);else if(typeof s=="string"||typeof s=="number")i(a,s.toString());else if(typeof s=="boolean")i(a,s?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof s}`)})},ve=e=>{let t=be(),r=t.stackSave();try{let i=t.PTR_SIZE,n=t.stackAlloc(2*i);t._OrtGetLastError(n,n+i);let s=Number(t.getValue(n,i===4?"i32":"i64")),a=t.getValue(n+i,"*"),o=a?t.UTF8ToString(a):"";throw new Error(`${e} ERROR_CODE: ${s}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),li,Fi=x(()=>{"use strict";yt(),Vr(),li=(e,t)=>{let r=be(),i=0,n=[],s=e||{};try{if(e?.logSeverityLevel===void 0)s.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)s.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(s.terminate=!1);let a=0;e?.tag!==void 0&&(a=wt(e.tag,n)),i=r._OrtCreateRunOptions(s.logSeverityLevel,s.logVerbosityLevel,!!s.terminate,a),i===0&&ve("Can't create run options."),e?.extra!==void 0&&Mr(e.extra,"",new WeakSet,(o,u)=>{let l=wt(o,n),d=wt(u,n);r._OrtAddRunConfigEntry(i,l,d)!==0&&ve(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)r._OrtRunOptionsAddActiveLoraAdapter(i,o)!==0&&ve("Can't add an active LoRA adapter.");return[i,n]}catch(a){throw i!==0&&r._OrtReleaseRunOptions(i),n.forEach(o=>r._free(o)),a}}}),di,As,Ms,dr,Os,Rs,nh=x(()=>{"use strict";yt(),Vr(),di=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},As=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Ms=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},dr=(e,t,r,i)=>{let n=wt(t,i),s=wt(r,i);be()._OrtAddSessionConfigEntry(e,n,s)!==0&&ve(`Can't set a session config entry: ${t} - ${r}.`)},Os=async(e,t,r)=>{let i=t.executionProviders;for(let n of i){let s=typeof n=="string"?n:n.name,a=[],o;switch(s){case"webnn":if(s="WEBNN",dr(e,"session.disable_quant_qdq","1",r),dr(e,"session.disable_qdq_constant_folding","1",r),typeof n!="string"){let c=n?.deviceType;c&&dr(e,"deviceType",c,r)}break;case"webgpu":if(s="JS",typeof n!="string"){let c=n;if(c?.preferredLayout){if(c.preferredLayout!=="NCHW"&&c.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${c.preferredLayout}`);dr(e,"preferredLayout",c.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${s}`)}let u=a.length,l=0,d=0;if(u>0){l=be()._malloc(u*be().PTR_SIZE),r.push(l),d=be()._malloc(u*be().PTR_SIZE),r.push(d);for(let c=0;c<u;c++)be().setValue(l+c*be().PTR_SIZE,a[c][0],"*"),be().setValue(d+c*be().PTR_SIZE,a[c][1],"*")}let p;if(o!==void 0){let c=be()._malloc(be().PTR_SIZE);r.push(c),be().setValue(c,o[0],"*"),p=await be()._OrtAppendExecutionProviderV2(e,c,1,l,d,u)}else{let c=wt(s,r);p=await be()._OrtAppendExecutionProvider(e,c,l,d,u)}p!==0&&ve(`Can't append execution provider: ${s}.`)}},Rs=async e=>{let t=be(),r=0,i=[],n=e||{};Ms(n);try{let s=di(n.graphOptimizationLevel??"all"),a=As(n.executionMode??"sequential"),o=typeof n.logId=="string"?wt(n.logId,i):0,u=n.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let l=n.logVerbosityLevel??0;if(!Number.isInteger(l)||l<0||l>4)throw new Error(`log verbosity level is not valid: ${l}`);let d=typeof n.optimizedModelFilePath=="string"?wt(n.optimizedModelFilePath,i):0;if(r=t._OrtCreateSessionOptions(s,!!n.enableCpuMemArena,!!n.enableMemPattern,a,!!n.enableProfiling,0,o,u,l,d),r===0&&ve("Can't create session options."),n.executionProviders&&await Os(r,n,i),n.enableGraphCapture!==void 0){if(typeof n.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${n.enableGraphCapture}`);dr(r,"enableGraphCapture",n.enableGraphCapture.toString(),i)}if(n.freeDimensionOverrides)for(let[p,c]of Object.entries(n.freeDimensionOverrides)){if(typeof p!="string")throw new Error(`free dimension override name must be a string: ${p}`);if(typeof c!="number"||!Number.isInteger(c)||c<0)throw new Error(`free dimension override value must be a non-negative integer: ${c}`);let f=wt(p,i);t._OrtAddFreeDimensionOverride(r,f,c)!==0&&ve(`Can't set a free dimension override: ${p} - ${c}.`)}return n.extra!==void 0&&Mr(n.extra,"",new WeakSet,(p,c)=>{dr(r,p,c,i)}),[r,i]}catch(s){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&ve("Can't release session options."),i.forEach(a=>t._free(a)),s}}}),pr,Ht,cr,pi,ci,qi,Wi,Gi,ee=x(()=>{"use strict";pr=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Ht=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},cr=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((n,s)=>n*s,1);return r>0?Math.ceil(i*r):void 0},pi=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},ci=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},qi=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Wi=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Gi=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),hi,Vi=x(()=>{"use strict";Fr(),hi=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),i=r?parseInt(r,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let n=t.body.getReader(),s;try{s=new ArrayBuffer(i)}catch(o){if(o instanceof RangeError){let u=Math.ceil(i/65536);s=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let a=0;for(;;){let{done:o,value:u}=await n.read();if(o)break;let l=u.byteLength;new Uint8Array(s,a,l).set(u),a+=l}return new Uint8Array(s,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Bs,Ds,Ps,Ns,Hi,Us,ke,jt=x(()=>{"use strict";ee(),Bs=["V","I","W","E","F"],Ds=(e,t)=>{console.log(`[${Bs[e]},${new Date().toISOString()}]${t}`)},Hi=(e,t)=>{Ps=e,Ns=t},Us=(e,t)=>{let r=ci(e),i=ci(Ps);r>=i&&Ds(r,typeof t=="function"?t():t)},ke=(...e)=>{Ns&&Us(...e)}}),Ls,Or,C,fi,Fs,qs,Ws,le=x(()=>{"use strict";Ls=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Or=class{static calcShape(e,t,r=!1){let i=e.length,n=t.length;if(i===0)return t;if(n===0)return e;let s=Math.max(e.length,t.length),a=new Array(s);if(r){if(i<2||n<2)return;let o=Ls.calcMatMulShape([e[i-2],e[i-1]],[t[n-2],t[n-1]]);if(o===void 0)return;[a[s-2],a[s-1]]=o}for(let o=r?3:1;o<=s;o++){let u=i-o<0?1:e[i-o],l=n-o<0?1:t[n-o];if(u!==l&&u>1&&l>1)return;let d=Math.max(u,l);if(u&&l)a[s-o]=Math.max(u,l);else{if(d>1)return;a[s-o]=0}}return a}static isValidBroadcast(e,t){let r=e.length,i=t.length;if(r>i)return!1;for(let n=1;n<=r;n++)if(e[r-n]!==1&&e[r-n]!==t[i-n])return!1;return!0}},C=class Ai{static size(t){return Ai.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let i=t.length;if(i===0)return[];let n=new Array(i),s=i-1;for(;s>=0;){if(t[s]%r===0){n[s]=t[s]/r;break}if(r%t[s]!==0)throw new Error("cannot convert shape");n[s]=1,r/=t[s],s--}for(s--;s>=0;s--)n[s]=t[s];return n}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Ai.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Ai.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,i){let n=1;for(let s=r;s<i;s++){if(t[s]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");n*=Number(t[s])}return n}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let i=new Array(r);i[r-1]=1,i[r-2]=t[r-1];for(let n=r-3;n>=0;--n)i[n]=i[n+1]*t[n+1];return i}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(i=>this.normalizeAxis(i,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(i=>t[i]):t.slice().reverse()}static padShape(t,r){let i=t.length;return t.map((n,s)=>n+r[s]+r[s+i])}static areEqual(t,r){return t.length!==r.length?!1:t.every((i,n)=>i===r[n])}},fi=class nr{static adjustPoolAttributes(t,r,i,n,s,a){if(!t&&i.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=i.length?i.push(r[o+2]):i[o]=r[o+2];for(let o=0;o<i.length;o++)if(o<n.length){if(n[o]<0)throw new Error("strides should be greater than or equal to 1")}else n.push(1);for(let o=0;o<i.length;o++)if(o<s.length){if(s[o]<0)throw new Error("dilations should be greater than or equal to 1")}else s.push(1);for(let o=0;o<i.length*2;o++)if(o<a.length){if(a[o]<0)throw new Error("pad should be greater than or equal to 1")}else a.push(0);for(let o=0;o<i.length;o++){if(i[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(a[o]>=i[o]||a[o+i.length]>=i[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,i,n,s,a,o){if(o){if(s.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<t.length-2;u++)nr.adjustPadAndReturnShape(t[u+(a?1:2)],r[u],i[u],n[u],s,u,u+t.length-2,o)}}static computePoolOutputShape(t,r,i,n,s,a,o,u=0){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let l=[r[0],r[1]];return nr.computeShapeHelper(t,r,l,i,n,s,a,o,u),l}static computeConvOutputShape(t,r,i,n,s,a,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[t[0],r[0]];return nr.computeShapeHelper(!1,t,u,i,n,s,a,o),u}static computeShapeHelper(t,r,i,n,s,a,o,u,l=0){if(t)for(let d=0;d<r.length-2;d++)i.push(1);else for(let d=0;d<r.length-2;d++)i.push(nr.adjustPadAndReturnShape(r[d+2],n[d],s[d],a[d],o,d,d+r.length-2,u,l))}static computeOutputSize(t,r,i,n,s){let a=Math.floor(t/r)+1;return s===1&&(a=Math.ceil(t/r)+1,(a-1)*r>=i+n&&(a-=1)),a}static adjustPadAndReturnShape(t,r,i,n,s,a,o,u,l=0){let d=i*(n-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return s[a]=0,s[o]=0,nr.computeOutputSize(t-d,r,t,0,l);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let p=(Math.floor((t+r-1)/r)-1)*r+n-t;return s[a]=Math.floor(u==="SAME_LOWER"?(p+1)/2:p/2),s[o]=p-s[a],nr.computeOutputSize(t+s[a]+s[o]-d,r,t,s[a],l)}default:throw new Error("Unsupported AutoPad type")}else return nr.computeOutputSize(t+s[a]+s[o]-d,r,t,s[a],l)}},Fs=class{static getShapeOfGemmResult(e,t,r,i,n){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let s,a,o;t?(s=e[1],a=e[0]):(s=e[0],a=e[1]);let u=-1;if(i?(o=r[0],u=1):(o=r[1],u=0),r[u]!==a)throw new Error("dimension mismatch");if(s<=0||o<=0||a<=0)throw new Error("invalid shape specified");if(n&&!Or.isValidBroadcast(n,[s,o]))throw new Error("gemm: invalid bias shape for broadcast");return[s,o,a]}},qs=-34028234663852886e22,Ws=34028234663852886e22}),ji,Gs=x(()=>{"use strict";ee(),ji=(e,t)=>new(pi(t))(e)}),Ki,Vs,Qi,Hs,Xi,js,Zi,Yi,Ji,Ks,Qs,sh=x(()=>{"use strict";ee(),jt(),Ki=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Vs=(e,t)=>{if(t==="int32")return e;let r=Ki.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let i=r/8;if(e.byteLength%i!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${i}.`);let n=e.byteLength/i,s=new(pi(t))(e.buffer,e.byteOffset,n);switch(t){case"int64":case"uint64":{let a=new Int32Array(n);for(let o=0;o<n;o++){let u=s[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");a[o]=Number(u)}return new Uint8Array(a.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&s.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let a=Int32Array.from(s,Number);return new Uint8Array(a.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Qi=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,i=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let n=BigInt64Array.from(i,BigInt);return new Uint8Array(n.buffer)}case"uint64":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let n=BigUint64Array.from(i,BigInt);return new Uint8Array(n.buffer)}case"int8":{if(i.some(s=>s<-128||s>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let n=Int8Array.from(i,Number);return new Uint8Array(n.buffer)}case"uint8":{if(i.some(n=>n<0||n>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(i,Number)}case"uint32":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let n=Uint32Array.from(i,Number);return new Uint8Array(n.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Hs=1,Xi=()=>Hs++,js=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Zi=(e,t)=>{let r=Ki.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((i,n)=>i*n)*r/8):0},Yi=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:i,dataType:n,shape:s,fallbackDataType:a}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=i,this.dataType=n,this.tensorShape=s,this.fallbackDataType=a}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Zi(this.dataType,this.tensorShape)}destroy(){ke("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Qi(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((i,n)=>i===r[n])}setIsDataConverted(e){this.isDataConverted=e}},Ji=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,i){let n=this.tensorManager.getMLContext(e),s=this.tensorManager.getMLOpSupportLimits(e),a;if(!s?.input.dataTypes.includes(t)){if(a=js.get(t),!a||!s?.input.dataTypes.includes(a))throw new Error(`WebNN backend does not support data type: ${t}`);ke("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${a}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(n,t,r))return this.wrapper.tensor;if(i){if(this.wrapper.byteLength!==Zi(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,a),i&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Vs(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else ke("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Qi(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Ks=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=Xi();return this.tensorTrackersById.set(e,new Ji(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,i,n){ke("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${i}, copyOld: ${n}}`);let s=this.tensorTrackersById.get(t);if(!s)throw new Error("Tensor not found.");return s.ensureTensor(e,r,i,n)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){ke("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,i){let n=this.getMLContext(e),s=Xi(),a=new Yi({sessionId:e,context:n,tensor:t,dataType:r,shape:i});return this.tensorTrackersById.set(s,new Ji(this,a)),this.externalTensors.add(a),s}async getCachedTensor(e,t,r,i,n,s,a){let o=this.getMLContext(e);for(let[l,d]of this.freeTensors.entries())if(d.canReuseTensor(o,t,r)){ke("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${a?`fallbackDataType: ${a},`:""} shape: ${r}`);let p=this.freeTensors.splice(l,1)[0];return p.sessionId=e,p}ke("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${a?`fallbackDataType: ${a},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:a??t,shape:r,dimensions:r,usage:i,writable:n,readable:s});return new Yi({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:a})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Qs=(...e)=>new Ks(...e)}),Hr,Xs,Zs,ah=x(()=>{"use strict";ee(),yt(),Gs(),sh(),jt(),Hr=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Xs=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),i=Object.keys(t).sort();return r.length===i.length&&r.every((n,s)=>n===i[s]&&e[n]===t[n])},Zs=class{constructor(e){this.tensorManager=Qs(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Hi(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ke("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ke("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)ke("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(i=>i.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:i}),i}}else if(e===void 0){let r=this.mlContextCache.findIndex(i=>i.options===void 0&&i.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:i}),i}}let t=this.mlContextCache.findIndex(r=>Xs(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let i=this.mlContextCache.findIndex(n=>n.mlContext===t);i!==-1&&this.mlContextCache.splice(i,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ke("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,i,n){let s=Hr.get(r);if(!s)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,s,i,n)}async createTemporaryTensor(e,t,r){ke("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let i=Hr.get(t);if(!i)throw new Error(`Unsupported ONNX data type: ${t}`);let n=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,n,i,r,!1);let s=this.temporarySessionTensorIds.get(e);return s?s.push(n):this.temporarySessionTensorIds.set(e,[n]),n}uploadTensor(e,t){if(!be().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ke("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return ji(r,t)}}registerMLTensor(e,t,r,i){let n=Hr.get(r);if(!n)throw new Error(`Unsupported ONNX data type: ${r}`);let s=this.tensorManager.registerTensor(e,t,n,i);return ke("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${n}, dimensions: ${i}} -> {tensorId: ${s}}`),s}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let i=Hr.get(pr(t)),n=this.mlOpSupportLimitsBySessionId.get(e);return typeof i>"u"?!1:r?!!n?.input.dataTypes.includes(i):!!n?.output.dataTypes.includes(i)}flush(){}}}),en=x(()=>{"use strict"}),tn,mi,gi,Ys,Js,rn,nn,ea,ta,oh=x(()=>{"use strict";jt(),en(),tn=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),mi=[],gi=e=>Math.ceil(Number(e)/16)*16,Ys=e=>{for(let t=0;t<mi.length;t++){let r=mi[t];if(e<=r)return r}return Math.ceil(e/16)*16},Js=1,rn=()=>Js++,nn=async(e,t,r,i)=>{let n=gi(r),s=e.device.createBuffer({size:n,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let a=e.getCommandEncoder();e.endComputePass(),a.copyBufferToBuffer(t,0,s,0,n),e.flush(),await s.mapAsync(GPUMapMode.READ);let o=s.getMappedRange();if(i){let u=i();return u.set(new Uint8Array(o,0,r)),u}else return new Uint8Array(o.slice(0,r))}finally{s.destroy()}},ea=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of tn)mi.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,i=t.byteOffset,n=t.byteLength,s=gi(n),a=this.storageCache.get(e);if(!a)throw new Error("gpu data for uploading does not exist");if(Number(a.originalSize)!==n)throw new Error(`inconsistent data size. gpu data size=${a.originalSize}, data size=${n}`);if(s===n&&i%4===0)this.backend.device.queue.writeBuffer(a.gpuData.buffer,0,r,i,n);else{let o=new Uint8Array(s);o.set(t),this.backend.device.queue.writeBuffer(a.gpuData.buffer,0,o,0,s)}ke("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let i=this.storageCache.get(t);if(!i)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==i.originalSize)throw new Error("inconsistent source and destination gpu data size");let n=gi(r.originalSize),s=this.backend.getCommandEncoder();this.backend.endComputePass(),s.copyBufferToBuffer(r.gpuData.buffer,0,i.gpuData.buffer,0,n)}registerExternalBuffer(e,t,r){let i;if(r){if(i=r[0],e===r[1])return ke("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`),i;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else i=rn();return this.storageCache.set(i,{gpuData:{id:i,type:0,buffer:e},originalSize:t}),ke("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`),i}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ke("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=Ys(e),i,n=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,s=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(n||s){let o=(n?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?i=o.pop():i=this.backend.device.createBuffer({size:r,usage:t}):i=this.backend.device.createBuffer({size:r,usage:t})}else i=this.backend.device.createBuffer({size:r,usage:t});let a={id:rn(),type:0,buffer:i};return this.storageCache.set(a.id,{gpuData:a,originalSize:Number(e)}),ke("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${a.id}`),a}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ke("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await nn(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=tn.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ke("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},ta=(...e)=>new ea(...e)}),ra,Ee,Le=x(()=>{"use strict";ra=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Ee=e=>new ra(e)}),Rr,_i,Ze,Ye,Z,Fe,sn,Br,Jt,X,jr,M,G,ia,an,na,sa,pe=x(()=>{"use strict";ee(),le(),Rr=64,_i=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Ze=(e,t=1)=>{let r=_i(e,t);return typeof r=="string"?r:r[0]},Ye=(e,t=1)=>{let r=_i(e,t);return typeof r=="string"?r:r[1]},Z=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:C.computeStrides(r)})}),t},Fe=e=>e%4===0?4:e%2===0?2:1,sn=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,Br=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,Jt=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,X=(e,t,r,i)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?i==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:i==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,jr=(e,t,r,i,n)=>{let s=typeof r=="number",a=s?r:r.length,o=[...new Array(a).keys()],u=a<2?"u32":a<=4?`vec${a}<u32>`:`array<u32, ${a}>`,l=_i(t,n),d=typeof l=="string"?l:l[1],p=typeof l=="string"?l:l[0],c={indices:u,value:d,storage:p,tensor:t},f=U=>typeof U=="string"?U:`${U}u`,h={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},_=s?"uniforms.":"",w=`${_}${e}_shape`,g=`${_}${e}_strides`,m="";for(let U=0;U<a-1;U++)m+=`
    let dim${U} = current / ${X(g,U,a)};
    let rest${U} = current % ${X(g,U,a)};
    indices[${U}] = dim${U};
    current = rest${U};
    `;m+=`indices[${a-1}] = current;`;let $=a<2?"":`
  fn o2i_${e}(offset: u32) -> ${c.indices} {
    var indices: ${c.indices};
    var current = offset;
    ${m}
    return indices;
  }`,b=U=>(h.offsetToIndices=!0,a<2?U:`o2i_${e}(${U})`),k=[];if(a>=2)for(let U=a-1;U>=0;U--)k.push(`${X(g,U,a)} * (indices[${U}])`);let T=a<2?"":`
  fn i2o_${e}(indices: ${c.indices}) -> u32 {
    return ${k.join("+")};
  }`,E=U=>(h.indicesToOffset=!0,a<2?U:`i2o_${e}(${U})`),A=(...U)=>a===0?"0u":`${c.indices}(${U.map(f).join(",")})`,P=(U,H)=>a<2?`${U}`:`${X(U,H,a)}`,q=(U,H,V)=>a<2?`${U}=${V};`:`${X(U,H,a)}=${V};`,fe={},re=(U,H)=>{h.broadcastedIndicesToOffset=!0;let V=`${H.name}broadcastedIndicesTo${e}Offset`;if(V in fe)return`${V}(${U})`;let Q=[];for(let Qe=a-1;Qe>=0;Qe--){let ir=H.indicesGet("outputIndices",Qe+H.rank-a);Q.push(`${P(g,Qe)} * (${ir} % ${P(w,Qe)})`)}return fe[V]=`fn ${V}(outputIndices: ${H.type.indices}) -> u32 {
             return ${Q.length>0?Q.join("+"):"0u"};
           }`,`${V}(${U})`},ne=(U,H)=>(()=>{if(c.storage===c.value)return`${e}[${U}]=${H};`;if(c.storage==="vec2<u32>"&&c.value==="i32")return`${e}[${U}]=vec2<u32>(u32(${H}), select(0u, 0xFFFFFFFFu, ${H} < 0));`;if(c.storage==="vec2<u32>"&&c.value==="u32")return`${e}[${U}]=vec2<u32>(u32(${H}), 0u);`;if(c.storage==="u32"&&c.value==="vec4<bool>")return`${e}[${U}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${H}));`;throw new Error(`not supported combination of storage type ${c.storage} and value type ${c.value} yet`)})(),se=U=>(()=>{if(c.storage===c.value)return`${e}[${U}]`;if(c.storage==="vec2<u32>"&&c.value==="i32")return`i32(${e}[${U}].x)`;if(c.storage==="vec2<u32>"&&c.value==="u32")return`u32(${e}[${U}].x)`;if(c.storage==="u32"&&c.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${U}] & 0xFFu), bool(${e}[${U}] & 0xFF00u), bool(${e}[${U}] & 0xFF0000u), bool(${e}[${U}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${c.storage} and value type ${c.value} yet`)})(),ue=a<2?"":`
  fn get_${e}ByIndices(indices: ${c.indices}) -> ${d} {
    return ${se(`i2o_${e}(indices)`)};
  }`,ie=a<2?"":(()=>{let U=o.map(V=>`d${V}: u32`).join(", "),H=o.map(V=>`d${V}`).join(", ");return`
  fn get_${e}(${U}) -> ${d} {
    return get_${e}ByIndices(${A(H)});
  }`})(),L=(...U)=>{if(U.length!==a)throw new Error(`indices length must be ${a}`);let H=U.map(f).join(",");return a===0?se("0u"):a===1?se(H[0]):(h.get=!0,h.getByIndices=!0,h.indicesToOffset=!0,`get_${e}(${H})`)},Ae=U=>a<2?se(U):(h.getByIndices=!0,h.indicesToOffset=!0,`get_${e}ByIndices(${U})`),me=a<2?"":`
  fn set_${e}ByIndices(indices: ${c.indices}, value: ${d}) {
    ${ne(`i2o_${e}(indices)`,"value")}
  }`,ce=a<2?"":(()=>{let U=o.map(V=>`d${V}: u32`).join(", "),H=o.map(V=>`d${V}`).join(", ");return`
  fn set_${e}(${U}, value: ${d}) {
    set_${e}ByIndices(${A(H)}, value);
  }`})();return{impl:()=>{let U=[],H=!1;return h.offsetToIndices&&(U.push($),H=!0),h.indicesToOffset&&(U.push(T),H=!0),h.broadcastedIndicesToOffset&&(Object.values(fe).forEach(V=>U.push(V)),H=!0),h.set&&(U.push(ce),H=!0),h.setByIndices&&(U.push(me),H=!0),h.get&&(U.push(ie),H=!0),h.getByIndices&&(U.push(ue),H=!0),!s&&H&&U.unshift(`const ${w} = ${c.indices}(${r.join(",")});`,`const ${g} = ${c.indices}(${C.computeStrides(r).join(",")});`),U.join(`
`)},type:c,offsetToIndices:b,indicesToOffset:E,broadcastedIndicesToOffset:re,indices:A,indicesGet:P,indicesSet:q,set:(...U)=>{if(U.length!==a+1)throw new Error(`indices length must be ${a}`);let H=U[a];if(typeof H!="string")throw new Error("value must be string");let V=U.slice(0,a).map(f).join(",");return a===0?ne("0u",H):a===1?ne(V[0],H):(h.set=!0,h.setByIndices=!0,h.indicesToOffset=!0,`set_${e}(${V}, ${H})`)},setByOffset:ne,setByIndices:(U,H)=>a<2?ne(U,H):(h.setByIndices=!0,h.indicesToOffset=!0,`set_${e}ByIndices(${U}, ${H});`),get:L,getByOffset:se,getByIndices:Ae,usage:i,name:e,strides:g,shape:w,rank:a}},M=(e,t,r,i=1)=>jr(e,t,r,"input",i),G=(e,t,r,i=1)=>jr(e,t,r,"output",i),ia=(e,t,r)=>jr(e,t,r,"atomicOutput",1),an=(e,t,r,i=1)=>jr(e,t,r,"internal",i),na=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Rr){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],i=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||i>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*i>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let n=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,s=n?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,a=n?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*i}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${i})
  fn main(${s}) {
    ${a}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",i=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${i}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:i}of this.uniforms)if(i&&i>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(i/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(i/4)}>`);else{let n=i==null||i===1?r:`vec${i}<${r}>`;e.push(`${t}:${n}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},sa=(e,t)=>new na(e,t)}),aa,on,oa,ua,la,da,$t,pa,ca,er=x(()=>{"use strict";ee(),le(),Le(),pe(),aa=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},on=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),oa=(e,t)=>C.sortBasedOnPerm(e,on(e.length,t)),ua=(e,t,r,i)=>{let n=`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let s=0;s<t;++s)n+=`a[${e[s]}]=i[${s}];`;return n+="return a;}"},la=(e,t)=>{let r=[],i=[];for(let n=0;n<e.length;++n)e[n]!==1&&r.push(e[n]),e[t[n]]!==1&&i.push(t[n]);return{newShape:r,newPerm:i}},da=(e,t)=>{let r=0;for(let i=0;i<e.length;++i)if(t[e[i]]!==1){if(e[i]<r)return!1;r=e[i]}return!0},$t=(e,t)=>{let r=e.dataType,i=e.dims.length,n=on(i,t),s=oa(e.dims,n),a=e.dims,o=s,u=i<2||da(n,e.dims),l;if(u)return l=h=>{let _=M("input",r,a,4),w=G("output",r,o,4);return`
  ${h.registerUniform("output_size","u32").declareVariables(_,w)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let h=C.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64/4)},programUniforms:[{type:12,data:Math.ceil(h/4)}]}},getShaderSource:l};let{newShape:d,newPerm:p}=la(e.dims,n),c=C.areEqual(p,[2,3,1]),f=C.areEqual(p,[3,1,2]);if(d.length===2||c||f){a=c?[d[0],d[1]*d[2]]:f?[d[0]*d[1],d[2]]:d,o=[a[1],a[0]];let h=16;return l=_=>{let w=M("a",r,a.length),g=G("output",r,o.length);return`
  ${_.registerUniform("output_size","u32").declareVariables(w,g)}
  var<workgroup> tile : array<array<${g.type.value}, ${h+1}>, ${h}>;
  ${_.mainStart([h,h,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${h} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${h}u + local_id.x;
    let input_row = workgroup_id_x * ${h}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${w.getByIndices(`${w.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${h}u + local_id.x;
    let output_row = workgroup_id_y * ${h}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${g.setByIndices(`${g.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let _=C.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/h),y:Math.ceil(o[0]/h)},programUniforms:[{type:12,data:_},...Z(a,o)]}},getShaderSource:l}}return l=h=>{let _=M("a",r,a.length),w=G("output",r,o.length);return`
  ${h.registerUniform("output_size","u32").declareVariables(_,w)}

  ${ua(n,i,_,w)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${w.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${w.setByOffset("global_idx",_.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let h=C.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},...Z(a,o)]}},getShaderSource:l}},pa=(e,t)=>{aa(e.inputs,t.perm),e.compute($t(e.inputs[0],t.perm))},ca=e=>Ee({perm:e.perm})}),ha,fa,ma,ga,_a,ya,wa,$a,ba,va,It,xa,ka,Sa,Ta,Ia,Ea,za,Ca,Aa,Ma,uh=x(()=>{"use strict";ee(),le(),pe(),ln(),er(),ha={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},fa={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},ma={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},ga={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},_a=(e,t)=>{let r=[];for(let i=t-e;i<t;++i)r.push(i);return r},ya=(e,t)=>{let r=[],i=e.length;for(let s=0;s<i;s++)t.indexOf(s)===-1&&r.push(e[s]);let n=t.map(s=>e[s]);return[r,n]},wa=(e,t)=>{let r=e.length+t.length,i=[],n=0;for(let s=0;s<r;s++)t.indexOf(s)===-1?i.push(e[n++]):i.push(1);return i},$a=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},ba=(e,t)=>{let r=[];if(!$a(e,t)){for(let i=0;i<t;++i)e.indexOf(i)===-1&&r.push(i);e.forEach(i=>r.push(i))}return r},va=(e,t,r,i,n,s,a)=>{let o=r[0].dims,u=C.size(s),l=C.size(a),d=M("_A",r[0].dataType,o),p=G("output",n,s),c=64;u===1&&(c=256);let f=`
          var<workgroup> aBestValues : array<f32, ${c}>;
       `,h=_=>`
        ${_.registerUniform("reduceSize","u32").declareVariables(d,p)}
        ${f}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${_.mainStart(c)}

          let outputIndex = global_idx / ${c};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${ma[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${c}) {
           let candidate = f32(${d.getByOffset("offset + k")});
           bestValue = ${ha[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${c}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${fa[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${p.setByOffset("outputIndex",`${i==="mean"?`${p.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${p.type.storage}(${ga[i]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${c}`,inputDependencies:["type"]},getShaderSource:h,getRunData:()=>({outputs:[{dims:s,dataType:n}],dispatchGroup:{x:u},programUniforms:[{type:12,data:l}]})}},It=(e,t,r,i)=>{let n=e.inputs.length===1?r:un(e.inputs,r),s=n.axes;s.length===0&&!n.noopWithEmptyAxes&&(s=e.inputs[0].dims.map((f,h)=>h));let a=C.normalizeAxes(s,e.inputs[0].dims.length),o=a,u=e.inputs[0],l=ba(o,e.inputs[0].dims.length);l.length>0&&(u=e.compute($t(e.inputs[0],l),{inputs:[0],outputs:[-1]})[0],o=_a(o.length,u.dims.length));let[d,p]=ya(u.dims,o),c=d;n.keepDims&&(c=wa(d,a)),e.compute(va(t,n.cacheKey,[u],i,e.inputs[0].dataType,c,p),{inputs:[u]})},xa=(e,t)=>{It(e,"ReduceMeanShared",t,"mean")},ka=(e,t)=>{It(e,"ReduceL1Shared",t,"l1")},Sa=(e,t)=>{It(e,"ReduceL2Shared",t,"l2")},Ta=(e,t)=>{It(e,"ReduceLogSumExpShared",t,"logSumExp")},Ia=(e,t)=>{It(e,"ReduceMaxShared",t,"max")},Ea=(e,t)=>{It(e,"ReduceMinShared",t,"min")},za=(e,t)=>{It(e,"ReduceProdShared",t,"prod")},Ca=(e,t)=>{It(e,"ReduceSumShared",t,"sum")},Aa=(e,t)=>{It(e,"ReduceSumSquareShared",t,"sumSquare")},Ma=(e,t)=>{It(e,"ReduceLogSumShared",t,"logSum")}}),Et,Oa,yi,un,zt,Ra,Ba,Da,Pa,Na,Ua,La,Fa,qa,Wa,Ct,Ga,Va,Ha,ja,Ka,Qa,Xa,Za,Ya,Ja,ln=x(()=>{"use strict";ee(),le(),Le(),pe(),uh(),Et=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Oa=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],yi=(e,t,r,i,n,s,a=!1,o=!1)=>{let u=[],l=r[0].dims,d=l.length,p=C.normalizeAxes(n,d),c=!o&&p.length===0;l.forEach((_,w)=>{c||p.indexOf(w)>=0?a&&u.push(1):u.push(_)});let f=u.length,h=C.size(u);return{name:e,shaderCache:t,getShaderSource:_=>{let w=[],g=M("_A",r[0].dataType,d),m=G("output",s,f),$=i(g,m,p),b=$[2];for(let k=0,T=0;k<d;k++)c||p.indexOf(k)>=0?(a&&T++,b=`for(var j${k}: u32 = 0; j${k} < ${l[k]}; j${k}++) {
                  ${$[2].includes("last_index")?`let last_index = j${k};`:""}
                  ${g.indicesSet("input_indices",k,`j${k}`)}
                  ${b}
                }`):(w.push(`${g.indicesSet("input_indices",k,m.indicesGet("output_indices",T))};`),T++);return`

        ${_.registerUniform("output_size","u32").declareVariables(g,m)}

        ${_.mainStart()}
          ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${g.type.indices};
          let output_indices = ${m.offsetToIndices("global_idx")};

          ${w.join(`
`)}
          ${$[0]}       // init ops for reduce max/min
          ${$[1]}
          ${b}
          ${$[3]}
          ${$.length===4?m.setByOffset("global_idx","value"):$.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:u,dataType:s}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},...Z(l,u)]})}},un=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),Ee({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},zt=(e,t,r,i)=>{let n=e.inputs,s=n.length===1?r:un(n,r);e.compute(yi(t,{hint:s.cacheKey,inputDependencies:["rank"]},[n[0]],s.noopWithEmptyAxes&&s.axes.length===0?Oa:i,s.axes,n[0].dataType,s.keepDims,s.noopWithEmptyAxes),{inputs:[0]})},Ra=(e,t)=>{Et(e.inputs),zt(e,"ReduceLogSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},Ba=(e,t)=>{Et(e.inputs),zt(e,"ReduceL1",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},Da=(e,t)=>{Et(e.inputs),zt(e,"ReduceL2",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Pa=(e,t)=>{Et(e.inputs),zt(e,"ReduceLogSumExp",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},Na=(e,t)=>{Et(e.inputs),zt(e,"ReduceMax",t,(r,i,n)=>{let s=[];for(let a=0;a<r.rank;a++)(n.indexOf(a)>=0||n.length===0)&&s.push(r.indicesSet("input_indices",a,0));return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},Ua=(e,t)=>{Et(e.inputs),zt(e,"ReduceMean",t,(r,i,n)=>{let s=1;for(let a=0;a<r.rank;a++)(n.indexOf(a)>=0||n.length===0)&&(s*=e.inputs[0].dims[a]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${i.type.value}(sum / ${s});`]})},La=(e,t)=>{Et(e.inputs),zt(e,"ReduceMin",t,(r,i,n)=>{let s=[];for(let a=0;a<r.rank;a++)(n.indexOf(a)>=0||n.length===0)&&s.push(`input_indices[${a}] = 0;`);return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},Fa=(e,t)=>{Et(e.inputs),zt(e,"ReduceProd",t,(r,i)=>[`var value = ${i.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},qa=(e,t)=>{Et(e.inputs),zt(e,"ReduceSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},Wa=(e,t)=>{Et(e.inputs),zt(e,"ReduceSumSquare",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Ct=(e,t,r)=>{if(t.length===0)return r;let i=1,n=1;for(let s=0;s<t.length;s++)t.indexOf(s)===-1?i*=e[s]:n*=e[s];return n<32&&i>1024},Ga=(e,t)=>{Ct(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ua(e,t):xa(e,t)},Va=(e,t)=>{Ct(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ba(e,t):ka(e,t)},Ha=(e,t)=>{Ct(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Da(e,t):Sa(e,t)},ja=(e,t)=>{Ct(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Pa(e,t):Ta(e,t)},Ka=(e,t)=>{Ct(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Na(e,t):Ia(e,t)},Qa=(e,t)=>{Ct(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?La(e,t):Ea(e,t)},Xa=(e,t)=>{Ct(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Fa(e,t):za(e,t)},Za=(e,t)=>{Ct(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?qa(e,t):Ca(e,t)},Ya=(e,t)=>{Ct(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Wa(e,t):Aa(e,t)},Ja=(e,t)=>{Ct(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ra(e,t):Ma(e,t)}}),dn,eo,to,pn,lh=x(()=>{"use strict";ee(),Le(),ln(),dn=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},eo=(e,t)=>{dn(e.inputs);let r=(i,n,s)=>{let a=[];for(let o=0;o<i.rank;o++)(s.indexOf(o)>=0||s.length===0)&&a.push(`input_indices[${o}] = 0;`);return[`${a.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(yi("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},to=(e,t)=>{dn(e.inputs);let r=(i,n,s)=>{let a=[];for(let o=0;o<i.rank;o++)(s.indexOf(o)>=0||s.length===0)&&a.push(`input_indices[${o}] = 0;`);return[`${a.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(yi("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},pn=e=>Ee(e)}),ro,wi,io,no,so,Kr,ao,oo,cn=x(()=>{"use strict";ee(),le(),en(),pe(),ro=(e,t)=>{let r=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5];if(a&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=r.dims[0],l=r.dims[1],d=r.dims[2];if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(i.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(i.dims[0]!==d)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(n.dims[0]!==i.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let p=n.dims[0]/3,c=p,f=c;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let $ of t.qkvHiddenSizes)if($%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");p=t.qkvHiddenSizes[0],c=t.qkvHiddenSizes[1],f=t.qkvHiddenSizes[2]}let h=l;if(p!==c)throw new Error("qkv_hidden_sizes first element should be same as the second");if(n.dims[0]!==p+c+f)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let _=0;if(a){if(c!==f)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(a.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(a.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(a.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(a.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(a.dims[4]!==c/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(_=a.dims[3])}let w=h+_,g=-1,m=0;if(s)throw new Error("Mask not supported");if(a)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==t.numHeads||o.dims[2]!==l||o.dims[3]!==w)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:l,pastSequenceLength:_,kvSequenceLength:h,totalSequenceLength:w,maxSequenceLength:g,inputHiddenSize:d,hiddenSize:p,vHiddenSize:f,headSize:Math.floor(p/t.numHeads),vHeadSize:Math.floor(f/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:m,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},wi=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,io=(e,t,r,i,n,s,a,o)=>{let u=Fe(a?1:s),l=64,d=s/u;d<l&&(l=32);let p=Math.ceil(s/u/l),c=[{type:12,data:t},{type:12,data:r},{type:12,data:i},{type:12,data:n},{type:12,data:d},{type:12,data:p}],f=Ze(e.dataType,u),h=Ye(1,u),_=["type"];a&&_.push("type"),o&&_.push("type");let w=g=>{let m=G("x",e.dataType,e.dims,u),$=[m],b=a?M("seq_lens",a.dataType,a.dims):void 0;b&&$.push(b);let k=o?M("total_sequence_length_input",o.dataType,o.dims):void 0;k&&$.push(k);let T=Ye(e.dataType),E=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${l}>;
  var<workgroup> thread_sum: array<f32, ${l}>;
  ${g.registerUniforms(E).declareVariables(...$)}
  ${g.mainStart([l,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${wi(b,k,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${l}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${a?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${h}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${h}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(u){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${l}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${h}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${h}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(u){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${l}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${m.type.value}(${T}(1.0) / ${T}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${h}(x[offset + i]);
        x[offset + i] = ${m.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${a?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${m.type.value}(${T}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${l};${f};${u}`,inputDependencies:_},getShaderSource:w,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:n,z:t*r},programUniforms:c})}},no=(e,t,r,i,n,s,a,o,u)=>{let l=a+s.kvSequenceLength,d=[s.batchSize,s.numHeads,s.sequenceLength,l],p=e>1&&i,c=s.kvNumHeads?s.kvNumHeads:s.numHeads,f=p?[s.batchSize,c,l,s.headSize]:void 0,h=s.nReps?s.nReps:1,_=s.scale===0?1/Math.sqrt(s.headSize):s.scale,w=Fe(s.headSize),g=s.headSize/w,m=12,$={x:Math.ceil(l/m),y:Math.ceil(s.sequenceLength/m),z:s.batchSize*s.numHeads},b=[{type:12,data:s.sequenceLength},{type:12,data:g},{type:12,data:l},{type:12,data:s.numHeads},{type:12,data:s.headSize},{type:1,data:_},{type:12,data:a},{type:12,data:s.kvSequenceLength},{type:12,data:h}],k=p&&i&&C.size(i.dims)>0,T=["type","type"];k&&T.push("type"),n&&T.push("type"),o&&T.push("type"),u&&T.push("type");let E=[{dims:d,dataType:t.dataType,gpuDataType:0}];p&&E.push({dims:f,dataType:t.dataType,gpuDataType:0});let A=P=>{let q=M("q",t.dataType,t.dims,w),fe=M("key",r.dataType,r.dims,w),re=[q,fe];if(k){let me=M("past_key",i.dataType,i.dims,w);re.push(me)}n&&re.push(M("attention_bias",n.dataType,n.dims));let ne=o?M("seq_lens",o.dataType,o.dims):void 0;ne&&re.push(ne);let se=u?M("total_sequence_length_input",u.dataType,u.dims):void 0;se&&re.push(se);let ue=G("output",t.dataType,d),ie=[ue];p&&ie.push(G("present_key",t.dataType,f,w));let L=Ye(1,w),Ae=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${m}u;

  var<workgroup> tileQ: array<${q.type.storage}, ${m*m}>;
  var<workgroup> tileK: array<${q.type.storage}, ${m*m}>;
  ${P.registerUniforms(Ae).declareVariables(...re,...ie)}
  ${P.mainStart([m,m,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${h===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${h===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${wi(ne,se,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${k&&p?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${p?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${L}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${k&&p?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${p?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${L}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(w){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${w}`)}})()};
        output[outputIdx] = ${ue.type.value} (sum * uniforms.alpha) + ${n?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${w};${n!==void 0};${i!==void 0};${e}`,inputDependencies:T},getRunData:()=>({outputs:E,dispatchGroup:$,programUniforms:b}),getShaderSource:A}},so=(e,t,r,i,n,s,a=void 0,o=void 0)=>{let u=s+n.kvSequenceLength,l=n.nReps?n.nReps:1,d=n.vHiddenSize*l,p=e>1&&i,c=n.kvNumHeads?n.kvNumHeads:n.numHeads,f=p?[n.batchSize,c,u,n.headSize]:void 0,h=[n.batchSize,n.sequenceLength,d],_=12,w={x:Math.ceil(n.vHeadSize/_),y:Math.ceil(n.sequenceLength/_),z:n.batchSize*n.numHeads},g=[{type:12,data:n.sequenceLength},{type:12,data:u},{type:12,data:n.vHeadSize},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:12,data:d},{type:12,data:s},{type:12,data:n.kvSequenceLength},{type:12,data:l}],m=p&&i&&C.size(i.dims)>0,$=["type","type"];m&&$.push("type"),a&&$.push("type"),o&&$.push("type");let b=[{dims:h,dataType:t.dataType,gpuDataType:0}];p&&b.push({dims:f,dataType:t.dataType,gpuDataType:0});let k=T=>{let E=M("probs",t.dataType,t.dims),A=M("v",r.dataType,r.dims),P=[E,A];m&&P.push(M("past_value",i.dataType,i.dims));let q=a?M("seq_lens",a.dataType,a.dims):void 0;a&&P.push(q);let fe=o?M("total_sequence_length_input",o.dataType,o.dims):void 0;o&&P.push(fe);let re=[G("output",t.dataType,h)];p&&re.push(G("present_value",t.dataType,f));let ne=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${_}u;
  var<workgroup> tileQ: array<${E.type.value}, ${_*_}>;
  var<workgroup> tileV: array<${E.type.value}, ${_*_}>;
  ${T.registerUniforms(ne).declareVariables(...P,...re)}
  ${T.mainStart([_,_,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${l===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${l===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${wi(q,fe,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${m&&p?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${p?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${E.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${m&&p?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${p?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${i!==void 0};${e}`,inputDependencies:$},getRunData:()=>({outputs:b,dispatchGroup:w,programUniforms:g}),getShaderSource:k}},Kr=(e,t,r,i,n,s,a,o,u,l,d=void 0,p=void 0)=>{let c=Math.min(e.outputCount,1+(a?1:0)+(o?1:0)),f=c>1?a:void 0,h=c>1?o:void 0,_=c>1?l.pastSequenceLength:0,w=_+l.kvSequenceLength,g=u&&C.size(u.dims)>0?u:void 0,m=[t,r];f&&C.size(f.dims)>0&&m.push(f),g&&m.push(g),d&&m.push(d),p&&m.push(p);let $=e.compute(no(c,t,r,f,g,l,_,d,p),{inputs:m,outputs:c>1?[-1,1]:[-1]})[0];e.compute(io($,l.batchSize,l.numHeads,_,l.sequenceLength,w,d,p),{inputs:d&&p?[$,d,p]:[$],outputs:[]});let b=[$,i];h&&C.size(h.dims)>0&&b.push(h),d&&b.push(d),p&&b.push(p),e.compute(so(c,$,i,h,l,_,d,p),{inputs:b,outputs:c>1?[0,2]:[0]})},ao=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],i=t.sequenceLength,n=t.inputHiddenSize,s=t.headSize,a=12,o={x:Math.ceil(t.headSize/a),y:Math.ceil(t.sequenceLength/a),z:t.batchSize*t.numHeads},u=[e.inputs[0],e.inputs[1],e.inputs[2]],l=[{type:12,data:i},{type:12,data:n},{type:12,data:s},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],d=p=>{let c=G("output_q",u[0].dataType,r),f=G("output_k",u[0].dataType,r),h=G("output_v",u[0].dataType,r),_=M("input",u[0].dataType,u[0].dims),w=M("weight",u[1].dataType,u[1].dims),g=M("bias",u[2].dataType,u[2].dims),m=_.type.storage,$=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${a}u;
  var<workgroup> tileInput: array<${m}, ${a*a}>;
  var<workgroup> tileWeightQ: array<${m}, ${a*a}>;
  var<workgroup> tileWeightK: array<${m}, ${a*a}>;
  var<workgroup> tileWeightV: array<${m}, ${a*a}>;
  ${p.registerUniforms($).declareVariables(_,w,g,c,f,h)}
  ${p.mainStart([a,a,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${m}(0);
    var valueK = ${m}(0);
    var valueV = ${m}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:l}),getShaderSource:d},{inputs:u,outputs:[-1,-1,-1]})},oo=(e,t)=>{let r=ro(e.inputs,t),[i,n,s]=ao(e,r);return Kr(e,i,n,s,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),uo,lo,po,co,dh=x(()=>{"use strict";ct(),ee(),le(),Le(),pe(),uo=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(i,n,s)=>{let a=n.length;if(a!==i.length)throw new Error(`${s}: num dimensions != ${a}`);n.forEach((o,u)=>{if(o!==i[u])throw new Error(`${s}: dim[${u}] do not match`)})};if(e[0].dims.length>1){let i=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,i,"Invalid input scale"),r(e[2].dims,i,"Invalid input B"),r(e[3].dims,i,"Invalid input mean"),r(e[4].dims,i,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},lo=(e,t)=>{let{epsilon:r,spatial:i,format:n}=t,s=e[0].dims,a=i?Fe(s[s.length-1]):1,o=n==="NHWC"&&s.length>1?a:1,u=C.size(s)/a,l=i,d=l?s.length:s,p=M("x",e[0].dataType,e[0].dims,a),c=M("scale",e[1].dataType,e[1].dims,o),f=M("bias",e[2].dataType,e[2].dims,o),h=M("inputMean",e[3].dataType,e[3].dims,o),_=M("inputVar",e[4].dataType,e[4].dims,o),w=G("y",e[0].dataType,d,a),g=()=>{let $="";if(i)$=`let cOffset = ${s.length===1?"0u":n==="NHWC"?`outputIndices[${s.length-1}] / ${a}`:"outputIndices[1]"};`;else if(n==="NCHW")$=`
            ${w.indicesSet("outputIndices","0","0")}
            let cOffset = ${w.indicesToOffset("outputIndices")};`;else{$=`var cIndices = ${c.type.indices}(0);
                       cIndices[0] = outputIndices[${s.length-1}];`;for(let b=1;b<c.rank;b++)$+=`cIndices[${b}] = outputIndices[${b}];`;$+=`let cOffset = ${c.indicesToOffset("cIndices")};`}return $},m=$=>`
  const epsilon = ${r};
  ${$.registerUniform("outputSize","u32").declareVariables(p,c,f,h,_,w)}
  ${$.mainStart()}
  ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${w.offsetToIndices(`global_idx * ${a}`)};
    ${g()}
    let scale = ${c.getByOffset("cOffset")};
    let bias = ${f.getByOffset("cOffset")};
    let inputMean = ${h.getByOffset("cOffset")};
    let inputVar = ${_.getByOffset("cOffset")};
    let x = ${p.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${w.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${i}_${a}`,inputDependencies:l?["rank","type","type","type","type"]:void 0},getShaderSource:m,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:l?[{type:12,data:u},...Z(s)]:[{type:12,data:u}]})}},po=e=>Ee(e),co=(e,t)=>{let{inputs:r,outputCount:i}=e,n=po({...t,outputCount:i});if(oe.webgpu.validateInputContent&&uo(r,n),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(lo(r,n))}}),ho,fo,mo,ph=x(()=>{"use strict";le(),pe(),ho=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},fo=e=>{let t=e[0].dims,r=e[0].dims[2],i=C.size(t)/4,n=e[0].dataType,s=M("input",n,t,4),a=M("bias",n,[r],4),o=M("residual",n,t,4),u=G("output",n,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:l=>`
  const channels = ${r}u / 4;
  ${l.declareVariables(s,a,o,u)}

  ${l.mainStart()}
    ${l.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${s.getByOffset("global_idx")}
      + ${a.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},mo=e=>{ho(e.inputs),e.compute(fo(e.inputs))}}),go,Se,_o,yo,wo,$o,bo,vo,xo,ko,So,To,Io,Eo,zo,Co,Qr,Ao,$i,Mo,Oo,Ro,Bo,Do,Po,No,Uo,Lo,Fo,qo,Wo,Go,Vo,Ho,jo,Ko,hn,Qo,fn,mn,Xo,Zo,Yo,Jo,eu,tu,gn=x(()=>{"use strict";ee(),le(),Le(),pe(),go=(e,t,r,i,n,s,a)=>{let o=Math.ceil(t/4),u="";typeof n=="string"?u=`${n}(a)`:u=n("a");let l=M("inputData",r,[o],4),d=G("outputData",i,[o],4),p=[{name:"vec_size",type:"u32"}];return a&&p.push(...a),`
      ${e.registerUniforms(p).declareVariables(l,d)}

  ${s??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${l.getByOffset("global_idx")};
    ${d.setByOffset("global_idx",u)}
  }`},Se=(e,t,r,i,n,s=e.dataType,a,o)=>{let u=[{type:12,data:Math.ceil(C.size(e.dims)/4)}];return a&&u.push(...a),{name:t,shaderCache:{hint:n,inputDependencies:["type"]},getShaderSource:l=>go(l,C.size(e.dims),e.dataType,s,r,i,o),getRunData:l=>({outputs:[{dims:e.dims,dataType:s}],dispatchGroup:{x:Math.ceil(C.size(l[0].dims)/64/4)},programUniforms:u})}},_o=e=>{e.compute(Se(e.inputs[0],"Abs","abs"))},yo=e=>{e.compute(Se(e.inputs[0],"Acos","acos"))},wo=e=>{e.compute(Se(e.inputs[0],"Acosh","acosh"))},$o=e=>{e.compute(Se(e.inputs[0],"Asin","asin"))},bo=e=>{e.compute(Se(e.inputs[0],"Asinh","asinh"))},vo=e=>{e.compute(Se(e.inputs[0],"Atan","atan"))},xo=e=>{e.compute(Se(e.inputs[0],"Atanh","atanh"))},ko=e=>Ee(e),So=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(Se(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},To=e=>{let t,r,i=e.length>=2&&e[1].data!==0,n=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=i?e[1].getFloat32Array()[0]:-34028234663852886e22,r=n?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=i?e[1].getUint16Array()[0]:64511,r=n?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Ee({min:t,max:r})},Io=(e,t)=>{let r=t||To(e.inputs),i=Ye(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"Clip",n=>`clamp(${n}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:i},{name:"max",type:i}]),{inputs:[0]})},Eo=e=>{e.compute(Se(e.inputs[0],"Ceil","ceil"))},zo=e=>{e.compute(Se(e.inputs[0],"Cos","cos"))},Co=e=>{e.compute(Se(e.inputs[0],"Cosh","cosh"))},Qr=e=>Ee(e),Ao=(e,t)=>{let r=Ye(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"Elu",i=>`elu_vf32(${i})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},$i=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,Mo=e=>{let t=Ye(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,$i(t)))},Oo=e=>{e.compute(Se(e.inputs[0],"Exp","exp"))},Ro=e=>{e.compute(Se(e.inputs[0],"Floor","floor"))},Bo=e=>{let t=Ye(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,$i(t)))},Do=(e,t)=>{let r=Ye(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"LeakyRelu",i=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},Po=e=>{e.compute(Se(e.inputs[0],"Not",t=>`!${t}`))},No=e=>{e.compute(Se(e.inputs[0],"Neg",t=>`-${t}`))},Uo=e=>{e.compute(Se(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Lo=e=>{let t=Ye(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},Fo=e=>{e.compute(Se(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},qo=e=>Ee(e),Wo=(e,t)=>{let r=Ye(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"HardSigmoid",i=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${i} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},Go=e=>{let t=Ye(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"HardSwish",r=>`${r} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${r} + vec4<${t}>(0.5)))`))},Vo=e=>{e.compute(Se(e.inputs[0],"Sin","sin"))},Ho=e=>{e.compute(Se(e.inputs[0],"Sinh","sinh"))},jo=e=>{e.compute(Se(e.inputs[0],"Sqrt","sqrt"))},Ko=e=>{e.compute(Se(e.inputs[0],"Tan","tan"))},hn=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Qo=e=>{e.compute(Se(e.inputs[0],"Tanh",hn))},fn=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${hn("v")};
}
`,mn=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Xo=e=>{let t=Ye(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"FastGelu",mn,fn(t),void 0,e.inputs[0].dataType))},Zo=(e,t)=>{let r=Ye(e.inputs[0].dataType);return e.compute(Se(e.inputs[0],"ThresholdedRelu",i=>`select(vec4<${r}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},Yo=e=>{e.compute(Se(e.inputs[0],"Log","log"))},Jo=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,eu=e=>`quick_gelu_impl(${e})`,tu=(e,t)=>{let r=Ye(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"QuickGelu",eu,Jo(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),ru,iu,nu,ch=x(()=>{"use strict";le(),pe(),gn(),ru=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},iu=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=M("input",e[0].dataType,e[0].dims,4),i=M("bias",e[0].dataType,[e[0].dims[2]],4),n=G("output",e[0].dataType,t,4),s=C.size(t)/4,a=Ze(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,i,n)}

  ${$i(a)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(s)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${n.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},nu=e=>{ru(e.inputs),e.compute(iu(e.inputs))}}),su,au,At,ou,uu,lu,du,pu,cu,hu,fu,mu,gu,hh=x(()=>{"use strict";ee(),le(),pe(),su=(e,t,r,i,n,s,a,o,u,l,d,p)=>{let c,f;typeof o=="string"?c=f=(m,$)=>`${o}((${m}),(${$}))`:typeof o=="function"?c=f=o:(c=o.scalar,f=o.vector);let h=G("outputData",d,i.length,4),_=M("aData",u,t.length,4),w=M("bData",l,r.length,4),g;if(n)if(s){let m=C.size(t)===1,$=C.size(r)===1,b=t.length>0&&t[t.length-1]%4===0,k=r.length>0&&r[r.length-1]%4===0;m||$?g=h.setByOffset("global_idx",f(m?`${_.type.value}(${_.getByOffset("0")}.x)`:_.getByOffset("global_idx"),$?`${w.type.value}(${w.getByOffset("0")}.x)`:w.getByOffset("global_idx"))):g=`
            let outputIndices = ${h.offsetToIndices("global_idx * 4u")};
            let offsetA = ${_.broadcastedIndicesToOffset("outputIndices",h)};
            let offsetB = ${w.broadcastedIndicesToOffset("outputIndices",h)};
            ${h.setByOffset("global_idx",f(a||b?_.getByOffset("offsetA / 4u"):`${_.type.value}(${_.getByOffset("offsetA / 4u")}[offsetA % 4u])`,a||k?w.getByOffset("offsetB / 4u"):`${w.type.value}(${w.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else g=h.setByOffset("global_idx",f(_.getByOffset("global_idx"),w.getByOffset("global_idx")));else{if(!s)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let m=($,b,k="")=>{let T=`aData[indexA${b}][componentA${b}]`,E=`bData[indexB${b}][componentB${b}]`;return`
            let outputIndices${b} = ${h.offsetToIndices(`global_idx * 4u + ${b}u`)};
            let offsetA${b} = ${_.broadcastedIndicesToOffset(`outputIndices${b}`,h)};
            let offsetB${b} = ${w.broadcastedIndicesToOffset(`outputIndices${b}`,h)};
            let indexA${b} = offsetA${b} / 4u;
            let indexB${b} = offsetB${b} / 4u;
            let componentA${b} = offsetA${b} % 4u;
            let componentB${b} = offsetB${b} % 4u;
            ${$}[${b}] = ${k}(${c(T,E)});
          `};d===9?g=`
            var data = vec4<u32>(0);
            ${m("data",0,"u32")}
            ${m("data",1,"u32")}
            ${m("data",2,"u32")}
            ${m("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:g=`
            ${m("outputData[global_idx]",0)}
            ${m("outputData[global_idx]",1)}
            ${m("outputData[global_idx]",2)}
            ${m("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(_,w,h)}

        ${p??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${g}
      }`},au=(e,t,r,i,n,s,a=r.dataType)=>{let o=r.dims.map(Number),u=i.dims.map(Number),l=!C.areEqual(o,u),d=o,p=C.size(o),c=!1,f=!1,h=[l];if(l){let _=Or.calcShape(o,u,!1);if(!_)throw new Error("Can't perform binary op on the given tensors");d=_.slice(),p=C.size(d);let w=C.size(o)===1,g=C.size(u)===1,m=o.length>0&&o[o.length-1]%4===0,$=u.length>0&&u[u.length-1]%4===0;h.push(w),h.push(g),h.push(m),h.push($);let b=1;for(let k=1;k<d.length;k++){let T=o[o.length-k],E=u[u.length-k];if(T===E)b*=T;else break}b%4===0?(f=!0,c=!0):(w||g||m||$)&&(c=!0)}else c=!0;return h.push(c),{name:e,shaderCache:{hint:t+h.map(_=>_.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:_=>su(_,o,u,d,c,l,f,n,r.dataType,i.dataType,a,s),getRunData:()=>({outputs:[{dims:d,dataType:a}],dispatchGroup:{x:Math.ceil(p/64/4)},programUniforms:[{type:12,data:Math.ceil(C.size(d)/4)},...Z(o,u,d)]})}},At=(e,t,r,i,n,s)=>{e.compute(au(t,n??"",e.inputs[0],e.inputs[1],r,i,s))},ou=e=>{At(e,"Add",(t,r)=>`${t}+${r}`)},uu=e=>{At(e,"Div",(t,r)=>`${t}/${r}`)},lu=e=>{At(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},du=e=>{At(e,"Mul",(t,r)=>`${t}*${r}`)},pu=e=>{let t=M("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;At(e,"Pow",{scalar:(r,i)=>`pow_custom(${r},${i})`,vector:(r,i)=>`pow_vector_custom(${r},${i})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},cu=e=>{At(e,"Sub",(t,r)=>`${t}-${r}`)},hu=e=>{At(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},fu=e=>{At(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},mu=e=>{At(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},gu=e=>{At(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),_u,yu,wu,$u,fh=x(()=>{"use strict";ee(),le(),Le(),pe(),_u=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,i=e[r],n=i.dataType,s=i.dims.length;e.forEach((a,o)=>{if(o!==r){if(a.dataType!==n)throw new Error("input tensors should be one type");if(a.dims.length!==s)throw new Error("input tensors should have the same shape");a.dims.forEach((u,l)=>{if(l!==t&&u!==i.dims[l])throw new Error("non concat dimensions must match")})}})},yu=(e,t,r,i,n=0)=>{let s=e.reduce((g,m)=>g+C.size(m.dims),0),a=new Array(e.length),o=new Array(e.length),u=new Array(e.length),l=0,d=n,p=[],c=[],f=[{type:12,data:s}];for(let g=0;g<e.length;++g)a[g]=l,o[g]=d,l+=C.size(e[g].dims),d+=e[g].dims[t],c.push(e[g].dims.length),u[g]=M(`input${g}`,i,c[g]),p.push("rank"),f.push({type:12,data:a[g]}),f.push({type:12,data:o[g]});for(let g=0;g<e.length;++g)f.push(...Z(e[g].dims));f.push(...Z(r));let h=G("output",i,r.length),_=u.map((g,m)=>{let $=`
        let inputOffset = ${`global_idx - uniforms.inputOffset${m}`};
        var outputIndices = ${g.offsetToIndices("inputOffset")};
        ${h.indicesGet("outputIndices",t)} += uniforms.outputAxisOffset${m};
        ${h.setByIndices("outputIndices",g.getByOffset("inputOffset"))}`;return e.length===1?$:m===0?`if (inputIndex == 0u) {${$}}`:m===e.length-1?`else {${$}}`:`else if (inputIndex == ${m}u) {${$}}`}).join(`
`),w=g=>`

  ${(()=>{g.registerUniform("outputSize","u32");for(let m=0;m<e.length;m++)g.registerUniform(`inputOffset${m}`,"u32"),g.registerUniform(`outputAxisOffset${m}`,"u32");return g.declareVariables(...u,h)})()}

  fn calculateInputIndex(global_idx: u32) -> u32 {
    ${u.slice(1).map((m,$)=>`if (global_idx < uniforms.inputOffset${$+1}) {
      return ${$}u;
    }`).join(`
`)}
    return ${e.length-1}u;
  }

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    let inputIndex = calculateInputIndex(global_idx);
    ${_}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:r,dataType:i}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:f}),getShaderSource:w}},wu=(e,t)=>{let r=e.inputs,i=r[0].dims,n=C.normalizeAxis(t.axis,i.length);_u(r,n);let s=i.slice();s[n]=r.reduce((l,d)=>l+(d.dims.length>n?d.dims[n]:0),0);let a=r.filter(l=>C.size(l.dims)>0);if(a.length===0){e.output(0,s);return}let o=e.deviceLimits.maxStorageBuffersPerShaderStage-1,u=0;for(let l=0;l<a.length;l+=o){let d=a.slice(l,l+o);e.compute(yu(d,n,s,r[0].dataType,u),{inputs:d,outputs:[0]}),u+=d.reduce((p,c)=>p+c.dims[n],0)}},$u=e=>Ee({axis:e.axis})}),hr,fr,mr,_n,gr=x(()=>{"use strict";ee(),le(),hr=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},fr=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},mr=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},_n=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,i]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:i}}else if(t==="Clip"){let[r,i]=e?.activation_params||[qs,Ws];return{activation:t,clipMax:i,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),et,bu,yn=x(()=>{"use strict";et=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},bu=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),vu,mh=x(()=>{"use strict";vu=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Xr,wn,$n=x(()=>{"use strict";ee(),le(),pe(),gr(),Xr=(e,t,r,i,n)=>{let s=i-r;return`
      ${Array.from({length:r}).map((a,o)=>`
      if (${X(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,X(n,o+s,i))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},wn=(e,t,r,i,n=!1,s)=>{let a=e[0].dims,o=e[1].dims,u=a[a.length-2],l=o[o.length-1],d=a[a.length-1],p=Fe(l),c=Fe(d),f=Fe(u),h=C.size(r)/p/f,_=e.length>2,w=i?i.slice(0,-2):r.slice(0,-2),g=[C.size(w),u,l],m=[{type:12,data:h},{type:12,data:u},{type:12,data:l},{type:12,data:d}];fr(t,m),m.push(...Z(w,a,o)),_&&m.push(...Z(e[2].dims)),m.push(...Z(g));let $=b=>{let k=an("batch_dims",e[0].dataType,w.length),T=M("a",e[0].dataType,a.length,c),E=M("b",e[1].dataType,o.length,p),A=G("output",e[0].dataType,g.length,p),P=Ze(A.type.tensor),q=hr(t,A.type.value,P),fe=[T,E],re="";if(_){let ue=n?p:1;fe.push(M("bias",e[2].dataType,e[2].dims.length,ue)),re=`${n?`value += bias[col / ${ue}];`:`value += ${A.type.value}(bias[row + i]);`}`}let ne=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];mr(t,ne);let se=()=>{let ue=`var a_data: ${T.type.value};`;for(let ie=0;ie<c;ie++)ue+=`
              let b_data${ie} = b[(b_offset + (k + ${ie}) * uniforms.N + col) / ${p}];`;for(let ie=0;ie<f;ie++){ue+=`a_data = a[(a_offset + (row + ${ie}) * uniforms.K + k) / ${c}];`;for(let L=0;L<c;L++)ue+=`
            values[${ie}] = fma(${E.type.value}(a_data${c===1?"":`[${L}]`}), b_data${L}, values[${ie}]);
`}return ue};return`
  ${b.registerUniforms(ne).registerInternalVariables(k).declareVariables(...fe,A)}
  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${p})) * ${p};
    var index1 = global_idx / (uniforms.N / ${p});
    let stride1 = uniforms.M / ${f};
    let row = (index1 % stride1) * ${f};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${k.offsetToIndices("batch")};`}

    var a_indices: ${T.type.indices};
    ${Xr("a_indices",T,T.rank-2,k.rank,"batch_indices")}
    ${T.indicesSet("a_indices",T.rank-2,0)}
    ${T.indicesSet("a_indices",T.rank-1,0)}
    let a_offset = ${T.indicesToOffset("a_indices")};

    var b_indices: ${E.type.indices};
    ${Xr("b_indices",E,E.rank-2,k.rank,"batch_indices")}
    ${E.indicesSet("b_indices",E.rank-2,0)}
    ${E.indicesSet("b_indices",E.rank-1,0)}
    let b_offset = ${E.indicesToOffset("b_indices")};
    var values: array<${A.type.value}, ${f}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${c}) {
      ${se()}
    }
    for (var i = 0u; i < ${f}u; i++) {
      var value = values[i];
      ${re}
      ${q}
      let cur_indices = ${A.type.indices}(batch, row + i, col);
      let offset = ${A.indicesToOffset("cur_indices")};
      ${A.setByOffset(`offset / ${p}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${p};${c};${f};${n}`,inputDependencies:_?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:s?s(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:m}),getShaderSource:$}}}),xu,ku,bn,vn,Su,xn,Tu,bi,kn=x(()=>{"use strict";ee(),le(),pe(),gr(),$n(),yn(),xu=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,ku=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,bn=(e,t,r="f32",i,n=!1,s=32,a=!1,o=32)=>{let u=t[1]*e[1],l=t[0]*e[0],d=n?u:s,p=n?s:u,c=d/t[0],f=s/t[1];if(!((n&&c===4&&e[1]===4||!n&&(c===3||c===4))&&d%t[0]===0&&s%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${n} is true, innerElementSize ${c} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${c} must be 3 or 4.
  tileAWidth ${d} must be divisible by workgroupSize[0]${t[0]}. tileInner ${s} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${c}<${r}>, ${d/c}>, ${p}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${l/e[0]}>, ${s}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${c};
const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${a?"0":"i32(globalId.z)"};
  ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${u};

  let num_tiles = ${a?`${Math.ceil(o/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${a?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${f};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${xu(n,i)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${f}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${i?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${c===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${ku(n,c)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},vn=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Su=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",xn=(e,t,r="f32",i,n=!1,s=32,a=!1,o=32,u=!1)=>{let l=e[1]*t[1],d=e[0]*t[0],p=n?l:s,c=n?s:l;if(!(c%t[1]===0&&p%t[0]===0&&s%t[1]===0))throw new Error(`tileAHight ${c} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${p} must be divisible by workgroupSize[0]${t[0]}, tileInner ${s} must be divisible by workgroupSize[1]${t[1]}`);let f=c/t[1],h=p/t[0],_=s/t[1],w=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${l};
    let globalColStart = i32(workgroupId.x) * ${d};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${c}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${p}; inputCol = inputCol + ${t[0]}) {
          ${vn(n,i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${s}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${d}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${i?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${n?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${l};

let tileRowA = i32(localId.y) * ${f};
let tileColA = i32(localId.x) * ${h};
let tileRowB = i32(localId.y) * ${_};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${f}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${h}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${vn(n,i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${_}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${i?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Su(n)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${p}>, ${c}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${d}>, ${s}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${a?"0":"i32(globalId.z)"};
    ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${a?`${Math.ceil(o/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${a?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${w}
  }
`},Tu=(e,t,r,i,n=!1)=>{let[s,a,o,u]=i,l=Ze(i[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${et(e,l)} {
      var value = ${et(e,l)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${a.type.indices};
        ${Xr("aIndices",a,a.rank-2,s.rank,"batchIndices")}
        ${a.indicesSet("aIndices",a.rank-2,"u32(row)")}
        ${a.indicesSet("aIndices",a.rank-1,"u32(colIn)")}
        value = ${a.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${et(e,l)} {
      var value = ${et(e,l)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${Xr("bIndices",o,o.rank-2,s.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${et(e,l)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${n?"bias[colIn]":`${et(e,l)}(bias[row])`};`:""}
        ${r}
        ${u.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},bi=(e,t,r,i,n=!1,s)=>{let a=e[0].dims,o=e[1].dims,u=a.slice(0,-2),l=o.slice(0,-2),d=i?i.slice(0,-2):r.slice(0,-2),p=C.size(d),c=a[a.length-2],f=a[a.length-1],h=o[o.length-1],_=f%4===0&&h%4===0,w=c<=8?[4,1,1]:[4,4,1],g=[8,8,1],m=[Math.ceil(h/g[0]/w[0]),Math.ceil(c/g[1]/w[1]),Math.ceil(p/g[2]/w[2])],$=_?4:1,b=[...u,c,f/$],k=b.length,T=[...l,f,h/$],E=T.length,A=[p,c,h/$],P=[{type:6,data:c},{type:6,data:h},{type:6,data:f}];fr(t,P),P.push(...Z(d,b,T));let q=["rank","rank"],fe=e.length>2;fe&&(P.push(...Z(e[2].dims)),q.push("rank")),P.push(...Z(A));let re=ne=>{let se=d.length,ue=an("batchDims",e[0].dataType,se,1),ie=Ze(e[0].dataType),L=M("a",e[0].dataType,k,$),Ae=M("b",e[1].dataType,E,$),me=G("result",e[0].dataType,A.length,$),ce=[L,Ae];if(fe){let Qe=n?$:1;ce.push(M("bias",e[2].dataType,e[2].dims.length,Qe))}let U=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];mr(t,U);let H=Ze(me.type.tensor),V=hr(t,me.type.value,H),Q=Tu($,fe,V,[ue,L,Ae,me],n);return`
  ${ne.registerUniforms(U).registerInternalVariables(ue).declareVariables(...ce,me)}
  ${Q}
  ${_?bn(w,g,ie,ue):xn(w,g,ie,ue)}
                   `};return{name:"MatMul",shaderCache:{hint:`${w};${t.activation};${_};${n}`,inputDependencies:q},getRunData:()=>({outputs:[{dims:s?s(r):r,dataType:e[0].dataType}],dispatchGroup:{x:m[0],y:m[1],z:m[2]},programUniforms:P}),getShaderSource:re}}}),Iu,Eu,gh=x(()=>{"use strict";ee(),jt(),pe(),gr(),yn(),mh(),kn(),Iu=(e,t,r,i,n=!1,s,a=4,o=4,u=4,l="f32")=>{let d=P=>{switch(P){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${l}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${P} is not supported.`)}},p=P=>{switch(P){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${P} is not supported.`)}},c=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,f=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,h=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",_=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",w=e?"row":"col",g=e?"col":"row",m=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${w} / outWidth;
    let outCol = ${w} % outWidth;

    let WRow = ${g} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${g} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${g} % inChannels;
    var resData = ${et(a,l)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${h} && xCol >= 0 && xCol < ${_}) {
      ${c}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${d(a)}
    }
    return resData;`,$=e?t&&i?`
    let col = colIn * ${a};
    ${m}`:`
    let col = colIn * ${a};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${m}
    }
    return ${et(a,l)}(0.0);`:i&&r?`
    let col = colIn * ${a};
    ${m}`:`
    let col = colIn * ${a};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${m}
    }
    return ${et(a,l)}(0.0);`,b=e?i&&r?p(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${p(o)}
    }
    return ${et(o,l)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${p(o)}
    }
    return ${et(o,l)}(0.0);`,k=et(u,l),T=et(e?a:o,l),E=et(e?o:a,l),A=hr(s,k,l);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${T} {
      ${e?$:b}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${E} {
      ${e?b:$}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${k}) {
      let col = colIn * ${u};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${f}
      ${bu(n)}
      ${A}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Eu=(e,t,r,i,n,s,a,o,u)=>{let l=t.format==="NHWC",d=l?e[0].dims[3]:e[0].dims[1],p=r[0],c=l?r[2]:r[3],f=l?r[1]:r[2],h=l?r[3]:r[1],_=l&&(d%4===0||d%3===0)&&h%4===0,w=l?h:c*f,g=l?c*f:h,m=[8,8,1],$=i<=8?[4,1,1]:[4,4,1],b=[Math.ceil(w/m[0]/$[0]),Math.ceil(g/m[1]/$[1]),Math.ceil(p/m[2]/$[2])];ke("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${b}`);let k=_?l&&d%4!==0?3:4:1,T=m[1]*$[1],E=m[0]*$[0],A=Math.max(m[0]*k,m[1]),P=i%T===0,q=n%E===0,fe=s%A===0,re=_?[k,4,4]:[1,1,1],ne=[{type:6,data:i},{type:6,data:n},{type:6,data:s},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];fr(t,ne),ne.push(...Z(e[0].dims,e[1].dims));let se=["rank","rank"];a&&(ne.push(...Z(e[2].dims)),se.push("rank")),ne.push(...Z(r));let ue=ie=>{let L=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];mr(t,L);let Ae=_?4:1,me=Ze(e[0].dataType),ce=`
      fn setOutputAtIndex(flatIndex : i32, value : ${_?`vec4<${me}>`:me}) {
        result[flatIndex] = ${_?`vec4<${me}>`:me}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${_?`vec4<${me}>`:me}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${_?"/ 4":""}, value);
      }`,U=M("x",e[0].dataType,e[0].dims.length,k===3?1:k),H=M("w",e[1].dataType,e[1].dims.length,Ae),V=[U,H],Q=G("result",e[0].dataType,r.length,Ae);if(a){let Qe=M("bias",e[2].dataType,e[2].dims.length,Ae);V.push(Qe),ce+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${_?`vec4<${me}>`:me} {
          return bias[coords.${l?"w":"y"}${_?"/ 4":""}];
        }`}return`
        ${vu("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${ie.registerUniforms(L).declareVariables(...V,Q)}
        ${ce}
        ${Iu(l,P,q,fe,a,t,re[0],re[1],re[2],me)}
        ${_?bn($,m,me,void 0,!l,A):xn($,m,me,void 0,!l,A,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${k};${_};${P};${q};${fe};${T};${E};${A}`,inputDependencies:se},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:b[0],y:b[1],z:b[2]},programUniforms:ne}),getShaderSource:ue}}}),zu,Sn,Zr,Cu,Tn,Au,Mu,Ou,_h=x(()=>{"use strict";ee(),jt(),le(),pe(),gr(),yn(),zu=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},Sn=e=>typeof e=="number"?[e,e,e]:e,Zr=(e,t)=>t<=1?e:e+(e-1)*(t-1),Cu=(e,t,r,i=1)=>{let n=Zr(t,i);return Math.floor((e[0]*(r-1)-r+n)/2)},Tn=(e,t,r,i,n)=>{n==null&&(n=Cu(e,t[0],i[0]));let s=[0,0,0,r];for(let a=0;a<3;a++)e[a]+2*n>=t[a]&&(s[a]=Math.trunc((e[a]-t[a]+2*n)/i[a]+1));return s},Au=(e,t,r,i,n,s,a,o,u,l)=>{let d,p,c,f;if(e==="VALID"&&(e=0),typeof e=="number"){d={top:e,bottom:e,left:e,right:e,front:e,back:e};let h=Tn([t,r,i,1],[o,u,l],1,[n,s,a],e);p=h[0],c=h[1],f=h[2]}else if(Array.isArray(e)){if(!e.every((_,w,g)=>_===g[0]))throw Error(`Unsupported padding parameter: ${e}`);d={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let h=Tn([t,r,i,1],[o,u,l],1,[n,s,a],e[0]);p=h[0],c=h[1],f=h[2]}else if(e==="SAME_UPPER"){p=Math.ceil(t/n),c=Math.ceil(r/s),f=Math.ceil(i/a);let h=(p-1)*n+o-t,_=(c-1)*s+u-r,w=(f-1)*a+l-i,g=Math.floor(h/2),m=h-g,$=Math.floor(_/2),b=_-$,k=Math.floor(w/2),T=w-k;d={top:$,bottom:b,left:k,right:T,front:g,back:m}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:d,outDepth:p,outHeight:c,outWidth:f}},Mu=(e,t,r,i,n,s=!1,a="channelsLast")=>{let o,u,l,d,p;if(a==="channelsLast")[o,u,l,d,p]=e;else if(a==="channelsFirst")[o,p,u,l,d]=e;else throw new Error(`Unknown dataFormat ${a}`);let[c,,f,h,_]=t,[w,g,m]=Sn(r),[$,b,k]=Sn(i),T=Zr(f,$),E=Zr(h,b),A=Zr(_,k),{padInfo:P,outDepth:q,outHeight:fe,outWidth:re}=Au(n,u,l,d,w,g,m,T,E,A),ne=s?c*p:c,se=[0,0,0,0,0];return a==="channelsFirst"?se=[o,ne,q,fe,re]:a==="channelsLast"&&(se=[o,q,fe,re,ne]),{batchSize:o,dataFormat:a,inDepth:u,inHeight:l,inWidth:d,inChannels:p,outDepth:q,outHeight:fe,outWidth:re,outChannels:ne,padInfo:P,strideDepth:w,strideHeight:g,strideWidth:m,filterDepth:f,filterHeight:h,filterWidth:_,effectiveFilterDepth:T,effectiveFilterHeight:E,effectiveFilterWidth:A,dilationDepth:$,dilationHeight:b,dilationWidth:k,inShape:e,outShape:se,filterShape:t}},Ou=(e,t,r,i,n,s)=>{let a=s==="channelsLast",o=a?e[0].dims[3]:e[0].dims[1],u=!1,l=[64,1,1],d={x:r.map((m,$)=>$)},p=[Math.ceil(zu(d.x.map(m=>r[m]))/l[0]),1,1];ke("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${p}`);let c=u?a&&o%4!==0?3:4:1,f=C.size(r),h=[{type:12,data:f},{type:12,data:i},{type:12,data:n},{type:12,data:t.strides},{type:12,data:t.dilations}];fr(t,h),h.push(...Z(e[0].dims,e[1].dims));let _=["rank","rank"],w=e.length===3;w&&(h.push(...Z(e[2].dims)),_.push("rank")),h.push(...Z(r));let g=m=>{let $=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:i.length},{name:"pads",type:"u32",length:n.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];mr(t,$);let b=u?4:1,k=Ze(e[0].dataType),T=M("x",e[0].dataType,e[0].dims.length,c===3?1:c),E=M("W",e[1].dataType,e[1].dims.length,b),A=[T,E],P=G("result",e[0].dataType,r.length,b),q="";if(w){let ne=M("bias",e[2].dataType,e[2].dims.length,b);A.push(ne),q+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${u?`vec4<${k}>`:k} {
          return bias[${a?X("coords",4,5):X("coords",1,5)}${u?"/ 4":""}];
        }`}let fe=et(c,k),re=hr(t,fe,k);return`
            ${q}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${k} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${T.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${k} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${E.getByIndices("aIndices")};
            }
          ${m.registerUniforms($).declareVariables(...A,P)}
          ${m.mainStart()}
          ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${P.offsetToIndices("global_idx")};
              let batch = ${X("coords",0,T.rank)};
              let d2 = ${a?X("coords",T.rank-1,T.rank):X("coords",1,T.rank)};
              let xFRCCorner = vec3<u32>(${a?X("coords",1,T.rank):X("coords",2,T.rank)},
              ${a?X("coords",2,T.rank):X("coords",3,T.rank)},
              ${a?X("coords",3,T.rank):X("coords",4,T.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${a?X("uniforms.x_shape",1,T.rank):X("uniforms.x_shape",2,T.rank)};
              let xShapeZ = ${a?X("uniforms.x_shape",2,T.rank):X("uniforms.x_shape",3,T.rank)};
              let xShapeW = ${a?X("uniforms.x_shape",3,T.rank):X("uniforms.x_shape",4,T.rank)};
              let xShapeU = ${a?X("uniforms.x_shape",4,T.rank):X("uniforms.x_shape",1,T.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = ${k}(0);
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${a?`let xValues = vec4<${k}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${k}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${k}>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${a?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${a?`let xValues = vec2<${k}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${k}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${k}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${a?`let xValues = vec3<${k}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${k}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${k}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${w?"value = value + getBiasByOutputCoords(coords)":""};
              ${re}
              result[global_idx] = ${k}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${a};${c};${w}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:p[0],y:p[1],z:p[2]},programUniforms:h}),getShaderSource:g}}}),Ru,Bu,yh=x(()=>{"use strict";ee(),le(),pe(),gr(),Ru=(e,t,r,i)=>{let n=e.length>2,s=n?"value += b[output_channel];":"",a=e[0].dims,o=e[1].dims,u=t.format==="NHWC",l=u?r[3]:r[1],d=l/t.group,p=u&&d>=4?Fe(l):1,c=C.size(r)/p,f=[{type:12,data:c},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:d}];fr(t,f),f.push(...Z(a,[o[0],o[1],o[2],o[3]/p]));let h=n?["rank","rank","rank"]:["rank","rank"];f.push(...Z([r[0],r[1],r[2],r[3]/p]));let _=w=>{let g=G("output",e[0].dataType,r.length,p),m=Ze(g.type.tensor),$=hr(t,g.type.value,m),b=M("x",e[0].dataType,a.length),k=M("w",e[1].dataType,o.length,p),T=[b,k];n&&T.push(M("b",e[2].dataType,e[2].dims,p));let E=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];mr(t,E);let A=u?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${b.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${k.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${b.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${k.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${w.registerUniforms(E).declareVariables(...T,g)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${g.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${u?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${u?1:2}], outputIndices[${u?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${p} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${u?2:1}];

    var value: ${g.type.value} = ${g.type.value}(0);
    ${A}
    ${s}
    ${$}
    ${g.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${p}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:f}),getShaderSource:_}},Bu=(e,t,r,i)=>{let n=e.length>2,s=Fe(r[3]),a=Fe(r[2]),o=C.size(r)/s/a,u=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/s],l=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/s],d=[r[0],r[1],r[2],r[3]/s],p=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];fr(t,p),p.push(...Z(u,l,d));let c=(a-1)*t.strides[1]+l[1],f=h=>{let _=G("output",e[0].dataType,d.length,s),w=Ze(_.type.tensor),g=hr(t,_.type.value,w),m=M("x",e[0].dataType,u.length,s),$=M("w",e[1].dataType,l.length,s),b=[m,$];n&&b.push(M("b",e[2].dataType,e[2].dims,s));let k=n?"value += b[output_channel];":"",T=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return mr(t,T),`
  ${h.registerUniforms(T).declareVariables(...b,_)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${a}u;
    let col = (index1 % width1) * ${a}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${m.type.value}, ${c}>;
    var values: array<${_.type.value}, ${a}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${l[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${c}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${m.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${m.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${l[1]}; w_width++) {
          let w_val = ${$.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${a}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${a}u; i++) {
      var value = values[i];
      ${k}
      ${g}
      ${_.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${s};${a};${c};${l[0]};${l[1]}`,inputDependencies:n?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:p}),getShaderSource:f}}}),Du,vi,Pu,xi,In,En,Nu,Uu,zn,wh=x(()=>{"use strict";le(),gh(),_h(),kn(),yh(),gr(),$n(),er(),Du=(e,t,r,i,n,s)=>{let a=e[0],o=e.slice(s?1:2,s?3:4),u=o.length,l=t[0],d=t.slice(2).map((c,f)=>c+(c-1)*(r[f]-1)),p=o.map((c,f)=>c+i[f]+i[f+u]).map((c,f)=>Math.floor((c-d[f]+n[f])/n[f]));return p.splice(0,0,a),p.splice(s?3:1,0,l),p},vi=[2,3,1,0],Pu=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[1]*t.group;if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},xi=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let s=2;s<t[1].dims.length;++s)r[s-2]===0&&(r[s-2]=t[1].dims[s]);let i=e.pads.slice();fi.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,i,e.format==="NHWC",e.autoPad);let n=Object.assign({},e);return Object.assign(n,{kernelShape:r,pads:i}),n},In=e=>{let t=_n(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],n=e.dilations,s=e.group,a=e.kernel_shape,o=e.pads,u=e.strides,l=e.w_is_const();return{autoPad:i,format:r,dilations:n,group:s,kernelShape:a,pads:o,strides:u,wIsConst:l,...t,cacheKey:`${e.format};${t.activation};`}},En=(e,t,r,i)=>{let n=r.format==="NHWC",s=Du(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,n);if(r.group!==1){let T=[t[0]];if(n){let E=e.kernelCustomData.wT??e.compute($t(t[1],vi),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=E),T.push(E)}else T.push(t[1]);t.length===3&&T.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&n&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(Bu(T,r,s,i),{inputs:T}):e.compute(Ru(T,r,s,i),{inputs:T});return}let a=t.length===3,o=t[0].dims[n?1:2],u=t[0].dims[n?2:3],l=t[0].dims[n?3:1],d=t[1].dims[2],p=t[1].dims[3],c=s[n?1:2],f=s[n?2:3],h=s[n?3:1],_=n&&d===o&&p===u&&r.pads[0]===0&&r.pads[1]===0;if(_||d===1&&p===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let T=s[0],E,A,P,q=[];if(n){let ne=e.kernelCustomData.wT??e.compute($t(t[1],vi),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=ne),_){let se=o*u*l;E=t[0].reshape([1,T,se]),A=ne.reshape([1,se,h]),P=[1,T,h]}else E=t[0].reshape([T,o*u,l]),A=ne.reshape([1,l,h]),P=[T,c*f,h];q.push(E),q.push(A)}else E=t[0].reshape([T,l,o*u]),A=t[1].reshape([1,h,l]),P=[T,h,c*f],q.push(A),q.push(E);a&&q.push(t[2]);let fe=P[2],re=q[0].dims[q[0].dims.length-1];fe<8&&re<8?e.compute(wn(q,r,s,P,n,i),{inputs:q}):e.compute(bi(q,r,s,P,n,i),{inputs:q});return}let w=!0,g=e.kernelCustomData.wT??e.compute($t(t[1],vi),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=g);let m=[t[0],g];a&&m.push(t[2]);let $=n?c*f:h,b=n?h:c*f,k=d*p*l;e.compute(Eu(m,r,s,$,b,k,a,w,i),{inputs:m})},Nu=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let n=[0,t.pads[0],0,t.pads[1]],s=[1].concat(t.strides),a=[1].concat(t.dilations),o=[1].concat(t.kernelShape),u=xi({...t,pads:n,strides:s,dilations:a,kernelShape:o},i);En(e,i,u,l=>r?[l[0],l[2],l[3]]:[l[0],l[1],l[3]])},Uu=(e,t,r)=>{let i=r.format==="NHWC"?"channelsLast":"channelsFirst",n=xi(r,t),s=r.autoPad==="NOTSET"?r.pads:r.autoPad,a=Mu(t[0].dims,t[1].dims,r.strides,r.dilations,s,!1,i);e.compute(Ou(t,n,a.outShape,[a.filterDepth,a.filterHeight,a.filterWidth],[a.padInfo.front,a.padInfo.top,a.padInfo.left],i))},zn=(e,t)=>{if(Pu(e.inputs,t),e.inputs[0].dims.length===3)Nu(e,t);else if(e.inputs[0].dims.length===5)Uu(e,e.inputs,t);else{let r=xi(t,e.inputs);En(e,e.inputs,r)}}}),Lu,$h=x(()=>{"use strict";ee(),jt(),le(),pe(),Lu=(e,t,r)=>{let i=e.length>2,n=t.outputShape,s=t.format==="NHWC",a=t.group,o=e[1].dims,u=o[2]/a,l=o[3],d=s?Fe(u):1,p=s&&l===1&&u>=4,c=p?Math.floor(u/4)*4:Math.floor(u/d)*d,f=u-c,h=s?Fe(l):1,_=s?l===1?d:h:1,w=C.size(n)/h,g=[Math.ceil(w/64),1,1];ke("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${g}`);let m=["rank","rank"],$=[t.strides[0],t.strides[1]],b=[t.kernelShape[s?1:2],t.kernelShape[s?2:3]],k=[t.dilations[0],t.dilations[1]],T=[b[0]+(t.dilations[0]<=1?0:(t.kernelShape[s?1:2]-1)*(t.dilations[0]-1)),b[1]+(t.dilations[1]<=1?0:(t.kernelShape[s?2:3]-1)*(t.dilations[1]-1))],E=[T[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),T[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],A=[{type:12,data:w},{type:12,data:$},{type:12,data:b},{type:12,data:k},{type:12,data:T},{type:6,data:E},{type:12,data:c},{type:12,data:u},{type:12,data:l},...Z(e[0].dims,e[1].dims)];i&&(A.push(...Z(e[2].dims)),m.push("rank")),A.push(...Z(n));let P=q=>{let fe=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:$.length},{name:"filter_dims",type:"u32",length:b.length},{name:"dilations",type:"u32",length:b.length},{name:"effective_filter_dims",type:"u32",length:T.length},{name:"pads",type:"i32",length:E.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],re=Ze(e[0].dataType),ne=s?1:2,se=s?2:3,ue=s?3:1,ie=M("W",e[1].dataType,e[1].dims.length,_),L=M("Dy",e[0].dataType,e[0].dims.length,d),Ae=[L,ie];i&&Ae.push(M("bias",e[2].dataType,[n[ue]].length,h));let me=G("result",e[0].dataType,n.length,h),ce=()=>{let V="";if(p)d===4?V+=`
        let xValue = ${L.getByOffset("x_offset")};
        let wValue = ${ie.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:d===2?V+=`
          dotProd = dotProd + dot(vec4<${re}>(${L.getByOffset("x_offset")}, ${L.getByOffset("x_offset + 1u")}), vec4<${re}>(${ie.getByOffset("w_offset")}, ${ie.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:d===1&&(V+=`
          dotProd = dotProd + dot(vec4<${re}>(${L.getByOffset("x_offset")}, ${L.getByOffset("x_offset + 1u")}, ${L.getByOffset("x_offset + 2u")}, ${L.getByOffset("x_offset + 3u")}), vec4<${re}>(${ie.getByOffset("w_offset")}, ${ie.getByOffset("w_offset + 1u")}, ${ie.getByOffset("w_offset + 2u")}, ${ie.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(V+=`
                  let xValue = ${s?L.getByOffset(`${L.indicesToOffset(`${L.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${d}`):L.get("batch","inputChannel","idyR","idyC")};
        `,d===1)V+=`
          let w_offset = ${ie.indicesToOffset(`${ie.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${ie.getByOffset(`w_offset / ${_}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let Q=0;Q<d;Q++)V+=`
            let wValue${Q} = ${ie.getByOffset(`${ie.indicesToOffset(`${ie.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${Q}, wOutChannel)`)} / ${_}`)};
            dotProd = dotProd + xValue[${Q}] * wValue${Q};`;return V},U=()=>{if(f===0)return"";if(!p)throw new Error(`packInputAs4 ${p} is not true.`);let V="";if(d===1){V+="dotProd = dotProd";for(let Q=0;Q<f;Q++)V+=`
            + ${L.getByOffset(`x_offset + ${Q}`)} * ${ie.getByOffset(`w_offset + ${Q}`)}`;V+=";"}else if(d===2){if(f!==2)throw new Error(`Invalid inputChannelsRemainder ${f}.`);V+=`
          let xValue = ${L.getByOffset("x_offset")};
          let wValue = ${ie.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return V},H=`
            let outputIndices = ${me.offsetToIndices(`global_idx * ${h}`)};
            let batch = ${me.indicesGet("outputIndices",0)};
            let d1 = ${me.indicesGet("outputIndices",ue)};
            let r = ${me.indicesGet("outputIndices",ne)};
            let c = ${me.indicesGet("outputIndices",se)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${me.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${re}(dyRCorner) + ${re}(wR)) / ${re}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${re}(uniforms.Dy_shape[${ne}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${re}(dyCCorner) + ${re}(wC)) / ${re}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${re}(uniforms.Dy_shape[${se}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${p?`
                var x_offset = ${L.indicesToOffset(`${L.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${d};
                var w_offset = ${ie.indicesToOffset(`${ie.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${_};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${p?4:d}) {
                  ${ce()}
                  inputChannel = inputChannel + ${p?4:d};
                }
                ${U()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${i?` + bias[d1 / ${h}]`:""};
            ${me.setByOffset("global_idx","value")};
          `;return`
    ${q.registerUniforms(fe).declareVariables(...Ae,me)}
      ${q.mainStart()}
      ${q.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${H}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${d}${_}${h}${p}${f}`,inputDependencies:m},getRunData:()=>({dispatchGroup:{x:g[0],y:g[1],z:g[2]},outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],programUniforms:A}),getShaderSource:P}}}),Fu,qu,Wu,Cn,Gu,Vu,An,Hu,ju,bh=x(()=>{"use strict";$h(),gr(),er(),Fu=(e,t,r,i,n,s)=>(e-1)*t+r+(i-1)*n+1-s,qu=(e,t,r,i,n)=>{let s=Math.floor(e/2);t==="SAME_UPPER"?(r[i]=s,r[n]=e-s):t==="SAME_LOWER"&&(r[i]=e-s,r[n]=s)},Wu=(e,t,r,i,n,s,a,o,u,l)=>{let d=e.length-2,p=l.length===0;u.length<d&&u.push(...Array(d-u.length).fill(0));let c=e[0],f=t[o?3:1]*n;for(let h=0,_=e.length-d-(o?1:0);h<d;++h,++_){let w=e[_],g=p?w*a[h]:l[h],m=Fu(w,a[h],s[h],t[_],r[h],g);qu(m,i,s,h,h+d),p&&l.push(a[h]*(w-1)+u[h]+(t[_]-1)*r[h]+1-s[h]-s[h+d])}l.splice(0,0,c),l.splice(o?3:1,0,f)},Cn=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((p,c)=>p*c,1)===0){r.length=0;for(let p=2;p<t[1].dims.length;++p)r.push(t[1].dims[p])}let i=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(i?3:1,0,t[1].dims[1]);let n=e.pads.slice(),s=e.outputShape.slice(),a=e.outputPadding.slice(),o=t[0].dims,u=e.dilations.slice();if(u.reduce((p,c)=>p+c,0)===0){let p=t[0].dims.length-2;u=new Array(p).fill(1)}let l=e.strides.slice();if(l.reduce((p,c)=>p+c,0)===0){let p=t[0].dims.length-2;l=new Array(p).fill(1)}Wu(o,r,u,e.autoPad,e.group,n,l,i,a,s);let d=Object.assign({},e);return Object.assign(d,{kernelShape:r,pads:n,outputPadding:a,outputShape:s,dilations:u,strides:l}),d},Gu=e=>{let t=_n(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],n=e.dilations,s=e.group??1,a=e.kernelShape,o=e.pads,u=e.strides,l=e.wIsConst(),d=e.outputPadding,p=e.outputShape;return{autoPad:i,format:r,dilations:n,group:s,kernelShape:a,outputPadding:d,outputShape:p,pads:o,strides:u,wIsConst:l,...t,cacheKey:`${e.format};${t.activation};`}},Vu=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[0];if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let n=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==n))throw new Error("invalid bias");let s=e[0].dims.length-2;if(t.dilations.reduce((a,o)=>a+o,0)>0&&t.dilations.length!==s)throw new Error(`dilations should be ${s}D`);if(t.strides.reduce((a,o)=>a+o,0)>0&&t.strides.length!==s)throw new Error(`strides should be ${s}D`);if(t.pads.reduce((a,o)=>a+o,0)>0&&t.pads.length!==s*2)throw new Error(`pads should be ${s*2}D`);if(t.outputPadding.length!==s&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${s}D`);if(t.kernelShape.reduce((a,o)=>a+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},An=(e,t,r,i)=>{let n=e.kernelCustomData.wT??e.compute($t(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=n);let s=[t[0],n];t.length===3&&s.push(t[2]),e.compute(Lu(s,r,i),{inputs:s})},Hu=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let n=t.kernelShape;(n.length===0||n[0]===0)&&(n=[e.inputs[1].dims[2]]);let s=t.dilations;(s.length===0||s[0]===0)&&(s=[1]);let a=t.strides;(a.length===0||a[0]===0)&&(a=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],a=[1].concat(a),s=[1].concat(s),n=[1].concat(n);let u=t.outputPadding;u=[0].concat(u);let l=Cn({...t,pads:o,strides:a,dilations:s,kernelShape:n,outputPadding:u},i);An(e,i,l,d=>r?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},ju=(e,t)=>{if(Vu(e.inputs,t),e.inputs[0].dims.length===3)Hu(e,t);else{let r=Cn(t,e.inputs);An(e,e.inputs,r)}}}),Ku,Qu,Xu,vh=x(()=>{"use strict";ee(),le(),Le(),pe(),Ku=(e,t,r,i)=>{let n=C.size(t),s=t.length,a=M("input",e,s),o=G("output",e,s),u=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),l=C.normalizeAxis(u,s),d=p=>{let c=` i32(${a.indicesGet("inputIndices","uniforms.axis")}) `,f=X("uniforms.input_shape","uniforms.axis",s),h=i.reverse?c+(i.exclusive?" + 1":""):"0",_=i.reverse?f:c+(i.exclusive?"":" + 1");return`
                ${p.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(a,o)}
                ${p.mainStart()}
                  ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${h};
                  let last : i32 = ${_};
                  for (var i : i32 = first; i < last; i++) {
                    ${a.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${a.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:i.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},{type:12,data:l},...Z(t,t)]}),getShaderSource:d}},Qu=(e,t)=>{let r=e.inputs[0].dims,i=e.inputs[0].dataType,n=e.inputs[1];e.compute(Ku(i,r,n,t),{inputs:[0]})},Xu=e=>{let t=e.exclusive===1,r=e.reverse===1;return Ee({exclusive:t,reverse:r})}}),Zu,Yu,Ju,el,tl,xh=x(()=>{"use strict";ee(),le(),Le(),pe(),Zu=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Yu=(e,t,r,i)=>{let n=[];n.push(`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let s=0;s<t;++s)n.push(r.indicesSet("a",e[s],`i[${s}]`));return n.push("return a;}"),n.join(`
`)},Ju=(e,t)=>{let r,i,n,s,a,o,u=t.format==="NHWC",l=t.blocksize,d=t.mode==="DCR";u?([r,i,n,s]=e.dims,a=d?[r,i,n,l,l,s/l**2]:[r,i,n,s/l**2,l,l],o=d?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,i,n,s]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],a=d?[r,l,l,s/l**2,i,n]:[r,s/l**2,l,l,i,n],o=d?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let p=e.reshape(a),c=p.dims.length,f=e.dataType,h=M("a",f,c),_=G("output",f,c),w=g=>`
  ${g.registerUniform("output_size","u32").declareVariables(h,_)}

  ${Yu(o,c,h,_)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${_.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${_.setByOffset("global_idx",h.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:g=>{let m=u?[r,i*l,n*l,s/l**2]:[r,s/l**2,i*l,n*l],$=C.size(m),b=p.dims,k=C.sortBasedOnPerm(b,o);return{outputs:[{dims:m,dataType:g[0].dataType}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:[{type:12,data:$},...Z(b,k)]}},getShaderSource:w}},el=(e,t)=>{Zu(e.inputs),e.compute(Ju(e.inputs[0],t))},tl=e=>Ee({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Kt,Yr,ki,Mn,tr,rl,il,nl,On,Rn,Bn,sl,al,Dn,ol,ul,ll,kh=x(()=>{"use strict";ee(),le(),Le(),pe(),Kt=256,Yr=512,ki=2*Math.PI,Mn=e=>{let t=[],r=e;for(let i of[4,2,3,5])for(;r%i===0;)t.push(i),r/=i;return r===1?t:void 0},tr=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},rl=(e,t,r,i,n)=>{let s=r/e,a=Yr-i,o=l=>`smem[${a}u + base + ${l*t}u]`,u=`  for (var t = local_idx; t < ${s}u; t += ${Kt}u) {
`;u+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,u+=`    var leg: array<vec2<f32>, 5>;
`;for(let l=0;l<e;l++){let d=`${i}u + t + ${l*s}u`;if(l===0)u+=`    leg[0] = smem[${d}];
`;else{let p=n*ki*l/(e*t);u+=`    { let a = ${tr(p)} * angleUnit; leg[${l}] = cmul(smem[${d}], vec2<f32>(cos(a), sin(a))); }
`}}if(u+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)u+=`    ${o(0)} = leg[0] + leg[1];
    ${o(1)} = leg[0] - leg[1];
`;else if(e===4){let l=n<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";u+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,u+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,u+=`    let oddRot = ${l};
`,u+=`    ${o(0)} = evenSum + oddSum;
    ${o(1)} = evenDiff + oddRot;
`,u+=`    ${o(2)} = evenSum - oddSum;
    ${o(3)} = evenDiff - oddRot;
`}else for(let l=0;l<e;l++){let d=["leg[0]"];for(let p=1;p<e;p++){let c=n*ki*(p*l)/e,f=tr(Math.cos(c)),h=tr(Math.sin(c));d.push(`vec2<f32>(leg[${p}].x*${f} - leg[${p}].y*${h}, leg[${p}].x*${h} + leg[${p}].y*${f})`)}u+=`    ${o(l)} = ${d.join(" + ")};
`}return`${u}  }
  workgroupBarrier();
`},il=(e,t,r)=>{let i="",n=1,s=0;for(let a of e)i+=rl(a,n,t,s,r),n*=a,s=Yr-s;return{code:i,resultOffset:s}},nl=(e,t,r,i,n)=>{let s=e.dims,a=s.length,o=s[a-1],u=s[t],l=r&&i?(u-1)*2:u;n!==void 0&&(l=n);let d=r&&i?1:2,p=i&&!r?Math.floor(l/2)+1:l,c=s.slice();c[t]=p,c[a-1]=d;let f=1;for(let _=t+1;_<a-1;_++)f*=s[_];let h=C.size(s)/o/u;return{dataType:e.dataType,outputDims:c,length:l,signalLength:u,inner:f,batch:h,inputComponents:o,outputComponents:d,outputLength:p,inverse:r,onesided:i}},On=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),Rn=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],Bn=(e,t,r)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,r),sl=e=>{let{dataType:t,length:r,inputComponents:i,outputComponents:n,inverse:s,onesided:a}=e,o=Ye(t),u=s?1:-1,l=s?1/r:1,d=Mn(r),p=c=>{let f=M("x",t,[1]),h=G("y",t,[1]),_=k=>{let T=`inBase + (${k}) * uniforms.inner * ${i}u`,E=`f32(${f.getByOffset(T)})`,A=i===2?`f32(${f.getByOffset(`${T} + 1u`)})`:"0.0";return`vec2<f32>(${E}, ${A})`},w;if(s&&a){let k=Math.floor(r/2)+1,T=r%2===0?`select(provided, provided - 1u, provided == ${k}u)`:"provided";w=`
    let provided = min(uniforms.signalLength, ${k}u);
    for (var i = local_idx; i < ${r}u; i += ${Kt}u) {
      if (i < provided) { smem[i] = ${_("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${T}; k += ${Kt}u) {
      let h = smem[k];
      smem[${r}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else w=`
    let loadCount = min(uniforms.signalLength, ${r}u);
    for (var i = local_idx; i < ${r}u; i += ${Kt}u) {
      if (i < loadCount) { smem[i] = ${_("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:g,resultOffset:m}=il(d,r,u),$=l===1?`smem[${m}u + i]`:`smem[${m}u + i] * ${tr(l)}`,b=n===2?h.setByOffset("off + 1u",`${o}(v.y)`):"";return`
  ${Bn(c,f,h)}
  var<workgroup> smem: array<vec2<f32>, ${2*Yr}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${c.mainStart(Kt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${i}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${n}u;
    ${w}
${g}    for (var i = local_idx; i < uniforms.outputLength; i += ${Kt}u) {
      let v = ${$};
      let off = outBase + i * uniforms.inner * ${n}u;
      ${h.setByOffset("off",`${o}(v.x)`)}
      ${b}
    }
  }`};return{name:"DFT",shaderCache:{hint:On(e,"fft"),inputDependencies:["type"]},getShaderSource:p,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:Rn(e),dispatchGroup:{x:e.batch}})}},al=e=>{let{dataType:t,length:r,inputComponents:i,outputComponents:n,inverse:s,onesided:a}=e,o=Ye(t),u=s?1:-1,l=s?1/r:1,d=p=>{let c=M("x",t,[1]),f=G("y",t,[1]),h=$=>{let b=`inBase + (${$}) * uniforms.inner * ${i}u`,k=`f32(${c.getByOffset(b)})`,T=i===2?`f32(${c.getByOffset(`${b} + 1u`)})`:"0.0";return`vec2<f32>(${k}, ${T})`},_=s&&a?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(r/2)+1}u);
    if (k < provided) { return ${h("k")}; }
    let m = ${r}u - k;
    if (m < provided) {
      let h = ${h("m")};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${h("n")}; }
    return vec2<f32>(0.0, 0.0);
  }`,w=`
      let angle = ${tr(u*ki)} * f32(knMod) / ${tr(r)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${r}u) { knMod -= ${r}u; }`,g=n===2?f.setByOffset("off + 1u",`${o}(v.y)`):"",m=l===1?"acc":`acc * ${tr(l)}`;return`
  ${Bn(p,c,f)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${_}
  ${p.mainStart(Kt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${i}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${n}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${Kt}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${r}u; n++) {${w}
      }
      let v = ${m};
      let off = outBase + k * uniforms.inner * ${n}u;
      ${f.setByOffset("off",`${o}(v.x)`)}
      ${g}
    }
  }`};return{name:"DFT",shaderCache:{hint:On(e,"direct"),inputDependencies:["type"]},getShaderSource:d,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:Rn(e),dispatchGroup:{x:e.batch}})}},Dn=e=>{if(!e||e.dataType===0)return;if(C.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},ol=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let r=t[t.length-1];if(r!==1&&r!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},ul=(e,t)=>{ol(e.inputs);let r=e.inputs[0],i=r.dims.length,n=t.inverse!==0,s=t.onesided!==0,a=Dn(e.inputs[1]);if(a!==void 0&&a<=0)throw new Error("dft_length must be greater than zero.");let o=C.normalizeAxis(Dn(e.inputs[2])??t.axis,i);if(o===i-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(n&&s&&r.dims[i-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let u=nl(r,o,n,s,a);if(u.length<=0)throw new Error(`Invalid DFT length: ${u.length}`);let l=u.length<=Yr&&Mn(u.length)!==void 0?sl(u):al(u);e.compute(l,{inputs:[0]})},ll=e=>Ee({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),Si,Jr,Pn,dl,pl,cl,hl,Nn,fl,ml,gl,Sh=x(()=>{"use strict";ee(),le(),Le(),pe(),Si="[a-zA-Z]|\\.\\.\\.",Jr="("+Si+")+",Pn="^"+Jr+"$",dl="("+Jr+",)*"+Jr,pl="^"+dl+"$",cl=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},hl=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,i]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(pl)))throw new Error("Invalid LHS term");if(r.split(",").forEach((n,s)=>{let a=e[s].dims.slice();if(!n.match(RegExp(Pn)))throw new Error("Invalid LHS term");let o=this.processTerm(n,!0,a,s);this.lhs.push(o)}),i==="")i+=[...this.symbolToInfo.entries()].filter(([n,s])=>s.count===1||n==="...").map(([n])=>n).join("");else if(!i.match(RegExp(Jr)))throw new Error("Invalid RHS");i.match(RegExp(Si,"g"))?.forEach(n=>{if(n==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let s=this.symbolToInfo.get(n);if(s===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(s.dimValue)}}),this.rhs=this.processTerm(i,!1,this.outputDims)}addSymbol(e,t,r){let i=this.symbolToInfo.get(e);if(i!==void 0){if(i.dimValue!==t&&i.count!==1)throw new Error("Dimension mismatch");i.count++,i.inputIndices.push(r)}else i={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,i)}processTerm(e,t,r,i=-1){let n=r.length,s=!1,a=[],o=0;if(!e.match(RegExp(Pn))&&!t&&e!=="")throw new Error("Invalid LHS term");let u=e.match(RegExp(Si,"g")),l=new cl(i);return u?.forEach((d,p)=>{if(d==="..."){if(s)throw new Error("Only one ellipsis is allowed per input term");s=!0;let c=n-u.length+1;if(c<0)throw new Error("Ellipsis out of bounds");if(a=r.slice(o,o+c),this.hasEllipsis){if(this.ellipsisDims.length!==a.length||this.ellipsisDims.toString()!==a.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=a;else throw new Error("Ellipsis must be specified in the LHS");for(let f=0;f<a.length;f++){let h=String.fromCharCode(48+f);l.addSymbol(h,p+f),this.addSymbol(h,r[o++],i)}}else l.addSymbol(d,p+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(d,r[o++],i)}),l}},Nn=e=>e+"_max",fl=(e,t,r,i)=>{let n=e.map(l=>l.length).map((l,d)=>M(`input${d}`,t,l)),s=C.size(i),a=G("output",t,i.length),o=[...r.symbolToInfo.keys()].filter(l=>!r.rhs.symbolToIndices.has(l)),u=l=>{let d=[],p="var prod = 1.0;",c="var sum = 0.0;",f="sum += prod;",h=[],_=[],w=[],g=[],m=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((b,k)=>{if(r.rhs.symbolToIndices.has(k)){let T=r.rhs.symbolToIndices.get(k)?.[0];T!==void 0&&r.lhs.forEach((E,A)=>{if(b.inputIndices.includes(A)){let P=E.symbolToIndices.get(k);if(P===void 0)throw new Error("Invalid symbol error");P.forEach(q=>{d.push(`${n[A].indicesSet(`input${A}Indices`,q,a.indicesGet("outputIndices",T))}`)})}})}else r.lhs.forEach((T,E)=>{if(b.inputIndices.includes(E)){let A=T.symbolToIndices.get(k);if(A===void 0)throw new Error("Invalid symbol error");A.forEach(P=>{h.push(`${n[E].indicesSet(`input${E}Indices`,P,`${k}`)}`)}),g.push(`prod *= ${n[E].getByIndices(`input${E}Indices`)};`)}}),_.push(`for(var ${k}: u32 = 0; ${k} < uniforms.${Nn(k)}; ${k}++) {`),w.push("}")});let $=m?[...d,`let sum = ${n.map((b,k)=>b.getByIndices(`input${k}Indices`)).join(" * ")};`]:[...d,c,..._,...h,p,...g,f,...w];return`
            ${l.registerUniforms(o.map(b=>({name:`${Nn(b)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...n,a)}

            ${l.mainStart()}
            ${l.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${a.offsetToIndices("global_idx")};
            ${n.map((b,k)=>`var input${k}Indices: ${n[k].type.indices};`).join(`
`)}
            ${$.join(`
`)};
            ${a.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let l=o.filter(p=>r.symbolToInfo.has(p)).map(p=>({type:12,data:r.symbolToInfo.get(p)?.dimValue||0}));l.push({type:12,data:s});let d=e.map((p,c)=>[...Z(p)]).reduce((p,c)=>p.concat(c),l);return d.push(...Z(i)),{outputs:[{dims:i,dataType:t}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:d}},getShaderSource:u}},ml=(e,t)=>{let r=new hl(e.inputs,t.equation),i=r.outputDims,n=e.inputs.map((s,a)=>s.dims);e.compute(fl(n,e.inputs[0].dataType,r,i))},gl=e=>{let t=e.equation.replace(/\s+/g,"");return Ee({equation:t})}}),_l,Un,yl,wl,$l,Th=x(()=>{"use strict";ee(),le(),pe(),_l=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=r.length<t.length?0:r.length-t.length,n=t.length<r.length?0:t.length-r.length;for(;i<r.length&&n<t.length;++i,++n)if(r[i]!==t[n]&&r[i]!==1&&t[n]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Un=(e,t)=>{let r=e.length-t.length,i=[];for(let n=0;n<r;++n)i.push(e[n]);for(let n=0;n<t.length;++n)i.push(t[n]===1?e[n+r]:t[n]);return i},yl=(e,t)=>e.length>t.length?Un(e,t):Un(t,e),wl=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=yl(t,r),n=e[0].dataType,s=n===9||C.size(t)===1,a=n===9||t.length>0&&t[t.length-1]%4===0?4:1,o=s||i.length>0&&i[i.length-1]%4===0?4:1,u=Math.ceil(C.size(i)/o),l=p=>{let c=M("input",n,t.length,a),f=G("output",n,i.length,o),h;if(n===9){let _=(w,g,m="")=>`
          let outputIndices${g} = ${f.offsetToIndices(`outputOffset + ${g}u`)};
          let offset${g} = ${c.broadcastedIndicesToOffset(`outputIndices${g}`,f)};
          let index${g} = offset${g} / 4u;
          let component${g} = offset${g} % 4u;
          ${w}[${g}] = ${m}(${c.getByOffset(`index${g}`)}[component${g}]);
        `;h=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${_("data",0,"u32")}
        ${_("data",1,"u32")}
        ${_("data",2,"u32")}
        ${_("data",3,"u32")}
        ${f.setByOffset("global_idx","data")}
      }`}else h=`
        let outputIndices = ${f.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${c.broadcastedIndicesToOffset("outputIndices",f)};
        let data = ${f.type.value}(${c.getByOffset(`inputOffset / ${a}`)});
        ${f.setByOffset("global_idx","data")}
      }`;return`
    ${p.registerUniform("vec_size","u32").declareVariables(c,f)}
    ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${h}`},d=[{type:12,data:u},...Z(t,i)];return{name:"Expand",shaderCache:{hint:`${i.length};${a}${o}`,inputDependencies:["rank"]},getShaderSource:l,getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d})}},$l=e=>{_l(e.inputs),e.compute(wl(e.inputs),{inputs:[0]})}}),bl,vl,Ih=x(()=>{"use strict";ee(),le(),pe(),gn(),bl=e=>{let t=e[0].dataType,r=C.size(e[0].dims),i=C.size(e[1].dims),n=i%4===0,s=a=>{let o=M("x",t,[1],4),u=M("bias",t,[1],4),l=G("y",t,[1],4),d=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],p=f=>`
      let bias${f}_offset: u32 = (global_idx * 4 + ${f}) % uniforms.bias_size;
      let bias${f} = ${u.getByOffset(`bias${f}_offset / 4`)}[bias${f}_offset % 4];`,c=n?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${p(0)}${p(1)}${p(2)}${p(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${a.registerUniforms(d).declareVariables(o,u,l)}

    ${fn(Ye(t))}

    ${a.mainStart(Rr)}
      ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${c}
      let x_in = x + bias;
      ${l.setByOffset("global_idx",mn("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${n}`,inputDependencies:["type","type"]},getShaderSource:s,getRunData:a=>({outputs:[{dims:a[0].dims,dataType:a[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:i}],dispatchGroup:{x:Math.ceil(r/Rr/4)}})}},vl=e=>{e.inputs.length<2||C.size(e.inputs[1].dims)===0?Xo(e):e.compute(bl(e.inputs))}}),xl,kl,Sl,Tl,Eh=x(()=>{"use strict";ee(),le(),Le(),pe(),xl=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},kl=(e,t)=>{let r=e[0].dims,i=e[1].dims,n=r.length,s=C.normalizeAxis(t.axis,n),a=r.slice(0);a.splice(s,1,...i);let o=r[s],u=e[0].dataType===9?4:1,l=Math.ceil(C.size(a)/u),d=[{type:12,data:l},{type:6,data:o},{type:12,data:s},...Z(e[0].dims,e[1].dims,a)],p=c=>{let f=M("data",e[0].dataType,e[0].dims.length,u),h=M("inputIndices",e[1].dataType,e[1].dims.length),_=G("output",e[0].dataType,a.length,u),w=m=>{let $=i.length,b=`var indicesIndices${m}  = ${h.type.indices}(0);`;for(let k=0;k<$;k++)b+=`${$>1?`indicesIndices${m}[${k}]`:`indicesIndices${m}`} = ${a.length>1?`outputIndices${m}[uniforms.axis + ${k}]`:`outputIndices${m}`};`;b+=`
          var idx${m} = ${h.getByIndices(`indicesIndices${m}`)};
          if (idx${m} < 0) {
            idx${m} = idx${m} + uniforms.axisDimLimit;
          }
          var dataIndices${m} : ${f.type.indices};
        `;for(let k=0,T=0;k<n;k++)k===s?(b+=`${n>1?`dataIndices${m}[${k}]`:`dataIndices${m}`} = u32(idx${m});`,T+=$):(b+=`${n>1?`dataIndices${m}[${k}]`:`dataIndices${m}`} = ${a.length>1?`outputIndices${m}[${T}]`:`outputIndices${m}`};`,T++);return b},g;if(e[0].dataType===9){let m=($,b,k="")=>`
          let outputIndices${b} = ${_.offsetToIndices(`outputOffset + ${b}u`)};
          ${w(b)};
          let offset${b} = ${f.indicesToOffset(`dataIndices${b}`)};
          let index${b} = offset${b} / 4u;
          let component${b} = offset${b} % 4u;
          ${$}[${b}] = ${k}(${f.getByOffset(`index${b}`)}[component${b}]);
        `;g=`
        let outputOffset = global_idx * ${u};
        var value = vec4<u32>(0);
        ${m("value",0,"u32")}
        ${m("value",1,"u32")}
        ${m("value",2,"u32")}
        ${m("value",3,"u32")}
        ${_.setByOffset("global_idx","value")}
      `}else g=`
      let outputIndices = ${_.offsetToIndices("global_idx")};
      ${w("")};
      let value = ${f.getByIndices("dataIndices")};
      ${_.setByOffset("global_idx","value")};
      `;return`
      ${c.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(f,h,_)}
      ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${g}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d}),getShaderSource:p}},Sl=e=>Ee({axis:e.axis}),Tl=(e,t)=>{let r=e.inputs;xl(r),e.compute(kl(e.inputs,t))}}),Il,El,zl,zh=x(()=>{"use strict";ee(),le(),pe(),Il=(e,t,r,i,n,s,a,o,u)=>{let l=[{type:12,data:s},{type:12,data:i},{type:12,data:n},{type:12,data:r},{type:12,data:a},{type:12,data:o},{type:12,data:u}],d=[s];l.push(...Z(t.dims,d));let p=c=>{let f=M("indices_data",t.dataType,t.dims.length),h=G("input_slice_offsets_data",12,1,1),_=[f,h],w=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:n.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${c.registerUniforms(w).declareVariables(..._)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${n.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${n.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:l}),getShaderSource:p},{inputs:[t],outputs:[-1]})[0]},El=(e,t)=>{let r=e.inputs,i=r[0].dims,n=r[0].dataType,s=r[1].dims,a=s[s.length-1],o=C.sizeToDimension(s,s.length-1),u=C.sizeFromDimension(i,t.batchDims+a),l=C.sizeToDimension(i,t.batchDims),d=C.sizeFromDimension(i,t.batchDims),p=o/l,c=new Array(a),f=u;for(let b=0;b<a;++b)c[a-1-b]=f,f*=i[t.batchDims+a-1-b];let h=Il(e,r[1],c,t.batchDims,i,o,p,d,a),_=t.batchDims+a;if(_>i.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let w=s.slice(0,-1).concat(i.slice(_)),g=C.size(w),m=[{type:12,data:g},{type:12,data:u},...Z(r[0].dims,h.dims,w)],$=b=>{let k=M("data",r[0].dataType,r[0].dims.length),T=M("slice_offsets",12,h.dims.length),E=G("output",r[0].dataType,w.length);return`
          ${b.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(k,T,E)}
            ${b.mainStart()}
            ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:w,dataType:n}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:m}),getShaderSource:$},{inputs:[r[0],h]})},zl=e=>({batchDims:e.batch_dims,cacheKey:""})}),Cl,Al,Ml,Ol,Ch=x(()=>{"use strict";ee(),le(),Le(),pe(),Cl=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=C.normalizeAxis(t.quantizeAxis,e[0].dims.length),i=t.blockSize,n=e[0],s=e[2],a=e.length===4?e[3]:void 0;if(s.dims.length!==n.dims.length||!n.dims.map((o,u)=>u===r?Math.ceil(o/i)===s.dims[u]:o===s.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(a){if(a.dataType!==n.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(a.dims.length!==s.dims.length||!a.dims.map((o,u)=>o===s.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Al=(e,t)=>{let r=e[0].dims,i=e[1].dims,n=r.length,s=C.normalizeAxis(t.gatherAxis,n),a=C.normalizeAxis(t.quantizeAxis,n),o=r.slice(0);o.splice(s,1,...i);let u=C.size(o),l=e[2].dataType,d=e[0].dataType===22,p=[{type:12,data:u},{type:12,data:a},{type:12,data:s},{type:12,data:t.blockSize},...Z(...e.map((f,h)=>f.dims),o)],c=f=>{let h=M("data",e[0].dataType,e[0].dims.length),_=M("inputIndices",e[1].dataType,e[1].dims.length),w=M("scales",e[2].dataType,e[2].dims.length),g=e.length>3?M("zeroPoint",e[3].dataType,e[3].dims.length):void 0,m=G("output",l,o.length),$=[h,_,w];g&&$.push(g);let b=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${f.registerUniforms(b).declareVariables(...$,m)}
        ${f.mainStart()}
        let output_indices = ${m.offsetToIndices("global_idx")};
        var indices_indices = ${_.type.indices}(0);
        ${i.length>1?`
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${m.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${_.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${m.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${h.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${m.indicesGet("output_indices","i")};
          ${h.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${_.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[s]};
        }
        ${h.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${m.indicesGet("output_indices",`i + ${i.length} - 1`)};
          ${h.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${h.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${h.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${d?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${w.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${w.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${w.getByIndices("scale_indices")};
        ${g?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${g.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${g.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${d?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Ye(l)}(quantized_data - zero_point) * scale;
        ${m.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((f,h)=>h!==1).map(f=>f.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(f,h)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:l}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:p}),getShaderSource:c}},Ml=(e,t)=>{let r=e.inputs;Cl(r,t),e.compute(Al(e.inputs,t))},Ol=e=>Ee({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Rl,Bl,Dl,Pl,Ah=x(()=>{"use strict";ee(),le(),Le(),pe(),Rl=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Bl=(e,t)=>{let r=e[0].dims,i=e[0].dataType,n=r.length,s=e[1].dims,a=e[1].dataType,o=C.normalizeAxis(t.axis,n),u=r[o],l=s.slice(0),d=C.size(l),p=M("input",i,n),c=M("indicesInput",a,s.length),f=G("output",i,l.length),h=[{type:12,data:d},{type:6,data:u},{type:12,data:o}];return h.push(...Z(r,s,l)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:h}),getShaderSource:_=>`
      ${_.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(p,c,f)}
      ${_.mainStart()}
      ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${f.offsetToIndices("global_idx")};

      var idx = ${c.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${p.type.indices}(outputIndices);
      ${p.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${p.getByIndices("inputIndices")};

      ${f.setByOffset("global_idx","value")};
  }`}},Dl=e=>Ee({axis:e.axis}),Pl=(e,t)=>{let r=e.inputs;Rl(r),e.compute(Bl(e.inputs,t))}}),Nl,Ul,Ll,Fl,Mh=x(()=>{"use strict";ee(),le(),pe(),Nl=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Ul=(e,t)=>{let r=e[0].dims.slice(),i=e[1].dims.slice(),[n,s,a]=Fs.getShapeOfGemmResult(r,t.transA,i,t.transB,e.length===3?e[2].dims:void 0),o=[n,s];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,l=Math.ceil(s/u),d=Math.ceil(n/u),p=!0,c=C.size(o),f=[{type:12,data:p?l:c},{type:12,data:n},{type:12,data:s},{type:12,data:a},{type:1,data:t.alpha},{type:1,data:t.beta}],h=["type","type"];e.length===3&&(f.push(...Z(e[2].dims)),h.push("rank")),f.push(...Z(o));let _=g=>{let m="";t.transA&&t.transB?m="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?m="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?m="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(m="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let $=t.alpha===1?"":"value *= uniforms.alpha;",b=M("a",e[0].dataType,e[0].dims),k=M("b",e[1].dataType,e[1].dims),T=b.type.value,E=null,A=[b,k];e.length===3&&(E=M("c",e[2].dataType,e[2].dims.length),A.push(E));let P=G("output",e[0].dataType,o.length);A.push(P);let q=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${g.registerUniforms(q).declareVariables(...A)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${T}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${m}
    }

    ${$}
    ${E!=null?`let cOffset = ${E.broadcastedIndicesToOffset("vec2(m, n)",P)}; value += ${T}(uniforms.beta) * ${E.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},w=g=>{let m=M("a",e[0].dataType,e[0].dims),$=M("b",e[1].dataType,e[1].dims),b=null,k=[m,$];e.length===3&&(b=M("c",e[2].dataType,e[2].dims.length),k.push(b));let T=G("output",e[0].dataType,o.length);k.push(T);let E=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],A="",P="";t.transA&&t.transB?(P=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${$.type.value}(0);
      }
      `,A="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(P=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${$.type.value}(0);
      }
      `,A="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(P=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${$.type.value}(0);
      }
      `,A="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(P=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${$.type.value}(0);
      }
      `,A="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let q=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${g.registerUniforms(E).declareVariables(...k)}
  var<workgroup> tile_a: array<array<${m.type.storage}, ${u}>, ${u}>;
  var<workgroup> tile_b: array<array<${$.type.storage}, ${u}>, ${u}>;
  ${g.mainStart([u,u,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${u};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${u};
    let num_tiles = (uniforms.K - 1) / ${u} + 1;
    var k_start = 0u;
    var value = ${T.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${P}
      k_start = k_start + ${u};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${u}; k++) {
        ${A}
      }
      workgroupBarrier();
    }

    ${q}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${b!=null?`let cOffset = ${b.broadcastedIndicesToOffset("vec2(m, n)",T)}; value += ${T.type.value}(uniforms.beta) * ${b.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return p?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:l*d},programUniforms:f}),getShaderSource:w}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:f}),getShaderSource:_}},Ll=e=>{let t=e.transA,r=e.transB,i=e.alpha,n=e.beta;return{transA:t,transB:r,alpha:i,beta:n,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},Fl=(e,t)=>{Nl(e.inputs),e.compute(Ul(e.inputs,t))}}),Pt,Qt,_r,yr,ql,Wl,Gl,Vl,Hl,jl,Kl,Ql,Xl,Zl,Oh=x(()=>{"use strict";ee(),le(),Le(),pe(),[Pt,Qt,_r,yr]=[0,1,2,3],ql=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Wl=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Gl=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Vl=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Hl=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,jl=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${Pt}] = batch;
     indices[${Qt}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${_r}] = u32(r);
            indices[${yr}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${_r}] = u32(clamp(r, 0, H - 1));
          indices[${yr}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${_r}] = gs_reflect(r, border[1], border[3]);
          indices[${yr}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Kl=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${Pt}], indices[${Qt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${Pt}], indices[${Qt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${Pt}], indices[${Qt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${Pt}], indices[${Qt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${Pt}], indices[${Qt}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${Pt}], indices[${Qt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Ql=(e,t)=>{let r=M("x",e[0].dataType,e[0].dims.length),i=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],n=M("grid",e[1].dataType,i.length,2),s=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(s=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[Pt,Qt,_r,yr]=[0,3,1,2]);let a=G("output",e[0].dataType,s.length),o=r.type.value,u=C.size(s),l=[{type:12,data:u},...Z(e[0].dims,i,s)],d=p=>`
  ${p.registerUniform("output_size","u32").declareVariables(r,n,a)}
  ${Wl}
  ${Gl(o)}
  ${Vl(t)}
  ${Hl(t)}
  ${jl(r,o,t)}

  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${_r}]);
      let W_in = i32(uniforms.x_shape[${yr}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${a.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${Pt}], indices[${_r}], indices[${yr}]);
      let nxy = ${n.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Kl(a,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:p=>{let c=C.size(s);return{outputs:[{dims:s,dataType:p[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:l}},getShaderSource:d}},Xl=(e,t)=>{ql(e.inputs),e.compute(Ql(e.inputs,t))},Zl=e=>Ee({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),ht,Yl,Jl,Ln,ed,ei,td,rd=x(()=>{"use strict";ee(),le(),Le(),en(),cn(),pe(),er(),ht=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Yl=(e,t)=>{let r=e[0],i=ht(e,1),n=ht(e,2),s=ht(e,3),a=ht(e,4),o=ht(e,5),u=ht(e,6),l=ht(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let d=r.dims[0],p=r.dims[1],c=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],f=p,h=0,_=0,w=Math.floor(c/t.numHeads);if(u&&l&&C.size(u.dims)&&C.size(l.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==d||u.dims[1]!==t.numHeads||u.dims[3]!==w)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(l.dims[0]!==d||l.dims[1]!==t.numHeads||l.dims[3]!==w)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==l.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(l.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');h=u.dims[2],_=u.dims[2]}else if(u&&C.size(u.dims)||l&&C.size(l.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let g;if(i&&C.size(i.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(i.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');g=2,f=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==w)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');g=5,f=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==w)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');g=0,f=i.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');g=3}if(s&&C.size(s.dims)>0){if(s.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(i&&i.dims.length===5&&i.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let m=h+f,$=0;if(a&&C.size(a.dims)>0){$=8;let E=a.dims;throw E.length===1?E[0]===d?$=1:E[0]===3*d+2&&($=3):E.length===2&&E[0]===d&&E[1]===m&&($=5),$===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let b=!1,k=c;if(n&&C.size(n.dims)>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(f!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');k=n.dims[2]}else{if(f!==n.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');k=n.dims[1]*n.dims[3],b=!0}}let T=!1;if(a&&C.size(a.dims)>0)throw new Error("Key padding mask is not supported");if(o&&C.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==d||o.dims[1]!==t.numHeads||o.dims[2]!==p||o.dims[3]!==m)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:d,sequenceLength:p,pastSequenceLength:h,kvSequenceLength:f,totalSequenceLength:m,maxSequenceLength:_,inputHiddenSize:0,hiddenSize:c,vHiddenSize:k,headSize:w,vHeadSize:Math.floor(k/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:$,scale:t.scale,broadcastResPosBias:T,passPastInKv:b,qkvFormat:g}},Jl=e=>Ee({...e}),Ln=Ee({perm:[0,2,1,3]}),ed=(e,t,r,i,n,s,a)=>{let o=[i,n,s],u=C.size(o),l=[{type:12,data:u},{type:12,data:a},{type:12,data:s}],d=p=>{let c=G("qkv_with_bias",t.dataType,o),f=M("qkv",t.dataType,o),h=M("bias",r.dataType,o),_=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${p.registerUniforms(_).declareVariables(f,h,c)}
  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:l}),getShaderSource:d},{inputs:[t,r],outputs:[-1]})[0]},ei=(e,t,r,i,n,s,a,o)=>{let u=s;if(a&&C.size(a.dims)>0){if(i===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=ed(e,s,a,t,i,r*n,o),u=u.reshape([t,i,r,n]),r===1||i===1?u:e.compute($t(u,Ln.perm),{inputs:[u],outputs:[-1]})[0]}else return s.dims.length===3&&(u=s.reshape([t,i,r,n])),r===1||i===1?u:e.compute($t(u,Ln.perm),{inputs:[u],outputs:[-1]})[0]},td=(e,t)=>{let r=Yl(e.inputs,t),i=e.inputs[0],n=ht(e.inputs,1),s=ht(e.inputs,2),a=ht(e.inputs,3),o=ht(e.inputs,4),u=ht(e.inputs,5),l=ht(e.inputs,6),d=ht(e.inputs,7);if(i.dims.length===5)throw new Error("Packed QKV is not implemented");if(n?.dims.length===5)throw new Error("Packed KV is not implemented");let p=n&&s&&n.dims.length===4&&s.dims.length===4,c=ei(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,i,a,0);if(p)return Kr(e,c,n,s,o,void 0,l,d,u,r);if(!n||!s)throw new Error("key and value must be provided");let f=ei(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,n,a,r.hiddenSize),h=ei(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,s,a,2*r.hiddenSize);Kr(e,c,f,h,o,void 0,l,d,u,r)}}),id,nd,sd,ad,Fn,od,ud,ld=x(()=>{"use strict";ee(),le(),Le(),pe(),id=e=>{if(!e||e.length<1)throw new Error("too few inputs")},nd=(e,t)=>{let r=[],i=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),i=r.length),Ee({numOutputs:i,axis:t.axis,splitSizes:r})},sd=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${X("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,ad=e=>{let t=e.length,r=[];for(let i=0;i<t;++i){let n=e[i].setByIndices("indices","input[global_idx]");t===1?r.push(n):i===0?r.push(`if (output_number == ${i}u) { ${n} }`):i===t-1?r.push(`else { ${n} }`):r.push(`else if (output_number == ${i}) { ${n} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},Fn=(e,t)=>{let r=e[0].dims,i=C.size(r),n=e[0].dataType,s=C.normalizeAxis(t.axis,r.length),a=new Array(t.numOutputs),o=M("input",n,r.length),u=new Array(t.numOutputs),l=[],d=[],p=0,c=[{type:12,data:i}];for(let h=0;h<t.numOutputs;h++){p+=t.splitSizes[h],u[h]=p;let _=r.slice();_[s]=t.splitSizes[h],d.push(_),a[h]=G(`output${h}`,n,_.length),l.push({dims:d[h],dataType:e[0].dataType})}c.push({type:12,data:u},...Z(r,...d));let f=h=>`
  ${h.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...a)}
  ${sd(u.length)}
  ${ad(a)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",s)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${X("uniforms.size_in_split_axis","output_number - 1u",u.length)};
      ${o.indicesSet("indices",s,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:f,getRunData:()=>({outputs:l,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:c})}},od=(e,t)=>{id(e.inputs);let r=e.inputs.length===1?t:nd(e.inputs,t);e.compute(Fn(e.inputs,r),{inputs:[0]})},ud=e=>{let t=e.axis,r=e.splitSizes,i=e.numOutputs<0?r.length:e.numOutputs;if(i!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return Ee({axis:t,numOutputs:i,splitSizes:r})}}),dd,Ti,pd,cd=x(()=>{"use strict";ee(),le(),Le(),pe(),dd=(e,t)=>{let[r,i,n,s]=e,{numHeads:a,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!C.areEqual(i.dims,[])&&!C.areEqual(i.dims,[1])&&i.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(s.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${s.dims.length}`);if(!C.areEqual(n.dims,s.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&a===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=r.dims[0],l=r.dims[r.dims.length-2],d=n.dims[0],p=C.sizeFromDimension(r.dims,1)/l,c=o===0?n.dims[1]*2:p/a;if(o>c)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(i.dims.length===2){if(u!==i.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);if(l!==i.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`)}if(l>d)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(c/2!==n.dims[1]&&o/2!==n.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${n.dims[1]}`)},Ti=(e,t)=>{let{interleaved:r,numHeads:i,rotaryEmbeddingDim:n,scale:s}=t,a=e[0].dims[0],o=C.sizeFromDimension(e[0].dims,1),u=e[0].dims[e[0].dims.length-2],l=o/u,d=e[2].dims[1],p=n===0?d*2:l/i,c=new Array(a,u,l/p,p-d),f=C.computeStrides(c),h=[{type:1,data:s},{type:12,data:c},{type:12,data:f},...e[0].dims.length===3?new Array({type:12,data:[o,l,p,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,p,u*p,1]}):[],...Z(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],_=w=>{let g=M("input",e[0].dataType,e[0].dims.length),m=M("position_ids",e[1].dataType,e[1].dims.length),$=M("cos_cache",e[2].dataType,e[2].dims.length),b=M("sin_cache",e[3].dataType,e[3].dims.length),k=G("output",e[0].dataType,e[0].dims.length);return w.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:c.length},{name:"global_strides",type:"u32",length:f.length},{name:"input_output_strides",type:"u32",length:f.length}]),`
        ${w.declareVariables(g,m,$,b,k)}

        ${w.mainStart(Rr)}
          let half_rotary_emb_dim = uniforms.${$.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${w.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${m.broadcastedIndicesToOffset("bsnh.xy",G("",m.type.tensor,2))};
            let position_id =
                u32(${m.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${g.getByOffset("i")} * ${$.get("position_id","bsnh[3]")} -
                ${g.getByOffset("j")} * ${b.get("position_id","bsnh[3]")};
            ${k.setByOffset("i","re")}
            let im = ${g.getByOffset("i")} * ${b.get("position_id","bsnh[3]")} +
                ${g.getByOffset("j")} * ${$.get("position_id","bsnh[3]")};
            ${k.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${k.setByOffset("k",g.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Ee({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:_,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(C.size(c)/Rr)},programUniforms:h})}},pd=(e,t)=>{dd(e.inputs,t),e.compute(Ti(e.inputs,t))}}),hd,fd,qn,md,gd,Rh=x(()=>{"use strict";Le(),ee(),cn(),rd(),ld(),er(),cd(),pe(),hd=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],i=e[1],n=e[2],s=e[3],a=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=r.dims[0],l=r.dims[1],d=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],p=l,c=0,f=!i||i.dims.length===0,h=Math.floor(f?d/(t.numHeads+2*t.kvNumHeads):d/t.numHeads);f&&(d=h*t.numHeads);let _=s&&s.dims.length!==0,w=a&&a.dims.length!==0;if(_&&s.dims.length===4&&s.dims[0]===u&&s.dims[1]!==t.kvNumHeads&&s.dims[2]===t.kvNumHeads&&s.dims[3]===h)throw new Error("BSNH pastKey/pastValue is not supported");if(_&&w){if(s.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(a.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');c=s.dims[2]}else if(_||w)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let g=1;if(i&&i.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(r.dims[2]%i.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');p=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==h)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');p=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==h)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');p=i.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');g=3}let m=0,$=!1,b=t.kvNumHeads?h*t.kvNumHeads:d;if(n&&n.dims.length>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(p!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');b=n.dims[2]}else{if(p!==n.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');b=n.dims[1]*n.dims[3],$=!0}}let k=e.length>4?e[5]:void 0;if(k){if(k.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let T=k.dims.reduce((E,A)=>E*A,1);if(T!==u)throw new Error(`seqlens_k must have batch_size (${u}) elements, got ${T}.`);for(let E=0;E<k.dims.length;E++)if(k.dims[E]!==1&&k.dims[E]!==u)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${u}), got dims[${E}] = ${k.dims[E]}.`)}return{batchSize:u,sequenceLength:l,pastSequenceLength:c,kvSequenceLength:p,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:d,vHiddenSize:b,headSize:h,vHeadSize:Math.floor(b/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:m,scale:t.scale,broadcastResPosBias:!1,passPastInKv:$,qkvFormat:g}},fd=Ee({perm:[0,2,1,3]}),qn=(e,t,r)=>{let i=t,n=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(i=t.reshape([r.batchSize,r.kvSequenceLength,n,r.headSize]),i=e.compute($t(i,fd.perm),{inputs:[i],outputs:[-1]})[0]),i},md=(e,t,r,i)=>{let n=7,s=["type","type"],a=[e*t],o=e*t,u=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],l=d=>{let p=M("seq_lens",r.dataType,r.dims),c=M("total_seq_lens",i.dataType,i.dims),f=G("pos_ids",n,a),h=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${d.registerUniforms(h).declareVariables(p,c,f)}
  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${c.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${p.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${f.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${f.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${f.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:l}},gd=(e,t)=>{if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let r=hd(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let i=e.inputs[0],n=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,s=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,a=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,u=e.inputs.length>4?e.inputs[5]:void 0,l=e.inputs.length>5?e.inputs[6]:void 0,d=r.kvNumHeads?r.kvNumHeads:r.numHeads,p=Ee({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,d*r.headSize,d*r.headSize]}),[c,f,h]=!n&&!s?e.compute(Fn([i],p),{inputs:[i],outputs:[-1,-1,-1]}):[i,n,s],_,w;if(t.doRotary){let b=e.compute(md(r.batchSize,r.sequenceLength,u,l),{inputs:[u,l],outputs:[-1]})[0],k=e.inputs[7],T=e.inputs[8],E=Ee({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),A=[c,b,k,T],P=[-1];_=e.compute(Ti(A,E),{inputs:A,outputs:P})[0],A.splice(0,1,f);let q=Ee({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});w=e.compute(Ti(A,q),{inputs:A,outputs:P})[0]}let g=ei(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?_:c,void 0,0),m=qn(e,t.doRotary?w:f,r),$=qn(e,h,r);Kr(e,g,m,$,void 0,void 0,a,o,void 0,r,u,l)}}),Wn,_d,yd,wd,Bh=x(()=>{"use strict";ee(),le(),er(),pe(),Wn=(e,t,r,i,n,s,a,o)=>{let u=Fe(s),l=u===1?"f32":`vec${u}f`,d=u===1?"vec2f":`mat2x${u}f`,p=n*a,c=64;p===1&&(c=256);let f=[n,a,s/u],h=[n,a,2],_=["rank","type","type"],w=[];w.push(...Z(f,h));let g=m=>{let $=M("x",t.dataType,3,u),b=M("scale",r.dataType,r.dims),k=M("bias",i.dataType,i.dims),T=G("output",1,3,2),E=[$,b,k,T];return`
  var<workgroup> workgroup_shared : array<${d}, ${c}>;
  const workgroup_size = ${c}u;
  ${m.declareVariables(...E)}
  ${m.mainStart(c)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${l}(0);
    var squared_sum = ${l}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${l}(${$.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${d}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Jt("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${Jt("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${c}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:h,dataType:1}],dispatchGroup:{x:p},programUniforms:w}),getShaderSource:g},{inputs:[t,r,i],outputs:[-1]})[0]},_d=(e,t,r)=>{let i=t[0].dims,n=i,s=2,a=i[0],o=i[1],u=C.sizeFromDimension(i,s),l=Fe(u),d=C.size(n)/l,p=Wn(e,t[0],t[1],t[2],a,u,o,r.epsilon),c=[a,o,u/l],f=[a,o],h=["type","none"],_=w=>{let g=M("x",t[0].dataType,c.length,l),m=M("scale_shift",1,f.length,2),$=G("output",t[0].dataType,c.length,l),b=[g,m,$];return`
  ${w.registerUniform("output_size","u32").declareVariables(...b)}
  ${w.mainStart()}
  ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${$.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${m.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${g.getByOffset("global_idx")} * ${$.type.value}(scale_shift.x) + ${$.type.value}(scale_shift.y);
      ${$.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${l}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:[{type:12,data:d},...Z(c,f,c)]}),getShaderSource:_},{inputs:[t[0],p]})},yd=(e,t,r)=>{let i=t[0].dims,n=i,s=i[0],a=i[i.length-1],o=C.sizeFromDimension(i,1)/a,u=Fe(a),l=C.size(n)/u,d=[{type:12,data:o},{type:12,data:Math.floor(a/u)}],p=["type","type"],c=!1,f=[0,i.length-1];for(let g=0;g<i.length-2;g++)c=c||i[g+1]!==1,f.push(g+1);c=c&&i[i.length-1]!==1;let h=c?e.compute($t(e.inputs[0],f),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:i.length},(g,m)=>i[f[m]])),_=Wn(e,h,t[1],t[2],s,o,a,r.epsilon),w=g=>{let m=Ze(t[0].dataType),$=u===1?"vec2f":`mat${u}x2f`,b=E=>{let A=E===0?"x":"y",P=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${m}(${P}(scale.${A}))`;case 2:return`vec2<${m}>(${P}(scale[0].${A}, scale[1].${A}))`;case 4:return`vec4<${m}>(${P}(scale[0].${A}, scale[1].${A}, scale[2].${A}, scale[3].${A}))`;default:throw new Error(`Not supported compoents ${u}`)}},k=M("input",t[0].dataType,t[0].dims,u),T=G("output",t[0].dataType,n,u);return`
  @group(0) @binding(0) var<storage, read> input : array<${k.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${$}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${T.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${g.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${b(0)}, ${b(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d}),getShaderSource:w},{inputs:[t[0],_]})},wd=(e,t)=>{t.format==="NHWC"?yd(e,e.inputs,t):_d(e,e.inputs,t)}}),$d,bd,vd,Dh=x(()=>{"use strict";ee(),le(),pe(),$d=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},bd=(e,t,r)=>{let i=t.simplified,n=e[0].dims,s=e[1],a=!i&&e[2],o=n,u=C.normalizeAxis(t.axis,n.length),l=C.sizeToDimension(n,u),d=C.sizeFromDimension(n,u),p=C.size(s.dims),c=a?C.size(a.dims):0;if(p!==d||a&&c!==d)throw new Error(`Size of X.shape()[axis:] == ${d}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${p} and bias size of ${c}`);let f=[];for(let k=0;k<n.length;++k)k<u?f.push(n[k]):f.push(1);let h=Fe(d),_=["type","type"],w=[{type:12,data:l},{type:1,data:d},{type:12,data:Math.floor(d/h)},{type:1,data:t.epsilon}];a&&_.push("type");let g=r>1,m=r>2,$=k=>{let T=Ze(e[0].dataType),E=[M("x",e[0].dataType,e[0].dims,h),M("scale",s.dataType,s.dims,h)];a&&E.push(M("bias",a.dataType,a.dims,h)),E.push(G("output",e[0].dataType,o,h)),g&&E.push(G("mean_data_output",1,f)),m&&E.push(G("inv_std_output",1,f));let A=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${k.registerUniforms(A).declareVariables(...E)}
  ${k.mainStart()}
    ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${sn("f32",h)};
    var mean_square_vector = ${sn("f32",h)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Br(T,h,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Jt("mean_vector",h)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Jt("mean_square_vector",h)} / uniforms.norm_size ${i?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Br(T,h,"x[j + offset]")};
      let f32scale = ${Br(T,h,"scale[j]")};
      output[j + offset] = ${E[0].type.value}((f32input ${i?"":"- mean"}) * inv_std_dev * f32scale
        ${a?`+ ${Br(T,h,"bias[j]")}`:""}
      );
    }

    ${g?"mean_data_output[global_idx] = mean":""};
    ${m?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},b=[{dims:o,dataType:e[0].dataType}];return g&&b.push({dims:f,dataType:1}),m&&b.push({dims:f,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${h};${r};${i}`,inputDependencies:_},getRunData:()=>({outputs:b,dispatchGroup:{x:Math.ceil(l/64)},programUniforms:w}),getShaderSource:$}},vd=(e,t)=>{$d(e.inputs),e.compute(bd(e.inputs,t,e.outputCount))}}),xd,kd,Ph=x(()=>{"use strict";le(),$n(),kn(),xd=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},kd=e=>{xd(e.inputs);let t=Or.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],i=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&i<8)e.compute(wn(e.inputs,{activation:""},t));else{let n=t[t.length-2],s=C.size(e.inputs[0].dims.slice(0,-2)),a=C.size(e.inputs[1].dims.slice(0,-2));if(s!==1&&n===1&&a===1){let o=e.inputs[0].reshape([1,s,i]),u=e.inputs[1].reshape([1,i,r]),l=[1,s,r],d=[o,u];e.compute(bi(d,{activation:""},t,l),{inputs:d})}else e.compute(bi(e.inputs,{activation:""},t))}}}),Sd,Td,Id,Ed,zd,Nh=x(()=>{"use strict";ee(),le(),Le(),pe(),Sd=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],i=r.dims.length;if(r.dims[i-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let n=Math.floor((t.k+t.blockSize-1)/t.blockSize),s=t.blockSize/8*t.bits,a=e[1];if(!C.areEqual(a.dims,[t.n,n,s]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(C.size(o)!==t.n*n)throw new Error("scales input size error.");if(e.length===4){let u=e[3].dims,l=t.n*(t.bits===8?n:Math.floor((n*t.bits+7)/8));if(C.size(u)!==l)throw new Error("zeroPoints input size error.")}},Td=(e,t)=>{let r=e[0].dims,i=r.length,n=r[i-2],s=t.k,a=t.n,o=r.slice(0,i-2),u=C.size(o),l=e[1].dims[2]/4,d=e[0].dataType,p=Fe(t.k),c=Fe(l),f=Fe(a),h=o.concat([n,a]),_=n>1&&a/f%2===0?2:1,w=C.size(h)/f/_,g=64,m=[],$=[u,n,s/p],b=C.convertShape(e[1].dims).slice();b.splice(-1,1,l/c),m.push(...Z($)),m.push(...Z(b)),m.push(...Z(e[2].dims)),e.length===4&&m.push(...Z(C.convertShape(e[3].dims)));let k=[u,n,a/f];m.push(...Z(k));let T=E=>{let A=$.length,P=M("a",e[0].dataType,A,p),q=M("b",12,b.length,c),fe=M("scales",e[2].dataType,e[2].dims.length),re=[P,q,fe],ne=e.length===4?M("zero_points",12,e[3].dims.length):void 0;ne&&re.push(ne);let se=k.length,ue=G("output",e[0].dataType,se,f),ie=Ze(e[0].dataType),L=(()=>{switch(p){case 1:return`array<${ie}, 8>`;case 2:return`mat4x2<${ie}>`;case 4:return`mat2x4<${ie}>`;default:throw new Error(`${p}-component is not supported.`)}})(),Ae=Math.floor(32/t.bits),me=Math.floor(Ae/8),ce=()=>{let V="";for(let Q=0;Q<me;Q++){let Qe=Q*t.bits*4,ir=Qe+t.bits;V+=`
          // reuse a data (pass ${Q})
            var input_offset${Q>0?Q:""} = ${Q===0?P.indicesToOffset(`${P.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${Q>0?Q:""}: ${L};
            for (var j${Q>0?Q:""}: u32 = 0; j${Q>0?Q:""} < ${8/p}; j${Q>0?Q:""}++) {
              a_data${Q>0?Q:""}[j${Q>0?Q:""}] = ${P.getByOffset(`input_offset${Q>0?Q:""}`)};
              input_offset${Q>0?Q:""}++;
            }
          `;for(let mt=0;mt<f*_;mt++)V+=`
            b_value = ${c===1?`b${mt}_data`:`b${mt}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${Q*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${Qe}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${ir}u) & b_mask);`}
            b_quantized_values = ${L}(${Array.from({length:4},(st,tt)=>`${ie}(b_value_lower[${tt}]), ${ie}(b_value_upper[${tt}])`).join(", ")});
            b_dequantized_values = ${p===1?`${L}(${Array.from({length:8},(st,tt)=>`(b_quantized_values[${tt}] - ${ne?`zero_point${mt}`:"zero_point"}) * scale${mt}`).join(", ")});`:`(b_quantized_values - ${L}(${Array(8).fill(`${ne?`zero_point${mt}`:"zero_point"}`).join(",")})) * scale${mt};`};
            workgroup_shared[local_id.x * ${_} + ${Math.floor(mt/f)}]${f>1?`[${mt%f}]`:""} += ${Array.from({length:8/p},(st,tt)=>`${p===1?`a_data${Q>0?Q:""}[${tt}] * b_dequantized_values[${tt}]`:`dot(a_data${Q>0?Q:""}[${tt}], b_dequantized_values[${tt}])`}`).join(" + ")};
          `}return V},U=()=>{let V=`
            var col_index = col * ${f};
            ${ne?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${ie}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            `;for(let Q=0;Q<f*_;Q++)V+=`
            let scale${Q} = ${fe.getByOffset("col_index * nBlocksPerCol + block")};
            ${ne?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${ne.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${Q} = ${ie}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return V},H=()=>{let V=`col_index = col * ${f};`;for(let Q=0;Q<f*_;Q++)V+=`
            let b${Q}_data = ${q.getByIndices(`${q.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return V+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${L};
            var b_dequantized_values: ${L};`,V};return`
        var<workgroup> workgroup_shared: array<${ue.type.value}, ${_*g}>;
        ${E.declareVariables(...re,ue)}
        ${E.mainStart([g,1,1])}
          let output_indices = ${ue.offsetToIndices(`(global_idx / ${g}) * ${_}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${g}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/p};
            ${U()}
            for (var word: u32 = 0; word < ${l}; word += ${c}) {
              ${H()}
              for (var i: u32 = 0; i < ${c}; i++) {
                ${ce()}
                word_offset += ${Ae/p};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${_}) {
            var output_value: ${ue.type.value} = ${ue.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${g}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${_};
            }
            ${ue.setByIndices(`${ue.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${p};${c};${f};${_};${g}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:h,dataType:d}],dispatchGroup:{x:w},programUniforms:m}),getShaderSource:T}},Id=(e,t)=>{let r=e[0].dims,i=r.length,n=r[i-2],s=t.k,a=t.n,o=r.slice(0,i-2),u=C.size(o),l=e[1].dims[2]/4,d=e[0].dataType,p=Fe(t.k),c=Fe(l),f=o.concat([n,a]),h=128,_=a%8===0?8:a%4===0?4:1,w=h/_,g=Math.floor(32/t.bits),m=w*c*g,$=m/p,b=m/t.blockSize,k=C.size(f)/_,T=[],E=[u,n,s/p],A=C.convertShape(e[1].dims).slice();A.splice(-1,1,l/c),T.push(...Z(E)),T.push(...Z(A)),T.push(...Z(e[2].dims)),e.length===4&&T.push(...Z(C.convertShape(e[3].dims)));let P=[u,n,a];T.push(...Z(P));let q=fe=>{let re=E.length,ne=M("a",e[0].dataType,re,p),se=M("b",12,A.length,c),ue=M("scales",e[2].dataType,e[2].dims.length),ie=[ne,se,ue],L=e.length===4?M("zero_points",12,e[3].dims.length):void 0;L&&ie.push(L);let Ae=P.length,me=G("output",e[0].dataType,Ae),ce=Ze(e[0].dataType),U=()=>{switch(p){case 1:return`
          let a_data0 = vec4<${ce}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${ce}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${ce}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${ce}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${p}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${ne.type.value}, ${$}>;
        var<workgroup> inter_results: array<array<${me.type.value}, ${w}>, ${_}>;
        ${fe.declareVariables(...ie,me)}
        ${fe.mainStart([w,_,1])}
          let output_indices = ${me.offsetToIndices(`workgroup_index * ${_}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${b} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${$};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${$}; a_offset += ${h})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${ne.getByIndices(`${ne.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${ne.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${b} + local_id.x;
            ${L?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${L.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${ce}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${ce}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${ue.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${se.getByIndices(`${se.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/p};
            for (var i: u32 = 0; i < ${c}; i++) {
              let b_value = ${c===1?"b_data":"b_data[i]"};
              ${(()=>{let H=Math.floor(g/8),V="";for(let Q=0;Q<H;Q++){let Qe=Q*t.bits*4,ir=Qe+t.bits;V+=`
              ${U()}
              {${t.bits===2?`
                let half_word = b_value >> ${Q*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${Qe}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${ir}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${ce}>(${Array.from({length:4},(mt,st)=>`${ce}(b_value_lower[${st}]), ${ce}(b_value_upper[${st}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${ce}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(mt,st)=>`${`dot(a_data${st}, b_dequantized_values[${st}])`}`).join(" + ")};
              }
              word_offset += ${8/p};`}return V})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${_}) {
            var output_value: ${me.type.value} = ${me.type.value}(0);
            for (var b = 0u; b < ${w}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${me.setByIndices(`${me.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${p};${c};${w};${_}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:f,dataType:d}],dispatchGroup:{x:k},programUniforms:T}),getShaderSource:q}},Ed=(e,t)=>{Sd(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Id(e.inputs,t)):e.compute(Td(e.inputs,t))},zd=e=>Ee(e)}),Cd,Ad,Md,Od,Rd,Bd,Dd,Pd,Nd,Uh=x(()=>{"use strict";ee(),le(),pe(),Cd=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Ad=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
            k = i32(${e.indicesGet("indices",n)}) - ${X("uniforms.pads",n,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${X("uniforms.x_shape",n,t)})) {
              break;
            }
            offset += k * i32(${X("uniforms.x_strides",n,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `},Md=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
                k = i32(${e.indicesGet("indices",n)}) - ${X("uniforms.pads",n,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${X("uniforms.x_shape",n,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${X("uniforms.x_shape",n,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${X("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Od=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
                k = i32(${e.indicesGet("indices",n)}) - ${X("uniforms.pads",n,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${X("uniforms.x_shape",n,t)})) {
                  k = i32(${X("uniforms.x_shape",n,t)}) - 1;
                }
                offset += k * i32(${X("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Rd=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
                k = i32(${e.indicesGet("indices",n)}) - ${X("uniforms.pads",n,r)};
                if (k < 0)  {
                  k += i32(${X("uniforms.x_shape",n,t)}]);
                }
                if (k >= i32(${X("uniforms.x_shape",n,t)})) {
                  k -= i32(${X("uniforms.x_shape",n,t)});
                }
                offset += k * i32(${X("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Bd=(e,t,r)=>{switch(r.mode){case 0:return Ad(e,t,r.pads.length);case 1:return Md(e,t,r.pads.length);case 2:return Od(e,t,r.pads.length);case 3:return Rd(e,t,r.pads.length);default:throw new Error("Invalid mode")}},Dd=(e,t)=>{let r=C.padShape(e[0].dims.slice(),t.pads),i=e[0].dims,n=C.size(r),s=[{type:12,data:n},{type:6,data:t.pads}],a=e.length>=3&&e[2].data;t.mode===0&&s.push({type:a?e[2].dataType:1,data:t.value}),s.push(...Z(e[0].dims,r));let o=["rank"],u=l=>{let d=G("output",e[0].dataType,r.length),p=M("x",e[0].dataType,i.length),c=p.type.value,f=Bd(d,i.length,t),h=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&h.push({name:"constant_value",type:a?c:"f32"}),`
            ${l.registerUniforms(h).declareVariables(p,d)}
            ${l.mainStart()}
            ${l.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${d.offsetToIndices("global_idx")};

            var value = ${c}(0);
            ${f}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${a}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(C.size(r)/64)},programUniforms:s}),getShaderSource:u}},Pd=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),i=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,n=e[0].dims.length,s=new Int32Array(2*n).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let u=0;u<o.length;u++)s[Number(o[u])]=Number(r[u]),s[Number(o[u])+n]=Number(r[u+o.length])}else r.forEach((o,u)=>s[Number(u)]=Number(o));let a=[];return s.forEach(o=>a.push(o)),{mode:t.mode,value:i,pads:a}}else return t},Nd=(e,t)=>{Cd(e.inputs);let r=Pd(e.inputs,t);e.compute(Dd(e.inputs,r),{inputs:[0]})}}),ti,Gn,Vn,Hn,jn,Ud,Ld,Kn,Qn,Fd,qd,Xn,Wd,Gd,Zn,Vd,Hd,jd,Kd,Lh=x(()=>{"use strict";ct(),ee(),le(),pe(),ti=e=>{if(oe.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},Gn=(e,t,r)=>{let i=t.format==="NHWC",n=e.dims.slice();i&&n.splice(1,0,n.pop());let s=Object.hasOwnProperty.call(t,"dilations"),a=t.kernelShape.slice(),o=t.strides.slice(),u=s?t.dilations.slice():[],l=t.pads.slice();fi.adjustPoolAttributes(r,n,a,o,u,l);let d=fi.computePoolOutputShape(r,n,o,u,a,l,t.autoPad,t.ceilMode),p=Object.assign({},t);s?Object.assign(p,{kernelShape:a,strides:o,pads:l,dilations:u,cacheKey:t.cacheKey}):Object.assign(p,{kernelShape:a,strides:o,pads:l,cacheKey:t.cacheKey});let c=d.slice();return c.push(c.splice(1,1)[0]),[p,i?c:d]},Vn=(e,t)=>{let r=t.format==="NHWC",i=C.size(e),n=C.size(t.kernelShape),s=[{type:12,data:i},{type:12,data:n}],a=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],u=t.strides[t.strides.length-1],l=t.pads[t.pads.length/2-1],d=t.pads[t.pads.length-1],p=!!(l+d);s.push({type:12,data:o},{type:12,data:u},{type:12,data:l},{type:12,data:d}),a.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let c=!1;if(t.kernelShape.length===2){let f=t.kernelShape[t.kernelShape.length-2],h=t.strides[t.strides.length-2],_=t.pads[t.pads.length/2-2],w=t.pads[t.pads.length-2];c=!!(_+w),s.push({type:12,data:f},{type:12,data:h},{type:12,data:_},{type:12,data:w}),a.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[s,a,!0,p,c]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=C.computeStrides(t.kernelShape);s.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),a.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let u=t.pads.reduce((l,d)=>l+d);return[s,a,!!u,!1,!1]}},Hn=(e,t,r,i,n,s,a,o,u,l,d,p)=>{let c=n.format==="NHWC",f=t.type.value,h=G("output",t.type.tensor,i);if(n.kernelShape.length<=2){let _="",w="",g="",m=r-(c?2:1);if(d?_=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${m}] = indices[${m}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${m}] < 0 || xIndices[${m}]
                      >= uniforms.x_shape[${m}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`:_=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${m}] = indices[${m}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`,n.kernelShape.length===2){let $=r-(c?3:2);p?w=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${$}] = indices[${$}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${$}] < 0 || xIndices[${$}] >= uniforms.x_shape[${$}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:w=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${$}] = indices[${$}] * uniforms.sh - uniforms.phStart + j;
                `,g=`
              }
            `}return`
            ${e.registerUniforms(u).declareVariables(t,h)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${h.offsetToIndices("global_idx")};
              var xIndices = ${h.offsetToIndices("global_idx")};

              var value = ${f}(${o});
              var pad = 0;
              ${w}
              ${_}
              ${g}
              ${a}

              output[global_idx] = value;
            }`}else{if(c)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let _=n.kernelShape.length,w=n.pads.length,g="";return l?g=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${s}
              }`:g=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${s}
            `,`
            ${e.registerUniforms(u).declareVariables(t,h)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${h.offsetToIndices("global_idx")};
              var xIndices = ${h.offsetToIndices("global_idx")};

              var offsets: array<u32, ${_}>;

              var value = ${f}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${_-1}u; j++) {
                  offsets[j] = offset / ${X("uniforms.kernelStrides","j",_)};
                  offset -= offsets[j] * ${X("uniforms.kernelStrides","j",_)};
                }
                offsets[${_-1}] = offset;

                isPad = false;
                for (var j = ${r-_}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${X("uniforms.strides",`j - ${r-_}u`,_)}
                    + offsets[j - ${r-_}u] - ${X("uniforms.pads","j - 2u",w)};
                  ${g}
              }
              ${a}

              output[global_idx] = value;
            }`}},jn=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Ud=e=>`${jn(e)};${e.countIncludePad}`,Ld=e=>`${jn(e)};${e.storageOrder};${e.dilations}`,Kn=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Qn=(e,t,r,i)=>{let[n,s]=Gn(t,i,r),a=M("x",t.dataType,t.dims.length),o=a.type.value,u="value += x_val;",l="";n.countIncludePad?l+=`value /= ${o}(uniforms.kernelSize);`:l+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[d,p,c,f,h]=Vn(s,n);d.push(...Z(t.dims,s));let _=["rank"];return{name:e,shaderCache:{hint:`${i.cacheKey};${c};${f};${h}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(C.size(s)/64)},programUniforms:d}),getShaderSource:w=>Hn(w,a,t.dims.length,s.length,n,u,l,0,p,c,f,h)}},Fd=e=>{let t=e.count_include_pad!==0,r=Kn(e);if(r.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let i={countIncludePad:t,...r,cacheKey:""};return{...i,cacheKey:Ud(i)}},qd=(e,t)=>{ti(e.inputs),e.compute(Qn("AveragePool",e.inputs[0],!1,t))},Xn={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Wd=e=>{let t=e.format;return{format:t,...Xn,cacheKey:t}},Gd=(e,t)=>{ti(e.inputs),e.compute(Qn("GlobalAveragePool",e.inputs[0],!0,t))},Zn=(e,t,r,i)=>{let[n,s]=Gn(t,i,r),a=`
      value = max(x_val, value);
    `,o="",u=M("x",t.dataType,t.dims.length),l=["rank"],[d,p,c,f,h]=Vn(s,n);return d.push(...Z(t.dims,s)),{name:e,shaderCache:{hint:`${i.cacheKey};${c};${f};${h}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(C.size(s)/64)},programUniforms:d}),getShaderSource:_=>Hn(_,u,t.dims.length,s.length,n,a,o,t.dataType===10?-65504:-1e5,p,c,f,h)}},Vd=(e,t)=>{ti(e.inputs),e.compute(Zn("MaxPool",e.inputs[0],!1,t))},Hd=e=>{let t=e.storage_order,r=e.dilations,i=Kn(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(i.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let n={storageOrder:t,dilations:r,...i,cacheKey:""};return{...n,cacheKey:Ld(n)}},jd=e=>{let t=e.format;return{format:t,...Xn,cacheKey:t}},Kd=(e,t)=>{ti(e.inputs),e.compute(Zn("GlobalMaxPool",e.inputs[0],!0,t))}}),Qd,Xd,Zd,Yd,Fh=x(()=>{"use strict";ee(),le(),Le(),pe(),Qd=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,i)=>r===e[2].dims[i]).reduce((r,i)=>r&&i,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((n,s)=>s===t.axis||n===e[0].dims[s]).reduce((n,s)=>n&&s,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],i=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/i)||t.blockSize>Math.ceil(r/(i-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Xd=(e,t)=>{let r=C.normalizeAxis(t.axis,e[0].dims.length),i=e[0].dataType,n=i===3,s=e[0].dims,a=e[1].dataType,o=C.size(s),u=i===3||i===2,l=u?[Math.ceil(C.size(e[0].dims)/4)]:e[0].dims,d=e[1].dims,p=e.length>2?e[2]:void 0,c=p?u?[Math.ceil(C.size(p.dims)/4)]:p.dims:void 0,f=d.length===0||d.length===1&&d[0]===1,h=f===!1&&d.length===1,_=Fe(o),w=f&&(!u||_===4),g=w?_:1,m=w&&!u?_:1,$=M("input",u?12:i,l.length,m),b=M("scale",a,d.length),k=p?M("zero_point",u?12:i,c.length):void 0,T=G("output",a,s.length,g),E=[$,b];k&&E.push(k);let A=[l,d];p&&A.push(c);let P=[{type:12,data:o/g},{type:12,data:r},{type:12,data:t.blockSize},...Z(...A,s)],q=fe=>{let re=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${fe.registerUniforms(re).declareVariables(...E,T)}
      ${fe.mainStart()}
          ${fe.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${T.offsetToIndices("global_idx")};

          // Set input x
          ${u?`
            let input = ${$.getByOffset("global_idx / 4")};
            let x_vec = ${n?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${g===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${$.getByOffset("global_idx")};`};

          // Set scale input
          ${f?`let scale_value= ${b.getByOffset("0")}`:h?`
            let scale_index = ${T.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${b.getByOffset("scale_index")};`:`
            var scale_indices: ${b.type.indices} = output_indices;
            let index = ${b.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${b.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${b.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${k?f?u?`
                let zero_point_input = ${k.getByOffset("0")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${k.getByOffset("0")}`:h?u?`
                let zero_point_index = ${T.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${k.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${T.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${k.getByOffset("zero_point_index")};`:u?`
                let zero_point_offset = ${b.indicesToOffset("scale_indices")};
                let zero_point_input = ${k.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${k.getByIndices("scale_indices")};`:`let zero_point_value = ${u?n?"i32":"u32":$.type.value}(0);`};
      // Compute and write output
      ${T.setByOffset("global_idx",`${T.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:k?["rank","rank","rank"]:["rank","rank"]},getShaderSource:q,getRunData:()=>({outputs:[{dims:s,dataType:a}],dispatchGroup:{x:Math.ceil(o/g/64),y:1,z:1},programUniforms:P})}},Zd=(e,t)=>{Qd(e.inputs,t),e.compute(Xd(e.inputs,t))},Yd=e=>Ee({axis:e.axis,blockSize:e.blockSize})}),Jd,ep,tp,qh=x(()=>{"use strict";ct(),ee(),pe(),Jd=(e,t,r)=>{let i=e===t,n=e<t&&r<0,s=e>t&&r>0;if(i||n||s)throw new Error("Range these inputs' contents are invalid.")},ep=(e,t,r,i)=>{let n=Math.abs(Math.ceil((t-e)/r)),s=[n],a=n,o=[{type:12,data:a},{type:i,data:e},{type:i,data:r},...Z(s)],u=l=>{let d=G("output",i,s.length),p=d.type.value,c=[{name:"outputSize",type:"u32"},{name:"start",type:p},{name:"delta",type:p}];return`
        ${l.registerUniforms(c).declareVariables(d)}
        ${l.mainStart()}
        ${l.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${p}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${i}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:o})}},tp=e=>{let t=0,r=0,i=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],i=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],i=e.inputs[2].getFloat32Array()[0]),oe.webgpu.validateInputContent&&Jd(t,r,i),e.compute(ep(t,r,i,e.inputs[0].dataType),{inputs:[]})}}),rp,ip,np,sp,Wh=x(()=>{"use strict";ee(),le(),Le(),pe(),rp=(e,t,r,i)=>{if(e!=="none"&&i!=="i32"&&i!=="u32"&&i!=="f32")throw new Error(`Input ${i} is not supported with reduction ${e}.`);let n=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,s=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return i==="i32"||i==="u32"?`atomicAdd(&${t}, bitcast<${i}>(${r}));`:`
              ${n}bitcast<${i}>(oldValue) + (${r})${s}`;case"max":return i==="i32"||i==="u32"?`atomicMax(&${t}, bitcast<${i}>(${r}));`:`
                ${n}max(bitcast<f32>(oldValue), (${r}))${s}`;case"min":return i==="i32"||i==="u32"?`atomicMin(&${t}, bitcast<${i}>(${r}));`:`${n}min(bitcast<${i}>(oldValue), (${r}))${s}`;case"mul":return`${n}(bitcast<${i}>(oldValue) * (${r}))${s}`;default:throw new Error(`Reduction ${e} is not supported.`)}},ip=(e,t)=>{let r=e[0].dims,i=e[1].dims,n=r,s=1,a=Math.ceil(C.sizeToDimension(i,i.length-1)/s),o=i[i.length-1],u=C.sizeFromDimension(r,o),l=[{type:12,data:a},{type:12,data:o},{type:12,data:u},...Z(e[1].dims,e[2].dims,n)],d=p=>{let c=M("indices",e[1].dataType,e[1].dims.length),f=M("updates",e[2].dataType,e[2].dims.length,s),h=t.reduction!=="none"&&t.reduction!==""?ia("output",e[0].dataType,n.length):G("output",e[0].dataType,n.length,s);return`
      ${p.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(c,f,h)}
      ${p.mainStart()}
        ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${rp(t.reduction,"output[data_offset + i]","value",h.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:l}),getShaderSource:d}},np=e=>Ee({reduction:e.reduction}),sp=(e,t)=>{e.compute(ip(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),ap,op,up,Yn,lp,dp,pp,cp,hp,fp,mp,gp,Jn,_p,yp,wp,$p,bp,vp,xp,Gh=x(()=>{"use strict";ee(),le(),Le(),pe(),ap=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},op=(e,t,r)=>{t.every(n=>n>=0&&n<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let i=new Array(r).fill(1);return t.forEach((n,s)=>i[n]=e[s]),i},up=(e,t,r,i,n,s)=>{let[a,o,u]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],l=e[0].dims.length;if(a>0&&e.length>a&&e[a].dims.length>0)e[a].getFloat32Array().forEach(d=>s.push(d));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(d=>i.push(d)),i.length!==0&&i.length!==l&&r>=18&&i.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");ap(i,t),t.axes.length>0&&op(i,t.axes,l).forEach((d,p)=>i[p]=d)}if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0&&(e[u].getBigInt64Array().forEach(d=>n.push(Number(d))),n.length!==0&&n.length!==l&&r>=18&&n.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof i<"u"&&typeof n<"u"&&i.length>0&&n.length>l)throw new Error("Resize requires only of scales or sizes to be specified")},Yn=(e,t,r,i)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${i}(big / (${r}));
  let fract = ${i}(big % (${r})) / ${i}(${r});
  return whole + fract;
`,lp=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Yn("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Yn("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",dp=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",pp=(e,t,r)=>{let i=new Array(r).fill(0).concat(new Array(r).fill(1)),n=e.length===0?i:e.slice();return t.length>0?(t.forEach((s,a)=>{i[s]=n[a],i[a+r]=n[t.length+a]}),i):n},cp=(e,t,r,i)=>{let n=[];if(r.length>0)if(i.length>0){if(e.forEach(s=>n.push(s)),Math.max(...i)>e.length)throw new Error("axes is out of bound");i.forEach((s,a)=>n[s]=r[a])}else r.forEach(s=>n.push(s));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");n=e.map((s,a)=>Math.round(s*t[a]))}return n},hp=(e,t,r)=>{let i=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(s=>t[s]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(s=>t[s]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let n=e.slice();return r.axes.length>0?(r.axes.forEach(s=>t[s]=i),r.axes.forEach(s=>n[s]=Math.round(e[s]*t[s]))):(t.fill(i,0,t.length),n.forEach((s,a)=>n[a]=Math.round(s*t[a]))),n},fp=(e,t,r,i,n)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${X("uniforms.scales","i",i)};
        var roi_low = ${X("uniforms.roi","i",n)};
        var roi_hi = ${X("uniforms.roi",`i + ${t.length}`,n)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${X("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${X("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,mp=(e,t,r,i,n,s,a)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${X("uniforms.scales","i",n)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${X("uniforms.roi","i",s)};
          var roi_hi = ${X("uniforms.roi",`i + ${r.length}`,s)};
          var input_shape_i = ${X("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${X("uniforms.output_shape","i",i.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${a} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,gp=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${X("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Jn=(e,t,r,i)=>e.rank>i?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",_p=(e,t,r,i,n)=>{let[s,a,o,u]=r.length===2?[-1,0,1,-1]:[0,2,3,1],l=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${l} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",a,`max(0, min(row, ${r[a]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${Jn(e,u,s,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${l} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${l} = originalIndices[${a}];
      var col:${l} = originalIndices[${o}];
      ${i?`if (row < 0 || row > (${r[a]} - 1) || col < 0 || col > (${r[o]} - 1)) {
        return ${n};
      }`:""};
      row = max(0, min(row, ${r[a]} - 1));
      col = max(0, min(col, ${r[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${s}])`:"0"};
      var x11: ${l} = getInputValue(batch, channel, row1, col1);
      var x12: ${l} = getInputValue(batch, channel, row1, col2);
      var x21: ${l} = getInputValue(batch, channel, row2, col1);
      var x22: ${l} = getInputValue(batch, channel, row2, col2);
      var dx1: ${l} = abs(row - ${l}(row1));
      var dx2: ${l} = abs(${l}(row2) - row);
      var dy1: ${l} = abs(col - ${l}(col1));
      var dy2: ${l} = abs(${l}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},yp=(e,t,r,i,n,s,a,o,u,l)=>{let d=r.length===2,p=!0,[c,f]=d?[0,1]:p?[2,3]:[1,2],h=e.type.value,_=w=>{let g=w===c?"row":"col";return`
      fn ${g}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${h} {
        var output_index = ${t.indicesGet("output_indices",w)};
        var originalIdx: ${h} = getOriginalCoordinateFromResizedCoordinate(output_index, ${n[w]},
        ${i[w]}, ${r[w]}, ${s[w]}, ${s[w]} + ${r.length});
        var fractOriginalIdx: ${h} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[w]} - 1))) {
          return ${u};
        }
        var data: array<${h}, 4> = array<${h}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${g}: ${h} = originalIdx + ${h}(i);
          if (${g} < 0 || ${g} >= ${r[w]}) {
            ${l?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${u};`:`${g} = max(0, min(${g}, ${r[w]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",w,`u32(${g})`)};
          data[i + 1] = ${w===c?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${_(c)};
    ${_(f)};
  fn getCubicInterpolationCoefs(s: ${h}) -> array<${h}, 4> {
    var absS = abs(s);
    var coeffs: array<${h}, 4> = array<${h}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${h} = 1.0 - absS;
    var twoMinusAbsS: ${h} = 2.0 - absS;
    var onePlusAbsS: ${h} = 1.0 + absS;
    coeffs[0] = ((${a} * onePlusAbsS - 5 * ${a}) * onePlusAbsS + 8 * ${a}) * onePlusAbsS - 4 * ${a};
    coeffs[1] = ((${a} + 2) * absS - (${a} + 3)) * absS * absS + 1;
    coeffs[2] = ((${a} + 2) * oneMinusAbsS - (${a} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${a} * twoMinusAbsS - 5 * ${a}) * twoMinusAbsS + 8 * ${a}) * twoMinusAbsS - 4 * ${a};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${h}, 4>, coefs: array<${h}, 4>) -> ${h} {
    var coefsSum: ${h} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${h} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},wp=(e,t,r,i,n)=>{let[s,a,o,u,l]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],d=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${d} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",a,`max(0, min(depth, ${r[a]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(width, ${r[u]} - 1))`)};
      ${Jn(e,l,s,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${d} = originalIndices[${a}];
      var height:${d} = originalIndices[${o}];
      var width:${d} = originalIndices[${u}];
      ${i?`if (depth < 0 || depth > (${r[a]} - 1) || height < 0 || height > (${r[o]} - 1) || width < 0 || (width > ${r[u]} - 1)) {
      return ${n};
        }`:""};

    depth = max(0, min(depth, ${r[a]} - 1));
      height = max(0, min(height, ${r[o]} - 1));
      width = max(0, min(width, ${r[u]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${l}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${s}])`:"0"};

      var x111: ${d} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${d} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${d} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${d} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${d} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${d} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${d} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${d} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${d} = abs(depth - ${d}(depth1));
      var dx2: ${d} = abs(${d}(depth2) - depth);
      var dy1: ${d} = abs(height - ${d}(height1));
      var dy2: ${d} = abs(${d}(height2) - height);
      var dz1: ${d} = abs(width - ${d}(width1));
      var dz2: ${d} = abs(${d}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},$p=(e,t,r,i,n,s)=>{let a=e.dims,o=pp(s,t.axes,a.length),u=cp(a,i,n,t.axes),l=i.slice();i.length===0&&(l=a.map((m,$)=>m===0?1:u[$]/m),t.keepAspectRatioPolicy!=="stretch"&&(u=hp(a,l,t)));let d=G("output",e.dataType,u.length),p=M("input",e.dataType,a.length),c=C.size(u),f=a.length===u.length&&a.every((m,$)=>m===u[$]),h=t.coordinateTransformMode==="tf_crop_and_resize",_=t.extrapolationValue,w=p.type.value,g=m=>`
      ${f?"":`
      ${lp(t.coordinateTransformMode,w)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${gp(p,a)};
              ${dp(t.nearestMode,r,w)};
              ${mp(p,d,a,u,l.length,o.length,h)};
              `;case"linear":return`
              ${fp(d,a,u,l.length,o.length)};
              ${(()=>{if(a.length===2||a.length===4)return`${_p(p,d,a,h,_)}`;if(a.length===3||a.length===5)return`${wp(p,d,a,h,_)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(a.length===2||a.length===4)return`${yp(p,d,a,u,l,o,t.cubicCoeffA,h,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${m.registerUniform("output_size","u32").registerUniform("scales","f32",l.length).registerUniform("roi","f32",o.length).declareVariables(p,d)}
      ${m.mainStart()}
        ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${f?"output[global_idx] = input[global_idx];":`
        let output_indices = ${d.offsetToIndices("global_idx")};
        var input_indices: ${p.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${p.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${a.length===2||a.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${l.length>0?t.mode==="cubic"?l:l.length:""}|${n.length>0?n:""}|${o.length>0?o:""}|${f}|${t.mode==="nearest"?a.length:a}`,inputDependencies:["rank"]},getShaderSource:g,getRunData:()=>({outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:[{type:12,data:c},{type:1,data:l},{type:1,data:o},...Z(a,u)]})}},bp=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},vp=(e,t)=>{let r=[],i=[],n=[],s=bp(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");up(e.inputs,t,s,r,i,n),e.compute($p(e.inputs[0],t,s,r,i,n),{inputs:[0]})},xp=e=>{let t=e.antialias,r=e.axes,i=e.coordinateTransformMode,n=e.cubicCoeffA,s=e.excludeOutside!==0,a=e.extrapolationValue,o=e.keepAspectRatioPolicy,u=e.mode,l=e.nearestMode===""?"simple":e.nearestMode;return Ee({antialias:t,axes:r,coordinateTransformMode:i,cubicCoeffA:n,excludeOutside:s,extrapolationValue:a,keepAspectRatioPolicy:o,mode:u,nearestMode:l})}}),kp,Sp,Tp,Vh=x(()=>{"use strict";ee(),le(),pe(),kp=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],i=e[2];if(t.dataType!==r.dataType||t.dataType!==i.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let n=t.dims[t.dims.length-1],s=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==n)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==s)throw new Error("Skip must have the same sequence length as input");if(i.dims.length!==1)throw new Error("Gamma must be 1D");if(i.dims[i.dims.length-1]!==n)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let a=e[3];if(a.dims.length!==1)throw new Error("Beta must be 1D");if(a.dims[a.dims.length-1]!==n)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let a=e[4];if(a.dims.length!==1)throw new Error("Bias must be 1D");if(a.dims[a.dims.length-1]!==n)throw new Error("Bias must have the same hidden size as input")}},Sp=(e,t,r,i)=>{let n=t.simplified,s=e[0].dims,a=C.size(s),o=s,u=a,l=s.slice(-1)[0],d=i?s.slice(0,-1).concat(1):[],p=!n&&e.length>3,c=e.length>4,f=i&&r>1,h=i&&r>2,_=r>3,w=64,g=Fe(l),m=[{type:12,data:u},{type:12,data:g},{type:12,data:l},{type:1,data:t.epsilon}],$=k=>{let T=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],E=[M("x",e[0].dataType,e[0].dims,g),M("skip",e[1].dataType,e[1].dims,g),M("gamma",e[2].dataType,e[2].dims,g)];p&&E.push(M("beta",e[3].dataType,e[3].dims,g)),c&&E.push(M("bias",e[4].dataType,e[4].dims,g)),E.push(G("output",e[0].dataType,o,g)),f&&E.push(G("mean_output",1,d)),h&&E.push(G("inv_std_output",1,d)),_&&E.push(G("input_skip_bias_sum",e[0].dataType,o,g));let A=Ze(e[0].dataType),P=Ze(1,g);return`

      ${k.registerUniforms(T).declareVariables(...E)}
      var<workgroup> sum_shared : array<${P}, ${w}>;
      var<workgroup> sum_squared_shared : array<${P}, ${w}>;

      ${k.mainStart([w,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${w};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${w};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${w-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${c?"bias[offset1d + i]":A+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${_?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Br(A,g,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${w};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${Jt("sum",g)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Jt("square_sum",g)} / f32(uniforms.hidden_size) ${n?"":"- mean * mean"} + uniforms.epsilon);
        ${f?"mean_output[global_idx] = mean;":""}
        ${h?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${n?"":`- ${A}(mean)`}) *
            ${A}(inv_std_dev) * gamma[offset1d + i]
            ${p?"+ beta[offset1d + i]":""};
        }
      }`},b=[{dims:o,dataType:e[0].dataType}];return r>1&&b.push({dims:d,dataType:1}),r>2&&b.push({dims:d,dataType:1}),r>3&&b.push({dims:s,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${g};${f};${h};${_}`,inputDependencies:e.map((k,T)=>"type")},getShaderSource:$,getRunData:()=>({outputs:b,dispatchGroup:{x:Math.ceil(u/l)},programUniforms:m})}},Tp=(e,t)=>{kp(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(Sp(e.inputs,t,e.outputCount,!1),{outputs:r})}}),Ip,ri,Ep,es,zp,Cp,Ap,Mp,Hh=x(()=>{"use strict";ee(),le(),Le(),pe(),Ip=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,i)=>{if(e[i+1].dataType!==6&&e[i+1].dataType!==7)throw new Error(`Input ${i} must be an array of int32 or int64`)})},ri=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(i=>r.push(Number(i)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(i=>r.push(Number(i)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},Ep=(e,t)=>{if(e.length>1){let r=ri(e,1),i=ri(e,2),n=ri(e,3);return n.length===0&&(n=[...Array(e[0].dims.length).keys()]),Ee({starts:r,ends:i,axes:n})}else return t},es=(e,t,r,i,n)=>{let s=e;return e<0&&(s+=r[i[t]]),n[t]<0?Math.max(0,Math.min(s,r[i[t]]-1)):Math.max(0,Math.min(s,r[i[t]]))},zp=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${X("uniforms.input_shape","i",r.length)};
            let steps_i = ${X("uniforms.steps","i",r.length)};
            let signs_i = ${X("uniforms.signs","i",r.length)};
            let starts_i = ${X("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,Cp=(e,t)=>{let r=e[0].dims,i=C.size(r),n=t.axes.length>0?C.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],s=ri(e,4);s.forEach(g=>g!==0||(()=>{throw new Error("step cannot be 0")})),s.length===0&&(s=Array(n.length).fill(1));let a=t.starts.map((g,m)=>es(g,m,r,n,s)),o=t.ends.map((g,m)=>es(g,m,r,n,s));if(n.length!==a.length||n.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(n.length!==r.length)for(let g=0;g<r.length;++g)n.includes(g)||(a.splice(g,0,0),o.splice(g,0,r[g]),s.splice(g,0,1));let u=s.map(g=>Math.sign(g));s.forEach((g,m,$)=>{if(g<0){let b=(o[m]-a[m])/g,k=a[m],T=k+b*s[m];a[m]=T,o[m]=k,$[m]=-g}});let l=r.slice(0);n.forEach((g,m)=>{l[g]=Math.ceil((o[g]-a[g])/s[g])});let d={dims:l,dataType:e[0].dataType},p=G("output",e[0].dataType,l.length),c=M("input",e[0].dataType,e[0].dims.length),f=C.size(l),h=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:a.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:s.length}],_=[{type:12,data:f},{type:12,data:a},{type:6,data:u},{type:12,data:s},...Z(e[0].dims,l)],w=g=>`
      ${g.registerUniforms(h).declareVariables(c,p)}
        ${zp(c,p,r)}
        ${g.mainStart()}
          ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${p.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${p.setByOffset("global_idx",c.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${a.length}_${s.length}`,inputDependencies:["rank"]},getShaderSource:w,getRunData:()=>({outputs:[d],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:_})}},Ap=(e,t)=>{Ip(e.inputs,t);let r=Ep(e.inputs,t);e.compute(Cp(e.inputs,r),{inputs:[0]})},Mp=e=>{let t=e.starts,r=e.ends,i=e.axes;return Ee({starts:t,ends:r,axes:i})}}),Op,Rp,Bp,Dp,jh=x(()=>{"use strict";ee(),le(),Le(),er(),pe(),Op=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Rp=(e,t)=>{let r=e.inputs[0],i=r.dims,n=C.size(i),s=i.length,a=C.normalizeAxis(t.axis,s),o=a<i.length-1,u,l=[];o?(l=Array.from({length:s},(E,A)=>A),l[a]=s-1,l[s-1]=a,u=e.compute($t(r,l),{inputs:[r],outputs:[-1]})[0]):u=r;let d=u.dims,p=d[s-1],c=n/p,f=Fe(p),h=p/f,_=64;c===1&&(_=256);let w=(E,A)=>A===4?`max(max(${E}.x, ${E}.y), max(${E}.z, ${E}.w))`:A===2?`max(${E}.x, ${E}.y)`:A===3?`max(max(${E}.x, ${E}.y), ${E}.z)`:E,g=M("x",u.dataType,u.dims,f),m=G("result",u.dataType,u.dims,f),$=g.type.value,b=Ze(u.dataType)==="f32"?`var threadMax = ${$}(-3.4028234663852886e+38f);`:`var threadMax = ${$}(-65504.0h);`,k=E=>`
      var<workgroup> rowMaxShared : ${$};
      var<workgroup> rowSumShared : ${$};
      var<workgroup> threadShared : array<${$}, ${_}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${$} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${$}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${E.registerUniform("packedCols","i32").declareVariables(g,m)}
      ${E.mainStart(_)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${_};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${b}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${$}(${w("threadShared[0]",f)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${$}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${$}(${Jt("threadShared[0]",f)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${$}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,T=e.compute({name:"Softmax",shaderCache:{hint:`${f};${_}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:d,dataType:u.dataType}],dispatchGroup:{x:c},programUniforms:[{type:6,data:h}]}),getShaderSource:k},{inputs:[u],outputs:[o?-1:0]})[0];o&&e.compute($t(T,l),{inputs:[T]})},Bp=(e,t)=>{Op(e.inputs),Rp(e,t)},Dp=e=>Ee({axis:e.axis})}),ts,Pp,Np,Up,Lp,Kh=x(()=>{"use strict";ee(),le(),pe(),ts=e=>Array.from(e.getBigInt64Array(),Number),Pp=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(ts(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Np=(e,t)=>{let r=[];for(let i=0;i<e.length;++i)r.push(e[i]*t[i]);return r},Up=(e,t)=>{let r=e[0].dims,i=t??ts(e[1]),n=Np(r,i),s=C.size(n),a=e[0].dataType,o=M("input",a,r.length),u=G("output",a,n.length),l=d=>`
      const inputShape = ${o.indices(...r)};
      ${d.registerUniform("output_size","u32").declareVariables(o,u)}
      ${d.mainStart()}
      ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${u.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${u.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${u.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${i}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:[{type:12,data:s},...Z(e[0].dims,n)]}),getShaderSource:l}},Lp=e=>{Pp(e.inputs),e.compute(Up(e.inputs),{inputs:[0]})}}),Fp,qp,Wp,Qh=x(()=>{"use strict";ee(),le(),pe(),Fp=(e,t,r,i,n)=>{let s=G("output_data",n,r.length,4),a=M("a_data",t[1].dataType,t[1].dims.length,4),o=M("b_data",t[2].dataType,t[2].dims.length,4),u=M("c_data",t[0].dataType,t[0].dims.length,4),l,d=(p,c,f)=>`select(${c}, ${p}, ${f})`;if(!i)l=s.setByOffset("global_idx",d(a.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let p=(c,f,h="")=>{let _=`a_data[index_a${f}][component_a${f}]`,w=`b_data[index_b${f}][component_b${f}]`,g=`bool(c_data[index_c${f}] & (0xffu << (component_c${f} * 8)))`;return`
            let output_indices${f} = ${s.offsetToIndices(`global_idx * 4u + ${f}u`)};
            let offset_a${f} = ${a.broadcastedIndicesToOffset(`output_indices${f}`,s)};
            let offset_b${f} = ${o.broadcastedIndicesToOffset(`output_indices${f}`,s)};
            let offset_c${f} = ${u.broadcastedIndicesToOffset(`output_indices${f}`,s)};
            let index_a${f} = offset_a${f} / 4u;
            let index_b${f} = offset_b${f} / 4u;
            let index_c${f} = offset_c${f} / 4u;
            let component_a${f} = offset_a${f} % 4u;
            let component_b${f} = offset_b${f} % 4u;
            let component_c${f} = offset_c${f} % 4u;
            ${c}[${f}] = ${h}(${d(_,w,g)});
          `};n===9?l=`
            var data = vec4<u32>(0);
            ${p("data",0,"u32")}
            ${p("data",1,"u32")}
            ${p("data",2,"u32")}
            ${p("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:l=`
            ${p("output_data[global_idx]",0)}
            ${p("output_data[global_idx]",1)}
            ${p("output_data[global_idx]",2)}
            ${p("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(u,a,o,s)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${l}
      }`},qp=e=>{let t=e[1].dims,r=e[2].dims,i=e[0].dims,n=e[1].dataType,s=!(C.areEqual(t,r)&&C.areEqual(r,i)),a=t,o=C.size(t);if(s){let l=Or.calcShape(Or.calcShape(t,r,!1),i,!1);if(!l)throw new Error("Can't perform where op on the given tensors");a=l,o=C.size(a)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:l=>Fp(l,e,a,s,n),getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...Z(i,t,r,a)]})}},Wp=e=>{e.compute(qp(e.inputs))}}),Gp,Xh=x(()=>{"use strict";lh(),cn(),dh(),ph(),ch(),hh(),fh(),wh(),bh(),vh(),xh(),kh(),Sh(),Th(),Ih(),Eh(),zh(),Ch(),Ah(),Mh(),Oh(),Rh(),Bh(),Dh(),Ph(),Nh(),rd(),Uh(),Lh(),Fh(),qh(),Wh(),ln(),Gh(),cd(),Vh(),Hh(),jh(),ld(),Kh(),er(),gn(),Qh(),Gp=new Map([["Abs",[_o]],["Acos",[yo]],["Acosh",[wo]],["Add",[ou]],["ArgMax",[to,pn]],["ArgMin",[eo,pn]],["Asin",[$o]],["Asinh",[bo]],["Atan",[vo]],["Atanh",[xo]],["Attention",[oo]],["AveragePool",[qd,Fd]],["BatchNormalization",[co]],["BiasAdd",[mo]],["BiasSplitGelu",[nu]],["Cast",[So,ko]],["Ceil",[Eo]],["Clip",[Io]],["Concat",[wu,$u]],["Conv",[zn,In]],["ConvTranspose",[ju,Gu]],["Cos",[zo]],["Cosh",[Co]],["CumSum",[Qu,Xu]],["DepthToSpace",[el,tl]],["DequantizeLinear",[Zd,Yd]],["DFT",[ul,ll]],["Div",[uu]],["Einsum",[ml,gl]],["Elu",[Ao,Qr]],["Equal",[lu]],["Erf",[Mo]],["Exp",[Oo]],["Expand",[$l]],["FastGelu",[vl]],["Floor",[Ro]],["FusedConv",[zn,In]],["Gather",[Tl,Sl]],["GatherElements",[Pl,Dl]],["GatherBlockQuantized",[Ml,Ol]],["GatherND",[El,zl]],["Gelu",[Bo]],["Gemm",[Fl,Ll]],["GlobalAveragePool",[Gd,Wd]],["GlobalMaxPool",[Kd,jd]],["Greater",[hu]],["GreaterOrEqual",[mu]],["GridSample",[Xl,Zl]],["GroupQueryAttention",[gd]],["HardSigmoid",[Wo,qo]],["HardSwish",[Go]],["InstanceNormalization",[wd]],["LayerNormalization",[vd]],["LeakyRelu",[Do,Qr]],["Less",[fu]],["LessOrEqual",[gu]],["Log",[Yo]],["MatMul",[kd]],["MatMulNBits",[Ed,zd]],["MaxPool",[Vd,Hd]],["Mul",[du]],["MultiHeadAttention",[td,Jl]],["Neg",[No]],["Not",[Po]],["Pad",[Nd]],["Pow",[pu]],["QuickGelu",[tu,Qr]],["Range",[tp]],["Reciprocal",[Uo]],["ReduceMin",[Qa]],["ReduceMean",[Ga]],["ReduceMax",[Ka]],["ReduceSum",[Za]],["ReduceProd",[Xa]],["ReduceL1",[Va]],["ReduceL2",[Ha]],["ReduceLogSum",[Ja]],["ReduceLogSumExp",[ja]],["ReduceSumSquare",[Ya]],["Relu",[Lo]],["Resize",[vp,xp]],["RotaryEmbedding",[pd]],["ScatterND",[sp,np]],["Sigmoid",[Fo]],["Sin",[Vo]],["Sinh",[Ho]],["Slice",[Ap,Mp]],["SkipLayerNormalization",[Tp]],["Split",[od,ud]],["Sqrt",[jo]],["Softmax",[Bp,Dp]],["Sub",[cu]],["Tan",[Ko]],["Tanh",[Qo]],["ThresholdedRelu",[Zo,Qr]],["Tile",[Lp]],["Transpose",[pa,ca]],["Where",[Wp]]])}),Vp,Zh=x(()=>{"use strict";ct(),jt(),pe(),Vp=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,i,n){ze(e.programInfo.name);let s=this.backend.device,a=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let l of t)o.push({binding:o.length,resource:{buffer:l.buffer}});for(let l of r)o.push({binding:o.length,resource:{buffer:l.buffer}});n&&o.push({binding:o.length,resource:n});let u=s.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let l={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:u,dispatchGroup:i};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(l)}a.setPipeline(e.computePipeline),a.setBindGroup(0,u),a.dispatchWorkgroups(...i),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Ce(e.programInfo.name)}dispose(){}build(e,t){ze(e.name);let r=this.backend.device,i=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(l=>{r.features.has(l.feature)&&i.push(`enable ${l.extension};`)});let n=sa(t,this.backend.device.limits),s=e.getShaderSource(n),a=`${i.join(`
`)}
${n.additionalImplementations}
${s}`,o=r.createShaderModule({code:a,label:e.name});ke("verbose",()=>`[WebGPU] ${e.name} shader code: ${a}`);let u=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return Ce(e.name),{programInfo:e,computePipeline:u,uniformVariablesInfo:n.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,i=typeof e=="number"?1:e.z||1,n=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=n&&r<=n&&i<=n)return[t,r,i];let s=t*r*i,a=Math.ceil(Math.sqrt(s));if(a>n){if(a=Math.ceil(Math.cbrt(s)),a>n)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[a,a,a]}else return[a,a,1]}}}),Hp={};O(Hp,{WebGpuBackend:()=>Xp});var jp,Kp,Qp,Xp,Yh=x(()=>{"use strict";ct(),ee(),jt(),Gs(),oh(),Xh(),Zh(),jp=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let i=0;i<e.length;++i){let n=e[i].dataType;switch(t[i]){case"none":{r.push("");break}case"type":{r.push(`${n}`);break}case"rank":{let s=e[i].dims.length;r.push(`${n};${s}`);break}case"dims":{let s=e[i].dims.join(",");r.push(`${n};${s}`);break}default:throw new Error(`unsupported input dependency: ${t[i]}`)}}return r.join("|")},Kp=(e,t,r)=>{let i=e.name;return e.shaderCache?.hint&&(i+="["+e.shaderCache.hint+"]"),i+=":"+r+`:${jp(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,i},Qp=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},Xp=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],i={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},n=o=>t.features.has(o)&&r.push(o)&&!0;n("chromium-experimental-timestamp-query-inside-passes")||n("timestamp-query"),n("shader-f16"),n("subgroups"),this.device=await t.requestDevice(i);let s=t,a=t.info??(typeof s.requestAdapterInfo=="function"?await s.requestAdapterInfo():void 0);this.adapterInfo=new Qp(a),this.gpuDataManager=ta(this),this.programManager=new Vp(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Hi(e.logLevel,!!e.debug),this.device.onuncapturederror=o=>{o.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${o.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;ze(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let n=r[i],s=n.kernelId,a=this.kernels.get(s),o=a.kernelType,u=a.kernelName,l=n.programName,d=n.inputTensorViews,p=n.outputTensorViews,c=t[i*2],f=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=c);let h=Number(c-this.queryTimeBase),_=Number(f-this.queryTimeBase);if(!Number.isSafeInteger(h)||!Number.isSafeInteger(_))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:d.map(w=>({dims:w.dims,dataType:Ht(w.dataType)})),outputsMetadata:p.map(w=>({dims:w.dims,dataType:Ht(w.dataType)})),kernelId:s,kernelType:o,kernelName:u,programName:l,startTime:h,endTime:_});else{let w="";d.forEach((m,$)=>{w+=`input[${$}]: [${m.dims}] | ${Ht(m.dataType)}, `});let g="";p.forEach((m,$)=>{g+=`output[${$}]: [${m.dims}] | ${Ht(m.dataType)}, `}),console.log(`[profiling] kernel "${s}|${o}|${u}|${l}" ${w}${g}start time: ${h} ns, execution time: ${_-h} ns`)}Me("GPU",`${l}::${c}::${f}`)}e.unmap(),this.pendingQueries.delete(e)}),Ce()}run(e,t,r,i,n,s){ze(e.name);let a=[];for(let m=0;m<t.length;++m){let $=t[m].data;if($===0)continue;let b=this.gpuDataManager.get($);if(!b)throw new Error(`no GPU data for input: ${$}`);a.push(b)}let{outputs:o,dispatchGroup:u,programUniforms:l}=e.getRunData(t),d=r.length===0?o.map((m,$)=>$):r;if(d.length!==o.length)throw new Error(`Output size ${d.length} must be equal to ${o.length}.`);let p=[],c=[];for(let m=0;m<o.length;++m){if(!Number.isInteger(d[m])||d[m]<-3||d[m]>=s)throw new Error(`Invalid output index: ${d[m]}`);if(d[m]===-3)continue;let $=d[m]===-1,b=d[m]===-2,k=$||b?n(o[m].dataType,o[m].dims):i(d[m],o[m].dataType,o[m].dims);if(p.push(k),k.data===0)continue;let T=this.gpuDataManager.get(k.data);if(!T)throw new Error(`no GPU data for output: ${k.data}`);if($&&this.temporaryData.push(T),b){let E=this.kernelPersistentData.get(this.currentKernelId);E||(E=[],this.kernelPersistentData.set(this.currentKernelId,E)),E.push(T)}c.push(T)}if(a.length!==t.length||c.length!==p.length){if(c.length===0)return Ce(e.name),p;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let f;if(l){let m=0,$=[];l.forEach(E=>{let A=typeof E.data=="number"?[E.data]:E.data;if(A.length===0)return;let P=E.type===10?2:4,q,fe;E.type===10?(fe=A.length>4?16:A.length>2?8:A.length*P,q=A.length>4?16:P*A.length):(fe=A.length<=2?A.length*P:16,q=16),m=Math.ceil(m/fe)*fe,$.push(m);let re=E.type===10?8:4;m+=A.length>4?Math.ceil(A.length/re)*q:A.length*P});let b=16;m=Math.ceil(m/b)*b;let k=new ArrayBuffer(m);l.forEach((E,A)=>{let P=$[A],q=typeof E.data=="number"?[E.data]:E.data;if(E.type===6)new Int32Array(k,P,q.length).set(q);else if(E.type===12)new Uint32Array(k,P,q.length).set(q);else if(E.type===10)new Uint16Array(k,P,q.length).set(q);else if(E.type===1)new Float32Array(k,P,q.length).set(q);else throw new Error(`Unsupported uniform type: ${Ht(E.type)}`)});let T=this.gpuDataManager.create(m,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(T.buffer,0,k,0,m),this.gpuDataManager.release(T.id),f={offset:0,size:m,buffer:T.buffer}}let h=this.programManager.normalizeDispatchGroupSize(u),_=h[1]===1&&h[2]===1,w=Kp(e,t,_),g=this.programManager.getArtifact(w);if(g||(g=this.programManager.build(e,h),this.programManager.setArtifact(w,g),ke("info",()=>`[artifact] key: ${w}, programName: ${e.name}`)),l&&g.uniformVariablesInfo){if(l.length!==g.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${g.uniformVariablesInfo.length}, got ${l.length} in program "${g.programInfo.name}".`);for(let m=0;m<l.length;m++){let $=l[m],b=$.type,k=typeof $.data=="number"?1:$.data.length,[T,E]=g.uniformVariablesInfo[m];if(b!==T||k!==E)throw new Error(`Uniform variable ${m} mismatch: expect type ${T} with size ${E}, got type ${b} with size ${k} in program "${g.programInfo.name}".`)}}if(ke("info",()=>`[ProgramManager] run "${e.name}" (key=${w}) with ${h[0]}x${h[1]}x${h[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let m={kernelId:this.currentKernelId,programName:g.programInfo.name,inputTensorViews:t,outputTensorViews:p};this.pendingKernels.push(m),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(m)}return this.programManager.run(g,a,c,h,f),Ce(e.name),p}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,i){let n=Gp.get(e);if(!n)throw new Error(`kernel not implemented: ${e}`);let s={kernelType:e,kernelName:i,kernelEntry:n[0],attributes:[n[1],r]};this.kernels.set(t,s)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let i=this.kernels.get(e);if(!i)throw new Error(`kernel not created: ${e}`);let n=i.kernelType,s=i.kernelName,a=i.kernelEntry,o=i.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${n}] ${s}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),ke("info",()=>`[WebGPU] Start to run kernel "[${n}] ${s}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),a(t,o[1]),0}catch(l){return r.push(Promise.resolve(`[WebGPU] Kernel "[${n}] ${s}" failed. ${l}`)),1}finally{u&&r.push(this.device.popErrorScope().then(l=>l?`GPU validation error for kernel "[${n}] ${s}": ${l.message}`:null));for(let l of this.temporaryData)this.gpuDataManager.release(l.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,i){let n=this.sessionExternalDataMapping.get(e);n||(n=new Map,this.sessionExternalDataMapping.set(e,n));let s=n.get(t),a=this.gpuDataManager.registerExternalBuffer(r,i,s);return n.set(t,[a,r]),a}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let i=await nn(this,e,t);return ji(i.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ke("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ke("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ke("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let i=0;i<r;i++){let n=this.getComputePassEncoder(),s=e[i];this.writeTimestamp(this.pendingDispatchNumber*2),n.setPipeline(s.computePipeline),n.setBindGroup(0,s.bindGroup),n.dispatchWorkgroups(...s.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[i]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),Zp={};O(Zp,{init:()=>Jp});var Ii,Yp,Jp,Jh=x(()=>{"use strict";ee(),jt(),le(),ah(),Ii=class Ec{constructor(t,r,i,n){this.module=t,this.dataType=r,this.data=i,this.dims=n}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=C.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=C.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=C.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=C.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(C.size(t)!==C.size(this.dims))throw new Error("Invalid new shape");return new Ec(this.module,this.dataType,this.data,t)}},Yp=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceLimits=t.device.limits;let i=e.PTR_SIZE,n=r/e.PTR_SIZE,s=i===4?"i32":"i64";this.opKernelContext=Number(e.getValue(i*n++,s));let a=Number(e.getValue(i*n++,s));this.outputCount=Number(e.getValue(i*n++,s)),this.customDataOffset=Number(e.getValue(i*n++,"*")),this.customDataSize=Number(e.getValue(i*n++,s));let o=[];for(let u=0;u<a;u++){let l=Number(e.getValue(i*n++,s)),d=Number(e.getValue(i*n++,"*")),p=Number(e.getValue(i*n++,s)),c=[];for(let f=0;f<p;f++)c.push(Number(e.getValue(i*n++,s)));o.push(new Ii(e,l,d,c))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let r=t?.inputs?.map(a=>typeof a=="number"?this.inputs[a]:a)??this.inputs,i=t?.outputs??[],n=(a,o,u)=>new Ii(this.module,o,this.output(a,u),u),s=(a,o)=>{let u=cr(a,o);if(!u)throw new Error(`Unsupported data type: ${a}`);let l=u>0?this.backend.gpuDataManager.create(u).id:0;return new Ii(this.module,a,l,o)};return this.backend.run(e,r,i,n,s,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let i=this.module.PTR_SIZE,n=i===4?"i32":"i64",s=this.module.stackAlloc((1+t.length)*i);this.module.setValue(s,t.length,n);for(let a=0;a<t.length;a++)this.module.setValue(s+i*(a+1),t[a],n);return this.module._JsepOutput(this.opKernelContext,e,s)}catch(i){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`)}finally{this.module.stackRestore(r)}}},Jp=async(e,t,r,i)=>{let n=t.jsepInit;if(!n)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let s=(Yh(),B(Hp)).WebGpuBackend,a=new s;await a.initialize(r,i),n("webgpu",[a,o=>a.alloc(Number(o)),o=>a.free(o),(o,u,l,d=!1)=>{if(d)ke("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(l)}`),a.memcpy(Number(o),Number(u));else{ke("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(l)}`);let p=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(l));a.upload(Number(u),p)}},async(o,u,l)=>{ke("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${l}`),await a.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+l)>>>0))},(o,u,l)=>a.createKernel(o,Number(u),l,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>a.releaseKernel(o),(o,u,l,d)=>{ke("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${l}, kernel=${o}, contextDataOffset=${u}`);let p=new Yp(t,a,Number(u));return a.computeKernel(Number(o),p,d)},()=>a.captureBegin(),()=>a.captureEnd(),()=>a.replay()])}else{let s=new Zs(r);n("webnn",[s,()=>s.reserveTensorId(),a=>s.releaseTensorId(a),async(a,o,u,l,d)=>s.ensureTensor(a,o,u,l,d),(a,o)=>{s.uploadTensor(a,o)},async(a,o)=>s.downloadTensor(a,o),(a,o)=>s.registerMLContext(a,o),!!r.trace])}}}),ec,rs,is,rr,tc,ns,Ei,ss,as,ii,rc,wr,ic,nc,os,us,ls,ds,sc=x(()=>{"use strict";ct(),Fi(),nh(),ee(),yt(),Vr(),Vi(),ec=(e,t)=>{be()._OrtInit(e,t)!==0&&ve("Can't initialize onnxruntime.")},rs=async e=>{ec(e.wasm.numThreads,ci(e.logLevel))},is=async(e,t)=>{be().asyncInit?.();let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let i=e.webgpu.powerPreference;if(i!==void 0&&i!=="low-power"&&i!=="high-performance")throw new Error(`Invalid powerPreference setting: "${i}"`);let n=e.webgpu.forceFallbackAdapter;if(n!==void 0&&typeof n!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${n}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:i,forceFallbackAdapter:n}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let i=(Jh(),B(Zp)).init;t==="webgpu"&&await i("webgpu",be(),e,r),t==="webnn"&&await i("webnn",be(),e)}},rr=new Map,tc=e=>{let t=be(),r=t.stackSave();try{let i=t.PTR_SIZE,n=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,n,n+i)!==0&&ve("Can't get session input/output count.");let s=i===4?"i32":"i64";return[Number(t.getValue(n,s)),Number(t.getValue(n+i,s))]}finally{t.stackRestore(r)}},ns=(e,t)=>{let r=be(),i=r.stackSave(),n=0;try{let s=r.PTR_SIZE,a=r.stackAlloc(2*s);r._OrtGetInputOutputMetadata(e,t,a,a+s)!==0&&ve("Can't get session input/output metadata.");let o=Number(r.getValue(a,"*"));n=Number(r.getValue(a+s,"*"));let u=r.HEAP32[n/4];if(u===0)return[o,0];let l=r.HEAPU32[n/4+1],d=[];for(let p=0;p<l;p++){let c=Number(r.getValue(n+8+p*s,"*"));d.push(c!==0?r.UTF8ToString(c):Number(r.getValue(n+8+(p+l)*s,"*")))}return[o,u,d]}finally{r.stackRestore(i),n!==0&&r._OrtFree(n)}},Ei=e=>{let t=be(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},ss=async(e,t)=>{let r,i,n=be();Array.isArray(e)?[r,i]=e:e.buffer===n.HEAPU8.buffer?[r,i]=[e.byteOffset,e.byteLength]:[r,i]=Ei(e);let s=0,a=0,o=0,u=[],l=[],d=[];try{if([a,u]=await Rs(t),t?.externalData&&n.mountExternalData){let b=[];for(let k of t.externalData){let T=typeof k=="string"?k:k.path,E=typeof k=="string"?k:k.data;b.push(hi(E).then(A=>{n.mountExternalData(T,A)}))}await Promise.all(b)}for(let b of t?.executionProviders??[])if((typeof b=="string"?b:b.name)==="webnn"){if(n.shouldTransferToMLTensor=!1,typeof b!="string"){let k=b,T=k?.context,E=k?.gpuDevice,A=k?.deviceType,P=k?.powerPreference;T?n.currentContext=T:E?n.currentContext=await n.webnnCreateMLContext(E):n.currentContext=await n.webnnCreateMLContext({deviceType:A,powerPreference:P})}else n.currentContext=await n.webnnCreateMLContext();break}s=await n._OrtCreateSession(r,i,a),n.webgpuOnCreateSession?.(s),s===0&&ve("Can't create a session."),n.jsepOnCreateSession?.(),n.currentContext&&(n.webnnRegisterMLContext(s,n.currentContext),n.currentContext=void 0,n.shouldTransferToMLTensor=!0);let[p,c]=tc(s),f=!!t?.enableGraphCapture,h=[],_=[],w=[],g=[],m=[];for(let b=0;b<p;b++){let[k,T,E]=ns(s,b);k===0&&ve("Can't get an input name."),l.push(k);let A=n.UTF8ToString(k);h.push(A),w.push(T===0?{name:A,isTensor:!1}:{name:A,isTensor:!0,type:Ht(T),shape:E})}for(let b=0;b<c;b++){let[k,T,E]=ns(s,b+p);k===0&&ve("Can't get an output name."),d.push(k);let A=n.UTF8ToString(k);_.push(A),g.push(T===0?{name:A,isTensor:!1}:{name:A,isTensor:!0,type:Ht(T),shape:E});{if(f&&t?.preferredOutputLocation===void 0){m.push("gpu-buffer");continue}let P=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[A]??"cpu",q=n.webnnIsGraphOutput;if(P==="cpu"&&q&&q(s,A)){m.push("ml-tensor-cpu-output");continue}if(P!=="cpu"&&P!=="cpu-pinned"&&P!=="gpu-buffer"&&P!=="ml-tensor")throw new Error(`Not supported preferred output location: ${P}.`);if(f&&P!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${P}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);m.push(P)}}let $=null;return m.some(b=>b==="gpu-buffer"||b==="ml-tensor"||b==="ml-tensor-cpu-output")&&(o=n._OrtCreateBinding(s),o===0&&ve("Can't create IO binding."),$={handle:o,outputPreferredLocations:m,outputPreferredLocationsEncoded:m.map(b=>b==="ml-tensor-cpu-output"?"ml-tensor":b).map(b=>Gi(b))}),rr.set(s,[s,l,d,$,f,!1]),[s,h,_,w,g]}catch(p){throw l.forEach(c=>n._OrtFree(c)),d.forEach(c=>n._OrtFree(c)),o!==0&&n._OrtReleaseBinding(o)!==0&&ve("Can't release IO binding."),s!==0&&n._OrtReleaseSession(s)!==0&&ve("Can't release session."),p}finally{n._free(r),a!==0&&n._OrtReleaseSessionOptions(a)!==0&&ve("Can't release session options."),u.forEach(p=>n._free(p)),n.unmountExternalData?.()}},as=e=>{let t=be(),r=rr.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,n,s,a,o]=r;a&&(o&&t._OrtClearBoundOutputs(a.handle)!==0&&ve("Can't clear bound outputs."),t._OrtReleaseBinding(a.handle)!==0&&ve("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),n.forEach(u=>t._OrtFree(u)),s.forEach(u=>t._OrtFree(u)),t._OrtReleaseSession(i)!==0&&ve("Can't release session."),rr.delete(e)},ii=new Map,rc=1,wr=new Map,ic=e=>{let t=be(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let i=t._OrtCreateLoraAdapter(r,e.byteLength);i===0&&ve("Can't create a LoRA adapter.");let n=rc++;return ii.set(n,i),n}finally{t._free(r)}},nc=e=>{let t=be(),r=ii.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(wr.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&ve("Can't release LoRA adapter."),ii.delete(e)},os=async(e,t,r,i,n,s,a=!1)=>{if(!e){t.push(0);return}let o=be(),u=o.PTR_SIZE,l=e[0],d=e[1],p=e[3],c=p,f,h;if(l==="string"&&(p==="gpu-buffer"||p==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(a&&p!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${s} when enableGraphCapture is true.`);if(p==="gpu-buffer"){let g=e[2].gpuBuffer;h=cr(pr(l),d);{let m=o.jsepRegisterBuffer;if(!m)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');f=m(i,s,g,h)}}else if(p==="ml-tensor"){let g=e[2].mlTensor;h=cr(pr(l),d);let m=o.webnnRegisterMLTensor;if(!m)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');f=m(i,g,pr(l),d)}else{let g=e[2];if(Array.isArray(g)){h=u*g.length,f=o._malloc(h),r.push(f);for(let m=0;m<g.length;m++){if(typeof g[m]!="string")throw new TypeError(`tensor data at index ${m} is not a string`);o.setValue(f+m*u,wt(g[m],r),"*")}}else{let m=o.webnnIsGraphInput,$=o.webnnIsGraphOutput;if(l!=="string"&&m&&$){let b=o.UTF8ToString(n);if(m(i,b)||$(i,b)){let k=pr(l);h=cr(k,d),c="ml-tensor";let T=o.webnnCreateTemporaryTensor,E=o.webnnUploadTensor;if(!T||!E)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let A=await T(i,k,d);E(A,new Uint8Array(g.buffer,g.byteOffset,g.byteLength)),f=A}else h=g.byteLength,f=o._malloc(h),r.push(f),o.HEAPU8.set(new Uint8Array(g.buffer,g.byteOffset,h),f)}else h=g.byteLength,f=o._malloc(h),r.push(f),o.HEAPU8.set(new Uint8Array(g.buffer,g.byteOffset,h),f)}}let _=o.stackSave(),w=o.stackAlloc(4*d.length);try{d.forEach((m,$)=>o.setValue(w+$*u,m,u===4?"i32":"i64"));let g=o._OrtCreateTensor(pr(l),f,h,w,d.length,Gi(c));g===0&&ve(`Can't create tensor for input/output. session=${i}, index=${s}.`),t.push(g)}finally{o.stackRestore(_)}},us=async(e,t,r,i,n,s,a=[])=>{let o=be(),u=o.PTR_SIZE,l=rr.get(e);if(!l)throw new Error(`cannot run inference. invalid session id: ${e}`);let d=l[0],p=l[1],c=l[2],f=l[3],h=l[4],_=l[5],w=[];if(a.length>0){if(f)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let se of a){let ue=ii.get(se);if(ue===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${se}`);w.push(ue)}}let g=t.length,m=i.length,$=0,b=[],k=[],T=[],E=[],A=[],P=o.stackSave(),q=o.stackAlloc(g*u),fe=o.stackAlloc(g*u),re=o.stackAlloc(m*u),ne=o.stackAlloc(m*u);try{for(let L of a)wr.set(L,(wr.get(L)??0)+1);[$,b]=li(s,w),Oe("wasm prepareInputOutputTensor");for(let L=0;L<g;L++)await os(r[L],k,E,e,p[t[L]],t[L],h);for(let L=0;L<m;L++)await os(n[L],T,E,e,c[i[L]],g+i[L],h);de("wasm prepareInputOutputTensor");for(let L=0;L<g;L++)o.setValue(q+L*u,k[L],"*"),o.setValue(fe+L*u,p[t[L]],"*");for(let L=0;L<m;L++)o.setValue(re+L*u,T[L],"*"),o.setValue(ne+L*u,c[i[L]],"*");if(f&&!_){let{handle:L,outputPreferredLocations:Ae,outputPreferredLocationsEncoded:me}=f;if(p.length!==g)throw new Error(`input count from feeds (${g}) is expected to be always equal to model's input count (${p.length}).`);Oe("wasm bindInputsOutputs");for(let ce=0;ce<g;ce++){let U=t[ce];await o._OrtBindInput(L,p[U],k[ce])!==0&&ve(`Can't bind input[${ce}] for session=${e}.`)}for(let ce=0;ce<m;ce++){let U=i[ce];n[ce]?.[3]?(A.push(T[ce]),o._OrtBindOutput(L,c[U],T[ce],0)!==0&&ve(`Can't bind pre-allocated output[${ce}] for session=${e}.`)):o._OrtBindOutput(L,c[U],0,me[U])!==0&&ve(`Can't bind output[${ce}] to ${Ae[ce]} for session=${e}.`)}de("wasm bindInputsOutputs"),rr.set(e,[d,p,c,f,h,!0])}o.jsepOnRunStart?.(d),o.webnnOnRunStart?.(d);let se;f?se=await o._OrtRunWithBinding(d,f.handle,m,re,$):se=await o._OrtRun(d,fe,q,g,ne,m,re,$),se!==0&&ve("failed to call OrtRun().");let ue=[],ie=[];Oe("wasm ProcessOutputTensor");for(let L=0;L<m;L++){let Ae=Number(o.getValue(re+L*u,"*"));if(Ae===T[L]||A.includes(T[L])){ue.push(n[L]),Ae!==T[L]&&o._OrtReleaseTensor(Ae)!==0&&ve("Can't release tensor.");continue}let me=o.stackSave(),ce=o.stackAlloc(4*u),U=!1,H,V=0;try{o._OrtGetTensorData(Ae,ce,ce+u,ce+2*u,ce+3*u)!==0&&ve(`Can't access output tensor data on index ${L}.`);let Q=u===4?"i32":"i64",Qe=Number(o.getValue(ce,Q));V=o.getValue(ce+u,"*");let ir=o.getValue(ce+u*2,"*"),mt=Number(o.getValue(ce+u*3,Q)),st=[];for(let rt=0;rt<mt;rt++)st.push(Number(o.getValue(ir+rt*u,Q)));o._OrtFree(ir)!==0&&ve("Can't free memory for tensor dims.");let tt=st.reduce((rt,Ke)=>rt*Ke,1);H=Ht(Qe);let ai=f?.outputPreferredLocations[i[L]];if(H==="string"){if(ai==="gpu-buffer"||ai==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let rt=[];for(let Ke=0;Ke<tt;Ke++){let Xt=o.getValue(V+Ke*u,"*"),af=o.getValue(V+(Ke+1)*u,"*"),of=Ke===tt-1?void 0:af-Xt;rt.push(o.UTF8ToString(Xt,of))}ue.push([H,st,rt,"cpu"])}else if(ai==="gpu-buffer"&&tt>0){let rt=o.jsepGetBuffer;if(!rt)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Ke=rt(V),Xt=cr(Qe,tt);if(Xt===void 0||!qi(H))throw new Error(`Unsupported data type: ${H}`);U=!0,ue.push([H,st,{gpuBuffer:Ke,download:o.jsepCreateDownloader(Ke,Xt,H),dispose:()=>{o._OrtReleaseTensor(Ae)!==0&&ve("Can't release tensor.")}},"gpu-buffer"])}else if(ai==="ml-tensor"&&tt>0){let rt=o.webnnEnsureTensor,Ke=o.webnnIsGraphInputOutputTypeSupported;if(!rt||!Ke)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(cr(Qe,tt)===void 0||!Wi(H))throw new Error(`Unsupported data type: ${H}`);if(!Ke(e,H,!1))throw new Error(`preferredLocation "ml-tensor" for ${H} output is not supported by current WebNN Context.`);let Xt=await rt(e,V,Qe,st,!1);U=!0,ue.push([H,st,{mlTensor:Xt,download:o.webnnCreateMLTensorDownloader(V,H),dispose:()=>{o.webnnReleaseTensorId(V),o._OrtReleaseTensor(Ae)}},"ml-tensor"])}else if(ai==="ml-tensor-cpu-output"&&tt>0){let rt=o.webnnCreateMLTensorDownloader(V,H)(),Ke=ue.length;U=!0,ie.push((async()=>{let Xt=[Ke,await rt];return o.webnnReleaseTensorId(V),o._OrtReleaseTensor(Ae),Xt})()),ue.push([H,st,[],"cpu"])}else{let rt=pi(H),Ke=new rt(tt);new Uint8Array(Ke.buffer,Ke.byteOffset,Ke.byteLength).set(o.HEAPU8.subarray(V,V+Ke.byteLength)),ue.push([H,st,Ke,"cpu"])}}finally{o.stackRestore(me),H==="string"&&V&&o._free(V),U||o._OrtReleaseTensor(Ae)}}f&&!h&&(o._OrtClearBoundOutputs(f.handle)!==0&&ve("Can't clear bound outputs."),rr.set(e,[d,p,c,f,h,!1]));for(let[L,Ae]of await Promise.all(ie))ue[L][2]=Ae;return de("wasm ProcessOutputTensor"),ue}finally{o.webnnOnRunEnd?.(d),o.stackRestore(P),k.forEach(se=>o._OrtReleaseTensor(se)),T.forEach(se=>o._OrtReleaseTensor(se)),E.forEach(se=>o._free(se)),$!==0&&o._OrtReleaseRunOptions($),b.forEach(se=>o._free(se));for(let se of a){let ue=wr.get(se)-1;ue===0?wr.delete(se):wr.set(se,ue)}}},ls=e=>{let t=be(),r=rr.get(e);if(!r)throw new Error("invalid session id");let i=r[0],n=t._OrtEndProfiling(i);n===0&&ve("Can't get an profile file name."),t._OrtFree(n)},ds=e=>{let t=[];for(let r of e){let i=r[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),Nt,vt,Dr,ni,si,zi,ps,Ci,$r,br,ac,oc,uc,lc,dc,pc,cc,hc,fc,mc,cs=x(()=>{"use strict";ct(),sc(),yt(),kt(),Vi(),Nt=()=>!!oe.wasm.proxy&&typeof document<"u",Dr=!1,ni=!1,si=!1,Ci=new Map,$r=(e,t)=>{let r=Ci.get(e);r?r.push(t):Ci.set(e,[t])},br=()=>{if(Dr||!ni||si||!vt)throw new Error("worker not ready")},ac=e=>{switch(e.data.type){case"init-wasm":Dr=!1,e.data.err?(si=!0,ps[1](e.data.err)):(ni=!0,ps[0]()),zi&&(URL.revokeObjectURL(zi),zi=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Ci.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},oc=async()=>{if(!ni){if(Dr)throw new Error("multiple calls to 'initWasm()' detected.");if(si)throw new Error("previous call to 'initWasm()' failed.");if(Dr=!0,Nt())return new Promise((e,t)=>{vt?.terminate(),Wr().then(([r,i])=>{try{vt=i,vt.onerror=s=>t(s),vt.onmessage=ac,ps=[e,t];let n={type:"init-wasm",in:oe};if(!n.in.wasm.wasmPaths&&r){let s=Wt();s&&(n.in.wasm.wasmPaths=s)}vt.postMessage(n),zi=r}catch(n){t(n)}},t)});try{await Ar(oe.wasm),await rs(oe),ni=!0}catch(e){throw si=!0,e}finally{Dr=!1}}},uc=async e=>{if(Nt())return br(),new Promise((t,r)=>{$r("init-ep",[t,r]);let i={type:"init-ep",in:{epName:e,env:oe}};vt.postMessage(i)});await is(oe,e)},lc=async e=>Nt()?(br(),new Promise((t,r)=>{$r("copy-from",[t,r]);let i={type:"copy-from",in:{buffer:e}};vt.postMessage(i,[e.buffer])})):Ei(e),dc=async(e,t)=>{if(Nt()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return br(),new Promise((r,i)=>{$r("create",[r,i]);let n={type:"create",in:{model:e,options:{...t}}},s=[];e instanceof Uint8Array&&s.push(e.buffer),vt.postMessage(n,s)})}else return ss(e,t)},pc=async e=>{if(Nt())return br(),new Promise((t,r)=>{$r("release",[t,r]);let i={type:"release",in:e};vt.postMessage(i)});as(e)},cc=async e=>{if(Nt())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await hi(e):e;return ic(t)},hc=async e=>{if(Nt())throw new Error("LoRA adapter is not supported for proxy.");nc(e)},fc=async(e,t,r,i,n,s,a)=>{if(Nt()){if(a.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(n.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return br(),new Promise((o,u)=>{$r("run",[o,u]);let l=r,d={type:"run",in:{sessionId:e,inputIndices:t,inputs:l,outputIndices:i,options:s}};vt.postMessage(d,ds(l))})}else return us(e,t,r,i,n,s,a)},mc=async e=>{if(Nt())return br(),new Promise((t,r)=>{$r("end-profiling",[t,r]);let i={type:"end-profiling",in:e};vt.postMessage(i)});ls(e)}}),hs,gc=x(()=>{"use strict";ct(),cs(),hs=class{async loadAdapter(e){ze(),this.adapterId=await cc(e),Ce()}async dispose(){return hc(this.adapterId)}}}),fs,_c,yc,ef=x(()=>{"use strict";ct(),gc(),cs(),ee(),Fr(),Vi(),fs=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},_c=e=>{switch(e[3]){case"cpu":return new Ve(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!qi(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:i,dispose:n}=e[2];return Ve.fromGpuBuffer(r,{dataType:t,dims:e[1],download:i,dispose:n})}case"ml-tensor":{let t=e[0];if(!Wi(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:i,dispose:n}=e[2];return Ve.fromMLTensor(r,{dataType:t,dims:e[1],download:i,dispose:n})}default:throw new Error(`invalid data location: ${e[3]}`)}},yc=class{async fetchModelAndCopyToWasmMemory(e){return lc(await hi(e))}async loadModel(e,t){ze();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await dc(r,t),Ce()}async dispose(){return pc(this.sessionId)}async run(e,t,r,i=[]){ze();let n=i.map(f=>{if(!(f instanceof hs))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return f.adapterId}),s=[],a=[];Object.entries(e).forEach(f=>{let h=f[0],_=f[1],w=this.inputNames.indexOf(h);if(w===-1)throw new Error(`invalid input '${h}'`);s.push(_),a.push(w)});let o=[],u=[];Object.entries(t).forEach(f=>{let h=f[0],_=f[1],w=this.outputNames.indexOf(h);if(w===-1)throw new Error(`invalid output '${h}'`);o.push(_),u.push(w)});let l=s.map((f,h)=>fs(f,()=>`input "${this.inputNames[a[h]]}"`)),d=o.map((f,h)=>f?fs(f,()=>`output "${this.outputNames[u[h]]}"`):null),p=await fc(this.sessionId,a,l,u,d,r,n),c={};for(let f=0;f<p.length;f++)c[this.outputNames[u[f]]]=o[f]??_c(p[f]);return Ce(),c}startProfiling(){}endProfiling(){mc(this.sessionId)}}}),wc,tf=x(()=>{"use strict";wc=e=>{if(e?.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),$c={};O($c,{OnnxruntimeWebAssemblyBackend:()=>gs,initializeFlags:()=>ms,wasmBackend:()=>bc});var ms,gs,bc,rf=x(()=>{"use strict";ct(),gc(),cs(),ef(),tf(),ms=()=>{(typeof oe.wasm.initTimeout!="number"||oe.wasm.initTimeout<0)&&(oe.wasm.initTimeout=0);let e=oe.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),oe.wasm.simd=!1),typeof oe.wasm.proxy!="boolean"&&(oe.wasm.proxy=!1),typeof oe.wasm.trace!="boolean"&&(oe.wasm.trace=!1),typeof oe.wasm.numThreads!="number"||!Number.isInteger(oe.wasm.numThreads)||oe.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)oe.wasm.numThreads=1;else{let t=typeof navigator>"u"?z("node:os").cpus().length:navigator.hardwareConcurrency;oe.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},gs=class{async init(e){ms(),await oc(),await uc(e)}async createInferenceSessionHandler(e,t){wc(t);let r=new yc;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new hs;return await t.loadAdapter(e),t}},bc=new gs}),vc={};O(vc,{InferenceSession:()=>Er,LoraAdapter:()=>zr,TRACE:()=>Me,TRACE_EVENT_BEGIN:()=>Oe,TRACE_EVENT_END:()=>de,TRACE_FUNC_BEGIN:()=>ze,TRACE_FUNC_END:()=>Ce,Tensor:()=>Ve,default:()=>sf,env:()=>oe,registerBackend:()=>j}),ct(),ct(),ct();var nf="1.31.1",sf=xt;{let e=(rf(),B($c)).wasmBackend;j("webgpu",e,5),j("webnn",e,5),j("cpu",e,10),j("wasm",e,10)}return Object.defineProperty(oe.versions,"web",{value:nf,enumerable:!0}),B(vc)})();typeof zc=="object"&&typeof _s=="object"&&(_s.exports=ff)});async function Mi({backend:v="webgpu",wasmPaths:y,numThreads:S}={}){let I;try{let z=await Promise.resolve().then(()=>Sc(ys(),1));I=z.default||z,console.log("[Parakeet.js] ORT structure:",{hasDefault:!!z.default,hasEnv:!!I.env,hasWasm:!!I.env?.wasm,hasWebgpu:!!I.env?.webgpu,keys:Object.keys(I).slice(0,10)}),I.env||(console.log("[Parakeet.js] Trying alternative access patterns..."),console.log("[Parakeet.js] ortModule keys:",Object.keys(z)),z.ort&&(I=z.ort,console.log("[Parakeet.js] Found ort in ortModule.ort")))}catch(z){throw console.error("[Parakeet.js] Failed to import onnxruntime-web:",z),new Error("Failed to load ONNX Runtime Web. Please check your network connection.")}if(!I||!I.env)throw new Error("ONNX Runtime Web loaded but env is not available. This might be a bundling issue.");if(!I.env.wasm.wasmPaths){let x=I.env.versions?.common||"1.24.1";I.env.versions?.common||console.warn("Parakeet.js: Could not auto-detect onnxruntime-web version. Using fallback version; set ort.env.wasm.wasmPaths manually for best results."),I.env.wasm.wasmPaths=`https://cdn.jsdelivr.net/npm/onnxruntime-web@${x}/dist/`}if((v==="wasm"||v==="webgpu")&&(typeof SharedArrayBuffer<"u"?(I.env.wasm.numThreads=S||navigator.hardwareConcurrency||4,I.env.wasm.simd=!0,console.log(`[Parakeet.js] WASM configured with ${I.env.wasm.numThreads} threads, SIMD enabled`)):(console.warn("[Parakeet.js] SharedArrayBuffer not available - using single-threaded WASM"),I.env.wasm.numThreads=1),I.env.wasm.proxy=!1),v==="webgpu"){let z="gpu"in navigator;if(console.log(`[Parakeet.js] WebGPU supported: ${z}`),z)try{console.log("[Parakeet.js] WebGPU will be initialized automatically when creating session")}catch(x){console.warn("[Parakeet.js] WebGPU initialization failed:",x),console.warn("[Parakeet.js] Falling back to WASM"),v="wasm"}else console.warn("[Parakeet.js] WebGPU not supported \u2013 falling back to WASM"),v="wasm"}return typeof globalThis<"u"&&(globalThis.ort=I),I}var ws=Mt(()=>{});async function mf(v){let y=await fetch(v);if(!y.ok)throw new Error(`Failed to fetch ${v}: ${y.status}`);return y.text()}var Oi,Cc=Mt(()=>{Oi=class v{constructor(y){this.id2token=y,this.blankToken="<blk>",this.blankId=y.findIndex(S=>S==="<blk>"),this.blankId===-1&&(console.warn("[ParakeetTokenizer] Blank token <blk> not found in vocabulary, defaulting to 1024"),this.blankId=1024),this.sanitizedTokens=this.id2token.map(S=>S&&S.replace(/\u2581/g," "))}static async fromUrl(y){let I=(await mf(y)).split(/\r?\n/).filter(Boolean),z=[];for(let x of I){let[O,D]=x.split(/\s+/),B=parseInt(D,10);if(isNaN(B)||!O){console.warn(`[ParakeetTokenizer] Skipping invalid vocab line: ${JSON.stringify(x)}`);continue}z[B]=O}return new v(z)}decode(y){let S=[];for(let z of y){if(z===this.blankId)continue;let x=this.sanitizedTokens[z];x!==void 0&&S.push(x)}let I=S.join("");return I=I.replace(/^\s+/,""),I=I.replace(/\s+(?=[^\w\s])/g,""),I=I.replace(/\s+/g," "),I.trim()}}});var Ri,Ac=Mt(()=>{ws();Ri=class{constructor(y,S={}){this.modelUrl=y,this.opts=S,this.opts.enableGraphCapture===void 0&&(this.opts.enableGraphCapture=this.opts.backend==="wasm"),this.session=null,this.ort=null,this._sessionPromise=null}async _ensureSession(){if(!this.session){if(this._sessionPromise){await this._sessionPromise;return}this._sessionPromise=(async()=>{this.ort=await Mi(this.opts);let y=this.opts.enableGraphCapture?{enableProfiling:this.opts.enableProfiling||!1,enableGraphCapture:!0}:{enableProfiling:this.opts.enableProfiling||!1},S=async()=>{try{return await this.ort.InferenceSession.create(this.modelUrl,y)}catch(I){let z=(I.message||"")+"";if(y.enableGraphCapture&&z.includes("graph capture"))return console.warn("[Preprocessor] Graph capture unsupported, retrying without it"),await this.ort.InferenceSession.create(this.modelUrl,{...y,enableGraphCapture:!1});throw I}};this.session=await S()})();try{await this._sessionPromise}catch(y){throw this._sessionPromise=null,y}finally{this.session&&(this._sessionPromise=null)}}}async process(y){await this._ensureSession();let S;y instanceof Float32Array?S=y.byteOffset===0&&y.buffer.byteLength===y.byteLength?y:new Float32Array(y):S=new Float32Array(y);let I=new this.ort.Tensor("float32",S,[1,S.length]),z=new BigInt64Array([BigInt(S.length)]),x=new this.ort.Tensor("int64",z,[1]),O={waveforms:I,waveforms_lens:x},D=await this.session.run(O),B=D.features,N=D.features_lens,R=new Float32Array(B.data),W=Number(N.data[0]);return I.dispose?.(),x.dispose?.(),B.dispose?.(),N.dispose?.(),{features:R,length:W}}}});function vs(v){return v>=Di?bs+Math.log(v/Di)/Bc:v/ks}function Dc(v){return v>=bs?Di*Math.exp(Bc*(v-bs)):v*ks}function Pc(v){let I=new Float64Array(Ot);for(let R=0;R<Ot;R++)I[R]=8e3*R/(Ot-1);let z=vs(0),x=vs(8e3),O=v+2,D=new Float64Array(O);for(let R=0;R<O;R++)D[R]=Dc(z+(x-z)*R/(O-1));let B=new Float64Array(O-1);for(let R=0;R<O-1;R++)B[R]=D[R+1]-D[R];let N=new Float32Array(v*Ot);for(let R=0;R<v;R++){let W=2/(D[R+2]-D[R]),j=R*Ot;for(let F=0;F<Ot;F++){let J=(I[F]-D[R])/B[R],Y=(D[R+2]-I[F])/B[R+1];N[j+F]=Math.max(0,Math.min(J,Y))*W}}return N}function gf(v){let y=Mc.get(v);return y||(y=Pc(v),Mc.set(v,y)),y}function Nc(){let v=new Float64Array(512),y=56;for(let S=0;S<400;S++)v[y+S]=.5*(1-Math.cos(2*Math.PI*S/399));return v}function _f(){return $s||($s=Nc()),$s}function xs(v){let y=Oc.get(v);if(y)return y;let S=Math.log2(v);if(1<<S!==v)throw new Error(`FFT size must be power-of-two. Received: ${v}`);let I=v>>1,z=new Float64Array(I),x=new Float64Array(I);for(let B=0;B<I;B++){let N=-2*Math.PI*B/v;z[B]=Math.cos(N),x[B]=Math.sin(N)}let O=new Uint32Array(v);for(let B=0;B<v;B++){let N=B,R=0;for(let W=0;W<S;W++)R=R<<1|N&1,N>>=1;O[B]=R}let D={cos:z,sin:x,bitrev:O};return Oc.set(v,D),D}function Uc(v,y,S,I){if(I.bitrev&&I.bitrev.length===S){let z=I.bitrev;for(let x=0;x<S;x++){let O=z[x];if(x<O){let D=v[x];v[x]=v[O],v[O]=D,D=y[x],y[x]=y[O],y[O]=D}}}else{let z=0;for(let x=0;x<S-1;x++){if(x<z){let D=v[x];v[x]=v[z],v[z]=D,D=y[x],y[x]=y[z],y[z]=D}let O=S>>1;for(;O<=z;)z-=O,O>>=1;z+=O}}if(S>=2)for(let z=0;z<S;z+=2){let x=z,O=z+1,D=v[O],B=y[O];v[O]=v[x]-D,y[O]=y[x]-B,v[x]+=D,y[x]+=B}if(S>=4)for(let z=0;z<S;z+=4){let x=z,O=z+2,D=v[O],B=y[O];v[O]=v[x]-D,y[O]=y[x]-B,v[x]+=D,y[x]+=B;let N=z+1,R=z+3,W=y[R],j=-v[R];v[R]=v[N]-W,y[R]=y[N]-j,v[N]+=W,y[N]+=j}if(S>=8)for(let z=0;z<S;z+=8){{let x=z,O=z+4,D=v[O],B=y[O];v[O]=v[x]-D,y[O]=y[x]-B,v[x]+=D,y[x]+=B}{let x=Bi,O=-Bi,D=z+1,B=D+4,N=v[B]*x-y[B]*O,R=v[B]*O+y[B]*x;v[B]=v[D]-N,y[B]=y[D]-R,v[D]+=N,y[D]+=R}{let x=z+2,O=x+4,D=y[O],B=-v[O];v[O]=v[x]-D,y[O]=y[x]-B,v[x]+=D,y[x]+=B}{let x=-Bi,O=-Bi,D=z+3,B=D+4,N=v[B]*x-y[B]*O,R=v[B]*O+y[B]*x;v[B]=v[D]-N,y[B]=y[D]-R,v[D]+=N,y[D]+=R}}for(let z=16;z<=S;z<<=1){let x=z>>1,O=S/z;for(let D=0;D<S;D+=z)for(let B=0;B<x;B++){let N=B*O,R=I.cos[N],W=I.sin[N],j=D+B,F=j+x,J=v[F]*R-y[F]*W,Y=v[F]*W+y[F]*R;v[F]=v[j]-J,y[F]=y[j]-Y,v[j]+=J,y[j]+=Y}}}var Rc,Ot,Bi,Mc,Oc,$s,ks,Di,bs,Bc,Ut,Pr,Ss,Ts=Mt(()=>{Rc=5960464477539063e-23,Ot=257,Bi=Math.SQRT1_2,Mc=new Map,Oc=new Map,$s=null,ks=200/3,Di=1e3,bs=Di/ks,Bc=Math.log(6.4)/27;Ut=class{constructor(y={}){this.nMels=y.nMels||128,this.melFilterbank=gf(this.nMels),this.hannWindow=_f(),this.twiddles=xs(512),this.twiddlesHalf=xs(256),this._fftRe=new Float64Array(256),this._fftIm=new Float64Array(256),this._powerBuf=new Float32Array(Ot),this._paddedBuffer=null,this.fbBounds=new Int32Array(this.nMels*2);for(let S=0;S<this.nMels;S++){let I=S*Ot,z=-1,x=-1;for(let O=0;O<Ot;O++)this.melFilterbank[I+O]>0&&(z===-1&&(z=O),x=O);z===-1&&(z=0,x=-1),this.fbBounds[S*2]=z,this.fbBounds[S*2+1]=x+1}}process(y){let{rawMel:S,nFrames:I,featuresLen:z}=this.computeRawMel(y);return z===0?{features:new Float32Array(0),length:0}:{features:this.normalizeFeatures(S,I,z),length:z}}computeRawMel(y,S=0,I=null){let z=y.length;if(z===0)return{rawMel:I?I.subarray(0,0):new Float32Array(0),nFrames:0,featuresLen:0};let x=256,O=z+2*x,D=!1;if(!this._paddedBuffer||this._paddedBuffer.length<O){let ge=Math.ceil(O*1.2);this._paddedBuffer=new Float64Array(ge),D=!0}let B=this._paddedBuffer;B[x]=Math.fround(y[0]);for(let ge=1;ge<z;ge++)B[x+ge]=Math.fround(y[ge]-.97*y[ge-1]);D||B.fill(0,x+z,O);let N=Math.floor((O-512)/160)+1,R=Math.floor(z/160);if(R===0)return{rawMel:new Float32Array(0),nFrames:0,featuresLen:0};let W=this.nMels*N,j;if(I&&I.length>=W){if(j=I.subarray(0,W),S>0)for(let ge=0;ge<this.nMels;ge++)j.fill(0,ge*N,ge*N+S)}else j=new Float32Array(W);let F=this._fftRe,J=this._fftIm,Y=this._powerBuf,ae=this.hannWindow,we=this.melFilterbank,xe=this.nMels,Te=this.twiddles,De=this.twiddlesHalf,te=this.fbBounds,ye=256,oe=ye>>1;for(let ge=S;ge<N;ge++){let Me=ge*160;for(let de=0;de<ye;de++){let Ie=de<<1;F[de]=B[Me+Ie]*ae[Ie],J[de]=B[Me+Ie+1]*ae[Ie+1]}Uc(F,J,ye,De);let Pe=F[0],ze=J[0];Y[0]=(Pe+ze)*(Pe+ze),Y[ye]=(Pe-ze)*(Pe-ze);for(let de=1;de<oe;de++){let Ie=F[de],Xe=J[de],lt=F[ye-de],dt=J[ye-de],Je=.5*(Ie+lt),Rt=.5*(Xe-dt),gt=.5*(Xe+dt),We=-.5*(Ie-lt),Ne=Te.cos[de],Be=Te.sin[de],Ge=gt*Ne-We*Be,at=gt*Be+We*Ne,Lt=Je+Ge,ft=Rt+at;Y[de]=Lt*Lt+ft*ft;let bt=Je-Ge,Ft=Rt-at;Y[ye-de]=bt*bt+Ft*Ft}let Ce=F[oe],Oe=J[oe];Y[oe]=Ce*Ce+Oe*Oe;for(let de=0;de<xe;de++){let Ie=0,Xe=de*Ot,lt=te[de*2],dt=te[de*2+1];for(let Je=lt;Je<dt;Je++)Ie+=Y[Je]*we[Xe+Je];j[de*N+ge]=Math.log(Ie+Rc)}}return{rawMel:j,nFrames:N,featuresLen:R}}normalizeFeatures(y,S,I,z=null){let x=this.nMels,O=x*I,D;z&&z.length>=O?D=z.subarray(0,O):D=new Float32Array(O);for(let B=0;B<x;B++){let N=B*S,R=B*I,W=0;for(let Y=0;Y<I;Y++)W+=y[N+Y];let j=W/I,F=0;for(let Y=0;Y<I;Y++){let ae=y[N+Y]-j;F+=ae*ae}let J=I>1?1/(Math.sqrt(F/(I-1))+1e-5):0;for(let Y=0;Y<I;Y++)D[R+Y]=(y[N+Y]-j)*J}return D}},Pr=class{constructor(y={}){this.preprocessor=new Ut({nMels:y.nMels||128}),this.nMels=this.preprocessor.nMels,this.boundaryFrames=y.boundaryFrames||3,this._cachedRawMel=null,this._cachedNFrames=0,this._cachedAudioLen=0,this._cachedFeaturesLen=0,this._rawBuffers=[null,null],this._bufIdx=0,this._featuresBuffer=null}reset(){this._cachedRawMel=null,this._cachedNFrames=0,this._cachedAudioLen=0,this._cachedFeaturesLen=0,this._bufIdx=0}process(y,S=0){let I=y.length;if(I===0)return{features:new Float32Array(0),length:0,cached:!1,cachedFrames:0,newFrames:0};let z=S>0&&this._cachedRawMel!==null&&S<=this._cachedAudioLen,x=Math.floor(I/160)+1,O=this.nMels*x,D=this._rawBuffers[this._bufIdx];if(!D||D.length<O){let ae=Math.ceil(O*1.2);D=new Float32Array(ae),this._rawBuffers[this._bufIdx]=D}let B=Math.floor(I/160),N=this.nMels*B;if(!this._featuresBuffer||this._featuresBuffer.length<N){let ae=Math.ceil(N*1.2);this._featuresBuffer=new Float32Array(ae)}if(!z){let{rawMel:ae,nFrames:we,featuresLen:xe}=this.preprocessor.computeRawMel(y,0,D),Te=this.preprocessor.normalizeFeatures(ae,we,xe,this._featuresBuffer);return this._cachedRawMel=ae,this._cachedNFrames=we,this._cachedAudioLen=I,this._cachedFeaturesLen=xe,this._bufIdx^=1,{features:new Float32Array(Te),length:xe,cached:!1,cachedFrames:0,newFrames:xe}}let R=Math.floor(S/160),W=Math.max(0,Math.min(R-this.boundaryFrames,this._cachedFeaturesLen)),{rawMel:j,nFrames:F,featuresLen:J}=this.preprocessor.computeRawMel(y,W,D);if(W>0&&this._cachedRawMel)for(let ae=0;ae<this.nMels;ae++){let we=ae*this._cachedNFrames,xe=ae*F;j.set(this._cachedRawMel.subarray(we,we+W),xe)}let Y=this.preprocessor.normalizeFeatures(j,F,J,this._featuresBuffer);return this._cachedRawMel=j,this._cachedNFrames=F,this._cachedAudioLen=I,this._cachedFeaturesLen=J,this._bufIdx^=1,{features:new Float32Array(Y),length:J,cached:!0,cachedFrames:W,newFrames:J-W}}clear(){this.reset()}},Ss={SAMPLE_RATE:16e3,N_FFT:512,WIN_LENGTH:400,HOP_LENGTH:160,PREEMPH:.97,LOG_ZERO_GUARD:Rc,N_FREQ_BINS:Ot}});function yf(v){if(!(v instanceof Float32Array||v instanceof Float64Array))throw new TypeError("ParakeetModel.transcribeLongAudio expected audio to be Float32Array or Float64Array.");for(let y=0;y<v.length;++y)if(!Number.isFinite(v[y]))throw new Error(`ParakeetModel.transcribeLongAudio expected finite audio samples; found ${v[y]} at index ${y}.`)}function wf(v){let y=Number(v);return!Number.isFinite(y)||y<=0?0:Math.max(20,Math.min(180,y))}function $f(v){return{audioDurationS:v,preprocess_ms:0,encode_ms:0,decode_ms:0,tokenize_ms:0,total_ms:0,cached_frames:0,new_frames:0,hasMetrics:!1,hasMelCache:!1}}function xr(v,y,S){typeof S=="number"&&Number.isFinite(S)&&(v[y]+=S)}function Lc(v,y){!y||typeof y!="object"||(v.hasMetrics=!0,xr(v,"preprocess_ms",y.preprocess_ms),xr(v,"encode_ms",y.encode_ms),xr(v,"decode_ms",y.decode_ms),xr(v,"tokenize_ms",y.tokenize_ms),xr(v,"total_ms",y.total_ms),y.mel_cache&&typeof y.mel_cache=="object"&&(v.hasMelCache=!0,xr(v,"cached_frames",y.mel_cache.cached_frames),xr(v,"new_frames",y.mel_cache.new_frames)))}function Is(v){if(!v?.hasMetrics)return null;let y=v.total_ms>0?v.total_ms:v.preprocess_ms+v.encode_ms+v.decode_ms+v.tokenize_ms,S={preprocess_ms:v.preprocess_ms,encode_ms:v.encode_ms,decode_ms:v.decode_ms,tokenize_ms:v.tokenize_ms,total_ms:y,rtf:y>0?v.audioDurationS/(y/1e3):0};return v.hasMelCache&&(S.mel_cache={cached_frames:v.cached_frames,new_frames:v.new_frames}),S}function Es(v){let y="";for(let S of v){let I=S?.text??"";I&&(y?/^[,.;:!?)}\]]+$/.test(I)?y+=I:y+=` ${I}`:y=I)}return y}function Fc(v){return v.map(y=>({text:y.text,timestamp:[y.start_time,y.end_time]}))}function qc(v){return String(v??"").normalize("NFKC").toLowerCase().replace(/^[("'“‘\[{]+/g,"").replace(/[.,!?;:)"'”’\]}]+$/g,"").trim()}function Wc(v){return String(v??"").normalize("NFKC").toLowerCase().trim()}function kr(v){let y=[];for(let S of v){let I=y.at(-1),z=qc(I?.text),x=qc(S?.text);if(I&&z===x&&(z.length>0||Wc(I.text)===Wc(S.text))&&S.start_time<I.end_time){let O=I.end_time-I.start_time;S.end_time-S.start_time>O&&(y[y.length-1]=S);continue}y.push(S)}return y}function Af(v){return String(v??"").replace(xf,"")}function Mf(v){let y=String(v??"").replace(kf,"");return/^[A-Z]/.test(y)}function Of(v,y,S=0){if(!y)return!1;if(S>=zf)return!0;let I=String(v?.text??"");if(!I)return!1;if(bf.test(I))return!0;if(!vf.test(I))return!1;let z=Af(I),x=z.toLowerCase();return Cf.has(x)||Sf.test(z)||Tf.test(z)||If.test(z)||Ef.test(z)?!1:Mf(y.text)}function Hc(v){if(!Array.isArray(v)||v.length===0)return[];let y=[],S=[];for(let I=0;I<v.length;++I){let z=v[I];S.push(z);let x=v[I+1]??null,O=x?Math.max(0,x.start_time-z.end_time):0;Of(z,x,O)&&(y.push({words:S,text:Es(S),timestamp:[S[0].start_time,S[S.length-1].end_time]}),S=[])}return S.length>0&&y.push({words:S,text:Es(S),timestamp:[S[0].start_time,S[S.length-1].end_time]}),y}function jc(v,y=""){return!Array.isArray(v)||v.length===0?y?[{text:y,timestamp:[0,0]}]:[]:Hc(v).map(S=>({text:S.text,timestamp:S.timestamp}))}function Rf(v){return v.flatMap(y=>y.words)}function Bf(v,y){let S=Array.isArray(v)?v:[],I=Array.isArray(y)?y:[];if(S.length===0)return kr(I);if(I.length===0)return kr(S);let z=S[0].start_time;return I[0].start_time<=z+1e-6?kr(I):kr([...S,...I])}function Gc(v){return String(v??"").normalize("NFKC").replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\s+/g," ").trim().toLowerCase()}function Df(v,y){let S=Gc(y.text);return S?v.some(I=>Gc(I.text)===S&&Math.abs(I.timestamp[1]-y.timestamp[1])<.15):!1}function Vc(v,y){Df(v,y)||v.push(y)}function Pf(v,y){let S=v,I=.5+1;for(let z=0;z<y.length-1;++z){let x=y[z],O=y[z+1],D=x.end_time,B=O.start_time;if(!(B-D<.2))for(let R of[D,B]){if(R+1e-6<v)continue;let W=R-v;W<=.5&&W<I&&(S=R,I=W)}}return S}async function Nf({audio:v,samplingRate:y,chunkLengthS:S,baseTimeOffset:I,transcribeWindow:z}){let x=v.length/y,O=Math.min(10,Math.max(0,S-1)),D=Math.max(1,S-O),B=Math.max(4,Math.ceil(Math.max(0,x-S)/1)+2),N=[],R=[],W="",j=0,F=!1;for(let we=0;we<B&&j<x-1e-6;++we){let xe=Math.min(x,j+S),Te=Math.max(0,Math.min(v.length-1,Math.floor(j*y))),De=Math.max(Te+1,Math.min(v.length,Math.ceil(xe*y))),te=v.subarray(Te,De),ye=xe>=x-1e-6,oe=await z(te,I+j);W=oe.text??W;let ge=Array.isArray(oe.words)?oe.words:[],Me=F?Bf(R,ge):kr(ge),Pe=Hc(Me);if(ye){for(let Ce of Pe)Vc(N,Ce);R=[];break}if(Pe.length>1){let Ce=Pe[Pe.length-1],Oe=Ce.timestamp[0],de=Math.max(0,Oe-I);if(de>=j+1-1e-6){let Ie=Pe.slice(0,-1);for(let lt of Ie)Vc(N,lt);R=kr(Ce.words);let Xe=Math.min(x,Math.max(0,Pf(Oe,Me)-I));if(F=Xe>de+1e-6,Xe>j+1e-6){j=Xe;continue}}}R=Me,F=!0;let ze=Math.min(x,j+D);if(ze<=j+1e-6)break;j=ze}let J=kr([...Rf(N),...R]),Y=J.length>0?Es(J):String(W??"").trim(),ae=jc(J,Y);return{text:Y,words:J,chunks:ae}}async function Kc(v,y,S=16e3,I={}){if(yf(y),typeof S!="number"||!Number.isFinite(S)||S<=0)throw new Error("ParakeetModel.transcribeLongAudio expected `sampleRate` to be a positive finite number.");let{returnTimestamps:z=!1,chunkLengthS:x=0,timeOffset:O=0,...D}=I;if(typeof O!="number"||!Number.isFinite(O)||O<0)throw new Error("ParakeetModel.transcribeLongAudio expected `timeOffset` to be a finite non-negative number.");let B=z==="word",N=z===!0||B,R=wf(x),W=y.length/S,j=R<=0&&W>180,F=R>0?R:j?90:0,J=$f(W),Y=async(Te,De)=>{let te=await v.transcribe(Te,S,{...D,_skipAudioValidation:!0,returnTimestamps:!0,timeOffset:De});return Lc(J,te.metrics),{text:te.utterance_text??"",words:Array.isArray(te.words)?te.words:[]}};if(F>0){let Te=await Nf({audio:y,samplingRate:S,chunkLengthS:F,baseTimeOffset:O,transcribeWindow:Y}),De={text:Te.text,metrics:Is(J)};return N&&(De.words=Te.words,De.chunks=B?Fc(Te.words):Te.chunks),De}let ae=await v.transcribe(y,S,{...D,_skipAudioValidation:!0,returnTimestamps:N,timeOffset:O});Lc(J,ae.metrics);let we=ae.utterance_text??"";if(!N)return{text:we,metrics:Is(J)};let xe=Array.isArray(ae.words)?ae.words:[];return{text:we,words:xe,chunks:B?Fc(xe):jc(xe,we),metrics:Is(J)}}var bf,vf,xf,kf,Sf,Tf,If,Ef,zf,Cf,Qc=Mt(()=>{bf=/[!?…](?:["')\]]+)?$/u,vf=/\.(?:["')\]]+)?$/u,xf=/["')\]]+$/gu,kf=/^[("'“‘\[{]+/u,Sf=/^(?:[A-Z]\.){2,}$/,Tf=/^[A-Z]\.$/,If=/^(?:[IVXLCDM]+)\.$/i,Ef=/^\d+\.$/,zf=3,Cf=new Set(["mr.","mrs.","ms.","dr.","prof.","sr.","jr.","vs.","etc.","e.g.","i.e."])});function Uf(v,y){if(!(v instanceof Float32Array||v instanceof Float64Array))return v;let S=null,I=0;for(let z=0;z<v.length;++z)Number.isFinite(v[z])||(S||(S=v.slice()),S[z]=0,I+=1);return S?(console.warn(`[Parakeet.js] ${y} received ${I} non-finite audio sample(s); replacing them with 0 for compatibility.`),S):v}function Lf(v,y){return Number.isFinite(v)?v:(console.warn(`[Parakeet.js] ${y} received non-finite timeOffset; using 0 for compatibility.`),0)}var oi,Pi,zs=Mt(()=>{ws();Cc();Ac();Ts();Qc();oi=class v{constructor({tokenizer:y,encoderSession:S,joinerSession:I,preprocessor:z,ort:x,subsampling:O=8,windowStride:D=.01,normalizer:B=j=>j,onnxPreprocessor:N=null,nMels:R,maxIncrementalCacheSize:W=50}){this.tokenizer=y,this.encoderSession=S,this.joinerSession=I,this.preprocessor=z,this.ort=x,this._onnxPreprocessor=N,this._jsPreprocessor=z instanceof Ut?z:null,this._incrementalMel=z instanceof Ut?new Pr({nMels:z.nMels}):null,this.blankId=y.blankId,this.predHidden=640,this.predLayers=2,this.maxTokensPerStep=10;let j=this.predLayers,F=this.predHidden,J=j*1*F,Y=new Float32Array(J);this._combState1=new x.Tensor("float32",Y,[j,1,F]),this._combState2=new x.Tensor("float32",Y.slice(),[j,1,F]),this._normalizer=B,this.subsampling=O,this.windowStride=D,this._nMels=R||128,this._targetIdArray=new Int32Array(1),this._targetTensor=new x.Tensor("int32",this._targetIdArray,[1,1]),this._targetLenArray=new Int32Array([1]),this._targetLenTensor=new x.Tensor("int32",this._targetLenArray,[1]),this._encoderFrameBuffer=null,this._encoderFrameTensor=null,this._incrementalCache=new Map,this.maxIncrementalCacheSize=W,this._warnedMissingDecoderStates=!1,this._warnedMissingDurationLogits=!1}static async fromUrls(y){let{encoderUrl:S,decoderUrl:I,tokenizerUrl:z,preprocessorUrl:x,encoderDataUrl:O,decoderDataUrl:D,filenames:B,backend:N="webgpu-hybrid",wasmPaths:R,subsampling:W=8,windowStride:j=.01,verbose:F=!1,enableProfiling:J=!1,enableGraphCapture:Y,cpuThreads:ae=void 0,preprocessorBackend:we="js",nMels:xe}=y,Te=we==="js";if(console.log(`[Parakeet.js] Preprocessor backend requested: '${we}' \u2192 ${Te?"JS (mel.js)":"ONNX"}`),!S||!I||!z||!x&&!Te)throw new Error('fromUrls requires encoderUrl, decoderUrl, tokenizerUrl and preprocessorUrl (preprocessorUrl not needed if preprocessorBackend="js")');let De=N;N.startsWith("webgpu")&&(De="webgpu");let te=await Mi({backend:De,wasmPaths:R,numThreads:ae}),ye=!!Y&&N==="webgpu-strict",oe=N==="wasm",ge={executionProviders:[],graphOptimizationLevel:"all",executionMode:"parallel",enableCpuMemArena:!0,enableMemPattern:!0,enableProfiling:J,enableGraphCapture:ye,logSeverityLevel:F?0:2};N==="webgpu-hybrid"?ge.executionProviders=[{name:"webgpu",deviceType:"gpu",powerPreference:"high-performance"},"wasm"]:N==="webgpu-strict"?ge.executionProviders=[{name:"webgpu",deviceType:"gpu",powerPreference:"high-performance"}]:N==="wasm"&&(ge.executionProviders=["wasm"]),console.log(`[Parakeet.js] Creating ONNX sessions with execution mode '${N}'. Providers:`,ge.executionProviders),F&&console.log("[Parakeet.js] Verbose logging enabled for ONNX Runtime.");let Me={...ge};O&&B?.encoder&&(Me.externalData=[{data:O,path:B.encoder+".data"}]);let Pe={...ge};D&&B?.decoder&&(Pe.externalData=[{data:D,path:B.decoder+".data"}]),N.startsWith("webgpu")&&(Pe.executionProviders=["wasm"]);async function ze(Ne,Be){try{return await te.InferenceSession.create(Ne,Be)}catch(Ge){let at=(Ge.message||"")+"";if(Be.enableGraphCapture&&at.includes("graph capture")){console.warn("[Parakeet] Graph-capture unsupported for this model/backend; retrying without it");let Lt={...Be,enableGraphCapture:!1};return await te.InferenceSession.create(Ne,Lt)}throw Ge}}let Ce=Oi.fromUrl(z),Oe=xe||128,de=new Ut({nMels:Oe}),Ie=null;!Te&&x?(Ie=new Ri(x,{backend:"wasm",wasmPaths:R,enableProfiling:J,enableGraphCapture:!1,numThreads:ae}),console.log(`[Parakeet.js] ONNX preprocessor session created (${Oe} mel bins)`)):!Te&&!x&&console.warn("[Parakeet.js] ONNX preprocessor requested but no URL provided \u2014 falling back to JS");let Xe=Te?de:Ie||de,lt=Promise.resolve(Xe);console.log(`[Parakeet.js] Active preprocessor: ${(Xe===de?"js":"onnx")==="js"?"JS (mel.js) \u2014 no ONNX preprocessor needed":"ONNX (nemo128.onnx)"}, ${Oe} mel bins`);let Je,Rt;N==="webgpu-hybrid"?(Je=await ze(S,Me),Rt=await ze(I,Pe)):[Je,Rt]=await Promise.all([ze(S,Me),ze(I,Pe)]);let[gt,We]=await Promise.all([Ce,lt]);try{let Ne=new Float32Array(1600);await We.process(Ne),F&&console.log("[Parakeet.js] Preprocessor warmed up")}catch(Ne){console.warn("[Parakeet.js] Preprocessor warm-up failed (non-fatal):",Ne.message)}return new v({tokenizer:gt,encoderSession:Je,joinerSession:Rt,preprocessor:We,ort:te,subsampling:W,windowStride:j,onnxPreprocessor:Ie!==We?Ie:null,nMels:Oe})}async _runCombinedStep(y,S,I=null){let z=typeof S=="number"?S:this.blankId;this._targetIdArray[0]=z;let x=I?.state1||this._combState1,O=I?.state2||this._combState2,D={encoder_outputs:y,targets:this._targetTensor,target_length:this._targetLenTensor,input_states_1:x,input_states_2:O},B=await this.joinerSession.run(D),N=B.outputs,R=B.output_states_1,W=B.output_states_2,j=new Set;for(let te of Object.values(B))!te||typeof te.dispose!="function"||j.has(te)||(j.add(te),!(te===N||te===R||te===W)&&te.dispose());let F=this.tokenizer.id2token.length,J=te=>{N?.dispose?.();let ye=new Set,oe=ge=>{if(ge)for(let Me of[ge.state1,ge.state2])!Me||Me===this._combState1||Me===this._combState2||ye.has(Me)||(ye.add(Me),Me.dispose?.())};throw oe({state1:R,state2:W}),oe(I),new Error(te)};(!N||!N.data||typeof N.data.subarray!="function")&&J("ParakeetModel decoder output did not include a valid `outputs` tensor.");let Y=N.data;Y.length<F&&J(`ParakeetModel decoder output is too small (${Y.length}) for vocab size ${F}.`);let ae=Y.length,we=Y.subarray(0,F),xe=Y.subarray(F,ae);(!R||!W)&&!this._warnedMissingDecoderStates&&(this._warnedMissingDecoderStates=!0,console.warn("[Parakeet.js] Decoder output did not include both decoder state tensors; reusing the previous state for compatibility.")),xe.length===0&&!this._warnedMissingDurationLogits&&(this._warnedMissingDurationLogits=!0,console.warn("[Parakeet.js] Decoder output did not include TDT duration logits; defaulting duration step to 0 for compatibility."));let Te=0;if(xe.length){let te=-1/0;for(let ye=0;ye<xe.length;++ye)xe[ye]>te&&(te=xe[ye],Te=ye)}return{tokenLogits:we,step:Te,newState:{state1:R||x,state2:W||O},_logitsTensor:N}}_snapshotDecoderState(y){if(!y)return null;let S=y.state1,I=y.state2;return{s1:new Float32Array(S.data),s2:new Float32Array(I.data),dims1:S.dims.slice(),dims2:I.dims.slice()}}_restoreDecoderState(y){if(!y)return null;let S=new this.ort.Tensor("float32",new Float32Array(y.s1),y.dims1),I=new this.ort.Tensor("float32",new Float32Array(y.s2),y.dims2);return{state1:S,state2:I}}async computeFeatures(y,S=16e3,I={}){let{prefixSamples:z=0,_skipAudioValidation:x=!1}=I,O=x?y:Uf(y,"ParakeetModel.computeFeatures");if(this._incrementalMel&&z>0){let R=this._incrementalMel.process(O,z),W=R.length;return{features:R.features,T:W,melBins:this._nMels,cached:R.cached,cachedFrames:R.cachedFrames,newFrames:R.newFrames}}let{features:D,length:B}=await this.preprocessor.process(O),N=D.length/this._nMels;return{features:D,T:N,melBins:this._nMels,validLength:B}}setPreprocessorBackend(y){if(y==="onnx"){if(!this._onnxPreprocessor)throw new Error("ONNX preprocessor not available. Load model with preprocessorUrl to enable ONNX backend.");this.preprocessor=this._onnxPreprocessor,this._incrementalMel=null,console.log("[Parakeet.js] Switched to ONNX preprocessor")}else if(y==="js")this._jsPreprocessor||(this._jsPreprocessor=new Ut({nMels:128})),this.preprocessor=this._jsPreprocessor,this._incrementalMel=new Pr({nMels:this._jsPreprocessor.nMels}),console.log("[Parakeet.js] Switched to JS preprocessor (incremental caching enabled)");else throw new Error(`Unknown preprocessor backend: ${y}. Use 'js' or 'onnx'.`)}getPreprocessorBackend(){return this.preprocessor instanceof Ut?"js":"onnx"}resetMelCache(){this._incrementalMel&&this._incrementalMel.reset()}clearIncrementalCache(){this._incrementalCache.clear()}_disposeDecoderState(y,S=null){y&&(y.state1&&y.state1!==this._combState1&&y.state1!==S?.state1&&y.state1.dispose?.(),y.state2&&y.state2!==this._combState2&&y.state2!==S?.state2&&y.state2.dispose?.())}getFrameTimeStride(){return this.subsampling*this.windowStride}frameToTime(y,S=0){return S+y*this.getFrameTimeStride()}getStreamingConstants(){return{subsampling:this.subsampling,windowStride:this.windowStride,frameTimeStride:this.getFrameTimeStride(),melBins:this._nMels,blankId:this.blankId,maxTokensPerStep:this.maxTokensPerStep}}async transcribe(y,S=16e3,I={}){let{returnTimestamps:z=!1,returnConfidences:x=!1,temperature:O=1,debug:D=!1,enableProfiling:B=!0,skipCMVN:N=!1,frameStride:R=1,previousDecoderState:W=null,returnDecoderState:j=!1,timeOffset:F=0,returnTokenIds:J=!1,returnFrameIndices:Y=!1,returnLogProbs:ae=!1,returnTdtSteps:we=!1,prefixSamples:xe=0,precomputedFeatures:Te=null,_skipAudioValidation:De=!1}=I,te=Lf(F,"ParakeetModel.transcribe"),ye=D||B,oe,ge=0,Me=0,Pe=0,ze=0;ye&&(oe=performance.now());let Ce,Oe,de,Ie,Xe,lt=Te?"mel-worker":this.getPreprocessorBackend();if(Te)Ce=Te.features,Oe=Te.T,de=Te.melBins,Ie={},console.log(`[Parakeet] Preprocessor: mel-worker (precomputed ${Oe} frames \xD7 ${de} mel bins, 0 ms)`);else if(ye){let K=performance.now();({features:Ce,T:Oe,melBins:de,validLength:Xe,...Ie}=await this.computeFeatures(y,S,{prefixSamples:xe,_skipAudioValidation:De})),ge=performance.now()-K;let $e=Ie?.cached?` (cached: ${Ie.cachedFrames} frames, new: ${Ie.newFrames} frames)`:"";console.log(`[Parakeet] Preprocessor: ${lt}, ${Oe} frames \xD7 ${de} mel bins, ${ge.toFixed(1)} ms${$e}`)}else({features:Ce,T:Oe,melBins:de,validLength:Xe,...Ie}=await this.computeFeatures(y,S,{prefixSamples:xe,_skipAudioValidation:De}));if(!Ce||!Ce.length||Oe<=0||de<=0)return{utterance_text:"",words:[],tokens:[],confidence_scores:{overall_log_prob:null,frame:null,frame_avg:null},metrics:ye?{preprocess_ms:+ge.toFixed(1),encode_ms:0,decode_ms:0,tokenize_ms:0,total_ms:+(performance.now()-oe).toFixed(1),rtf:0}:null,is_final:!I?.incremental};let dt=y?y.length/S:Oe*Ss.HOP_LENGTH/S,Je=new this.ort.Tensor("float32",Ce,[1,de,Oe]),Rt=Xe??Oe,gt=new this.ort.Tensor("int64",BigInt64Array.from([BigInt(Rt)]),[1]),We;try{if(ye){let K=performance.now(),$e=await this.encoderSession.run({audio_signal:Je,length:gt});Me=performance.now()-K,We=$e.outputs??Object.values($e)[0]}else{let K=await this.encoderSession.run({audio_signal:Je,length:gt});We=K.outputs??Object.values(K)[0]}}finally{Je.dispose?.(),gt.dispose?.()}let[,Ne,Be]=We.dims,Ge;if(We.dims.length===3&&We.dims[0]===1&&We.dims[1]===Ne&&We.dims[2]===Be){Ge=new Float32Array(Be*Ne);let K=We.data;for(let $e=0;$e<Be;$e++){let Ue=$e*Ne,he=0;for(;he<=Ne-8;he+=8){let He=he*Be+$e;Ge[Ue+he]=K[He],Ge[Ue+he+1]=K[He+Be],Ge[Ue+he+2]=K[He+2*Be],Ge[Ue+he+3]=K[He+3*Be],Ge[Ue+he+4]=K[He+4*Be],Ge[Ue+he+5]=K[He+5*Be],Ge[Ue+he+6]=K[He+6*Be],Ge[Ue+he+7]=K[He+7*Be]}for(;he<Ne;he++)Ge[Ue+he]=K[he*Be+$e]}}else console.warn("[Parakeet] Unexpected encoder output format:",We.dims),Ge=new Float32Array(We.data);We.dispose?.(),(!this._encoderFrameBuffer||this._encoderFrameBuffer.length!==Ne)&&(this._encoderFrameBuffer=new Float32Array(Ne),this._encoderFrameTensor=new this.ort.Tensor("float32",this._encoderFrameBuffer,[1,Ne,1]));let at=[],Lt=[],ft=[],bt=new Map,Ft=0,Tr=[],Nr=[],Ir=[],sr=this.subsampling*this.windowStride,Ur=0,it=te,pt=null;W&&(pt=this._restoreDecoderState(W),D&&console.log("[Parakeet] Restored decoder state from previous chunk"));let Ve=0,ot=I.incremental;if(ot&&ot.cacheKey){Ve=Math.max(0,Math.min(Be,Math.floor(((ot.prefixSeconds||0)+1e-6)/sr)));let K=this._incrementalCache.get(ot.cacheKey);K&&K.prefixFrames===Ve&&K.D===Ne&&(Ur=Ve,it=te+Ve*sr,pt=this._restoreDecoderState(K.state),D&&console.log(`[Parakeet] Incremental cache hit: skipping ${Ve}/${Be} frames (${(Ve/Be*100).toFixed(0)}%)`),this._incrementalCache.delete(ot.cacheKey),this._incrementalCache.set(ot.cacheKey,K))}let ar=0,Li=ye?performance.now():0,Er=Ur>0||Ve===0;for(let K=Ur;K<Be;){let $e=K*Ne;this._encoderFrameBuffer.set(Ge.subarray($e,$e+Ne));let Ue=at.length?at[at.length-1]:this.blankId,{tokenLogits:he,step:He,newState:qe,_logitsTensor:Wt}=await this._runCombinedStep(this._encoderFrameTensor,Ue,pt),_e=-1/0,nt=0,lr=he.length,Re=0;for(;Re<lr%8;Re++)he[Re]>_e&&(_e=he[Re],nt=Re);for(;Re<lr;Re+=8){let je=he[Re],_t=he[Re+1],kt=he[Re+2],St=he[Re+3],Dt=he[Re+4],Tt=he[Re+5],Vt=he[Re+6],Yt=he[Re+7];je>_e&&(_e=je,nt=Re),_t>_e&&(_e=_t,nt=Re+1),kt>_e&&(_e=kt,nt=Re+2),St>_e&&(_e=St,nt=Re+3),Dt>_e&&(_e=Dt,nt=Re+4),Tt>_e&&(_e=Tt,nt=Re+5),Vt>_e&&(_e=Vt,nt=Re+6),Yt>_e&&(_e=Yt,nt=Re+7)}let qr=_e;O!==1&&(qr=_e/O);let Gt=1,Wr=0;if(x||ae){let je=1/O,_t=0,kt=0,St=0,Dt=0,Tt=0,Vt=0,Yt=0,Gr=0,ut=0,Ar=he.length;for(;ut<=Ar-8;ut+=8){let yt=(he[ut]-_e)*je,wt=(he[ut+1]-_e)*je,Mr=(he[ut+2]-_e)*je,ve=(he[ut+3]-_e)*je,Vr=(he[ut+4]-_e)*je,li=(he[ut+5]-_e)*je,Fi=(he[ut+6]-_e)*je,di=(he[ut+7]-_e)*je;_t+=Math.exp(yt),kt+=Math.exp(wt),St+=Math.exp(Mr),Dt+=Math.exp(ve),Tt+=Math.exp(Vr),Vt+=Math.exp(li),Yt+=Math.exp(Fi),Gr+=Math.exp(di)}let be=_t+kt+St+Dt+Tt+Vt+Yt+Gr;for(;ut<Ar;ut++)be+=Math.exp((he[ut]-_e)*je);if(Gt=1/be,Wr=_e*je-qr-Math.log(be),x){let yt=bt.get(K);yt?(yt.sum+=Gt,yt.count+=1):bt.set(K,{sum:Gt,count:1}),Ft+=Math.log(Gt)}}if(Wt?.dispose?.(),nt!==this.blankId){if(this._disposeDecoderState(pt,qe),pt=qe,at.push(nt),Y&&Tr.push(K),ae&&Nr.push(Wr),we&&Ir.push(He),z){let je=He>0?He:1,_t=Math.min(Be,K+Math.max(1,je)),kt=it+K*sr,St=it+_t*sr;Lt.push([kt,St])}x&&ft.push(Gt),ar+=1}else this._disposeDecoderState(qe,pt);if(He>0?(K+=He,ar=0):(nt===this.blankId||ar>=this.maxTokensPerStep)&&(K+=R,ar=0),ot&&ot.cacheKey&&!Er&&K>=Ve){let je=this._snapshotDecoderState(pt);if(!this._incrementalCache.has(ot.cacheKey)&&this._incrementalCache.size>=this.maxIncrementalCacheSize){let _t=this._incrementalCache.keys().next().value;D&&console.log(`[Parakeet] Incremental cache full (${this.maxIncrementalCacheSize}); evicting oldest entry: ${_t}`),this._incrementalCache.delete(_t)}this._incrementalCache.has(ot.cacheKey)&&this._incrementalCache.delete(ot.cacheKey),this._incrementalCache.set(ot.cacheKey,{state:je,prefixFrames:Ve,D:Ne}),Er=!0}}ye&&(Pe=performance.now()-Li);let ui;ye&&(ui=performance.now());let zr=this._normalizer(this.tokenizer.decode(at));if(ye&&(ze=performance.now()-ui),!z&&!x){if(ye){let Ue=performance.now()-oe,he=dt/(Ue/1e3);console.log(`[Perf] RTF: ${he.toFixed(2)}x (audio ${dt.toFixed(2)} s, time ${(Ue/1e3).toFixed(2)} s)`),console.table({Preprocess:`${ge.toFixed(1)} ms`,Encode:`${Me.toFixed(1)} ms`,Decode:`${Pe.toFixed(1)} ms`,Tokenize:`${ze.toFixed(1)} ms`,Total:`${Ue.toFixed(1)} ms`})}let K=ye?{preprocess_ms:+ge.toFixed(1),encode_ms:+Me.toFixed(1),decode_ms:+Pe.toFixed(1),tokenize_ms:+ze.toFixed(1),total_ms:+(performance.now()-oe).toFixed(1),rtf:+(dt/((performance.now()-oe)/1e3)).toFixed(2),preprocessor_backend:lt,mel_cache:Ie?.cached?{cached_frames:Ie.cachedFrames,new_frames:Ie.newFrames}:null}:null,$e={utterance_text:zr,words:[],metrics:K,is_final:!W};return j&&($e.decoderState=this._snapshotDecoderState(pt)),J&&($e.tokenIds=at.slice()),Y&&($e.frameIndices=Tr.slice()),ae&&($e.logProbs=Nr.slice()),we&&($e.tdtSteps=Ir.slice()),this._disposeDecoderState(pt,W),$e}let qt=[],or=[],Zt="",Lr=0,Cr=0,xt=[];if(at.forEach((K,$e)=>{let Ue=this.tokenizer.id2token[K];if(Ue===this.tokenizer.blankToken)return;let he=Ue.startsWith("\u2581"),He=he?Ue.slice(1):Ue,qe=Lt[$e]||[null,null],Wt=ft[$e],_e={token:He,raw_token:Ue,is_word_start:he};if(z&&(_e.start_time=+qe[0].toFixed(3),_e.end_time=+qe[1].toFixed(3)),x&&(_e.confidence=+Wt.toFixed(4)),or.push(_e),he){if(Zt){let nt=xt.length?xt.reduce((lr,Re)=>lr+Re,0)/xt.length:0;qt.push({text:Zt,start_time:+Lr.toFixed(3),end_time:+Cr.toFixed(3),confidence:+nt.toFixed(4)})}Zt=He,z&&(Lr=qe[0],Cr=qe[1]),xt=x?[Wt]:[]}else Zt+=He,z&&(Cr=qe[1]),x&&xt.push(Wt)}),Zt){let K=xt.length?xt.reduce(($e,Ue)=>$e+Ue,0)/xt.length:0;qt.push({text:Zt,start_time:+Lr.toFixed(3),end_time:+Cr.toFixed(3),confidence:+K.toFixed(4)})}let ct=qt.length&&x?qt.reduce((K,$e)=>K+$e.confidence,0)/qt.length:null,Fr=or.length&&x?or.reduce((K,$e)=>K+($e.confidence||0),0)/or.length:null;if(ye){let K=performance.now()-oe,$e=dt/(K/1e3);console.log(`[Perf] RTF: ${$e.toFixed(2)}x (audio ${dt.toFixed(2)} s, time ${(K/1e3).toFixed(2)} s)`),console.table({Preprocess:`${ge.toFixed(1)} ms`,Encode:`${Me.toFixed(1)} ms`,Decode:`${Pe.toFixed(1)} ms`,Tokenize:`${ze.toFixed(1)} ms`,Total:`${K.toFixed(1)} ms`})}let ur=Array.from(bt.entries()).sort((K,$e)=>K[0]-$e[0]).map(([,K])=>K.sum/K.count),Bt={utterance_text:zr,words:qt,tokens:or,confidence_scores:x?{token:ft.map(K=>+K.toFixed(4)),token_avg:+Fr?.toFixed(4),word:qt.map(K=>K.confidence),word_avg:+ct?.toFixed(4),frame:ur.map(K=>+K.toFixed(4)),frame_avg:ur.length?+(ur.reduce((K,$e)=>K+$e,0)/ur.length).toFixed(4):null,overall_log_prob:+Ft.toFixed(6)}:{overall_log_prob:null,frame:null,frame_avg:null},metrics:ye?{preprocess_ms:+ge.toFixed(1),encode_ms:+Me.toFixed(1),decode_ms:+Pe.toFixed(1),tokenize_ms:+ze.toFixed(1),total_ms:+(performance.now()-oe).toFixed(1),rtf:+(dt/((performance.now()-oe)/1e3)).toFixed(2),preprocessor_backend:lt,mel_cache:Ie?.cached?{cached_frames:Ie.cachedFrames,new_frames:Ie.newFrames}:null}:null,is_final:!ot&&!W};return j&&(Bt.decoderState=this._snapshotDecoderState(pt)),J&&(Bt.tokenIds=at.slice()),Y&&(Bt.frameIndices=Tr.slice()),ae&&(Bt.logProbs=Nr.map(K=>+K.toFixed(6))),we&&(Bt.tdtSteps=Ir.slice()),this._disposeDecoderState(pt,W),Bt}createStreamingTranscriber(y={}){return new Pi(this,y)}async transcribeLongAudio(y,S=16e3,I={}){return Kc(this,y,S,I)}endProfiling(){try{this.encoderSession?.endProfiling()}catch{}try{this.joinerSession?.endProfiling()}catch{}let y=this.ort?.env?.wasm?.FS;if(!y)return console.warn("[Parakeet] Profiling FS not accessible"),null;let S=y.readdir("/tmp").filter(z=>z.startsWith("profile_")&&z.endsWith(".json"));if(!S.length)return console.warn("[Parakeet] No profiling files found. Was profiling enabled?"),null;let I={};for(let z of S)try{let x=y.readFile("/tmp/"+z,{encoding:"utf8"}),O=JSON.parse(x),D=0,B=0;for(let N of O)if(N.cat==="Node"){let R=N.args?.provider;R==="webgpu"?D+=N.dur:R&&(B+=N.dur)}I[z]={gpu_us:D,cpu_us:B,total_us:D+B}}catch(x){console.warn("[Parakeet] Failed to parse profile file",z,x)}return console.table(I),I}},Pi=class{constructor(y,S={}){this.model=y,this.opts={returnTimestamps:S.returnTimestamps??!0,returnConfidences:S.returnConfidences??!1,returnTokenIds:S.returnTokenIds??!1,sampleRate:S.sampleRate??16e3,debug:S.debug??!1},this._decoderState=null,this._currentOffset=0,this._totalWords=[],this._totalTokenIds=[],this._chunkCount=0,this._isFinalized=!1,this._metrics={preprocess_ms:0,encode_ms:0,decode_ms:0,tokenize_ms:0,total_ms:0,cached_frames:0,new_frames:0},this._hasMetrics=!1,this._hasMelCacheMetrics=!1}_accumulateMetrics(y){if(!(!y||typeof y!="object")){this._hasMetrics=!0;for(let S of["preprocess_ms","encode_ms","decode_ms","tokenize_ms","total_ms"])typeof y[S]=="number"&&Number.isFinite(y[S])&&(this._metrics[S]+=y[S]);y.mel_cache&&typeof y.mel_cache=="object"&&(this._hasMelCacheMetrics=!0,typeof y.mel_cache.cached_frames=="number"&&Number.isFinite(y.mel_cache.cached_frames)&&(this._metrics.cached_frames+=y.mel_cache.cached_frames),typeof y.mel_cache.new_frames=="number"&&Number.isFinite(y.mel_cache.new_frames)&&(this._metrics.new_frames+=y.mel_cache.new_frames))}}_getCumulativeMetrics(){if(!this._hasMetrics)return null;let y=this._metrics.total_ms>0?this._metrics.total_ms:this._metrics.preprocess_ms+this._metrics.encode_ms+this._metrics.decode_ms+this._metrics.tokenize_ms,S={preprocess_ms:this._metrics.preprocess_ms,encode_ms:this._metrics.encode_ms,decode_ms:this._metrics.decode_ms,tokenize_ms:this._metrics.tokenize_ms,total_ms:y,rtf:y>0?this._currentOffset/(y/1e3):0};return this._hasMelCacheMetrics&&(S.mel_cache={cached_frames:this._metrics.cached_frames,new_frames:this._metrics.new_frames}),S}async processChunk(y){if(this._isFinalized)throw new Error("Streamer is finalized. Create a new instance to process more audio.");let S=y.length/this.opts.sampleRate,I=await this.model.transcribe(y,this.opts.sampleRate,{returnTimestamps:this.opts.returnTimestamps,returnConfidences:this.opts.returnConfidences,returnTokenIds:this.opts.returnTokenIds,previousDecoderState:this._decoderState,returnDecoderState:!0,timeOffset:this._currentOffset});return this._decoderState=I.decoderState,this._currentOffset+=S,this._chunkCount++,this._accumulateMetrics(I.metrics),I.words&&I.words.length>0&&this._totalWords.push(...I.words),this.opts.returnTokenIds&&I.tokenIds&&this._totalTokenIds.push(...I.tokenIds),this.opts.debug&&console.log(`[Streamer] Chunk ${this._chunkCount}: "${I.utterance_text}" (${I.words?.length||0} words, offset: ${this._currentOffset.toFixed(2)}s)`),{chunkText:I.utterance_text,chunkWords:I.words||[],text:this._totalWords.map(z=>z.text).join(" "),words:this._totalWords.slice(),totalDuration:this._currentOffset,chunkCount:this._chunkCount,is_final:!1,...this.opts.returnTokenIds?{tokenIds:this._totalTokenIds.slice()}:{},...this.opts.returnConfidences&&I.confidence_scores?{confidence_scores:I.confidence_scores}:{},metrics:this._getCumulativeMetrics()}}finalize(){return this._isFinalized=!0,{text:this._totalWords.map(y=>y.text).join(" "),words:this._totalWords.slice(),totalDuration:this._currentOffset,chunkCount:this._chunkCount,is_final:!0,...this.opts.returnTokenIds?{tokenIds:this._totalTokenIds.slice()}:{},metrics:this._getCumulativeMetrics()}}reset(){this._decoderState=null,this._currentOffset=0,this._totalWords=[],this._totalTokenIds=[],this._chunkCount=0,this._isFinalized=!1,this._metrics={preprocess_ms:0,encode_ms:0,decode_ms:0,tokenize_ms:0,total_ms:0,cached_frames:0,new_frames:0},this._hasMetrics=!1,this._hasMelCacheMetrics=!1}getState(){return{hasDecoderState:this._decoderState!==null,currentOffset:this._currentOffset,wordCount:this._totalWords.length,chunkCount:this._chunkCount,isFinalized:this._isFinalized}}}});var Ni=Mt(()=>{});var Cs=Mt(()=>{Ni()});async function Xc(v){return oi.fromUrls(v)}var Zc=Mt(()=>{zs();Cs();Ni();zs();Cs();Ni();Ts()});async function Yc(v,y,S){let I=await caches.open("phone-models"),z=await I.match(v);if(!z){let O=await fetch(v);if(!O.ok)throw new Error(`Download failed (${O.status})`);let D=0,B=O.body.pipeThrough(new TransformStream({transform(R,W){D+=R.length,S(D),W.enqueue(R)}}));await I.put(v,new Response(B,{headers:{"content-type":"application/octet-stream"}}));let N=+O.headers.get("content-length");if(N&&D<N&&!O.headers.get("content-encoding"))throw await I.delete(v),new Error("The download stopped halfway. Please try again.");z=await I.match(v)}let x=await z.blob();return S(y),URL.createObjectURL(x)}var Jc=Mt(()=>{});function th(v,y){let S=(F,J)=>v.subarray(F,J),I=new TextEncoder;function*z(F,J){for(;F<J;){let Y=F,ae=0,we=1,xe;do xe=v[F++],ae+=(xe&127)*we,we*=128;while(xe>127);let Te=F,De,te=ae&7;if(te===0){for(;v[F++]>127;);De=F}else if(te===2){let ye=0;we=1;do xe=v[F++],ye+=(xe&127)*we,we*=128;while(xe>127);Te=F,De=F+=ye}else if(te===5)De=F+=4;else if(te===1)De=F+=8;else throw new Error("The model file is damaged");yield{id:ae>>3,at:Y,from:Te,to:De}}}let x=F=>F.reduce((J,Y)=>J+Y.length,0),O=(F,J)=>[Uint8Array.from([...eh(F*8+2),...eh(x(J))]),...J],D=(F,J)=>O(13,[...O(1,[I.encode(F)]),...O(2,[I.encode(String(J))])]),B=(F,J)=>{let Y=[...z(F,J)],ae=Y.find(we=>we.id===9);return!ae||ae.to-ae.from<1024?[S(F,J)]:[...Y.filter(we=>we!==ae).map(we=>S(we.at,we.to)),...D("location",y),...D("offset",ae.from),...D("length",ae.to-ae.from),Uint8Array.from([112,1])]},N=(F,J)=>[...z(F,J)].flatMap(Y=>Y.id===5?O(5,B(Y.from,Y.to)):[S(Y.at,Y.to)]),R=[...z(0,v.length)].flatMap(F=>F.id===7?O(7,N(F.from,F.to)):[S(F.at,F.to)]),W=new Uint8Array(x(R)),j=0;for(let F of R)W.set(F,j),j+=F.length;return W}var eh,rh=Mt(()=>{eh=v=>{let y=[];v=BigInt(v);do{let S=Number(v&127n);v>>=7n,v&&(S|=128),y.push(S)}while(v);return y}});var Qf=kc(()=>{var Sr=Sc(ys());Zc();Jc();rh();var Gf="https://huggingface.co/istupakov/parakeet-tdt-0.6b-v3-onnx/resolve/main/",Vf="encoder-model.int8.onnx",ih=652e6,Hf=ih+18e6;Sr.env.wasm.wasmPaths=`https://cdn.jsdelivr.net/npm/onnxruntime-web@${Sr.env.versions.web}/dist/`;var jf=Sr.InferenceSession.create.bind(Sr.InferenceSession),Ui;async function Kf({threads:v}){let[y,S,I]=await Promise.all([[Vf,ih],["decoder_joint-model.int8.onnx",18e6],["vocab.txt",1e5]].map(([N,R],W)=>Yc(Gf+N,R,j=>postMessage({got:j,of:Hf,part:W}))));postMessage({stage:"Starting it up"});let z=await(await fetch(y)).blob(),x=new Uint8Array(z.size),O=0;for(let N=z.stream().getReader();;){let{done:R,value:W}=await N.read();if(R)break;x.set(W,O),O+=W.length}let D=th(x,"weights");Sr.InferenceSession.create=(N,R)=>{let W=N===y,j=jf(W?D:N,{...R,executionMode:"sequential",enableCpuMemArena:!1,extra:{session:{disable_prepacking:"1"}},...W&&{externalData:[{path:"weights",data:x}]}});return W&&(x=null),j},Ui=await Xc({encoderUrl:y,decoderUrl:S,tokenizerUrl:I,preprocessorBackend:"js",backend:"wasm",cpuThreads:v});let B=Ui.tokenizer;B.decode=N=>N.filter(R=>R!==B.blankId).map(R=>B.sanitizedTokens[R]??"").join("").replace(/\s+(?=[^\p{L}\p{N}\s])/gu,"").replace(/\s+/g," ").trim(),await Ui.transcribe(new Float32Array(16e3),16e3)}onmessage=async({data:v})=>{try{v.load?(await Kf(v),postMessage({ready:!0})):postMessage({id:v.id,text:(await Ui.transcribe(v.sound,16e3,{returnTimestamps:!1})).utterance_text??""})}catch(y){postMessage({id:v.id,error:String(y?.message??y)})}}});export default Qf();
/*! Bundled license information:

onnxruntime-web/dist/ort.min.js:
  (*!
   * ONNX Runtime Web v1.31.1
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
*/
