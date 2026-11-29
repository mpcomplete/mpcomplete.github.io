const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/browserAll-CgIvFmhd.js","assets/Geometry-D-Zk4THF.js","assets/init-pDXmdMOg.js","assets/ImageSource-wOcw9Fyu.js","assets/init-Bd9_brLy.js","assets/canvasUtils-CuEo0rAF.js","assets/CanvasPool-ChLAfsiU.js","assets/webworkerAll-DS-y0dUC.js","assets/WebGPURenderer-ZuOMonh8.js","assets/RenderTexture-DH11T6L9.js","assets/getTexelRangeRects-BelFDm_v.js","assets/getTextureBatchBindGroup-CT2gWZ5v.js","assets/RenderTargetSystem-BfGmZWJG.js","assets/WebGLRenderer-Bc2_wfDC.js","assets/CanvasRenderer-CmBOI77N.js","assets/Graphics-DV4LbN58.js"])))=>i.map(i=>d[i]);
import{C as e,H as t,X as n,Z as r,_ as i,b as a,d as o,f as s,i as c,it as l,m as u,ot as d,rt as f,st as p,tt as m,v as h,x as g}from"./Geometry-D-Zk4THF.js";import"./init-pDXmdMOg.js";import{_,b as v,t as ee}from"./RenderTexture-DH11T6L9.js";import{t as y}from"./Graphics-DV4LbN58.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var b=`modulepreload`,x=function(e){return`/pig3/`+e},S={},C={},te=function(e){return e.pathname.endsWith(`.css`)},ne=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},w=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=x(t,n);let r=s(t),i=te(r);return ne(S,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?C[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:b,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete C[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(C[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},re={extension:{type:d.Environment,name:`browser`,priority:-1},test:()=>!0,load:async()=>{await w(()=>import(`./browserAll-CgIvFmhd.js`),__vite__mapDeps([0,1,2,3,4,5,6]))}},ie={extension:{type:d.Environment,name:`webworker`,priority:0},test:()=>typeof self<`u`&&self.WorkerGlobalScope!==void 0,load:async()=>{await w(()=>import(`./webworkerAll-DS-y0dUC.js`),__vite__mapDeps([7,2,1,3,4,5,6]))}},T;function ae(e){return T===void 0&&(T=(()=>{let t={stencil:!0,failIfMajorPerformanceCaveat:e??v.defaultOptions.failIfMajorPerformanceCaveat};try{if(!a.get().getWebGLRenderingContext())return!1;let e=a.get().createCanvas().getContext(`webgl`,t),n=!!e?.getContextAttributes()?.stencil;if(e){let t=e.getExtension(`WEBGL_lose_context`);t&&t.loseContext()}return e=null,n}catch{return!1}})()),T}var E;async function oe(e={}){return E===void 0&&(E=await(async()=>{let t=a.get().getNavigator().gpu;if(!t)return!1;try{return await(await t.requestAdapter(e)).requestDevice(),!0}catch{return!1}})()),E}var D=[`webgl`,`webgpu`,`canvas`];async function se(e){let t=[];e.preference?Array.isArray(e.preference)?t=e.preference.slice():(t.push(e.preference),D.forEach(n=>{n!==e.preference&&t.push(n)})):t=D.slice();let n,r={};for(let i=0;i<t.length;i++){let a=t[i];if(a===`webgpu`&&await oe()){let{WebGPURenderer:t}=await w(async()=>{let{WebGPURenderer:e}=await import(`./WebGPURenderer-ZuOMonh8.js`);return{WebGPURenderer:e}},__vite__mapDeps([8,1,9,10,11,12,6]));n=t,r={...e,...e.webgpu};break}if(a===`webgl`&&ae(e.failIfMajorPerformanceCaveat??v.defaultOptions.failIfMajorPerformanceCaveat)){let{WebGLRenderer:t}=await w(async()=>{let{WebGLRenderer:e}=await import(`./WebGLRenderer-Bc2_wfDC.js`);return{WebGLRenderer:e}},__vite__mapDeps([13,1,9,10,12,6]));n=t,r={...e,...e.webgl};break}if(a===`canvas`){let{CanvasRenderer:t}=await w(async()=>{let{CanvasRenderer:e}=await import(`./CanvasRenderer-CmBOI77N.js`);return{CanvasRenderer:e}},__vite__mapDeps([14,1,12,9,6,5,15,11,3]));n=t,r={...e,...e.canvasOptions};break}}if(delete r.webgpu,delete r.webgl,delete r.canvasOptions,!n)throw Error(`No available renderer for the current environment`);let i=new n;return await i.init(r),i}var O=class{static init(e){Object.defineProperty(this,"resizeTo",{configurable:!0,set(e){globalThis.removeEventListener(`resize`,this.queueResize),this._resizeTo=e,e&&(globalThis.addEventListener(`resize`,this.queueResize),this.resize())},get(){return this._resizeTo}}),this.queueResize=()=>{this._resizeTo&&(this._cancelResize(),this._resizeId=requestAnimationFrame(()=>this.resize()))},this._cancelResize=()=>{this._resizeId&&=(cancelAnimationFrame(this._resizeId),null)},this.resize=()=>{if(!this._resizeTo)return;this._cancelResize();let e,t;if(this._resizeTo===globalThis.window)e=globalThis.innerWidth,t=globalThis.innerHeight;else{let{clientWidth:n,clientHeight:r}=this._resizeTo;e=n,t=r}this.renderer.resize(e,t),this.render()},this._resizeId=null,this._resizeTo=null,this.resizeTo=e.resizeTo||null}static destroy(){globalThis.removeEventListener(`resize`,this.queueResize),this._cancelResize(),this._cancelResize=null,this.queueResize=null,this.resizeTo=null,this.resize=null}};O.extension=d.Application;var ce=class{static init(e){e=Object.assign({autoStart:!0,sharedTicker:!1},e),Object.defineProperty(this,"ticker",{configurable:!0,set(e){this._ticker&&this._ticker.remove(this.render,this),this._ticker=e,e&&e.add(this.render,this,h.LOW)},get(){return this._ticker}}),this.stop=()=>{this._ticker.stop()},this.start=()=>{this._ticker.start()},this._ticker=null,this.ticker=e.sharedTicker?i.shared:new i,e.autoStart&&this.start()}static destroy(){if(this._ticker){let e=this._ticker;this.ticker=null,e.destroy()}}};ce.extension=d.Application,p.add(O),p.add(ce);var le=class t{constructor(...t){this.stage=new e,t[0]!==void 0&&n(r,`Application constructor options are deprecated, please use Application.init() instead.`)}async init(n){n={...n},this.stage||=new e,this.renderer=await se(n),t._plugins.forEach(e=>{e.init.call(this,n)})}render(){this.renderer.render({container:this.stage})}get canvas(){return this.renderer.canvas}get view(){return n(r,`Application.view is deprecated, please use Application.canvas instead.`),this.renderer.canvas}get screen(){return this.renderer.screen}get domContainerRoot(){return this.renderer.renderPipes.dom?._domElement}destroy(e=!1,n=!1){let r=t._plugins.slice(0);r.reverse(),r.forEach(e=>{e.destroy.call(this)}),this.stage.destroy(n),this.stage=null,this.renderer.destroy(e),this.renderer=null}};le._plugins=[];var ue=le;p.handleByList(d.Application,ue._plugins),p.add(_);var de=`
in vec2 vTextureCoord;
in vec2 vFilterUv;

out vec4 finalColor;

uniform sampler2D uTexture;
uniform sampler2D uMapTexture;

uniform vec4 uInputClamp;
uniform highp vec4 uInputSize;
uniform mat2 uRotation;
uniform vec2 uScale;

void main()
{
    vec4 map = texture(uMapTexture, vFilterUv);
    
    vec2 offset = uInputSize.zw * (uRotation * (map.xy - 0.5)) * uScale; 

    finalColor = texture(uTexture, clamp(vTextureCoord + offset, uInputClamp.xy, uInputClamp.zw));
}
`,fe=`in vec2 aPosition;
out vec2 vTextureCoord;
out vec2 vFilterUv;


uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;

uniform mat3 uFilterMatrix;

vec4 filterVertexPosition( void )
{
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
    
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

vec2 filterTextureCoord( void )
{
    return aPosition * (uOutputFrame.zw * uInputSize.zw);
}

vec2 getFilterCoord( void )
{
  return ( uFilterMatrix * vec3( filterTextureCoord(), 1.0)  ).xy;
}


void main(void)
{
    gl_Position = filterVertexPosition();
    vTextureCoord = filterTextureCoord();
    vFilterUv = getFilterCoord();
}
`,pe=`
struct GlobalFilterUniforms {
  uInputSize:vec4<f32>,
  uInputPixel:vec4<f32>,
  uInputClamp:vec4<f32>,
  uOutputFrame:vec4<f32>,
  uGlobalFrame:vec4<f32>,
  uOutputTexture:vec4<f32>,
};

struct DisplacementUniforms {
  uFilterMatrix:mat3x3<f32>,
  uScale:vec2<f32>,
  uRotation:mat2x2<f32>
};



@group(0) @binding(0) var<uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler : sampler;

@group(1) @binding(0) var<uniform> filterUniforms : DisplacementUniforms;
@group(1) @binding(1) var uMapTexture: texture_2d<f32>;
@group(1) @binding(2) var uMapSampler : sampler;

struct VSOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv : vec2<f32>,
    @location(1) filterUv : vec2<f32>,
  };

fn filterVertexPosition(aPosition:vec2<f32>) -> vec4<f32>
{
    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;

    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

fn filterTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
    return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);
}

fn globalTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
  return  (aPosition.xy / gfu.uGlobalFrame.zw) + (gfu.uGlobalFrame.xy / gfu.uGlobalFrame.zw);  
}

fn getFilterCoord(aPosition:vec2<f32> ) -> vec2<f32>
{
  return ( filterUniforms.uFilterMatrix * vec3( filterTextureCoord(aPosition), 1.0)  ).xy;
}

fn getSize() -> vec2<f32>
{

  
  return gfu.uGlobalFrame.zw;
}
  
@vertex
fn mainVertex(
  @location(0) aPosition : vec2<f32>, 
) -> VSOutput {
  return VSOutput(
   filterVertexPosition(aPosition),
   filterTextureCoord(aPosition),
   getFilterCoord(aPosition)
  );
}

@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
  @location(1) filterUv: vec2<f32>,
  @builtin(position) position: vec4<f32>
) -> @location(0) vec4<f32> {

    var map = textureSample(uMapTexture, uMapSampler, filterUv);

    var offset =  gfu.uInputSize.zw * (filterUniforms.uRotation * (map.xy - 0.5)) * filterUniforms.uScale; 
   
    return textureSample(uTexture, uSampler, clamp(uv + offset, gfu.uInputClamp.xy, gfu.uInputClamp.zw));
}`,me=class extends c{constructor(...e){let t=e[0];t instanceof g&&(e[1]&&n(r,`DisplacementFilter now uses options object instead of params. {sprite, scale}`),t={sprite:t,scale:e[1]});let{sprite:i,scale:a,...c}=t,d=a??20;typeof d==`number`&&(d=new l(d,d));let p=new o({uFilterMatrix:{value:new f,type:`mat3x3<f32>`},uScale:{value:d,type:`vec2<f32>`},uRotation:{value:new Float32Array([0,0,0,0]),type:`mat2x2<f32>`}}),m=u.from({vertex:fe,fragment:de,name:`displacement-filter`}),h=s.from({vertex:{source:pe,entryPoint:`mainVertex`},fragment:{source:pe,entryPoint:`mainFragment`}}),_=i.texture.source;super({...c,gpuProgram:h,glProgram:m,resources:{filterUniforms:p,uMapTexture:_,uMapSampler:_.style}}),this._sprite=t.sprite,this._sprite.renderable=!1}apply(e,t,n,r){let i=this.resources.filterUniforms.uniforms;e.calculateSpriteMatrix(i.uFilterMatrix,this._sprite);let a=this._sprite.worldTransform,o=Math.sqrt(a.a*a.a+a.b*a.b),s=Math.sqrt(a.c*a.c+a.d*a.d);o!==0&&s!==0&&(i.uRotation[0]=a.a/o,i.uRotation[1]=a.b/o,i.uRotation[2]=a.c/s,i.uRotation[3]=a.d/s),this.resources.uMapTexture=this._sprite.texture.source,e.applyFilter(this,t,n,r)}get scale(){return this.resources.filterUniforms.uniforms.uScale}};p.add(re,ie);function he(e){if(typeof OffscreenCanvas<`u`)return new OffscreenCanvas(e,e);let t=document.createElement(`canvas`);return t.width=e,t.height=e,t}function ge(e=64,n=0){let r=Math.max(8,Math.round(e*2)),i=he(r),a=i.getContext(`2d`),o=r/2,s=a.createRadialGradient(o,o,0,o,o,o),c=Math.min(.9,Math.max(0,n));return s.addColorStop(0,`rgba(255,255,255,1)`),s.addColorStop(c*.5,`rgba(255,255,255,${.85-c*.2})`),s.addColorStop(c,`rgba(255,200,140,0.45)`),s.addColorStop(Math.min(.99,c+.35),`rgba(255,120,60,0.12)`),s.addColorStop(1,`rgba(255,80,40,0)`),a.fillStyle=s,a.fillRect(0,0,r,r),t.from(i)}var _e=Math.PI*2,ve=[0xff5f6d,0xffc371,4711868,7259903,0xf8a3ff,0xfff36b,0xff8c42],k=(e,t)=>e+Math.random()*(t-e),ye=e=>e[Math.random()*e.length|0];function A(e,t=1,n=.62){let r=r=>{let i=(r+e*12)%12,a=n-t*Math.min(n,1-n)*Math.max(-1,Math.min(i-3,9-i,1));return Math.round(255*a)};return r(0)<<16|r(8)<<8|r(4)}var j=0,M=1,be=2,xe=class{constructor(){this.sprite=null,this.active=!1,this.kind=M,this.x=this.y=this.vx=this.vy=0,this.life=0,this.maxLife=1,this.size=1,this.drag=.5,this.gravity=0,this.spin=0,this.flicker=0}},Se=class{constructor({container:t,getSize:n,onBurst:r,options:i={}}={}){if(!t||typeof n!=`function`)throw Error(`Fireworks: { container, getSize } are required`);this._getSize=n,this._onBurst=typeof r==`function`?r:null,this.autoLaunch=i.autoLaunch!==!1,this.maxParticles=i.maxParticles??1400,this.burstSize=i.burstSize??34,this._launchTimer=k(.2,.9),this._time=0,this._glow=ge(48,.15),this._glowSoft=ge(64,0),this._pool=[],this._live=[],this.layer=new e,this.layer.label=`fireworks-layer`,this.layer.sortableChildren=!1,t.addChild(this.layer),this._container=t}set onBurst(e){this._onBurst=typeof e==`function`?e:null}get onBurst(){return this._onBurst}get activeCount(){return this._live.length}launch(e,t){let{width:n,height:r}=this._getSize(),i={x:e??k(n*.15,n*.85),y:t??k(r*.12,r*.45)},a=k(n*.15,n*.85),o=Math.max(8,Math.min(n-8,a)),s=r+12,c=this._obtain(j,o,s);if(!c)return null;c.x=o,c.y=s,c.targetX=i.x,c.targetY=i.y,c.color=ye(ve),c.hue=Math.random(),c.maxLife=3.2,c.life=c.maxLife,c.size=k(7,10),c.drag=.06,c.gravity=0;let l=i.x-c.x,u=c.y-i.y,d=k(620,760),f=Math.max(60,u);return c.vx=l/Math.max(1,Math.hypot(l,f))*d*.55,c.vy=-(f/Math.max(1,Math.hypot(l,f)))*d,c.flicker=k(6,12),c}burst(e,t,n={}){let r=n.count??this.burstSize,i=n.color??ye(ve),a=k(.05,.12),o=Math.random();for(let n=0;n<r;n++){let s=this._obtain(M,e,t);if(!s)break;let c=n/r*_e+k(-.06,.06),l=k(90,340)*(Math.random()<.15?1.6:1);s.x=e,s.y=t,s.vx=Math.cos(c)*l,s.vy=Math.sin(c)*l,s.gravity=k(140,210),s.drag=k(1.1,1.8),s.maxLife=s.life=k(.9,1.8),s.size=k(4,9),s.spin=k(-3,3),s.flicker=k(0,10),s.color=Math.random()<.25?A((o+k(-.03,.03)+1)%1):i,Math.random()<.12&&(s.color=A((o+a)%1,.9,.7))}let s=this._obtain(M,e,t);s&&(s.x=e,s.y=t,s.vx=s.vy=0,s.gravity=0,s.drag=0,s.maxLife=s.life=.22,s.size=k(110,170),s.color=0xffffff,s.flicker=0);let c=this._obtain(M,e,t);if(c&&(c.x=e,c.y=t,c.vx=c.vy=0,c.gravity=0,c.drag=0,c.maxLife=c.life=.32,c.size=2*k(190,270),c.color=0xffffff,c.flicker=0,c.flashSoft=!0),this._onBurst)try{this._onBurst({x:e,y:t,color:i,count:r,kind:n.kind??`burst`})}catch(e){console.error(`[Fireworks] onBurst handler threw:`,e)}}update(e){if(!(e>0))return;e=Math.min(e,.05),this._time+=e,this.autoLaunch&&(this._launchTimer-=e,this._launchTimer<=0&&(this._launchTimer=k(.5,1.6),this.launch()));let{width:t,height:n}=this._getSize();for(let r=this._live.length-1;r>=0;r--){let i=this._live[r];if(i.life-=e,i.life<=0){i.kind===j?(this._release(i),this.burst(i.targetX??i.x,i.targetY??i.y,{color:i.color})):this._release(i);continue}i.vy+=i.gravity*e;let a=Math.max(0,1-i.drag*e);i.vx*=a,i.vy*=a,i.x+=i.vx*e,i.y+=i.vy*e;let o=i.life/i.maxLife;if(i.kind!==j&&(i.y>n+80||i.x<-80||i.x>t+80)){this._release(i);continue}let s,c;if(i.kind===j){if(s=.9,c=i.size*(1+.15*Math.sin(this._time*(i.flicker||8))),i.y<=(i.targetY??0)||i.vy>-40){i.life=0;continue}Math.random()<.85&&this._emitTrail(i.x,i.y)}else if(i.size>40){let e=i.flashSoft;s=e?o*.5:o*o,c=i.size*(e?2-o:1.6-.6*o)}else{let e=i.flicker?.75+.25*Math.sin(this._time*i.flicker+i.x):1;s=Math.min(1,o*1.6)*e,c=i.size*(.4+.6*o),i.vy>240&&Math.random()<.05&&this._emitTrail(i.x,i.y)}let l=i.sprite;l.tint=i.color,l.x=i.x,l.y=i.y,l.alpha=s,l.scale.set(c/96),i.kind===j?l.rotation=Math.atan2(i.vy,i.vx)+Math.PI/2:i.spin&&(l.rotation+=i.spin*e)}}clear(){for(this.autoLaunch=!1;this._live.length;)this._release(this._live[this._live.length-1]);this.layer.removeChildren(),this._pool.length=0}destroy(){this.layer.removeFromParent(),this.layer.destroy({children:!1}),this._glow.destroy(!0),this._glowSoft.destroy(!0);for(let e of this._pool.concat(this._live))e.sprite?.destroy();this._pool.length=0,this._live.length=0}_obtain(e,t=0,n=0){if(this._pool.length+this._live.length>=this.maxParticles&&!this._pool.length)return null;let r=this._pool.pop();if(!r){let t=new g(this._glow);t.anchor.set(.5),t.blendMode=`add`,t.texture=e===be?this._glowSoft:this._glow,this.layer.addChild(t),r=new xe,r.sprite=t}return r.sprite.texture=e===M||e===j?this._glow:this._glowSoft,r.sprite.rotation=0,r.sprite.visible=!0,r.kind=e,r.gravity=e===M?180:0,r.flicker=0,r.vx=r.vy=0,r.spin=0,r.active=!0,r.x=t,r.y=n,r.sprite.x=t,r.sprite.y=n,this._live.push(r),r}_emitTrail(e,t){let n=this._obtain(be,e+k(-1.5,1.5),t+k(-1.5,1.5));n&&(n.maxLife=n.life=k(.15,.35),n.size=k(5,10),n.color=0xffb066,n.drag=2.5,n.gravity=10)}_release(e){let t=this._live.indexOf(e);t>=0&&this._live.splice(t,1),e.active=!1,e.sprite.visible=!1,e.sprite.alpha=0,this._pool.length<this.maxParticles?this._pool.push(e):e.sprite.destroy()}},Ce=Math.PI*2,we=1500,Te=120,N=.75,Ee=.4,P=1.2,F=.25,I=(e,t)=>e+Math.random()*(t-e);function De(e){let t=e-1;return 1+2.70158*t*t*t+1.70158*t*t}var Oe=`56px "Segoe UI Emoji", "Noto Color Emoji", "Apple Color Emoji", serif`;function L(e,n=0){let r=document.createElement(`canvas`);r.width=72,r.height=72;let i=r.getContext(`2d`);return i.translate(36,36),n&&i.rotate(n),i.font=Oe,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,0,0),t.from(r)}function ke(){let e=document.createElement(`canvas`);e.width=80,e.height=80;let n=e.getContext(`2d`),r=n.createRadialGradient(40,40,0,40,40,40);return r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.28,`rgba(255,240,246,0.55)`),r.addColorStop(.62,`rgba(255,200,220,0.16)`),r.addColorStop(1,`rgba(255,180,205,0)`),n.fillStyle=r,n.fillRect(0,0,80,80),t.from(e)}var Ae=class{constructor({container:t,mask:n}={}){if(!t||!n||typeof n.contains!=`function`)throw Error(`PigParty: { container, mask } are required (mask needs contains/normalAt/findNearestInside)`);this._mask=n,this.layer=new e,this.layer.label=`pig-layer`,t.addChild(this.layer),this._container=t,this._pigs=[],this._emojiTex=null,this._glowTex=null,this._texIndex=0}get count(){return this._pigs.length}_ensureTextures(){this._emojiTex||(this._emojiTex=[L(`🐷`),L(`🐽`),L(`🐖`),L(`🤗`)],this._glowTex=ke())}burst(e,t){this._ensureTextures();let n=10+Math.floor(Math.random()*8),r=this._mask;for(let i=0;i<n;i++){let n=I(0,Ce),i=I(60,220),a=e,o=t,s=r.contains(a,o);this._spawnPig(a,o,s,n,i)}for(;this._pigs.length>we;)this._removePig(0)}update(e){if(e>0){e=Math.min(e,.05);for(let t=this._pigs.length-1;t>=0;t--){let n=this._pigs[t];if(n.age+=e,n.age>=n.life){this._removePig(t);continue}if(n.trapped)this._stepTrapped(n,e);else{n.vy+=Te*e;let t=n.x+n.vx*e,r=n.y+n.vy*e;if(this._mask.contains(n.x,n.y)!==this._mask.contains(t,r)){let i=this._mask.normalAt(t,r),a=n.nsign===1?[1,-1]:n.nsign===-1?[-1,1]:[1,-1],o=!1;for(let t of a){let r=i.nx*t,a=i.ny*t,s=n.vx*r+n.vy*a;if(s>=0)continue;let c=(n.vx-2*s*r)*N,l=(n.vy-2*s*a)*N,u=n.x+c*e,d=n.y+l*e;if(this._mask.contains(u,d)){n.nsign=t,n.vx=c,n.vy=l,n.x=u,n.y=d,o=!0;break}}if(!o){let e=i.nx*a[0],o=i.ny*a[0],s=n.vx*e+n.vy*o;s<0&&(n.vx-=2*s*e,n.vy-=2*s*o),n.vx*=.35,n.vy*=.35,this._mask.contains(n.x,n.y)||this._mask.contains(t,r)&&(n.x=t,n.y=r)}}else n.x=t,n.y=r}n.rot+=n.wobble*e;let r=n.scale;n.age<F&&(r*=De(n.age/F));let i=1,a=n.life-P;n.age>a&&(i=Math.max(0,(n.life-n.age)/P));let o=n.sprite;o.position.set(n.x,n.y),o.rotation=n.rot,o.scale.set(r),o.alpha=i,n.glow.alpha=.5*i}}}clear(){for(;this._pigs.length;)this._removePig(this._pigs.length-1)}destroy(){if(this.clear(),this.layer.removeFromParent(),this.layer.destroy({children:!1}),this._emojiTex){for(let e of this._emojiTex)e.destroy(!0);this._emojiTex=null}this._glowTex&&=(this._glowTex.destroy(!0),null)}_spawnPig(e,t,n,r,i){let a=this._emojiTex[this._texIndex++%this._emojiTex.length],o=new g(a);o.anchor.set(.5);let s=I(.36,.62);o.scale.set(0);let c=new g(this._glowTex);c.anchor.set(.5),c.blendMode=`add`,c.tint=0xff9ec4,c.alpha=.5,c.scale.set(1.3),o.addChild(c),this.layer.addChild(o);let l={sprite:o,glow:c,x:e,y:t,vx:Math.cos(r)*i,vy:Math.sin(r)*i,trapped:n,scale:s,rot:I(-.5,.5),wobble:I(-1.2,1.2),age:0,life:I(30,35),lastInsideX:e,lastInsideY:t,outsideTime:0,nsign:null};this._pigs.push(l)}_stepTrapped(e,t){let n=this._mask;e.vy+=Te*t;let r=e.x+e.vx*t,i=e.y+e.vy*t;if(n.contains(e.x,e.y)!==n.contains(r,i)){let a=n.normalAt(r,i),o=e.nsign===1?[1,-1]:e.nsign===-1?[-1,1]:[1,-1],s=!1;for(let r of o){let i=a.nx*r,o=a.ny*r,c=e.vx*i+e.vy*o;if(c>=0)continue;let l=(e.vx-2*c*i)*N,u=(e.vy-2*c*o)*N,d=e.x+l*t,f=e.y+u*t;if(n.contains(d,f)){e.nsign=r,e.vx=l,e.vy=u,e.x=d,e.y=f,s=!0;break}}if(!s){let t=a.nx*o[0],s=a.ny*o[0],c=e.vx*t+e.vy*s;c<0&&(e.vx-=2*c*t,e.vy-=2*c*s),e.vx*=.35,e.vy*=.35,n.contains(e.x,e.y)||n.contains(r,i)&&(e.x=r,e.y=i)}}else e.x=r,e.y=i;if(n.contains(e.x,e.y))e.outsideTime=0,e.lastInsideX=e.x,e.lastInsideY=e.y;else if(e.outsideTime+=t,e.outsideTime>Ee){let t=n.findNearestInside(e.x,e.y);t&&(e.x=t.x,e.y=t.y,e.lastInsideX=t.x,e.lastInsideY=t.y,e.outsideTime=0,e.nsign=null)}}_removePig(e){let t=this._pigs[e];t&&(this._pigs.splice(e,1),t.sprite.destroy({children:!0,texture:!1}))}},R=[`HAPPY`,`THREE`,`PIGGY`],je=`900 %FS%px "Arial Black", "Arial Bold", Impact, sans-serif`,z=4;function B(e,t){let n=document.createElement(`canvas`);return n.width=Math.max(1,Math.round(e)),n.height=Math.max(1,Math.round(t)),n}function V(e){let t=e.getContext(`2d`,{willReadFrequently:!0});return t.imageSmoothingEnabled=!0,`imageSmoothingQuality`in t&&(t.imageSmoothingQuality=`high`),t}function Me(e){return je.replace(`%FS%`,String(e))}function Ne(e,t,n){let r=Math.max(1,Math.round(t/z)),i=Math.max(1,Math.round(n/z)),a=V(B(r,i));try{a.filter=`blur(${Math.max(1,Math.round(r/240))}px)`}catch{}a.drawImage(e,0,0,r,i),a.filter=`none`;let o=a.getImageData(0,0,r,i).data,s=new Float32Array(r*i);for(let e=0,t=0;e<s.length;e++,t+=4)s[e]=o[t+3]/255;return{field:s,sw:r,sh:i,sx:r/t,sy:i/n}}function H(e,t,n){let{field:r,sw:i,sh:a,sx:o,sy:s}=e,c=Math.round(t*o),l=Math.round(n*s);c=c<1?1:c>i-2?i-2:c,l=l<1?1:l>a-2?a-2:l;let u=(r[l*i+c+1]-r[l*i+c-1])*.5,d=(r[(l+1)*i+c]-r[(l-1)*i+c])*.5,f=u/o,p=d/s;return{gx:f,gy:p,mag:Math.sqrt(f*f+p*p)}}function Pe(e={}){let t=Math.max(1,Math.round(e.width||0)),n=Math.max(1,Math.round(e.height||0)),r=t/2,i=n>t?n*.3:n/2,a=V(B(1,1)),o=t/4;for(let e=0;e<400&&o>8;e++){a.font=Me(o);let e=0;for(let t of R)e=Math.max(e,a.measureText(t).width);let r=o*2.88;if(e<=t*.8&&r<=n*.55)break;o*=.95}o<8&&(o=8);let s=B(t,n),c=V(s);c.clearRect(0,0,t,n),c.font=Me(o),c.textAlign=`center`,c.textBaseline=`middle`,c.fillStyle=`#fff`,c.strokeStyle=`#fff`,c.lineJoin=`round`,c.lineCap=`round`,c.lineWidth=o*.045;let l=[-.9,0,.9];for(let e=0;e<R.length;e++){let t=i+l[e]*o;c.fillText(R[e],r,t),c.strokeText(R[e],r,t)}let u=new Uint8Array(t*n),d=c.getImageData(0,0,t,n).data;for(let e=0,t=3;e<u.length;e++,t+=4)u[e]=d[t];let f=t,p=n,m=-1,h=-1;for(let e=0;e<n;e++){let n=e*t;for(let r=0;r<t;r++)u[n+r]!==0&&(r<f&&(f=r),r>m&&(m=r),e<p&&(p=e),e>h&&(h=e))}let g=m<0?{x:0,y:0,width:0,height:0}:{x:f,y:p,width:m-f+1,height:h-p+1},_=Ne(s,t,n),v=(e,r)=>{let i=Math.floor(e),a=Math.floor(r);return i<0||a<0||i>=t||a>=n?!1:u[a*t+i]>127};return{canvas:s,contains:(e,t)=>v(e,t),normalAt:(e,t)=>{let n=H(_,e,t);if(n.mag<1e-5){e:for(let r=1;r<=3;r++)for(let i=-r;i<=r;i++)for(let a=-r;a<=r;a++)if((a!==0||i!==0)&&(a===r||i===r||a===-r||i===-r)&&(n=H(_,e+a/_.sx,t+i/_.sy),n.mag>=1e-5))break e}if(n.mag<1e-5)return{nx:0,ny:-1};let r=1/n.mag;return{nx:n.gx*r,ny:n.gy*r}},findNearestInside:(e,n)=>{let r=Math.floor(e),i=Math.floor(n),a=(e,t)=>{for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)if(!v(e+r,t+n))return!1;return!0};if(a(r,i))return{x:r,y:i};let o=Math.max(1,Math.min(Math.floor(t/4),400)),s=v(r,i)?{x:r,y:i}:null;for(let e=1;e<=o;e++)for(let t=-e;t<=e;t++){let n=[[r+t,i-e],[r+t,i+e],[r-e,i+t],[r+e,i+t]];for(let e=0;e<4;e++){let t=n[e][0],r=n[e][1];if(v(t,r)){if(a(t,r))return{x:t,y:r};s||={x:t,y:r}}}}return s},bounds:g,fontSize:o,centerX:r,centerY:i,_field:_}}function Fe(e,t,n){let r=e._field||Ne(e.canvas,t,n),i=B(t,n),a=V(i),o=a.createImageData(t,n),s=o.data;for(let e=0;e<n;e++)for(let n=0;n<t;n++){let i=H(r,n,e),a=0,o=0;if(i.mag>1e-5){let e=Math.min(1,i.mag*6)/i.mag;a=i.gx*e,o=i.gy*e}let c=(e*t+n)*4;s[c]=Math.max(0,Math.min(255,Math.round((.5+a*.5)*255))),s[c+1]=Math.max(0,Math.min(255,Math.round((.5+o*.5)*255))),s[c+2]=255,s[c+3]=255}return a.putImageData(o,0,0),i}function Ie(e,t,n){let r=B(t,n),i=V(r);i.clearRect(0,0,t,n),i.drawImage(e.canvas,0,0),i.globalCompositeOperation=`destination-out`;let a=.985,o=t*.015000000000000013/2,s=n*.015000000000000013/2;return i.drawImage(e.canvas,o,s,t*a,n*a),i.globalCompositeOperation=`source-over`,r}function Le(n,r,i={}){let a=Math.max(0,Math.round(i.width||0)),o=Math.max(0,Math.round(i.height||0)),s=i.fontSize||r.fontSize,c=ee.create({width:a||1,height:o||1,antialias:!0}),l=new g(c),u=Fe(r,a||1,o||1),d=t.from(u),f=new g(d),p=new me({sprite:f,scale:{x:14,y:14}}),m=new g(c);m.filters=[p];let h=t.from(r.canvas),_=new g(h);_.position.set(0,0),m.mask=_;let v=t.from(r.canvas),y=new g(v);y.tint=0xdff3ff,y.alpha=.16;let b=t.from(Ie(r,a||1,o||1)),x=new g(b);x.tint=0xffffff,x.alpha=.5,x.blendMode=`add`;let S=new e;S.addChild(l,m,y,x);let C=0;return{root:S,fontSize:s,render(e,t=0){a<=0||o<=0||(e&&n.renderer.render({container:e,target:c}),C+=t*1.7,y.alpha=.165+.035*Math.sin(C))},resize(e,t){a=Math.max(0,Math.round(e)),o=Math.max(0,Math.round(t)),c.resize(a||1,o||1)},destroy(){m.filters=null,m.mask=null,p.destroy();let e=new Set,t=t=>{let n=t.texture;n&&!e.has(n)?(e.add(n),t.destroy({texture:!0,baseTexture:!0})):t.destroy({texture:!1})};t(f),t(_),t(y),t(x),m.destroy({texture:!1}),l.destroy({texture:!1}),c.destroy(!0)}}}var U=new ue;await U.init({resizeTo:window,antialias:!0,backgroundAlpha:0}),document.getElementById(`app`).appendChild(U.canvas);var W=new e,G=document.createElement(`canvas`);G.width=2,G.height=512;{let e=G.getContext(`2d`),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,`#0a0524`),t.addColorStop(.55,`#12082e`),t.addColorStop(1,`#2a0f33`),e.fillStyle=t,e.fillRect(0,0,2,512)}var K=g.from(G);W.addChild(K);var q=new y;W.addChild(q);function Re(e,t){K.width=e,K.height=t,q.clear();let n=Math.round(e*t/9e3);for(let r=0;r<n;r++){let n=Math.random()<.9?.7:1.4;q.circle(Math.random()*e,Math.random()*t*.85,n).fill({color:0xffffff,alpha:.15+Math.random()*.5})}}var J=null,Y=null,X=null,Z=null;function ze(){let{width:e,height:t}=U.screen;J=Pe({width:e,height:t}),Y=Le(U,J,{width:e,height:t,fontSize:J.fontSize}),X=new Ae({container:W,mask:J})}Z=new Se({container:W,getSize:()=>({width:U.screen.width,height:U.screen.height}),onBurst:({x:e,y:t})=>X.burst(e,t)}),ze(),U.stage.addChild(Y.root),Re(U.screen.width,U.screen.height),U.stage.eventMode=`static`,U.stage.hitArea=new m(0,0,U.screen.width,U.screen.height);var Q=null,$={x:0,y:0};function Be(e,t){$.x=e,$.y=t;let n=Math.min(t,U.screen.height-80);Z.launch(e,Math.max(60,n)),Q||=setInterval(()=>{let e=Math.min($.y,U.screen.height-80);Z.launch($.x,Math.max(60,e))},50)}function Ve(){Q&&=(clearInterval(Q),null)}U.stage.on(`pointerdown`,e=>{Be(e.global.x,e.global.y)}),U.stage.on(`pointerup`,Ve),U.stage.on(`pointerupoutside`,Ve),U.stage.on(`pointermove`,e=>{$.x=e.global.x,$.y=e.global.y});function He(){let{width:e,height:t}=U.screen;Re(e,t),U.stage.hitArea=new m(0,0,e,t),X.destroy(),Y.destroy(),U.stage.removeChild(Y.root),ze(),U.stage.addChild(Y.root)}window.addEventListener(`resize`,He),U.ticker.add(e=>{let t=Math.min(e.deltaMS/1e3,.05);Z.update(t),X.update(t),Y.render(W,t)});