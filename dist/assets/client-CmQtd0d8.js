import{t as e}from"./detect-Bu5EMF3i.js";var t=`(function(){function e(e){let t=e.rect,n=Math.max(e.magnify,.05),r=n<1?(1/n-1)*Math.max(t.width,t.height)*.5:0,i=e.role,a=0;if(i===\`body\`){let e=Math.min(t.width,t.height);a=Math.max(60,.25*e)}else if(i===\`thumb\`){let t=e.expansion??e.lift;a=Math.abs(50-41*t)*e.lift}else if(i===\`lens\`){let n=Math.min(t.width,t.height),r=e.expansion??e.lift;a=e.selectionLens?(9*Math.abs(r)+n/19)*e.lift:.101*n*e.lift}return 4+r+a}function t(e){let t=Math.min(1.5,Math.max(.25,Math.min(e.rect.width,e.rect.height)/84));return(e.role===\`slider\`||e.role===\`thumb\`?46:33)*t}let n=new WeakMap;function r(e){let t=n.get(e);return t||(t=new a(e),n.set(e,t)),t}function i(e){n.delete(e)}var a=class{constructor(e){this.gl=e,this.unit=-1,this.textures=[],this.blendSet=!1,this.view=[-1,-1,-1,-1],this.clip=[-1,-1,-1,-1],this.color=[-1,-1,-1,-1],this.values=new WeakMap}changed(e,t,n=0,r=0,i=0){if(!e)return!1;let a=this.values.get(e);return a?o(a,t,n,r,i):(this.values.set(e,[t,n,r,i]),!0)}uniform1i(e,t){this.changed(e,t)&&this.gl.uniform1i(e,t)}uniform1f(e,t){this.changed(e,t)&&this.gl.uniform1f(e,t)}uniform2f(e,t,n){this.changed(e,t,n)&&this.gl.uniform2f(e,t,n)}uniform3f(e,t,n,r){this.changed(e,t,n,r)&&this.gl.uniform3f(e,t,n,r)}uniform4f(e,t,n,r,i){this.changed(e,t,n,r,i)&&this.gl.uniform4f(e,t,n,r,i)}use(e){this.program!==e&&(this.gl.useProgram(e),this.program=e)}framebuffer(e){this.draw!==e&&(this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,e),this.draw=this.read=e)}readFrom(e){this.read!==e&&(this.gl.bindFramebuffer(this.gl.READ_FRAMEBUFFER,e),this.read=e)}texture(e,t,n=!1){let r=this.gl,i=this.textures[e]===t;i&&!n||(this.unit!==e&&(r.activeTexture(r.TEXTURE0+e),this.unit=e),!i&&(r.bindTexture(r.TEXTURE_2D,t),this.textures[e]=t))}blend(e){if(this.blending===e)return;let t=this.gl;e?(t.enable(t.BLEND),this.blendSet||t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),this.blendSet=!0):t.disable(t.BLEND),this.blending=e}viewport(e,t,n,r){o(this.view,e,t,n,r)&&this.gl.viewport(e,t,n,r)}scissor(e,t,n,r){this.clipping||this.gl.enable(this.gl.SCISSOR_TEST),this.clipping=!0,o(this.clip,e,t,n,r)&&this.gl.scissor(e,t,n,r)}unclip(){this.clipping!==!1&&this.gl.disable(this.gl.SCISSOR_TEST),this.clipping=!1}clear(e,t,n,r){o(this.color,e,t,n,r)&&this.gl.clearColor(e,t,n,r),this.gl.clear(this.gl.COLOR_BUFFER_BIT)}};function o(e,t,n,r,i){return Object.is(e[0],t)&&Object.is(e[1],n)&&Object.is(e[2],r)&&Object.is(e[3],i)?!1:(e[0]=t,e[1]=n,e[2]=r,e[3]=i,!0)}function s(e,t,n,r){let i=e.createProgram(),a=e.createShader(e.VERTEX_SHADER),o=e.createShader(e.FRAGMENT_SHADER);if(!a||!o)throw a&&e.deleteShader(a),o&&e.deleteShader(o),e.deleteProgram(i),Error(\`Could not create the \${t} shader\`);return e.shaderSource(a,n),e.compileShader(a),e.shaderSource(o,r),e.compileShader(o),e.attachShader(i,a),e.attachShader(i,o),e.linkProgram(i),{name:t,program:i,vs:a,fs:o}}function c(e,t){let{name:n,program:r,vs:i,fs:a}=t;if(!e.getProgramParameter(r,e.LINK_STATUS)&&!e.isContextLost()){let t=!e.getShaderParameter(i,e.COMPILE_STATUS),o=!e.getShaderParameter(a,e.COMPILE_STATUS),s=t?e.getShaderInfoLog(i)??\`\`:\`\`,c=o?e.getShaderInfoLog(a)??\`\`:\`\`,l=e.getProgramInfoLog(r)??\`\`;throw e.deleteShader(i),e.deleteShader(a),e.deleteProgram(r),Error(t?\`The \${n} vertex shader did not compile: \${s}\`:o?\`The \${n} fragment shader did not compile: \${c}\`:\`The \${n} shader did not link: \${l}\`)}return e.deleteShader(i),e.deleteShader(a),r}function l(e){let t=e.getExtension(\`KHR_parallel_shader_compile\`);return t?t.COMPLETION_STATUS_KHR??37297:null}function u(e,t,n){return n===null?!0:e.getProgramParameter(t.program,n)!==!1}function d(e,t){t&&(e.deleteShader(t.vs),e.deleteShader(t.fs),e.deleteProgram(t.program))}function f(e,t,n,r){return c(e,s(e,t,n,r))}function p(e,t,n){let r={};for(let i of n)r[i]=e.getUniformLocation(t,i);return r}function m(e,t,n){let i=e.createTexture(),a=r(e);a.texture(0,i,!0),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,t,n),y(e,e.LINEAR);let o=e.createFramebuffer();return a.framebuffer(o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),a.unclip(),a.clear(0,0,0,0),a.framebuffer(null),{texture:i,framebuffer:o,width:t,height:n}}function h(e,t){t&&(e.deleteTexture(t.texture),e.deleteFramebuffer(t.framebuffer))}let g=new WeakMap;function _(e){if(typeof e.invalidateFramebuffer!=\`function\`)return;let t=g.get(e);t||(t=[e.COLOR_ATTACHMENT0],g.set(e,t)),e.invalidateFramebuffer(e.FRAMEBUFFER,t)}let v=new WeakSet;function y(e,t){e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}var b=class{constructor(e,t,n){this.gl=e,this.unit=n,this.height=0,this.width=t,this.texture=e.createTexture()}upload(e,t){let n=this.gl,i=Math.max(1,Math.ceil(t/this.width));if(r(n).texture(this.unit,this.texture,!0),i>this.height){let e=Math.max(1,this.height);for(;e<i;)e*=2;this.height=e,n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,this.width,e,0,n.RGBA,n.FLOAT,null),y(n,n.NEAREST)}if(v.has(n)||(n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),v.add(n)),i===1){let r=Math.min(this.width,Math.max(1,t)),i=r*4,a=e.length>=i?e:S(e,i);n.texSubImage2D(n.TEXTURE_2D,0,0,0,r,1,n.RGBA,n.FLOAT,a,0)}else{let t=i*this.width*4,r=e.length>=t?e:S(e,t);n.texSubImage2D(n.TEXTURE_2D,0,0,0,this.width,i,n.RGBA,n.FLOAT,r,0)}}dispose(){this.gl.deleteTexture(this.texture)}};let x=new Float32Array;function S(e,t){return x.length<t&&(x=new Float32Array(t)),x.set(e),x.fill(0,e.length,t),x}let C=[1024,2048,4096];var w=class{constructor(e){this.gl=e,this.entries=new Map,this.pages=[],this.dead=0,this.generation=0,this.dropped=new Set,this.straightSnapshots=null,this.straightProbe=null,this.premultiplier=null,this.maxSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.pageSize=Math.min(4096,this.maxSize),this.startStraightProbe()}get(e){return this.entries.get(e)?.placement??null}texture(e){return this.pages[e]?.texture??null}put(e,t,n=!1){let r=this.entries.get(e);if(r){let i=r.placement;if(r.image!==t&&r.image.close(),r.image=t,r.snapshot=n,i&&i.width===t.width&&i.height===t.height){this.upload(i,t,n);return}i&&this.free(i),r.placement=this.place(e,t,n);return}this.entries.set(e,{image:t,snapshot:n,placement:this.place(e,t,n)})}release(e){let t=this.entries.get(e);t&&(t.image.close(),t.placement&&this.free(t.placement),this.entries.delete(e),this.dropped.delete(e))}compact(){let e=0,t=1/0;for(let n of this.pages)!n||n.dedicated||(e+=n.width*n.height,t=Math.min(t,n.width*n.height));return e<=t||this.dead<e/2?!1:(this.repack(),!0)}restore(e){this.straightProbe=null,this.gl=e,this.maxSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.pageSize=Math.min(4096,this.maxSize),this.pages=[],this.premultiplier=null,this.straightSnapshots===null&&this.startStraightProbe(),this.repack()}reset(){for(let e of this.pages)e&&this.gl.deleteTexture(e.texture);this.premultiplier&&(this.premultiplier.attached=null);for(let e of this.entries.values())e.image.close();this.pages=[],this.entries.clear(),this.dropped.clear(),this.dead=0,this.generation+=1}dispose(){this.dropStraightProbe();for(let e of this.pages)e&&this.gl.deleteTexture(e.texture);this.premultiplier&&=(this.gl.deleteProgram(this.premultiplier.program),this.gl.deleteTexture(this.premultiplier.scratch),this.gl.deleteFramebuffer(this.premultiplier.framebuffer),null);for(let e of this.entries.values())e.image.close();this.pages=[],this.entries.clear()}place(e,t,n){let r=t.width,i=t.height;if(r===0||i===0)return null;let a=this.allocate(r,i);return!a&&this.dead>0&&(this.repack(e),a=this.allocate(r,i)),a?(this.upload(a,t,n),this.generation+=1,a):(this.dropped.add(e),null)}allocate(e,t){if(e>this.maxSize||t>this.maxSize)return null;if(e+1>this.pageSize||t+1>this.pageSize)return this.dedicate(e,t);for(let n=0;n<this.pages.length;n+=1){let r=this.pages[n];if(!r||r.dedicated)continue;let i=T(r,e+1,t+1);if(i)return{page:n,x:i[0],y:i[1],width:e,height:t,pageWidth:r.width,pageHeight:r.height}}let n=this.sharedPages();if(n>=6)return null;let r=C[Math.min(n,C.length-1)]??this.pageSize,i=Math.min(r,this.pageSize);for(;i<this.pageSize&&(e+1>i||t+1>i);)i*=2;i=Math.min(i,this.pageSize);let a=this.addPage(i,i,!1),o=this.pages[a],s=o?T(o,e+1,t+1):null;return!o||!s?null:{page:a,x:s[0],y:s[1],width:e,height:t,pageWidth:o.width,pageHeight:o.height}}dedicate(e,t){return{page:this.addPage(e,t,!0),x:0,y:0,width:e,height:t,pageWidth:e,pageHeight:t}}sharedPages(){let e=0;for(let t=0;t<this.pages.length;t+=1){let n=this.pages[t];n&&!n.dedicated&&(e+=1)}return e}addPage(e,t,n){let i=this.gl,a=i.createTexture();r(i).texture(0,a,!0),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA8,e,t),y(i,i.LINEAR);let o={texture:a,width:e,height:t,shelves:[],top:0,dedicated:n},s=this.pages.indexOf(null);return s>=0?(this.pages[s]=o,s):(this.pages.push(o),this.pages.length-1)}free(e){let t=this.pages[e.page];if(t){if(t.dedicated){this.premultiplier?.attached===t.texture&&(this.premultiplier.attached=null),this.gl.deleteTexture(t.texture),this.pages[e.page]=null;return}this.dead+=(e.width+1)*(e.height+1)}}repack(e){let t=this.gl;for(let e of this.pages)e&&t.deleteTexture(e.texture);this.premultiplier&&(this.premultiplier.attached=null),this.pages=[],this.dead=0,this.generation+=1;let n=[...this.entries].filter(([t])=>t!==e).sort(([,e],[,t])=>t.image.height-e.image.height);for(let[e,t]of n){t.placement=null;let n=this.allocate(t.image.width,t.image.height);if(!n){this.dropped.add(e);continue}this.dropped.delete(e),t.placement=n,this.upload(n,t.image,t.snapshot)}let r=e===void 0?void 0:this.entries.get(e);r&&(r.placement=null)}upload(e,t,n){let i=this.gl,a=this.pages[e.page];if(a){if(n&&this.straight()){this.premultiplied(a.texture,e,t);return}r(i).texture(0,a.texture,!0),i.texSubImage2D(i.TEXTURE_2D,0,e.x,e.y,i.RGBA,i.UNSIGNED_BYTE,t)}}startStraightProbe(){if(this.straightSnapshots!==null||this.straightProbe||typeof OffscreenCanvas>\`u\`)return;let e=this.gl;if(typeof e.getBufferSubData!=\`function\`||typeof e.fenceSync!=\`function\`)return;let t=new OffscreenCanvas(1,1),n=t.getContext(\`2d\`);if(!n)return;n.fillStyle=\`rgba(255, 255, 255, 0.1)\`,n.fillRect(0,0,1,1);let i=t.transferToImageBitmap(),a=e.createTexture(),o=e.createFramebuffer(),s=e.createBuffer();r(e).texture(0,a,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),r(e).framebuffer(o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,s),e.bufferData(e.PIXEL_PACK_BUFFER,4,e.STREAM_READ),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);let c=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush(),r(e).framebuffer(null),e.deleteFramebuffer(o),e.deleteTexture(a),i.close(),this.straightProbe={buffer:s,sync:c}}dropStraightProbe(){let e=this.straightProbe;e&&(this.straightProbe=null,e.sync&&this.gl.deleteSync(e.sync),this.gl.deleteBuffer(e.buffer))}straight(){if(this.straightSnapshots!==null)return this.straightSnapshots;let e=this.gl,t=this.straightProbe;if(t){this.straightProbe=null;let n=new Uint8Array(4);return e.bindBuffer(e.PIXEL_PACK_BUFFER,t.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,n),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),t.sync&&e.deleteSync(t.sync),e.deleteBuffer(t.buffer),this.straightSnapshots=(n[0]??0)>128,this.straightSnapshots}let n=!1;if(typeof OffscreenCanvas<\`u\`){let t=new OffscreenCanvas(1,1),i=t.getContext(\`2d\`);if(i){i.fillStyle=\`rgba(255, 255, 255, 0.1)\`,i.fillRect(0,0,1,1);let a=t.transferToImageBitmap(),o=e.createTexture(),s=e.createFramebuffer();r(e).texture(0,o,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a),r(e).framebuffer(s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0);let c=new Uint8Array(4);e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,c),n=(c[0]??0)>128,r(e).framebuffer(null),e.deleteFramebuffer(s),e.deleteTexture(o),a.close()}}return this.straightSnapshots=n,n}premultiplied(e,t,n){let i=this.gl;if(!this.premultiplier){let e=f(i,\`premultiply\`,\`#version 300 es
void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}\`,\`#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform vec2 uOrigin;
out vec4 color;
void main() {
  vec4 c = texelFetch(uImage, ivec2(gl_FragCoord.xy - uOrigin), 0);
  color = vec4(c.rgb * c.a, c.a);
}\`),t=i.createTexture(),n=i.createFramebuffer();if(!t||!n)return;r(i).texture(0,t,!0),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST);let a=i.getUniformLocation(e,\`uImage\`);r(i).use(e),i.uniform1i(a,0),this.premultiplier={program:e,origin:i.getUniformLocation(e,\`uOrigin\`),scratch:t,framebuffer:n,attached:null}}let a=this.premultiplier,{program:o,origin:s,scratch:c,framebuffer:l}=a,u=r(i);u.texture(0,c,!0),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,n),u.framebuffer(l),a.attached!==e&&(i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0),a.attached=e),u.viewport(t.x,t.y,t.width,t.height),u.unclip(),u.blend(!1),u.use(o),i.bindVertexArray(null),i.uniform2f(s,t.x,t.y),i.drawArrays(i.TRIANGLES,0,3),u.framebuffer(null)}};function T(e,t,n){let r=null;for(let i of e.shelves)i.height>=n&&i.height<=n*1.5+4&&i.x+t<=e.width&&(!r||i.height<r.height)&&(r=i);if(r){let e=[r.x,r.y];return r.x+=t,e}if(e.top+n>e.height||t>e.width)return null;let i={y:e.top,height:n,x:t};return e.shelves.push(i),e.top+=n,[0,i.y]}var E=class{constructor(e){this.gl=e,this.frames=[],this.finishedAt=-1/0,this.took=0}add(e){let t=this.gl,n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);n&&(this.frames.push({sync:n,at:e}),t.flush())}ready(e){let t=this.count(e),n=this.frames[0];return t!==1||!n?t===0:e>=Math.max(n.at,this.finishedAt)+this.took-4}count(e){let t=this.gl,n=this.frames;n.length&&t.isContextLost()&&(n.length=0);for(let r=n[0];r&&!(e-r.at<200&&t.getSyncParameter(r.sync,t.SYNC_STATUS)!==t.SIGNALED);r=n[0])t.deleteSync(r.sync),n.shift(),this.took=e-Math.max(r.at,this.finishedAt),this.finishedAt=e;return n.length}clear(){for(let{sync:e}of this.frames)this.gl.deleteSync(e);this.frames.length=0,this.finishedAt=-1/0,this.took=0}};function D(e,t){e.setTransform(t.width/t.cssWidth,0,0,t.height/t.cssHeight,0,0),e.clearRect(0,0,t.cssWidth,t.cssHeight),e.fillStyle=\`#fff\`;for(let[n,r,i,a]of t.dots)e.globalAlpha=a,e.beginPath(),e.arc(n,r,i,0,Math.PI*2),e.fill();e.globalAlpha=1}let O=[0,0,0,0];function k(e){return e[2]<=e[0]||e[3]<=e[1]}function A(e,t){return k(e)?t:k(t)?e:[Math.min(e[0],t[0]),Math.min(e[1],t[1]),Math.max(e[2],t[2]),Math.max(e[3],t[3])]}function j(e,t){let n=[Math.max(e[0],t[0]),Math.max(e[1],t[1]),Math.min(e[2],t[2]),Math.min(e[3],t[3])];return k(n)?O:n}function M(e,t){return!k(e)&&!k(t)&&e[0]<t[2]&&t[0]<e[2]&&e[1]<t[3]&&t[1]<e[3]}function N(e,t){return k(t)?!0:k(e)?!1:t[0]>=e[0]&&t[1]>=e[1]&&t[2]<=e[2]&&t[3]<=e[3]}function P(e,t){return k(e)?e:[e[0]-t,e[1]-t,e[2]+t,e[3]+t]}function F(e,t,n,r){return[e,t,e+n,t+r]}function I(e,t,n,r){return k(e)?O:j([Math.floor(e[0]*t),Math.floor(e[1]*t),Math.ceil(e[2]*t),Math.ceil(e[3]*t)],[0,0,n,r])}let L=e=>k(e)?0:(e[2]-e[0])*(e[3]-e[1]);function ee(e,t){if(k(t))return e.slice();let n=t,r=e.slice();for(let e=!0;e;){e=!1;let t=0;for(let i=0;i<r.length;i+=1){let a=r[i],o=A(n,a);L(o)<=1.25*(L(n)+L(a))?(n=o,e=!0):(r[t]=a,t+=1)}r.length=t}return r.push(n),r}function te(e,t){let n=O,r=-1;for(let i of e){if(N(i,t))return i;let e=L(j(i,t));e>r&&(n=i,r=e)}return n}function R(e,t){if(k(t))return!0;for(let n=0;n<e.length;n+=1)if(N(e[n],t))return!0;return!1}function ne(e,t){let n=[];for(let r=0;r<e.length;r+=1){let i=e[r],a=!1;for(let e=0;e<t.length;e+=1)if(N(t[e],i)){a=!0;break}a||n.push(i)}n.length+t.length>32&&(n=[]);for(let e=0;e<t.length;e+=1){let r=t[e];k(r)||(n=re(n,r))}return n}function re(e,t){let n=t,r=e.slice();for(let e=!0;e;){e=!1;let t=0;for(let i=0;i<r.length;i+=1){let a=r[i],o=ie(n,a);o?(n=o,e=!0):(r[t]=a,t+=1)}r.length=t}return r.push(n),r}function ie(e,t){return e[1]===t[1]&&e[3]===t[3]&&(e[2]===t[0]||t[2]===e[0])?[Math.min(e[0],t[0]),e[1],Math.max(e[2],t[2]),e[3]]:e[0]===t[0]&&e[2]===t[2]&&(e[3]===t[1]||t[3]===e[1])?[e[0],Math.min(e[1],t[1]),e[2],Math.max(e[3],t[3])]:null}let z,B;function ae(e){if(\`dots\`in e){let{width:t,height:n}=e;(!z||z.width!==t||z.height!==n)&&(z=new OffscreenCanvas(t,n));let r=z.getContext(\`2d\`);if(!r)throw Error(\`Cannot draw the glass sky\`);return D(r,e),z.transferToImageBitmap()}try{let{displayWidth:t,displayHeight:n}=e;(!B||B.width!==t||B.height!==n)&&(B=new OffscreenCanvas(t,n));let r=B.getContext(\`2d\`);if(!r)throw Error(\`Cannot draw the glass video frame\`);return r.globalCompositeOperation=\`copy\`,r.drawImage(e,0,0,t,n),B.transferToImageBitmap()}finally{e.close()}}var oe=class{constructor(){this.items=new Map,this.clips=new Map,this.scrollers=new Map,this.backdrop=[0,0,0,0],this.clipVersion=0,this.pageVersion=0,this.damage=[],this.damageFloor=0,this.ownerVersions=new Map,this.anchors=new Map,this.waitingAnchor=new Set,this.spans=null,this.bitmapOwners=new Map,this.instancesStale=!0,this.builtGeneration=-1,this.instanceBacking=new Float32Array,this.instanceData=new Float32Array,this.groups=new Map,this.itemSlots=new Map,this.dirtyStart=1/0,this.dirtyEnd=0,this.slots=new Map,this.clipIndex=new Map,this.clipTable=new Float32Array,this.clipsStale=!0,this.scrollerIndex=new Map,this.scrollerIds=[],this.scrollerParent=[],this.scrollerDepth=[],this.scrollersStale=!0,this.ownOffsets=new Float32Array,this.resolved=new Uint8Array,this.offsets=new Float32Array,this.baseScroller=new Map,this.innerScrollers=new Map,this.pageGroups=[],this.pageGroupsAt=-1,this.movers={scrollers:[],flat:[]},this.nearBuf=[0,0,0,0],this.allBuf=[0,0,0,0],this.compareScroller=(e,t)=>(this.scrollerIds[e]??0)-(this.scrollerIds[t]??0)}apply(e,t){if(e.reset){for(let e of this.ownerVersions.keys())this.bump(e);for(let e of this.items.values())this.bump(e.owner);this.items.clear(),this.clips.clear(),this.scrollers.clear(),this.anchors.clear(),this.waitingAnchor.clear()}for(let t of e.remove){let e=this.items.get(t);e&&(this.bump(e.owner,e),this.items.delete(t),this.anchors.delete(t),this.waitingAnchor.delete(t))}let n=!this.instancesStale&&!e.reset&&e.remove.length===0&&e.clips.length===0&&e.scrollers.length===0&&e.releaseBitmaps.length===0&&this.builtGeneration===t.generation;for(let t of e.upsert){let e=this.items.get(t.key),r=e?ue(e,t):null;if(r)for(let e of r)this.bump(t.owner,t,e);else e&&this.bump(e.owner,e),this.bump(t.owner,t);this.items.set(t.key,t),this.anchors.delete(t.key),t.owner===0?n&&!this.scrollerIndex.has(t.scroller)&&(n=!1):(this.waitingAnchor.add(t.key),n=!1)}if(e.clips.length||e.scrollers.length||e.reset){let t=new Set;for(let n of e.clips){let e=this.clips.get(n.id);(!e||!ye(e,n))&&t.add(n.id),this.clips.set(n.id,n)}for(let t of e.scrollers)this.scrollers.set(t.id,t);this.clipsStale=!0,this.scrollersStale=!0,this.clipVersion+=1,e.reset||e.scrollers.length?this.bumpAll():t.size&&this.bumpClipped(t)}let[r,i,a,o]=e.backdrop,[s,c,l,u]=this.backdrop;(r!==s||i!==c||a!==l||o!==u)&&(this.backdrop=e.backdrop,this.bump(0,null));for(let n of e.releaseBitmaps)t.release(n);for(let n of e.bitmaps){let e=n.image instanceof ImageBitmap?n.image:ae(n.image);t.put(n.id,e,n.snapshot);let r=this.bitmapOwners.get(n.id);if(r){for(let e of r)e!==0&&this.bump(e);if(r.has(0))for(let e of this.items.values())e.owner===0&&e.kind===\`bitmap\`&&e.bitmap===n.id&&this.bump(0,e)}}if(n&&e.upsert.length>0&&this.builtGeneration===t.generation){let n=!0;for(let r of e.upsert)if(!this.patchItemInPlace(r,t)){n=!1;break}n||(this.instancesStale=!0,this.scrollersStale=!0)}else (e.upsert.length||e.remove.length||e.reset||e.clips.length||e.scrollers.length)&&(this.instancesStale=!0,(e.upsert.length||e.reset)&&(this.scrollersStale=!0))}reset(){this.items.clear(),this.clips.clear(),this.scrollers.clear(),this.backdrop=[0,0,0,0],this.clipVersion+=1,this.pageVersion=0,this.damage=[],this.damageFloor=0,this.ownerVersions.clear(),this.anchors.clear(),this.waitingAnchor.clear(),this.bitmapOwners=new Map,this.instancesStale=!0,this.builtGeneration=-1,this.instanceData=this.instanceBacking.subarray(0,0),this.groups=new Map,this.itemSlots=new Map,this.dirtyStart=1/0,this.dirtyEnd=0,this.slots=new Map,this.clipIndex=new Map,this.clipTable=new Float32Array,this.clipsStale=!0,this.scrollerIndex=new Map,this.scrollerIds=[],this.scrollerParent=[],this.scrollerDepth=[],this.scrollersStale=!0,this.baseScroller=new Map,this.innerScrollers=new Map,this.pageGroups=[],this.pageGroupsAt=-1}patchItemInPlace(e,t){let n=this.itemSlots.get(e.key);if(!n||n.owner!==e.owner||n.order!==e.order||n.kind!==e.kind)return!1;let r=this.instanceData;if(e.kind===\`bitmap\`){let i=t.get(e.bitmap);if(!i||i.page!==n.page||n.count!==1)return!1;let a=this.bitmapOwners.get(e.bitmap);a||this.bitmapOwners.set(e.bitmap,a=new Set),a.add(e.owner),this.writeBitmap(r,n.start,e,i)}else{let t=0;for(let n=e.shadows.length-1;n>=0;--n){let r=e.shadows[n];r&&r.color[3]>0&&(t+=1)}let i=e.border,a=(i[0]>0||i[1]>0||i[2]>0||i[3]>0)&&e.borderColor[3]>0,o=e.fill[3]>0||a;if(o&&(t+=1),t!==n.count)return!1;let s=n.start;for(let t=e.shadows.length-1;t>=0;--t){let n=e.shadows[t];!n||n.color[3]<=0||(this.writeShadow(r,s,e,t),s+=1)}o&&this.writeBox(r,s,e)}return n.start<this.dirtyStart&&(this.dirtyStart=n.start),n.start+n.count>this.dirtyEnd&&(this.dirtyEnd=n.start+n.count),!0}invalidate(){this.instancesStale=!0}ownerVersion(e){return e===0?this.pageVersion:this.ownerVersions.get(e)??0}assignAnchors(e,t){if(!this.waitingAnchor.size)return;let n=new Map;for(let t of e)n.set(t.id,t);for(let e of this.waitingAnchor){let r=this.items.get(e);if(!r){this.waitingAnchor.delete(e);continue}let i=n.get(r.owner);if(!i)continue;let a=this.ownerBaseScroller(r.owner),o=t[a*4]??0,s=t[a*4+1]??0;this.anchors.set(e,[i.screen.x-o,i.screen.y-s,...ge(i)]),this.waitingAnchor.delete(e),this.instancesStale=!0,this.bump(r.owner)}}instances(e){if(!this.instancesStale&&this.builtGeneration===e.generation){let e=this.dirtyEnd>this.dirtyStart?this.dirtyStart:0,t=this.dirtyEnd>this.dirtyStart?this.dirtyEnd:0;return this.dirtyStart=1/0,this.dirtyEnd=0,{data:this.instanceData,groups:this.groups,rebuilt:!1,dirtyStart:e,dirtyEnd:t}}return this.ensureTables(),this.build(e),this.instancesStale=!1,this.builtGeneration=e.generation,this.dirtyStart=1/0,this.dirtyEnd=0,{data:this.instanceData,groups:this.groups,rebuilt:!0,dirtyStart:0,dirtyEnd:0}}clipData(){return this.ensureTables(),{data:this.clipTable,count:this.clipIndex.size}}within(e,t,n=-1){this.ensureTables();let r=e.slice(),i=this.scrollerIndex.get(t);if(i===void 0)return r;let a=this.scrollerIndex.get(n)??-1,o=this.scrollerParent.length;for(let e=0;e<o;e+=1)for(let t=e,n=0;t>=0&&n<64&&t!==a;n+=1){if(t===i){r[e*4+2]=1;break}let n=this.scrollerParent[t]??-1;if(n===t)break;t=n}return r}scrollOffsets(e){this.ensureTables();let t=this.scrollerParent.length;this.offsets.length===t*4?(this.ownOffsets.fill(0),this.resolved.fill(0)):(this.ownOffsets=new Float32Array(t*2),this.resolved=new Uint8Array(t),this.offsets=new Float32Array(t*4));let n=this.ownOffsets,r=this.offsets;for(let t=0;t+2<e.length;t+=3){let r=this.scrollerIndex.get(e[t]??-1);r!==void 0&&(n[r*2]=-(e[t+1]??0),n[r*2+1]=-(e[t+2]??0))}for(let e=0;e<t;e+=1)this.resolveScroller(e,0);return r}resolveScroller(e,t){let n=this.resolved;if(n[e])return;let r=this.scrollerParent[e]??-1,i=0,a=0,o=this.offsets;r>=0&&r!==e&&t<64&&(this.resolveScroller(r,t+1),i=o[r*4]??0,a=o[r*4+1]??0);let s=this.ownOffsets;o[e*4]=(s[e*2]??0)+i,o[e*4+1]=(s[e*2+1]??0)+a,n[e]=1}ownerSpan(e){if(this.ownerScrollers(e).length)return null;if(!this.spans){let e=this.spans=new Map;for(let t of this.items.values()){if(t.owner===0)continue;let n=e.get(t.owner);if(n===null)continue;let r=this.anchors.get(t.key);if(!r){e.set(t.owner,null);continue}let[i,a,o,s]=r,[c,l,u,d]=le(t);e.set(t.owner,A(n??O,[(c-i)/o,(l-a)/s,(u-i)/o,(d-a)/s]))}}let t=this.spans.get(e);return t===void 0?O:t}ownerBaseScroller(e){return this.ensureTables(),this.baseScroller.get(e)??0}ownerScrollers(e){return this.ensureTables(),this.innerScrollers.get(e)??se}scrollerId(e){return this.scrollerIds[e]??0}pageMovers(e,t,n){let{scrollers:r,flat:i}=this.movers;if(r.length=0,i.length=0,k(e))return this.movers;this.ensureTables(),this.pageGroupsAt!==this.pageVersion&&this.buildPageGroups();let a=this.nearBuf;a[0]=e[0]-32,a[1]=e[1]-32,a[2]=e[2]+32,a[3]=e[3]+32;let o=this.allBuf,s=Math.max(e[0]-2,t[0]),c=Math.max(e[1]-2,t[1]),l=Math.min(e[2]+2,t[2]),u=Math.min(e[3]+2,t[3]);l>s&&u>c?(o[0]=s,o[1]=c,o[2]=l,o[3]=u):(o[0]=0,o[1]=0,o[2]=0,o[3]=0);let d=this.pageGroups;for(let e=0;e<d.length;e+=1){let t=d[e];if(!me(t.bounds,n,t.scroller,a))continue;let s=t.clips,c=!0;for(let e=0;e<s.length;e+=1){let t=s[e];if(!me(t.rect,n,t.scroller,a)){c=!1;break}}if(!c)continue;let l=!0;for(let e=0;e<s.length;e+=1){let t=s[e];if(!he(t.even,n,t.scroller,o)){l=!1;break}}let u=i.length,f=!1,p=t.items;for(let e=0;e<p.length;e+=1){let r=p[e];if(me(r.box,n,t.scroller,a)){if(!l||!he(r.even,n,t.scroller,o)){f=!0;break}i.push(r.key)}}if(!f)continue;i.length=u;let m=t.scrollers;for(let e=0;e<m.length;e+=1){let t=m[e];r.includes(t)||r.push(t)}}return r.length>1&&r.sort(this.compareScroller),i.length>1&&i.sort(ce),this.movers}ownerSlots(){return this.slots}bump(e,t=null,n=null){if(e!==0){this.spans=null,this.ownerVersions.set(e,(this.ownerVersions.get(e)??0)+1);return}this.pageVersion+=1;let r=t?.scroller??0,i=0,a=0,o=0,s=0;if(t&&([i,a,o,s]=n??le(t)),this.damage.push({version:this.pageVersion,scroller:r,scrollerIdx:this.scrollerIndex.get(r)??0,global:!t,x0:i,y0:a,x1:o,y1:s}),this.damage.length>256){let e=this.damage.splice(0,256/2);this.damageFloor=e[e.length-1]?.version??this.damageFloor}}pageStamp(e,t){if(!this.damage.length)return this.damageFloor;let n=!k(e),r=e[0]-32,i=e[1]-32,a=e[2]+32,o=e[3]+32;for(let e=this.damage.length-1;e>=0;--e){let s=this.damage[e];if(!s||s.version<=this.damageFloor)break;if(s.global)return s.version;if(!n)continue;let c=s.scrollerIdx,l=t[c*4]??0,u=t[c*4+1]??0,d=s.x0+l,f=s.y0+u,p=s.x1+l,m=s.y1+u;if(p>d&&m>f&&d<a&&r<p&&f<o&&i<m)return s.version}return this.damageFloor}bumpClipped(e){let t=new Map,n=r=>{if(r===0)return!1;let i=t.get(r);if(i!==void 0)return i;t.set(r,!1);let a=this.clips.get(r),o=e.has(r)||a!==void 0&&n(a.parent);return t.set(r,o),o};for(let e of this.items.values())n(e.clip)&&this.bump(e.owner,e)}bumpAll(){this.bump(0,null);for(let e of this.ownerVersions.keys())this.bump(e);for(let e of this.items.values())e.owner!==0&&!this.ownerVersions.has(e.owner)&&this.bump(e.owner)}ensureTables(){this.scrollersStale&&this.buildScrollers(),this.clipsStale&&this.buildClips()}buildScrollers(){this.scrollersStale=!1,this.clipsStale=!0,this.pageGroupsAt=-1;let e=new Map([[0,0]]),t=[-1],n=(n,r)=>{e.has(n)||(e.set(n,t.length),t.push(r))};for(let e of this.scrollers.values())e.id!==0&&n(e.id,e.parent);for(let e of this.items.values())n(e.scroller,0);for(let e of this.clips.values())n(e.scroller,0);this.scrollerIndex=e,this.scrollerIds=[...e.keys()];for(let t of this.damage)t.scrollerIdx=e.get(t.scroller)??0;this.scrollerParent=t.map((t,n)=>n===0?-1:e.get(t)??0),this.scrollerDepth=this.scrollerParent.map((e,t)=>{let n=0;for(let e=t;e>0&&n<64;n+=1)e=this.scrollerParent[e]??0;return n});let r=new Map;for(let t of this.items.values()){if(t.owner===0)continue;let n=e.get(t.scroller)??0,i=r.get(t.owner);(i===void 0||(this.scrollerDepth[n]??0)<(this.scrollerDepth[i]??0))&&r.set(t.owner,n)}this.baseScroller=r;let i=new Map;for(let t of this.items.values()){if(t.owner===0)continue;let n=i.get(t.owner);n||i.set(t.owner,n=new Set),n.add(e.get(t.scroller)??0);for(let r of this.clipsAround(t.clip))n.add(e.get(r.scroller)??0)}let a=new Map;for(let[e,t]of i)t.delete(r.get(e)??0),t.size&&a.set(e,[...t]);this.innerScrollers=a}clipsAround(e){let t=[];for(let n=e;n!==0&&t.length<64;){let e=this.clips.get(n);if(!e||(t.push(e),e.parent===n))break;n=e.parent}return t}buildPageGroups(){this.pageGroupsAt=this.pageVersion;let e=this.scrollerIndex,t=new Map,n=[];for(let r of this.items.values()){if(r.owner!==0)continue;let i=t.get(r.scroller);i||t.set(r.scroller,i=new Map);let a=i.get(r.clip),o=le(r);if(a)a.bounds=A(a.bounds,o);else{let t=e.get(r.scroller)??0,s=this.clipsAround(r.clip).map(({rect:t,radii:n,scroller:r})=>({scroller:e.get(r)??0,rect:F(t.x,t.y,t.width,t.height),even:pe(t,Math.max(...n))}));a={scroller:t,clips:s,scrollers:[...new Set([t,...s.map(e=>e.scroller)])],bounds:o,items:[]},i.set(r.clip,a),n.push(a)}a.items.push({key:r.key,box:o,even:fe(r)})}this.pageGroups=n}buildClips(){this.clipsStale=!1;let e=new Map;for(let t of this.clips.values())t.id!==0&&e.set(t.id,e.size);let t=new Float32Array(Math.max(1,e.size)*12);for(let n of this.clips.values()){let r=e.get(n.id);if(r===void 0)continue;let i=r*12;t[i]=n.rect.x,t[i+1]=n.rect.y,t[i+2]=n.rect.width,t[i+3]=n.rect.height,_e(t,i+4,n.radii),t[i+8]=this.scrollerIndex.get(n.scroller)??0,t[i+9]=n.parent===n.id?-1:e.get(n.parent)??-1}this.clipIndex=e,this.clipTable=t}build(e){let t=new Map;for(let e of this.items.values()){let n=t.get(e.owner);n||t.set(e.owner,n=[]),n.push(e)}let n=0;for(let e of t.values()){e.sort((e,t)=>e.order-t.order);for(let t of e)n+=t.kind===\`box\`?1+t.shadows.length:1}let r=n*32;this.instanceBacking.length<r&&(this.instanceBacking=new Float32Array(Math.max(r,this.instanceBacking.length*2)));let i=this.instanceBacking;i.fill(0,0,r),this.slots=new Map([[0,0]]);for(let e of t.keys())this.slots.has(e)||this.slots.set(e,this.slots.size);let a=new Map,o=new Map,s=new Map,c=0;for(let[n,r]of t){let t=[],l=c,u=-1,d=c;for(let a of r){if(a.kind===\`bitmap\`){let r=o.get(a.bitmap);r||o.set(a.bitmap,r=new Set),r.add(n);let d=e.get(a.bitmap);if(!d)continue;let f=d.page-d.page%4;u!==-1&&u!==f&&(t.push({start:l,count:c-l,page:u}),l=c),u=f,s.set(a.key,{start:c,count:1,owner:n,order:a.order,kind:\`bitmap\`,page:d.page}),this.writeBitmap(i,c,a,d),c+=1;continue}let r=c;for(let e=a.shadows.length-1;e>=0;--e){let t=a.shadows[e];!t||t.color[3]<=0||(this.writeShadow(i,c,a,e),c+=1)}let d=a.border,f=(d[0]>0||d[1]>0||d[2]>0||d[3]>0)&&a.borderColor[3]>0;(a.fill[3]>0||f)&&(this.writeBox(i,c,a),c+=1),s.set(a.key,{start:r,count:c-r,owner:n,order:a.order,kind:\`box\`,page:-1})}c>l&&t.push({start:l,count:c-l,page:u}),a.set(n,{owner:n,runs:t,count:c-d})}this.instanceData=i.subarray(0,c*32),this.groups=a,this.bitmapOwners=o,this.itemSlots=s}writeCommon(e,t,n,r){let i=t*32;e[i]=n.rect.x,e[i+1]=n.rect.y,e[i+2]=n.rect.width,e[i+3]=n.rect.height,_e(e,i+4,n.radii),e[i+20]=r,e[i+21]=n.clip===0?-1:this.clipIndex.get(n.clip)??-1,e[i+22]=this.scrollerIndex.get(n.scroller)??0,e[i+23]=n.opacity;let a=this.anchors.get(n.key);return n.owner!==0&&a?_e(e,i+24,a):(e[i+24]=0,e[i+25]=0,e[i+26]=1,e[i+27]=1),e[i+28]=n.owner!==0&&a?this.slots.get(n.owner)??0:0,i}writeBox(e,t,n){let r=this.writeCommon(e,t,n,0);ve(e,r+8,n.fill),_e(e,r+12,n.border),ve(e,r+16,n.borderColor)}writeShadow(e,t,n,r){let i=n.shadows[r];if(!i)return;let a=this.writeCommon(e,t,n,2);e[a+8]=0,e[a+9]=0,e[a+10]=0,e[a+11]=0,e[a+12]=i.blur/2,e[a+13]=i.spread,e[a+14]=i.x,e[a+15]=i.y,ve(e,a+16,i.color)}writeBitmap(e,t,n,{x:r,y:i,pageWidth:a,pageHeight:o,page:s}){let c=this.writeCommon(e,t,n,1),l=n.source;e[c+8]=(r+l.x)/a,e[c+9]=(i+l.y)/o,e[c+10]=(r+l.x+l.width)/a,e[c+11]=(i+l.y+l.height)/o,e[c+12]=1/a,e[c+13]=1/o,e[c+14]=s%4,e[c+15]=0,e[c+16]=0,e[c+17]=0,e[c+18]=0,e[c+19]=0}};let se=[];function ce(e,t){return e-t}function le(e){let{x:t,y:n,width:r,height:i}=e.rect,a=0;if(e.kind===\`box\`)for(let t of e.shadows)a=Math.max(a,Math.max(Math.abs(t.x),Math.abs(t.y))+t.blur+Math.max(0,t.spread));return[t-a,n-a,t+r+a,n+i+a]}function ue(e,t){if(e.kind!==\`box\`||t.kind!==\`box\`||t.owner!==0)return null;let n=e.rect,r=t.rect;if(n.x!==r.x||n.y!==r.y||e.owner!==t.owner||e.order!==t.order||e.scroller!==t.scroller||e.clip!==t.clip||e.opacity!==t.opacity||e.fill.some((e,n)=>e!==t.fill[n])||!de(e)||!de(t))return null;let i=Math.max(n.width,r.width),a=Math.max(n.height,r.height),o=[];return n.width!==r.width&&o.push([r.x+Math.min(n.width,r.width),r.y,r.x+i,r.y+a]),n.height!==r.height&&o.push([r.x,r.y+Math.min(n.height,r.height),r.x+i,r.y+a]),o}function de(e){return e.shadows.length===0&&e.radii.every(e=>e===0)&&e.border.every(e=>e===0)}function fe(e){return e.kind===\`box\`?pe(e.rect,Math.max(...e.radii)+Math.max(...e.border)):O}function pe(e,t){return[e.x+t,e.y+t,e.x+e.width-t,e.y+e.height-t]}function me(e,t,n,r){let i=t[n*4]??0,a=t[n*4+1]??0;return e[0]+i<r[2]&&r[0]<e[2]+i&&e[1]+a<r[3]&&r[1]<e[3]+a}function he(e,t,n,r){let i=t[n*4]??0,a=t[n*4+1]??0;return e[0]+i<=r[0]&&e[1]+a<=r[1]&&e[2]+i>=r[2]&&e[3]+a>=r[3]}function ge(e){let t=e.size.width>0?e.screen.width/e.size.width:1,n=e.size.height>0?e.screen.height/e.size.height:1;return[t||1,n||1]}function _e(e,t,n){e[t]=n[0]??0,e[t+1]=n[1]??0,e[t+2]=n[2]??0,e[t+3]=n[3]??0}function ve(e,t,n){let r=n[3];e[t]=n[0]*r,e[t+1]=n[1]*r,e[t+2]=n[2]*r,e[t+3]=r}function ye(e,t){return e.parent===t.parent&&e.scroller===t.scroller&&e.rect.x===t.rect.x&&e.rect.y===t.rect.y&&e.rect.width===t.rect.width&&e.rect.height===t.rect.height&&e.radii.every((e,n)=>e===t.radii[n])}var be=\`#version 300 es
// Frost, steps 2 and 3: one axis of a separable Gaussian over the cells, pairing adjacent taps
// via hardware linear filtering with pre-normalized weights so each fetch evaluates two taps.
precision highp float;
precision highp int;

uniform sampler2D uSource;
uniform vec2 uInvSize;
uniform vec2 uStep;
uniform float uCenterWeight;
uniform int uPairs;
// (offset in texels, normalized combined weight) for up to 8 tap pairs (16 discrete taps)
uniform vec2 uKernel[8];

out vec4 outColor;

void main() {
  vec2 uv = gl_FragCoord.xy * uInvSize;
  vec3 sum = textureLod(uSource, uv, 0.0).rgb * uCenterWeight;
  for (int i = 0; i < 8; i += 1) {
    if (i >= uPairs) break;
    vec2 delta = uStep * uKernel[i].x;
    sum += (textureLod(uSource, uv + delta, 0.0).rgb + textureLod(uSource, uv - delta, 0.0).rgb) * uKernel[i].y;
  }
  outColor = vec4(sum, 1.0);
}
\`,xe=\`#version 300 es
// Frost, step 1: average the backdrop over one cell (a few CSS px) per texel. Colors are
// averaged as color^gamma: above 1 the average leans to the lighter detail (light glass), below
// 1 to the darker (dark glass), which keeps the frost from looking muddy.
precision highp float;
precision highp int;

uniform sampler2D uSource;
uniform vec2 uSourceSize;
// source texels per cell
uniform float uCell;
// samples per axis
uniform int uTaps;
uniform float uGamma;

out vec4 outColor;

vec3 sampleAt(vec2 uv, vec3 gamma) {
  vec3 texel = textureLod(uSource, uv, 0.0).rgb;
  return pow(max(texel, vec3(0.0)), gamma);
}

void main() {
  vec2 invSource = 1.0 / uSourceSize;
  float fTaps = float(uTaps);
  vec2 stepUv = (uCell / fTaps) * invSource;
  vec2 startUv = (gl_FragCoord.xy - 0.5) * uCell * invSource + 0.5 * stepUv;
  vec3 gamma = vec3(uGamma);
  vec3 sum = vec3(0.0);
  // Static bounds let the compiler unroll the grid without local coordinate arrays.
  // Keep the samples in row-major order and the macro on one line for minification.
#define GRID(N) for (int y = 0; y < N; y += 1) for (int x = 0; x < N; x += 1) sum += sampleAt(startUv + vec2(float(x), float(y)) * stepUv, gamma)
  if (uTaps == 1) { sum = sampleAt(startUv, gamma); }
  else if (uTaps == 2) { GRID(2); }
  else if (uTaps == 3) { GRID(3); }
  else if (uTaps == 4) { GRID(4); }
  else if (uTaps == 5) { GRID(5); }
  else if (uTaps == 6) { GRID(6); }
  else if (uTaps == 7) { GRID(7); }
  else { GRID(8); }
#undef GRID
  // Glass reads only the frost's color, so its alpha stays opaque.
  outColor = vec4(sum * (1.0 / (fTaps * fTaps)), 1.0);
}
\`,Se=\`#version 300 es
// One triangle covering the viewport; passes restrict themselves with the scissor.
void main() {
  vec2 corner = vec2(float((gl_VertexID & 1) * 4 - 1), float((gl_VertexID >> 1) * 4 - 1));
  gl_Position = vec4(corner, 0.0, 1.0);
}
\`;function Ce(e){let t=Math.min(4,Math.max(1,e/2.5));return Math.max(t,2.5*e/16)}function we(e){return Math.min(16,Math.ceil(2.5*e/Ce(e)))}function Te(e){if(e<=0)return 0;let t=Ce(e);return(we(e)+2)*t+2}let Ee=[\`uSource\`,\`uSourceSize\`,\`uCell\`,\`uTaps\`,\`uGamma\`],De=[\`uSource\`,\`uInvSize\`,\`uStep\`,\`uCenterWeight\`,\`uPairs\`,\`uKernel\`];var Oe=class e{static begin(e){return{down:s(e,\`frost downsample\`,Se,xe),blur:s(e,\`frost blur\`,Se,be)}}constructor(e,t){this.gl=e,this.down=null,this.blur=null,this.uDown=null,this.uBlur=null,this.entries=new Map,this.scratch=new Map,this.frame=0,this.blurSigma=NaN,this.blurTaps=-1,this.pending=t??null}ensurePrograms(){if(this.down&&this.blur&&this.uDown&&this.uBlur)return{down:this.down,blur:this.blur,uDown:this.uDown,uBlur:this.uBlur};let t=this.gl,n=this.pending??e.begin(t);this.pending=null;let i=c(t,n.down),a=c(t,n.blur),o=p(t,i,Ee),s=p(t,a,De);return r(t).use(i),t.uniform1i(o.uSource,0),r(t).use(a),t.uniform1i(s.uSource,0),this.down=i,this.blur=a,this.uDown=o,this.uBlur=s,{down:i,blur:a,uDown:o,uBlur:s}}beginFrame(){this.frame+=1}ensure(e,t,n,r,i,a){let o=this.gl,s=Ce(n),c=Math.max(1,Math.ceil(a.width/s)),l=Math.max(1,Math.ceil(a.height/s)),u=\`\${e}|\${n}|\${r}\`,d=this.entries.get(u);d&&(d.width!==c||d.height!==l)&&(this.free(u,d),d=void 0);let f=d!==void 0&&d.signature!==t.signature;if(!d){let e=m(o,c,l),t=n/s,i=we(n);d={cell:s,sigma:t,taps:i,linear:Ae(t,i),gamma:r,width:c,height:l,blurred:e,frost:{texture:e.texture,uvScale:[1/(s*c),1/(s*l)],gamma:r},signature:\`\`,valid:[],usedAt:this.frame},this.entries.set(u,d)}d.usedAt=this.frame,f&&(d.valid=[]),d.signature=t.signature;let p=d.valid.length===0,h=[];for(let e of i){if(k(e))continue;let n=Me(e,s,d);if(k(n))continue;let r=j(P(n,1),[0,0,c,l]);if(!Ne(d.valid,r).length)continue;let i=j(f?r:Me(P(e,64),s,d),je(d,t,e,a));if(k(i))continue;let o=Ne(d.valid,i);d.valid.length+o.length>12&&(d.valid=[],p=!0,o=[i]);for(let e of o)h.push(e),d.valid=re(d.valid,e)}return h.length&&this.compute(d,t,h,a,p),d.frost}sweep(){for(let[e,t]of this.entries)this.frame-t.usedAt>120&&this.free(e,t)}reset(){for(let[e,t]of this.entries)this.free(e,t);this.frame=0,this.blurSigma=NaN,this.blurTaps=-1}dispose(){for(let[e,t]of this.entries)this.free(e,t);this.down&&this.gl.deleteProgram(this.down),this.blur&&this.gl.deleteProgram(this.blur),this.pending&&=(d(this.gl,this.pending.down),d(this.gl,this.pending.blur),null),this.down=null,this.blur=null,this.uDown=null,this.uBlur=null}compute(e,t,n,i,a){let o=this.gl,{down:s,blur:c,uDown:l,uBlur:u}=this.ensurePrograms(),d=this.scratchFor(e.width,e.height),f=e.cell,p=[0,0,e.width,e.height],m=Fe(n,e.taps,e.taps,p),h=Fe(n,0,e.taps,p),g=r(o);g.blend(!1),g.viewport(0,0,e.width,e.height),g.use(s),g.framebuffer(d.down.framebuffer),_(o),g.texture(0,t.target.texture),g.uniform2f(l.uSourceSize,t.target.width,t.target.height);let v=f*t.target.width/i.width;g.uniform1f(l.uCell,v),g.uniform1i(l.uTaps,Math.min(8,Math.max(1,Math.ceil(v/2)))),g.uniform1f(l.uGamma,e.gamma),Ie(o,m);let y=1/e.width,b=1/e.height,{center:x,pairs:S,kernel:C}=e.linear;g.use(c),g.uniform2f(u.uInvSize,y,b),g.uniform1f(u.uCenterWeight,x),g.uniform1i(u.uPairs,S),(this.blurSigma!==e.sigma||this.blurTaps!==e.taps)&&(o.uniform2fv(u.uKernel,C,0,S*2),this.blurSigma=e.sigma,this.blurTaps=e.taps),g.framebuffer(d.across.framebuffer),_(o),g.texture(0,d.down.texture),g.uniform2f(u.uStep,y,0),Ie(o,h),g.framebuffer(e.blurred.framebuffer),a&&_(o),g.texture(0,d.across.texture),g.uniform2f(u.uStep,0,b),Ie(o,n)}scratchFor(e,t){let n=\`\${e}x\${t}\`,r=this.scratch.get(n);return r||(r={down:m(this.gl,e,t),across:m(this.gl,e,t)},this.scratch.set(n,r)),r}free(e,t){h(this.gl,t.blurred),this.entries.delete(e);for(let e of this.entries.values())if(e.width===t.width&&e.height===t.height)return;let n=\`\${t.width}x\${t.height}\`,r=this.scratch.get(n);r&&(h(this.gl,r.down),h(this.gl,r.across),this.scratch.delete(n))}};function ke(e){let t=new Float32Array(16),n=Math.fround(Math.max(e,.01)),r=Math.fround(n*n);for(let e=1;e<=16;e+=1){let n=Math.fround(Math.fround(-.5*e*e)/r);t[e-1]=Math.exp(n)}return t}function Ae(e,t){let n=ke(e),r=Math.min(16,Math.max(0,t)),i=1;for(let e=1;e<=r;e+=1)i+=2*(n[e-1]??0);let a=1/i,o=new Float32Array(16),s=0;for(let e=1;e<=r;e+=2){let t=(n[e-1]??0)*a;if(e+1<=r){let r=(n[e]??0)*a,i=t+r;o[s*2]=i>0?(e*t+(e+1)*r)/i:e,o[s*2+1]=i}else o[s*2]=e,o[s*2+1]=t;s+=1}return{center:a,pairs:s,kernel:o}}function je(e,t,n,r){let i=e.cell,a=e.taps,o=Me(n,i,e),s=j([(o[0]-a)*i,(o[1]-a)*i,(o[2]+a)*i,(o[3]+a)*i],[0,0,r.width,r.height]),c=te(t.valid,s);return k(c)?[0,0,0,0]:[c[0]>0?Math.ceil(c[0]/i)+a:0,c[1]>0?Math.ceil(c[1]/i)+a:0,c[2]<r.width?Math.floor(c[2]/i)-a:e.width,c[3]<r.height?Math.floor(c[3]/i)-a:e.height]}function Me(e,t,n){return j([Math.floor(e[0]/t),Math.floor(e[1]/t),Math.ceil(e[2]/t),Math.ceil(e[3]/t)],[0,0,n.width,n.height])}function Ne(e,t){let n=[t];for(let t of e){if(!n.length)break;let e=[];for(let r of n)Pe(r,t,e);n=e}return n}function Pe(e,t,n){if(!M(e,t)){n.push(e);return}let[r,i,a,o]=e,s=Math.max(i,t[1]),c=Math.min(o,t[3]);t[1]>i&&n.push([r,i,a,t[1]]),t[3]<o&&n.push([r,t[3],a,o]),t[0]>r&&n.push([r,s,t[0],c]),t[2]<a&&n.push([t[2],s,a,c])}function Fe(e,t,n,r){let i=[];for(let[a,o,s,c]of e){let e=j([a-t,o-n,s+t,c+n],r);if(!i.length||i.length>=12)i.push(e);else for(let t of Ne(i,e))i=re(i,t)}return i}function Ie(e,t){for(let[n,i,a,o]of t)r(e).scissor(n,i,a-n,o-i),e.drawArrays(e.TRIANGLES,0,3)}var Le=\`// Continuous corners: a squircle at smoothing 0.8125. A corner of radius r keeps a circular arc around its middle
// and eases into each edge over a transition that reaches (1 + s) r from the corner along that
// edge. A side that is too short for its full reach gives up smoothing on that side only, so a
// capsule's ends stay a half circle while its long sides still ease in (its shoulders).
//
// The curve is drawn in polar form around the arc's centre C (r in from both edges): rho = r on
// the arc, and over a transition a cubic Hermite from the arc to the edge's tangent line, plus
// two terms fitted to the Bezier transition (within 0.03% of r for any smoothing up to 0.8125).
const float SQUIRCLE = 0.8125;
const float HALF_PI = 1.5707963;
// The transition's terms below at s = SQUIRCLE, the smoothing of nearly every corner.
const float SQUIRCLE_PA = 0.932660263;
const float SQUIRCLE_INV_SPAN = 0.757316094;
const float SQUIRCLE_ROOT = 1.28847051;
const float SQUIRCLE_M1 = 1.38235843;
const float SQUIRCLE_K1 = -0.0616609565;
const float SQUIRCLE_K2 = 0.5811269;
// Strictly greater than tan(HALF_PI - SQUIRCLE_PA) = 0.74203121: inside this wedge both
// coordinates lie on the circular arc for every smoothing <= SQUIRCLE (psi < pa).
const float SQUIRCLE_ARC_SLOPE = 0.7421;

// A transition of smoothing s, at polar angle psi from the edge's own axis: rho / r and its
// derivative with psi. psi runs from the arc's end (pi/2 - pi/4 s) to the edge (pi/2 + atan s).
vec2 transition(float s, float psi) {
  bool squircle = abs(s - SQUIRCLE) < 1e-6;
  float pa = squircle ? SQUIRCLE_PA : HALF_PI - 0.7853982 * s;
  vec2 result = vec2(1.0, 0.0);
  if (s >= 1e-3 && psi > pa) {
    float invSpan, root, m1, k1, k2;
    if (squircle) {
      invSpan = SQUIRCLE_INV_SPAN;
      root = SQUIRCLE_ROOT;
      m1 = SQUIRCLE_M1;
      k1 = SQUIRCLE_K1;
      k2 = SQUIRCLE_K2;
    } else {
      float span = HALF_PI + atan(s) - pa;
      invSpan = 1.0 / span;
      root = sqrt(1.0 + s * s);
      m1 = s * root * span;
      float s2 = s * s;
      k1 = s2 * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
      k2 = s2 * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
    }
    float u = clamp((psi - pa) * invSpan, 0.0, 1.0);
    float u2 = u * u;
    float v = 1.0 - u;
    float rootMinus1 = root - 1.0;
    float hermite = 1.0 + u2 * ((3.0 - 2.0 * u) * rootMinus1 + (u - 1.0) * m1);
    float dHermite = u * (6.0 * v * rootMinus1 + (3.0 * u - 2.0) * m1);
    float bump = u2 * v * v;
    float dBump = 2.0 * u * v * v - 2.0 * u2 * v;
    float value = hermite + k1 * bump + k2 * bump * u;
    float slope = dHermite + k1 * dBump + k2 * (dBump * u + bump);
    result = vec2(value, slope * invSpan);
  }
  return result;
}

// Where a point lies against a shape: in the frame of the corner that owns it (q: the point
// measured from that corner's arc centre, r in from both edges), with the corner's smoothing
// along each of its edges.
struct Corner {
  vec2 q;
  vec2 side;
  float r;
  float sTop;
  float sSide;
  float edge;
  float span2;
  // Field.r: the radius of the corner on the point's side of the centre
  float quadrant;
};

Corner cornerOf(vec2 p, vec4 box, vec4 radii, vec4 splits, float smoothing) {
  vec2 rel = p - box.xy;
  vec2 h = box.zw;
  // Each corner owns the part of the shape nearest it. Splits are precomputed per shape on the
  // CPU (0 on all sides for equal nonzero radii, proportional otherwise).
  float splitY = rel.x < 0.0 ? splits.x : splits.y;
  bool top = rel.y < splitY;
  float splitX = top ? splits.z : splits.w;
  bool left = rel.x < splitX;
  float r = left ? (top ? radii.x : radii.w) : (top ? radii.y : radii.z);
  float shareY = top ? splitY + h.y : h.y - splitY;
  float shareX = left ? splitX + h.x : h.x - splitX;
  Corner c;
  c.r = min(r, min(shareX, shareY));
  float qr = rel.x < 0.0 ? (rel.y < 0.0 ? radii.x : radii.w) : (rel.y < 0.0 ? radii.y : radii.z);
  c.quadrant = min(qr, min(h.x, h.y));
  float most = SQUIRCLE * clamp(smoothing, 0.0, 1.0);
  // Smoothing along the horizontal edge (it eases into the top or bottom) and the vertical one.
  float invR = c.r > 1e-3 ? 1.0 / c.r : 0.0;
  c.sTop = invR > 0.0 ? clamp(shareX * invR - 1.0, 0.0, most) : 0.0;
  c.sSide = invR > 0.0 ? clamp(shareY * invR - 1.0, 0.0, most) : 0.0;
  // Measured from the owning corner, not mirrored about the middle: a corner's region can
  // reach past the middle when it is the larger of the two on its side.
  c.side = vec2(left ? -1.0 : 1.0, top ? -1.0 : 1.0);
  c.q = rel * c.side - (h - c.r);
  c.edge = max(c.q.x, c.q.y) - c.r;
  c.span2 = dot(c.q, c.q);
  return c;
}

// The corner lies between the rays (1, -sSide) and (-sTop, 1).
bool inCurve(Corner c) {
  return c.r > 1e-3 && c.span2 > 1e-8 && c.q.y >= -c.sSide * c.q.x && c.q.x >= -c.sTop * c.q.y;
}

// Circular on both sides, the curve is the arc itself: rho = r, no slope.
bool circular(Corner c) {
  return c.sTop < 1e-3 && c.sSide < 1e-3;
}

// Inside the middle wedge of the corner quadrant, every smoothing <= SQUIRCLE stays on its
// circular arc (rho = r, slope = 0), skipping atan() and the Hermite transition.
bool onArc(Corner c) {
  return c.q.x > 0.0 && c.q.y > 0.0 && c.q.x >= c.q.y * SQUIRCLE_ARC_SLOPE && c.q.y >= c.q.x * SQUIRCLE_ARC_SLOPE;
}

// The curve in polar form around the arc's centre, at the point: rho and its slope relative to rho.
vec2 curveAt(Corner c) {
  float phi = atan(c.q.y, c.q.x);
  // The top's transition is measured from the x axis, the side's (mirrored) from the y axis.
  bool useTop = phi > 0.7853982;
  vec2 shape = transition(useTop ? c.sTop : c.sSide, useTop ? phi : HALF_PI - phi);
  return vec2(c.r * shape.x, (useTop ? shape.y : -shape.y) / shape.x);
}

// Signed distance and outward normal. Exact along the straight edges; in a corner, the distance to the
// curve along its normal, to first order, and never deeper than the nearest edge's line.
float cornerDistance(Corner c, float bezel, out vec2 normal) {
  normal = vec2(0.0, -1.0);
  float d = c.edge;
  if (inCurve(c)) {
    float invSpan = inversesqrt(c.span2);
    float span = c.span2 * invSpan;
    vec2 u = c.q * invSpan;
    if (circular(c) || onArc(c)) {
      normal = u * c.side;
      d = max(span - c.r, c.edge);
    } else {
      vec2 curve = curveAt(c);
      float invStretch = inversesqrt(1.0 + curve.y * curve.y);
      normal = (u - curve.y * vec2(-u.y, u.x)) * invStretch * c.side;
      d = max((span - curve.x) * invStretch, c.edge);
    }
  } else if (max(c.q.x, c.q.y) > 0.0) {
    // Beside one straight edge.
    normal = (c.q.x > c.q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0)) * c.side;
  } else {
    // Along the straight edges, lean towards every edge that is nearly as close, so the bend
    // turns smoothly around tight corners instead of folding along the diagonal.
    float diff = abs(c.q.x - c.q.y);
    float scale = max(bezel * 0.35, 1.0);
    if (diff > 18.0 * scale) {
      normal = (c.q.x > c.q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0)) * c.side;
    } else {
      float e = exp(-diff / scale);
      float invLen = inversesqrt(1.0 + e * e);
      normal = (c.q.x > c.q.y ? vec2(1.0, e) : vec2(e, 1.0)) * (invLen * c.side);
    }
  }
  return d;
}

// The same distance as cornerDistance, without the normal (single-return for FXC).
float cornerDistanceOnly(Corner c) {
  float d = c.edge;
  if (inCurve(c)) {
    float span = sqrt(c.span2);
    if (circular(c) || onArc(c)) {
      d = max(span - c.r, c.edge);
    } else {
      vec2 curve = curveAt(c);
      d = max((span - curve.x) * inversesqrt(1.0 + curve.y * curve.y), c.edge);
    }
  }
  return d;
}

float coverage(float d) {
  // A soft pixel footprint in local units, including at fractional display scales.
  return 1.0 - smoothstep(-0.8 * uPixel, 0.8 * uPixel, d);
}

float coverageFast(float d, float e, float invBand) {
  float t = clamp((d + e) * invBand, 0.0, 1.0);
  return 1.0 - t * t * (3.0 - 2.0 * t);
}

// Coverage of a thin stroke that fades from the boundary toward positive d. Average
// three nested strokes to approximate a smoothstep falloff across its width. Subtract
// the same silhouette each time so the stroke never overlaps the opposite side.
float rimCoverage(float d, float width) {
  float stroke = 0.0;
  float e = 0.8 * uPixel;
  if (d > -e && d < width + e) {
    float invBand = 0.625 / uPixel;
    float inner = coverageFast(d - width * 0.173, e, invBand);
    float middle = coverageFast(d - width * 0.5, e, invBand);
    float outer = coverageFast(d - width * 0.827, e, invBand);
    stroke = max((7.0 * (inner + outer) + 16.0 * middle) * (1.0 / 30.0) - coverageFast(d, e, invBand), 0.0);
  }
  return stroke;
}
\`,Re=\`#version 300 es
// The base image of one glass surface. Lifted tabs disperse this image in a second pass.
//
// Coordinates: "local" is the surface's own untransformed CSS px (0, 0 at the border box's top
// left, y down), where shapes live. The backdrop is a viewport-sized texture in screen CSS px;
// local maps to screen by the surface's current transform (a scale and an offset).
//
// Shapes come in three groups, in this order in the arrays:
//   body   [0, uBodyEnd)          glass melted together with smooth-min: bodies and buttons
//   lenses [uBodyEnd, uLensEnd)   glass above the bodies that refracts them (tab lens, thumbs)
//   pills  [uLensEnd, uPillEnd)   flat ink laid on the body under its labels (selection pill)
//
// Variants compiled from this source via #define (selected per surface by shape composition):
//   GLASS_SINGLE   1 body, 0 lenses, 0 pills (surfaces, buttons, dialogs, settled menus/selects)
//   GLASS_PILLS    1 body, 0 lenses, >=1 pills (resting tab bar / segmented)
//   GLASS_SLIDER   0 bodies, 1 slider thumb, 0 pills
//   GLASS_SWITCH   0 bodies, 1 switch toggle thumb, 0 pills
//   GLASS_BAR      1 body, 1 non-thumb lens, >=0 pills (lifted tab bar / segmented)
//   GLASS_MULTI    0 or >1 bodies, 0 lenses, 0 pills (groups, split toolbars, morphing menus)
//   GLASS_EXTENDED general fallback
//   GLASS_SHADOW   exterior of large opaque bodies without lenses
//
// Functions keep a single return and set every out parameter up front. With early returns in
// \\\`cornerDistance\\\`, D3D11's compiler (FXC) emits bytecode its own validator rejects (X8000), and
// ANGLE then compiles the variant up to three times and keeps an unoptimized one. Textures have
// no mips, so textureLod reads what texture would, without gradients inside the branches.
//
// Output is premultiplied. Inside glass it is opaque; outside, shadows and the outline are
// black with the alpha that darkens whatever is behind by the right amount, so the canvas can
// sit over the live page.
precision highp float;
precision highp int;

#ifdef GLASS_SHADOW
#define GLASS_MULTI
#endif

#ifdef GLASS_COMPACT_BAR
#define GLASS_PILLS
float lensSelection = 0.0;
vec2 lensLabelAt;
#endif

out vec4 outColor;

uniform vec4 uFragToLocal;
// local to the backdrop's uv and to the frost's uv: uv = local * xy + zw
uniform vec4 uLocalToBackdrop;
uniform vec4 uLocalToFrost;
// local CSS px per output pixel, the width of the anti-aliasing ramp
uniform float uPixel;

uniform sampler2D uBackdrop;
uniform sampler2D uFrost;
uniform int uFrosted;
// 1 / the gamma the frost was averaged in
uniform float uInvFrostGamma;

uniform sampler2D uLabels;
uniform int uLabeled; // 0 none, 1 native colors, 2 moving selection accent, -1 selection without labels
uniform vec4 uSelectionColor;
uniform vec4 uLabelMap;

const int MAX_SHAPES = 8;
uniform int uBodyEnd;
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
// Dominant body index and the inset past every merge and corner (GlassPass.setBodyBounds).
uniform vec2 uInterior;
uniform vec4 uBodyBounds;
#endif
uniform int uLensEnd;
uniform int uLensKind; // 0 other lens, 1 slider, 2 switch, 3 tab
uniform float uLensExpansion;
uniform int uPillEnd;
// center, half size
uniform vec4 uBox[MAX_SHAPES];
// clockwise from the top left
uniform vec4 uRadii[MAX_SHAPES];
// precomputed axis split coordinates per shape: (splitLeft, splitRight, splitTop, splitBottom)
uniform vec4 uSplits[MAX_SHAPES];
// lift, magnify, alpha, merge radius with the shapes before it in its group
uniform vec4 uShape[MAX_SHAPES];
// straight RGBA, alpha 0 for none
uniform vec4 uShapeTint[MAX_SHAPES];
uniform float uShapeLight[MAX_SHAPES];
// 0 for circular corners, 1 for continuous ones
uniform float uSmoothing[MAX_SHAPES];

// 1 for dark glass, then the rim's bend: depth it runs (CSS px), inward pull at the edge as a
// share of the corner radius, and the falloff's power
uniform vec4 uOptics;
// The rim's red/blue split, the dimming layer between the backdrop and the glass (0..1, clear
// glass over bright content), and the shadow's alpha
uniform vec3 uParams;
// The face's tone on luma: lift, gain, curve, saturation
uniform vec4 uFace;
// Lighting: specular rims, sheen, hairline on the flanks, hairline kept at top and bottom
uniform vec4 uLighting;
// Frosted glass's sharp share: in the middle, and added towards the rim
uniform vec2 uSharp;
// The light: its axis on screen (y down) and the strength of specular glass's highlight (0: none)
uniform vec2 uLight;
uniform vec4 uTint;
// x, y, sigma, spread
uniform vec4 uShadow;
// 1: the shadow has a canvas of its own under this one (see \\\`SurfaceFrame.cast\\\`). The glass is drawn
// without it, and the shadow without the glass.
uniform float uCast;
uniform float uOpacity;

struct Field {
  float d;
  vec2 n;
  vec2 c;
  vec2 h;
  // the corner radius where the point is
  float r;
  float alpha;
  float lift;
  float magnify;
  float light;
  vec4 tint;
};

#include "corners.glsl"

Corner shapeCorner(int i, vec2 p) {
  return cornerOf(p, uBox[i], uRadii[i], uSplits[i], uSmoothing[i]);
}

// The same distance as cornerDistance, without the normal.
float shapeDistanceOnly(int i, vec2 p) {
  return cornerDistanceOnly(shapeCorner(i, p));
}

Field shapeField(int i, vec2 p) {
  Corner c = shapeCorner(i, p);
  Field f;
  f.d = cornerDistance(c, uOptics.y, f.n);
  f.r = c.quadrant;
  f.c = uBox[i].xy;
  f.h = uBox[i].zw;
  f.lift = uShape[i].x;
  f.magnify = uShape[i].y;
  f.alpha = uShape[i].z;
  f.light = uShapeLight[i];
  f.tint = uShapeTint[i];
  return f;
}

#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
// Polynomial smooth-min. Every attribute blends with the same share, so the refraction of
// the melted shape stays continuous where two shapes meet.
float shareOf(float a, float b, float k) {
  return k > 1e-3 ? clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0) : (a <= b ? 1.0 : 0.0);
}

// A group is never empty (to > from). Keeping a single shapeField call site avoids duplicating
// the corner SDF twice in HLSL/FXC, which halves shader compile time.
Field groupField(int from, int to, vec2 p) {
  Field a;
  a.d = 1e6;
  a.n = vec2(0.0, -1.0);
  a.c = vec2(0.0);
  a.h = vec2(1.0);
  a.r = 0.0;
  a.alpha = 0.0;
  a.lift = 0.0;
  a.magnify = 1.0;
  a.light = 0.0;
  a.tint = vec4(0.0);
  for (int i = from; i < to; i += 1) {
    Field b = shapeField(i, p);
    if (i == from) {
      a = b;
    } else {
      float k = uShape[i].w;
      float s = shareOf(a.d, b.d, k);
      a.d = mix(b.d, a.d, s) - k * s * (1.0 - s);
      a.n = mix(b.n, a.n, s);
      a.c = mix(b.c, a.c, s);
      a.h = mix(b.h, a.h, s);
      a.r = mix(b.r, a.r, s);
      a.alpha = mix(b.alpha, a.alpha, s);
      a.lift = mix(b.lift, a.lift, s);
      a.magnify = mix(b.magnify, a.magnify, s);
      a.light = mix(b.light, a.light, s);
      a.tint = mix(b.tint, a.tint, s);
    }
  }
  float length2 = dot(a.n, a.n);
  a.n = length2 > 1e-8 ? a.n * inversesqrt(length2) : vec2(0.0, -1.0);
  return a;
}

float groupDistance(int from, int to, vec2 p) {
  float a = 1e6;
  for (int i = from; i < to; i += 1) {
    float b = shapeDistanceOnly(i, p);
    if (i == from) {
      a = b;
    } else {
      float k = uShape[i].w;
      float s = shareOf(a, b, k);
      a = mix(b, a, s) - k * s * (1.0 - s);
    }
  }
  return a;
}
#endif

#include "lighting.glsl"

#if !defined(GLASS_SLIDER) && !defined(GLASS_SWITCH)
// The frost as stored, in its averaging gamma.
vec3 frostAt(vec2 local) {
  return textureLod(uFrost, local * uLocalToFrost.xy + uLocalToFrost.zw, 0.0).rgb;
}

vec3 behindAt(vec2 local) {
  vec3 seen;
  if (uFrosted == 1) seen = pow(frostAt(local), vec3(uInvFrostGamma));
  else seen = sharpAt(local);
  return seen;
}

// The face's tone: a milky lift of the darks and a gain on luma, then saturation around the
// toned luma. Clear glass is the identity.
vec3 face(vec3 seen) {
  if (uFace.x == 0.0) return seen; // Clear glass.
  float l = dot(seen, LUMA);
  float tl = uFace.x + l * (uFace.y - uFace.z * l);
  // Recover subtle colors lost to frost, easing off on vivid pixels before channels clip.
  float chroma = max(max(seen.r, seen.g), seen.b) - min(min(seen.r, seen.g), seen.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  return clamp(vec3(tl) + (seen - vec3(l)) * saturation, 0.0, 1.0);
}

// Colored glass keeps some of the light and dark of what is behind it.
vec3 tinted(vec3 seen, vec4 tint) {
  float l = dot(seen, LUMA);
  return mix(seen, clamp(tint.rgb * (0.75 + 0.5 * l), 0.0, 1.0), tint.a);
}
#endif

// Circular cross section shared by the glass material and displacement maps.
float lensProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}

// MaterialView applies the inner refraction to the already warped backdrop.
// A normal displacement advances the depth seen by the next map.
vec2 thumbRefraction(vec2 normal, float within, float size, float lift, bool toggle) {
  float inner = min(60.0, 0.3 * size) * lift * lensProfile(within, min(20.0, 0.18 * size) * lift);
  float below = toggle ? (50.0 - 41.0 * uLensExpansion) * lensProfile(within + inner, 36.0) : 0.0;
  return normal * (below * lift - inner);
}

// How far the rim pulls a point inward, at \\\`within\\\` px inside an edge of corner radius \\\`radius\\\`.
float rimPull(float within, float radius) {
  float band = clamp(uOptics.y, 1.0, radius);
  float pull = 0.0;
  if (within < band) {
    if (uOptics.w == 0.0) pull = radius * uOptics.z * lensProfile(within, band);
    else pull = radius * uOptics.z * pow(1.0 - within / band, uOptics.w);
  }
  return pull;
}

#if !defined(GLASS_SLIDER) && !defined(GLASS_SWITCH)
bool selectionBar() {
  return uLabeled == 2 || uLabeled == -1;
}

// The press lights the whole tab bar, while tabLift follows the lens alone.
// Keep fine strokes visible as they pass from the track into the lens.
float sharpShare(float rim, float light, float tabLift) {
  float detail = 0.08 * tabLift;
  if (selectionBar()) detail = max(detail, light * (0.10 + 0.02 * tabLift));
  return clamp(uSharp.x + uSharp.y * rim, detail, 1.0);
}

float pressLight(float light, float tabLift) {
  float dark = selectionBar() ? mix(0.14, 0.22, tabLift) : 0.18;
  return light * (uOptics.x > 0.5 ? dark : 0.3);
}

// Gather incident color in a fan around the outward normal, independent of
// the specular light axis. Regular glass already has a low-pass view of the
// scene. Average in its stored gamma and decode once.
vec3 ambientRim(vec3 lit, vec2 p, Field f, float wash) {
  vec3 outLit = lit;
  vec2 edge = p - f.d * f.n;
  vec2 ray = f.n * REFLECTION_REACH;
  vec3 nearby;
  float chroma = 0.0;
  vec2 edgeUV;
  if (uFrosted == 1) {
    edgeUV = edge * uLocalToFrost.xy + uLocalToFrost.zw;
    vec2 rayUV = ray * uLocalToFrost.xy;
    vec2 sideUV = vec2(-ray.y, ray.x) * uLocalToFrost.xy;
    vec3 nearbyG = 0.30 * textureLod(uFrost, edgeUV + rayUV * 0.33, 0.0).rgb
                 + 0.19 * (textureLod(uFrost, edgeUV + rayUV * 0.60 - sideUV * 0.16, 0.0).rgb
                         + textureLod(uFrost, edgeUV + rayUV * 0.60 + sideUV * 0.16, 0.0).rgb)
                 + 0.16 * (textureLod(uFrost, edgeUV + rayUV * 0.91 - sideUV * 0.27, 0.0).rgb
                         + textureLod(uFrost, edgeUV + rayUV * 0.91 + sideUV * 0.27, 0.0).rgb);
    // Monotonic pow() preserves equality, so achromatic frost always has chroma 0.
    if (!(nearbyG.r == nearbyG.g && nearbyG.g == nearbyG.b)) {
      nearby = pow(nearbyG, vec3(uInvFrostGamma));
      chroma = max(nearby.r, max(nearby.g, nearby.b)) - min(nearby.r, min(nearby.g, nearby.b));
    }
  } else {
    edgeUV = edge * uLocalToBackdrop.xy + uLocalToBackdrop.zw;
    vec2 rayUV = ray * uLocalToBackdrop.xy;
    vec2 sideUV = vec2(-ray.y, ray.x) * (0.10 * uLocalToBackdrop.xy);
    nearby = 0.24 * textureLod(uBackdrop, edgeUV + rayUV * 0.24 - sideUV, 0.0).rgb
           + 0.22 * textureLod(uBackdrop, edgeUV + rayUV * 0.40 + sideUV, 0.0).rgb
           + 0.20 * textureLod(uBackdrop, edgeUV + rayUV * 0.57, 0.0).rgb
           + 0.18 * textureLod(uBackdrop, edgeUV + rayUV * 0.76 - sideUV, 0.0).rgb
           + 0.16 * textureLod(uBackdrop, edgeUV + rayUV * 0.98 + sideUV, 0.0).rgb;
    chroma = max(nearby.r, max(nearby.g, nearby.b)) - min(nearby.r, min(nearby.g, nearby.b));
  }
  // Only brighter, chromatic surroundings spill onto the face. Suppress
  // neutral text and stop a uniform wallpaper lighting itself twice.
  if (chroma > 0.008) {
    vec3 local = uFrosted == 1
      ? pow(textureLod(uFrost, edgeUV, 0.0).rgb, vec3(uInvFrostGamma))
      : textureLod(uBackdrop, edgeUV, 0.0).rgb;
    vec3 delta = max(nearby - local, vec3(0.0));
    float peak = max(delta.r, max(delta.g, delta.b));
    if (peak > 0.0) {
      // Lift dim colors without changing their hue. Clear glass has no low-pass
      // texture to smooth small bright details, so keep its response gentler.
      float gain = uFrosted == 1 ? inversesqrt(0.05 + peak) : 0.55;
      vec3 spill = delta * (gain * smoothstep(0.008, 0.075, chroma));
      float weight = 0.30 * wash * wash;
      float rawBevel = rimCoverage(-f.d, BEVEL);
      if (rawBevel > 0.0) {
        float bevel = rawBevel / max(coverage(f.d), 1e-4);
        // Concentrate the brightest part where the edge faces straight out
        // from the centre. The broad wash still follows the whole contour.
        vec2 offset = (edge - f.c) / max(f.h, vec2(1.0));
        float lateral = dot(offset, vec2(-f.n.y, f.n.x));
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(lateral));
        weight += (0.66 + 0.20 * glint) * bevel;
      }
      outLit = lit + (1.0 - lit) * spill * weight;
    }
  }
  return outLit;
}

// Portfolio material. Keep the existing circular edge profile and CSS-pixel
// displacement, including when a circle grows into a much larger menu.
// The original SVG map stored 0.5 - normal * profile / 2 at scale 2 * pull.
vec3 portfolioTone(vec3 seen) {
  vec3 tone = clamp(seen * uFace.y + uFace.x, 0.0, 1.0);
  return clamp(mix(vec3(dot(tone, LUMA)), tone, uFace.w), 0.0, 1.0);
}

vec3 bodyColor(vec2 p, Field f, float tabLift) {
  float within = max(-f.d, 0.0);
  float pull = uOptics.z * lensProfile(within, uOptics.y);
  vec2 shift = -f.n * pull;
  vec2 green = p + shift;
  vec3 seen = behindAt(green);
  // Three independent samples at the rim. Where the offset is zero they
  // coincide exactly, so the interior only needs one texture lookup.
  if (pull > 0.0 && uParams.x > 0.0) {
    vec2 split = shift * uParams.x;
    seen.r = behindAt(green + split).r;
    seen.b = behindAt(green - split).b;
  }
  float facing = dot(f.n, uLight);
  float exponent = mix(8.0, 1.5, uLighting.y);
  float ambient = mix(0.18, 0.30, uLighting.y);
  float direction = mix(ambient, 1.0, pow(abs(facing), exponent) * (facing < 0.0 ? 0.72 : 1.0));
  float diffuse = 0.04 + 0.96 * pow(abs(facing), max(1.0, exponent * 0.55));
  float stroke = clamp(0.5 + (f.d + 0.9) / uPixel, 0.0, 1.0);
  float spec = direction * stroke;
  spec /= 1.0 + 0.5 * (1.0 - spec);
  float ramp = max(0.0, 1.0 - within / 4.5);
  float light = uLighting.x * (0.82 * spec + 0.072 * diffuse * ramp * ramp);
  // The tint filters the backdrop more strongly than the surface reflection.
  // Keep the curved rim legible on black without lifting the whole face.
  vec3 tinted = mix(portfolioTone(seen), uTint.rgb, uTint.a);
  return mix(tinted, vec3(0.82), light * (1.0 - 0.6 * uTint.a));
}

#if defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_EXTENDED)
vec4 pillsAt(vec2 p, out float selected) {
  selected = 0.0;
  vec4 sum = vec4(0.0);
#if defined(GLASS_PILLS) && !defined(GLASS_COMPACT_BAR)
  const int firstPill = 1;
#else
  int firstPill = uLensEnd;
#endif
  for (int i = firstPill; i < uPillEnd; i += 1) {
    // A pill has no shadow or hairline. Its distance is at least the distance
    // outside its box, so beyond the AA ramp it contributes neither ink nor selection.
    vec2 outside = abs(p - uBox[i].xy) - uBox[i].zw;
    if (max(outside.x, outside.y) > 0.8 * uPixel + 0.0625) continue;
    float mask = coverage(shapeDistanceOnly(i, p));
    float c = mask * uShape[i].z;
    if (c <= 0.0) continue;
    // A hover pill, when present, precedes the selection. Only the selection
    // changes the ink. Its mask remains solid during the glass handoff.
    if (i == uPillEnd - 1) selected = mask;
    vec4 tint = uShapeTint[i].a > 0.0 ? uShapeTint[i] : (uOptics.x > 0.5 ? vec4(1.0, 1.0, 1.0, 0.12) : vec4(0.0, 0.0, 0.0, 0.075));
    // The same ink whether the bar's labels are in the glass or on the page, which can change hands.
    if (selectionBar() && uShapeTint[i].a == 0.0 && uOptics.x > 0.5)
      tint = vec4(0.0, 0.0, 0.0, 0.34);
    // On light glass the pill is a touch lighter at the top, like a lit groove.
    float lift = uOptics.x > 0.5 ? 1.0 : 1.0 + 0.17 * clamp(-(p.y - uBox[i].y) / max(uBox[i].w, 1.0), -1.0, 1.0);
    vec4 ink = vec4(clamp(tint.rgb * lift, 0.0, 1.0) * tint.a, tint.a) * c;
    sum = ink + sum * (1.0 - ink.a);
  }
  return sum;
}
#endif

vec3 labelOver(vec3 body, vec4 label, float selected) {
  if (uLabeled == 2) {
    vec3 ink = uSelectionColor.rgb;
    if (uOptics.x > 0.5) ink = min(vec3(1.0), ink + 0.62 * max(body - 0.06, vec3(0.0)));
    label.rgb = mix(label.rgb, ink * label.a, selected * uSelectionColor.a);
  }
  return label.rgb + body * (1.0 - label.a);
}

#if defined(GLASS_BAR) || defined(GLASS_EXTENDED) || defined(GLASS_COMPACT_BAR)
// The glass and the selected content each sample a different pair of
// nested displacement maps. The 36pt backdrop is fixed to the page.
vec2 tabRay(vec2 p, vec2 n, float within, float size, float lift, out float spread) {
  float curve = lensProfile(within, min(0.1 * size, 20.0) * lift);
  float inner = min(60.0, 0.15 * size) * lift * curve;
  float below = 9.0 * uLensExpansion * lensProfile(within + inner, 36.0);
  spread = 0.05 + (0.15 + 0.75 * uPixel) * curve;
  return p + n * (below * lift - inner);
}

vec2 tabContent(vec2 p, vec2 n, float within, float size, float lift, vec2 center, float magnify) {
  float material = 0.2 * size * lift * lensProfile(within, 0.16 * size);
  float content = 17.5 * lift * lensProfile(within + material, 11.2);
  return center + (p - n * (material + content) - center) / max(magnify, 1e-3);
}

// Where the lens clears the track, the far edge catches a soft reflection
// opposite the light. Leave the track and the label out of this reflection.
vec3 lensBackdrop(vec2 p, vec2 n, float tabLift) {
  float light = 0.65 * uLighting.y * tabLift * max(-dot(n, uLight), 0.0);
  return mix(sharpAt(p), vec3(1.0), light);
}
#endif

float shadowAt(vec2 p) {
  vec2 sp = p - uShadow.xy;
  float reach = uShadow.w + (uShadow.z > 0.0 ? 4.5 * uShadow.z : 0.8 * uPixel);
  float shade = 0.0;
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
  vec2 so = abs(sp - uBox[0].xy) - uBox[0].zw;
  if (max(so.x, so.y) <= reach) {
    float castDistance = shapeDistanceOnly(0, sp) - uShadow.w;
    shade = uShadow.z > 0.0 ? 1.0 - gaussianEdge(castDistance / uShadow.z) : coverage(castDistance);
  }
#else
  if (uBodyEnd == 1) {
    vec2 so = abs(sp - uBox[0].xy) - uBox[0].zw;
    if (max(so.x, so.y) <= reach) {
      float castDistance = shapeDistanceOnly(0, sp) - uShadow.w;
      shade = uShadow.z > 0.0 ? 1.0 - gaussianEdge(castDistance / uShadow.z) : coverage(castDistance);
    }
  } else {
    vec2 sgap = max(uBodyBounds.xy - sp, sp - uBodyBounds.zw);
    if (uBodyBounds.x > uBodyBounds.z || max(sgap.x, sgap.y) <= reach) {
      float castDistance = groupDistance(0, uBodyEnd, sp) - uShadow.w;
      shade = uShadow.z > 0.0 ? 1.0 - gaussianEdge(castDistance / uShadow.z) : coverage(castDistance);
    }
  }
#endif
  return shade;
}

// The alpha of the shadow as it lies under the glass, were it whole.
float castAt(vec2 p) {
  return uParams.z > 0.0 ? uParams.z * shadowAt(p) * uShape[0].z : 0.0;
}

// Deep, opaque interiors have no pull, lighting, hairline or shadow. Labels
// and pills are still composited by groundAt at the same local sample position.
vec3 interiorAt(int core, vec2 p, float tabLift) {
  return mix(portfolioTone(behindAt(p)), uTint.rgb, uTint.a);
}

vec4 groundAt(vec2 p, bool includeLabels, float spread, float tabLift) {
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  if (uBodyEnd <= 0) return vec4(0.0);
#endif
  vec3 body = vec3(0.0);
  float cover = 0.0;
  float dark = 0.0;
  // A lone body's distance is never less than how far the point is outside its box.
  vec2 outBox = abs(p - uBox[0].xy) - uBox[0].zw;
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  float safeD = max(max(SHADE_DEPTH, uOptics.y), 0.8 * uPixel + spread) + 0.0625;
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  // Past all corner radii both components of c.q are negative, so d = c.edge.
  // Leave the entire AA footprint clear, including the spread of a refracted ray.
  int core = int(uInterior.x);
  vec2 inBox = uBox[core].zw - abs(p - uBox[core].xy);
  float inset = max(uInterior.y, 0.8 * uPixel + spread) + 0.0625;
  if (uShape[core].z >= 1.0 && min(inBox.x, inBox.y) > max(safeD, inset)) {
    body = interiorAt(core, p, tabLift);
    cover = 1.0;
  }
#else
  vec2 inBox = -outBox;
  if (uShape[0].z >= 1.0 && min(inBox.x, inBox.y) > safeD) {
    float rMax = max(max(uRadii[0].x, uRadii[0].y), max(uRadii[0].z, uRadii[0].w));
    float reach = rMax * (1.0 + SQUIRCLE);
    if ((inBox.x > rMax && inBox.y > rMax) || inBox.x > reach || inBox.y > reach) {
      body = interiorAt(0, p, tabLift);
      cover = 1.0;
    }
  }
#endif
#endif
  if (cover <= 0.0) {
    Field f = Field(1e6, vec2(0.0, -1.0), vec2(0.0), vec2(1.0), 0.0, 0.0, 0.0, 1.0, 0.0, vec4(0.0));
    // Beyond the hairline and the refracted footprint only the shadow remains.
    float reach = HAIRLINE_WIDTH + 2.0 * uPixel + spread + 0.0625;
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
    bool outsideBody = max(outBox.x, outBox.y) > reach;
#else
    vec2 gap = max(uBodyBounds.xy - p, p - uBodyBounds.zw);
    bool outsideBody = uBodyBounds.x <= uBodyBounds.z && max(gap.x, gap.y) > reach;
#endif
    if (outsideBody) {
      f.alpha = uShape[0].z;
    } else {
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
      f = shapeField(0, p);
#else
      f = groupField(0, uBodyEnd, p);
#endif
      // A refracted ray covers a wider footprint on the underlying bar. Fade
      // its silhouette across that footprint to avoid a hard RGB contour.
      float footprint = 0.8 * uPixel + spread;
      cover = (1.0 - smoothstep(-footprint, footprint, f.d)) * f.alpha;
      dark = hairline(p, f.n, f.d) * f.alpha * (uPixel / (uPixel + spread));
      dark *= 1.0 - 0.8 * tabLift;
    }
    if (uParams.z > 0.0 && cover < 1.0) {
      float shade = shadowAt(p);
      // The shadow fills the remaining area outside both the face and the hairline.
      dark += (1.0 - cover - dark) * uParams.z * shade * f.alpha;
    }
    if (cover > 0.0) body = bodyColor(p, f, tabLift);
  }
  if (cover > 0.0) {
    float selected = 0.0;
#if defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_EXTENDED)
    vec4 pill = pillsAt(p, selected);
    body = pill.rgb + body * (1.0 - pill.a);
#ifdef GLASS_COMPACT_BAR
    selected = max(selected, lensSelection);
#endif
#endif
    if (includeLabels && uLabeled > 0) {
#ifdef GLASS_COMPACT_BAR
      vec2 labelAt = lensLabelAt;
#else
      vec2 labelAt = p;
#endif
      vec4 label = textureLod(uLabels, labelAt * uLabelMap.xy + uLabelMap.zw, 0.0);
      body = labelOver(body, label, selected);
    }
  }
  return vec4(body * cover, cover + dark);
}
#endif

#if defined(GLASS_SLIDER) || defined(GLASS_SWITCH)
vec4 composeThumb(vec2 p) {
#ifdef GLASS_SWITCH
  const bool toggle = true;
#else
  const bool toggle = false;
#endif
  Field f;
  f.d = 1e6;
  f.n = vec2(0.0, -1.0);
  f.c = vec2(0.0);
  f.h = vec2(1.0);
  f.r = 0.0;
  f.alpha = 0.0;
  f.lift = 0.0;
  f.magnify = 1.0;
  f.light = 0.0;
  f.tint = vec4(0.0);
  float cover = 0.0;
  float halfMin = 1.0;

  float lift = 0.0;
  float shade = 0.0;

  bool skipLoneResting = false;
  if (uShape[0].x <= 0.0) {
    vec2 outLens = abs(p - uBox[0].xy) - uBox[0].zw;
    skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
  }
  if (!skipLoneResting) {
    f = shapeField(0, p);
    // The hairline sits within the measured diameter.
    f.d += 0.5;
    cover = coverage(f.d) * f.alpha;
    halfMin = max(min(f.h.x, f.h.y), 1.0);
    lift = clamp(f.lift, 0.0, 1.0);
  }

  if (lift > 0.0 && cover < 1.0) {
    float sigma = mix(1.0, 3.0, lift);
    vec2 sp = p - vec2(0.0, 8.0);
    vec2 so = abs(sp - uBox[0].xy) - uBox[0].zw;
    if (max(so.x, so.y) <= 4.5 * sigma) {
      float invSigma = 1.0 / sigma;
      float drop = shapeDistanceOnly(0, sp);
      float ring = gaussianEdge((drop + 4.0) * invSigma) - gaussianEdge(drop * invSigma);
      float strength = mix(0.15, 0.4, uOptics.x);
      shade = clamp(strength * lift * f.alpha * ring * (1.0 - cover), 0.0, 1.0);
    }
    shade += thumbHairline(p, f.n, f.d) * f.alpha * (1.0 - shade);
  }

  vec4 result = vec4(0.0, 0.0, 0.0, shade);
  if (cover <= 0.0) return result;

  float within = max(-f.d, 0.0);
  float size = 2.0 * halfMin;
  vec3 seen = vec3(0.0);
  if (f.tint.a < 1.0) {
    vec2 shift = thumbRefraction(f.n, within, size, lift, toggle);
    vec2 image = f.magnify == 1.0 ? p : f.c + (p - f.c) / max(f.magnify, 1e-3);
    vec2 at = image + shift;
    seen = sharpAt(at);
  }
  // A thumb's tint is its paint (a white knob at rest), so it covers rather than colors.
  if (f.tint.a > 0.0) seen = mix(seen, f.tint.rgb, f.tint.a);
  seen += (1.0 - seen) * f.light * (uOptics.x > 0.5 ? 0.18 : 0.3);
  seen = thumbFace(seen, f.n, within / halfMin, toggle);
  if (toggle && within < 1.2 + uPixel) {
    // Sample the local backdrop separately from the transmitted image. A
    // pixel-integrated bevel keeps the tint stable at fractional positions.
    float rawBevel = rimCoverage(-f.d, 1.2);
    if (rawBevel > 0.0) {
      float bevel = rawBevel / max(coverage(f.d), 1e-4);
      // Interpolate the light caught by the two shoulders along the flatter
      // edge. Follow the local color again as the rim turns around each end.
      float reach = max(0.28 * size * abs(f.n.y), uPixel);
      float x = p.x - f.c.x;
      float y = p.y - f.n.y * (0.135 * size);
      vec3 left = sharpAt(vec2(min(p.x, f.c.x - reach), y));
      vec3 right = sharpAt(vec2(max(p.x, f.c.x + reach), y));
      vec3 reflected = mix(left, right, smoothstep(-reach, reach, x));
      seen = mix(seen, reflected, bevel * abs(f.n.y) * lift);
    }
  }
  seen = finishThumb(seen, f.n, f.d, toggle);
  return vec4(seen * cover, cover) + result * (1.0 - cover);
}
#endif

#if defined(GLASS_BAR) || defined(GLASS_EXTENDED)
vec3 labelSample(vec3 body, vec4 label, vec3 ink, float selA) {
  if (selA > 0.0) label.rgb = mix(label.rgb, ink * label.a, selA);
  return label.rgb + body * (1.0 - label.a);
}

// The label sits above the bar. Integrate overlapping wavelength bands along
// the refracted footprint, carrying each sample's coverage with its color.
vec3 lensLabels(vec3 body, vec2 at, vec2 spread) {
  vec2 uv = at * uLabelMap.xy + uLabelMap.zw;
  vec3 ink = uSelectionColor.rgb;
  float selA = 0.0;
  if (uLabeled == 2) {
    if (uOptics.x > 0.5) ink = min(vec3(1.0), ink + 0.62 * max(body - 0.06, vec3(0.0)));
    selA = uSelectionColor.a;
  }
  vec3 center = labelSample(body, textureLod(uLabels, uv, 0.0), ink, selA);
  if (dot(spread, spread) < 0.01 * uPixel * uPixel) return center;
  // Sample a finite aperture across the spectrum. Stagger the pairs so
  // strokes perpendicular to the dispersion soften at the rim too.
  vec2 stepUV = spread * (uLabelMap.xy * (1.0 / 3.0));
  vec2 crossUV = vec2(-spread.y, spread.x) * (uLabelMap.xy * 0.19);
  vec3 lo = labelSample(body, textureLod(uLabels, uv - stepUV - crossUV, 0.0), ink, selA);
  vec3 hi = labelSample(body, textureLod(uLabels, uv + stepUV + crossUV, 0.0), ink, selA);
  vec3 amber = labelSample(body, textureLod(uLabels, uv - 2.0 * stepUV + crossUV, 0.0), ink, selA);
  vec3 cyan = labelSample(body, textureLod(uLabels, uv + 2.0 * stepUV - crossUV, 0.0), ink, selA);
  vec3 red = labelSample(body, textureLod(uLabels, uv - 3.0 * stepUV, 0.0), ink, selA);
  vec3 blue = labelSample(body, textureLod(uLabels, uv + 3.0 * stepUV, 0.0), ink, selA);
  // Average light in approximate linear space. Each channel sums to one.
  vec3 energy = red * red * vec3(0.18, 0.0, 0.0) + amber * amber * vec3(0.36, 0.06, 0.0)
              + lo * lo * vec3(0.32, 0.25, 0.01) + center * center * vec3(0.13, 0.38, 0.09)
              + hi * hi * vec3(0.01, 0.25, 0.27) + cyan * cyan * vec3(0.0, 0.06, 0.39)
              + blue * blue * vec3(0.0, 0.0, 0.24);
  return sqrt(energy);
}

// Evaluates both the underlying ground and any lens above it using a single groundAt() call site
// so HLSL/FXC compiles one copy of groundAt instead of four, while skipping the unrefracted
// ground evaluation whenever a lens covers the pixel completely and skipping refracted ground
// taps whenever an opaque thumb tint covers them completely.
vec4 composeWithLens(vec2 p) {
#ifdef GLASS_BAR
  const bool hasLens = true;
  const bool thumb = false;
  const bool toggle = false;
#else
  bool hasLens = uLensEnd > uBodyEnd;
  bool thumb = uLensKind == 1 || uLensKind == 2;
  bool toggle = uLensKind == 2;
#endif
  bool tab = uLensKind == 3;
  Field f;
  f.d = 1e6;
  f.n = vec2(0.0, -1.0);
  f.c = vec2(0.0);
  f.h = vec2(1.0);
  f.r = 0.0;
  f.alpha = 0.0;
  f.lift = 0.0;
  f.magnify = 1.0;
  f.light = 0.0;
  f.tint = vec4(0.0);
  float cover = 0.0;
  float halfMin = 1.0;

  float lift = 0.0;
  float shade = 0.0;

  if (hasLens) {
    bool skipLoneResting = false;
#ifdef GLASS_BAR
    if (uShape[1].x <= 0.0) {
      vec2 outLens = abs(p - uBox[1].xy) - uBox[1].zw;
      skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
    }
#else
    if (uLensEnd - uBodyEnd == 1 && uShape[uBodyEnd].x <= 0.0) {
      vec2 outLens = abs(p - uBox[uBodyEnd].xy) - uBox[uBodyEnd].zw;
      skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
    }
#endif
    if (!skipLoneResting) {
#ifdef GLASS_BAR
      f = shapeField(1, p);
#else
      f = groupField(uBodyEnd, uLensEnd, p);
      // The hairline sits within the measured diameter.
      if (thumb) f.d += 0.5;
#endif
      cover = coverage(f.d) * f.alpha;
      halfMin = max(min(f.h.x, f.h.y), 1.0);
      lift = clamp(f.lift, 0.0, 1.0);
    }
  }

  // A lifted lens casts a soft ring of shadow just past its edge, and a hairline around it so
  // it floats clear of the bar on light and dark backdrops alike. At rest (no lift) or fully
  // covered, both weigh 0.
  if (hasLens && lift > 0.0 && cover < 1.0) {
    float sigma = mix(1.0, 3.0, lift);
    vec2 shadowPos = p - vec2(0.0, 8.0);
    bool inDrop = true;
#ifdef GLASS_BAR
    vec2 so = abs(shadowPos - uBox[1].xy) - uBox[1].zw;
    inDrop = max(so.x, so.y) <= 4.5 * sigma;
#else
    if (uLensEnd - uBodyEnd == 1) {
      vec2 so = abs(shadowPos - f.c) - f.h;
      inDrop = max(so.x, so.y) <= 4.5 * sigma;
    }
#endif
    if (inDrop) {
      float invSigma = 1.0 / sigma;
#ifdef GLASS_BAR
      float drop = shapeDistanceOnly(1, shadowPos);
#else
      float drop = groupDistance(uBodyEnd, uLensEnd, shadowPos);
#endif
      float ring = gaussianEdge((drop + 4.0) * invSigma) - gaussianEdge(drop * invSigma);
      float strength = thumb ? mix(0.15, 0.4, uOptics.x) : 0.1;
      shade = clamp(strength * lift * f.alpha * ring * (1.0 - cover), 0.0, 1.0);
    }
    // The dispersion pass adds its own outer lip after sampling this hairline.
    float line = thumb ? thumbHairline(p, f.n, f.d)
                       : min((tab ? 0.3 : 1.35) * lift * hairline(p, f.n, f.d), 0.6);
    shade += line * f.alpha * (1.0 - shade);
  }

  float within = 0.0;
  float size = 2.0 * halfMin;
  vec2 image = p;
  vec2 at = p;
  float split = 0.0;
  float barEdge = 0.0;
  vec2 labelSpread = vec2(0.0);
  vec2 splitAxis = f.n;
  int taps = 0;
  if (cover > 0.0) {
    within = max(-f.d, 0.0);
    if (f.tint.a < 1.0) {
      vec2 lensShift = vec2(0.0);
      float dispersion = 0.0;
      if (!thumb && !tab) {
        // The image rolls over at the curved ends, but the flat top and
        // bottom need a shallower bend to avoid reflecting the text twice.
        float turn = smoothstep(0.0, 0.65, abs(f.n.x));
        float band = mix(0.19, 0.27, turn);
        float shoulder = max(1.0 - within / (size * band), 0.0);
        float roll = shoulder * shoulder;
        // The outermost rays curve back toward the optical centre instead
        // of continuing in a straight line along the capsule normal.
        vec2 radial = (p - f.c) / max(length(p - f.c), 1.0);
        vec2 ray = mix(f.n, radial, 0.54 * roll);
        lensShift = -ray * size * mix(0.061, 0.134, turn) * roll;
        // Fan out along the arc as well as across it. A stroke running
        // straight into the edge still splits as it wraps around the lens.
        vec2 tangent = vec2(f.n.y, -f.n.x);
        vec2 axis = tangent * (1.0 - 2.0 * smoothstep(0.1, 0.68, abs(f.n.y))) + 0.55 * f.n;
        float spread = mix(0.022, 0.044, turn) * shoulder * (0.25 + 0.75 * shoulder);
        labelSpread = axis * (size * spread * lift);
        barEdge = 1.0 - smoothstep(0.0, 0.235 * size, within);
        splitAxis = mix(f.n, tangent + f.n * dot(f.n, uLight), lift);
        dispersion = size * barEdge * (0.004 + mix(0.022, 0.032, uOptics.x) * turn);
      }
      vec2 shift = thumb ? thumbRefraction(f.n, within, size, lift, toggle) : lensShift * lift;
      split = dispersion * lift;
      image = f.magnify == 1.0 ? p : f.c + (p - f.c) / max(f.magnify, 1e-3);
      at = image + shift;
      taps = !tab && !thumb && abs(split) > 0.10 * uPixel ? 3 : 1;
    }
  }

  // At the shoulder the background passes around the lens while the nearer
  // label curls inward.
  vec2 groundPos = at;
  float groundSpread = 0.0;
  if (tab && taps > 0) {
    at = tabContent(p, f.n, within, size, lift, f.c, f.magnify);
    groundPos = tabRay(p, f.n, within, size, lift, groundSpread);
    groundSpread *= lift;
  } else if (!thumb && taps > 0) {
    float bend = barEdge * (0.055 - 0.061 * barEdge);
    groundPos = mix(at, mix(image, p, barEdge) + f.n * (bend * size), lift);
    groundSpread = barEdge * size * 0.039 * lift;
  }
  vec4 under = vec4(0.0);
  vec3 seen = vec3(0.0);
  int firstStep = cover < 1.0 ? -1 : 0;
  for (int ch = firstStep; ch < taps; ch += 1) {
    float fringe = taps == 3 ? float(ch - 1) * split : 0.0;
    vec2 base = ch < 0 ? p : groundPos + splitAxis * fringe;
    vec4 ground = groundAt(base, ch < 0 || thumb, ch < 0 ? 0.0 : groundSpread, tab && ch >= 0 ? lift : 0.0);
    if (ch < 0) {
      under = ground;
    } else {
      vec3 g = ground.rgb;
      if (ground.a < 1.0) g += lensBackdrop(base, f.n, tab ? lift : 0.0) * (1.0 - ground.a);
      if (taps == 1) seen = g;
      else if (!thumb) {
        // Overlap the three existing rays so a bright detail beyond the
        // bar cannot break up into isolated red, green and blue pixels.
        vec3 weight = ch == 0 ? vec3(0.64, 0.18, 0.04)
                    : ch == 1 ? vec3(0.32, 0.64, 0.32) : vec3(0.04, 0.18, 0.64);
        seen += g * weight;
      } else if (ch == 0) seen.r = g.r;
      else if (ch == 1) seen.g = g.g;
      else seen.b = g.b;
    }
  }

  vec4 result = vec4(under.rgb * (1.0 - shade), under.a + shade * (1.0 - under.a));
  if (cover <= 0.0) return result;

  if (!thumb && uLabeled > 0 && taps > 0) seen = lensLabels(seen, at, labelSpread);

  // A thumb's tint is its paint (a white knob at rest), so it covers rather than colors.
  if (f.tint.a > 0.0) seen = mix(seen, f.tint.rgb, f.tint.a);
  seen += (1.0 - seen) * f.light * (uOptics.x > 0.5 ? 0.18 : 0.3);
#ifndef GLASS_BAR
  if (thumb) seen = thumbFace(seen, f.n, within / halfMin, toggle);
  if (toggle && within < 1.2 + uPixel) {
    // Sample the local backdrop separately from the transmitted image. A
    // pixel-integrated bevel keeps the tint stable at fractional positions.
    float rawBevel = rimCoverage(-f.d, 1.2);
    if (rawBevel > 0.0) {
      float bevel = rawBevel / max(coverage(f.d), 1e-4);
      // Interpolate the light caught by the two shoulders along the flatter
      // edge. Follow the local color again as the rim turns around each end.
      float reach = max(0.28 * size * abs(f.n.y), uPixel);
      float x = p.x - f.c.x;
      float y = p.y - f.n.y * (0.135 * size);
      vec3 left = sharpAt(vec2(min(p.x, f.c.x - reach), y));
      vec3 right = sharpAt(vec2(max(p.x, f.c.x + reach), y));
      vec3 reflected = mix(left, right, smoothstep(-reach, reach, x));
      seen = mix(seen, reflected, bevel * abs(f.n.y) * lift);
    }
  }
#endif
  if (tab) return vec4(seen * cover, cover) + result * (1.0 - cover);
#ifndef GLASS_BAR
  if (thumb) return vec4(finishThumb(seen, f.n, f.d, toggle) * cover, cover) + result * (1.0 - cover);
#endif
  seen = finish(seen, f.n, f.d);
  // Shade the curved shoulder, leaving the flat centre and its labels clear.
  seen *= 1.0 - barEdge * lift * mix(0.05, 0.075, uOptics.x);
  float shown = smoothstep(0.0, 0.35, lift);
  if (shown > 0.0) {
    float rawRim = rimCoverage(-f.d, uPixel * 0.9);
    float rawInner = rimCoverage(-f.d - uPixel, uPixel * 0.9);
    if (rawRim > 0.0 || rawInner > 0.0) {
      float invCover = 1.0 / max(coverage(f.d), 1e-4);
      if (rawRim > 0.0) {
        float catchLight = 0.55 + 0.45 * abs(dot(f.n, uLight.xy));
        float glint = clamp(rawRim * invCover * catchLight * shown, 0.0, 1.0);
        seen += (1.0 - seen) * glint * (uOptics.x > 0.5 ? 0.22 : 0.45);
      }
      if (rawInner > 0.0) {
        seen *= 1.0 - rawInner * invCover * shown * (uOptics.x > 0.5 ? 0.23 : 0.15);
      }
    }
  }
  return vec4(seen * cover, cover) + result * (1.0 - cover);
}
#endif

void main() {
  vec2 p = gl_FragCoord.xy * uFragToLocal.xy + uFragToLocal.zw;
#if defined(GLASS_SHADOW)
  // The strips are outside every body. Keep the unshifted local position
  // live as in groundAt: folding the shadow offset into uFragToLocal changes
  // rounding on Metal, enough to flip an alpha byte at fractional scales.
  bool outside = any(greaterThan(abs(p - uBox[0].xy), uBox[0].zw));
  float dark = outside && uParams.z > 0.0 ? uParams.z * shadowAt(p) : 0.0;
  if (uCast > 0.5) dark = castAt(p);
  vec4 color = vec4(0.0, 0.0, 0.0, dark);
#elif defined(GLASS_COMPACT_BAR)
  // Keep a single ground evaluation and label read, even at the tab bevel.
  vec2 sampleAt = p;
  lensLabelAt = p;
  float spread = 0.0;
  float tabLift = 0.0;
  float cover = 0.0;
  float shade = 0.0;
  vec2 n = vec2(0.0, -1.0);
  float d = 1e6;
  if (uLensEnd == 2) {
    vec2 h = uBox[1].zw;
    float radius = min(h.x, h.y);
    d = cornerDistance(shapeCorner(1, p), uOptics.y, n);
    cover = coverage(d) * uShape[1].z;
    lensSelection = cover;
    float lift = uShape[1].x;
    float band = max(1.0, uBox[1].w * 0.45);
    float shoulder = 1.0 - smoothstep(0.0, band, -d);
    vec2 center = uBox[1].xy;
    vec2 image = center + (p - center) / max(uShape[1].y, 1e-3);
    sampleAt = mix(p, image - n * (shoulder * lift * band * 0.24), cover);
    lensLabelAt = sampleAt;
    if (uLensKind == 3 && cover > 0.0) {
      float size = max(2.0 * radius, 1.0);
      float within = max(-d, 0.0);
      vec2 ray = tabRay(p, n, within, size, lift, spread);
      lensLabelAt = mix(p, tabContent(p, n, within, size, lift, center, uShape[1].y), cover);
      tabLift = lift * cover;
      sampleAt = mix(p, ray, cover);
      spread *= tabLift;
    }
    shade = (1.0 - cover) * lift * uShape[1].z * 0.14 * (1.0 - smoothstep(0.0, band, d));
  }
  vec4 color = groundAt(sampleAt, true, spread, tabLift);
  color = vec4(color.rgb * (1.0 - shade), color.a + (1.0 - color.a) * shade);
  if (cover > 0.0) {
    vec3 seen = color.rgb;
    if (color.a < 1.0) seen += lensBackdrop(sampleAt, n, tabLift) * (1.0 - color.a);
    if (uLensKind != 3) {
      seen = finish(seen, n, d);
      seen += (1.0 - seen) * rimCoverage(-d, uPixel) * 0.36;
    }
    color = mix(color, vec4(seen, 1.0), cover);
  }
#elif defined(GLASS_SLIDER) || defined(GLASS_SWITCH)
  vec4 color = composeThumb(p);
#elif defined(GLASS_BAR) || defined(GLASS_EXTENDED)
  vec4 color = composeWithLens(p);
#else
  vec4 color = groundAt(p, true, 0.0, 0.0);
#endif
#if !defined(GLASS_SHADOW) && !defined(GLASS_SLIDER) && !defined(GLASS_SWITCH)
  // The shadow only fills what the face and the outline leave open, as if it lay behind them.
  // So it can be taken out of the whole again, also after a lens has refracted it.
  if (uCast > 0.5 && color.a < 1.0)
    color.a = max(0.0, 1.0 - (1.0 - color.a) / max(1.0 - castAt(p), 1e-3));
#endif
  outColor = color * uOpacity;
}
\`,ze=\`float gaussianEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  float e = 1.0 - 1.0 / (t2 * t2);
  return 0.5 * (1.0 + sign(x) * e);
}

const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

vec3 sharpAt(vec2 local) {
  return textureLod(uBackdrop, local * uLocalToBackdrop.xy + uLocalToBackdrop.zw, 0.0).rgb;
}

// The light comes from straight above (y is down); specular glass turns the same highlights to
// \\\`uLight\\\`, so they slide around the rim toward the pointer and stay exactly as subtle.
const vec2 LIGHT_AXIS = vec2(0.0, -1.0);
const float BEVEL = 1.2;
const float SHADE_DEPTH = 18.0;
const float SHEEN_DEPTH = 6.0;
const float SHADE = 0.019;
const float HAIRLINE_WIDTH = 0.85;

// The lighting on the face: a faint shade inside the lit edge and along the flanks, a sheen
// screen-blended just inside the top and bottom, and two thin specular rims on the bevel.
vec3 finish(vec3 seen, vec2 n, float d) {
  if (d > -SHADE_DEPTH) {
    float within = max(-d, 0.0);
    float facing = dot(n, uLight.xy);
    float alignment = abs(facing);
    float flank = 1.0 - alignment;
    float bump = within < 7.0 ? smoothstep(0.0, 7.0, within) : (1.0 - smoothstep(7.0, SHADE_DEPTH, within));
    float flankBand = within < 5.0 ? 1.0 : (within >= 17.0 ? 0.0 : 1.0 - smoothstep(5.0, 17.0, within));
    seen *= 1.0 - (SHADE * max(facing, 0.0) * bump + SHADE * flank * flankBand);
    // The caller multiplies by face coverage. Keep the highlight's weight relative to
    // the covered part of the pixel. 0.85 gives the same area as the old cos^3 bevel.
    float rawBevel = rimCoverage(-d, 0.85 * BEVEL);
    if (within < SHEEN_DEPTH || rawBevel > 0.0) {
      // Only one of the opposing lights contributes at a time.
      float shine = alignment * alignment * alignment;
      if (within < SHEEN_DEPTH) {
        float sheen = uLighting.y * shine * (1.0 - within * (1.0 / SHEEN_DEPTH));
        seen += (1.0 - seen) * sheen;
      }
      if (rawBevel > 0.0) {
        float bevel = rawBevel / max(coverage(d), 1e-4);
        seen = min(seen + uLighting.x * shine * bevel, vec3(1.0));
      }
    }
  }
  return seen;
}

// Darken only the part of the pixel occupied by the outer hairline. Bound the opacity
// before weighting it, so shades near black cannot turn a sliver into a solid dot.
float hairline(vec2 p, vec2 n, float d) {
  float dark = 0.0;
  if (uLighting.z > 0.0) {
    float band = rimCoverage(d, HAIRLINE_WIDTH);
    if (band > 0.0) {
      float flank = 1.0 - abs(dot(n, LIGHT_AXIS));
      float strength = uLighting.z * mix(uLighting.w, 1.0, flank);
      float luma = dot(sharpAt(p), LUMA);
      dark = band * min(strength / max(luma, 0.35), 0.9);
    }
  }
  return dark;
}

float thumbHairline(vec2 p, vec2 n, float d) {
  return min((1.45 + 0.6 * abs(n.y)) * hairline(p, n, d), 0.95);
}

#if defined(GLASS_SLIDER) || defined(GLASS_SWITCH) || defined(GLASS_EXTENDED) || defined(GLASS_TAB_DISPERSION)
// On a thumb the whole face catches light. Keep saturated fills vivid through
// the glass, with a soft band of shade under the lit shoulder and at the ends.
vec3 thumbFace(vec3 seen, vec2 n, float depth, bool toggle) {
  float facing = dot(n, uLight);
  float flank = 1.0 - abs(facing);
  float shoulder = depth < 0.5 ? smoothstep(0.0, 0.5, depth) : (1.0 - smoothstep(0.5, 0.94, depth));
  float shade = max(facing, 0.0) * shoulder;
  float ends = flank * (1.0 - smoothstep(0.16, 0.56, depth));
  vec3 chroma = seen - dot(seen, LUMA);
  seen = mix(seen, vec3(1.0), 0.1) + 0.1 * chroma;
  float shoulderShade = toggle ? 0.16 : 0.05;
  if (toggle) {
    // Let dark backdrops keep their reflected light between the rail and rim.
    shade *= smoothstep(0.08, 0.26, dot(seen, LUMA));
    ends *= 1.35;
  }
  seen = min(seen, vec3(1.0)) * (1.0 - shoulderShade * shade - mix(0.07, 0.145, uOptics.x) * ends);
  return max(seen - 0.032 * shade, vec3(0.0));
}

vec3 finishThumb(vec3 seen, vec2 n, float d, bool toggle) {
  seen = finish(seen, n, d);
  float rawRim = rimCoverage(-d, uPixel * 0.9);
  if (rawRim > 0.0) {
    float rim = rawRim / max(coverage(d), 1e-4);
    seen *= 1.0 - rim * mix(0.16, (toggle ? 0.4 : 0.07) * (1.0 - abs(n.y)), uOptics.x);
  }
  return seen;
}

#endif
\`,Be=\`#version 300 es
precision highp float;

// The input is the premultiplied bar seen through a lifted tab or segment.
// Only the transmitted image disperses. Reflections sit on the glass surface.
uniform sampler2D uBar;
uniform sampler2D uBackdrop;
uniform vec4 uFragToLocal;
uniform vec4 uLocalToBackdrop;
uniform vec2 uOrigin;
uniform vec4 uBox; // centre, half extents in local points
uniform vec4 uRadii;
uniform vec4 uSplits;
uniform float uSmoothing;
uniform vec2 uLight;
uniform vec4 uLighting;
uniform vec4 uOptics;
uniform bool uSegment;
uniform float uLift;
uniform float uOpacity;
uniform float uPixel;
// The shadow the bar casts, and its body, when that has a canvas of its own: alpha (0: it hasn't)
uniform float uCast;
uniform vec4 uShadow;
uniform vec4 uCastBox;
uniform vec4 uCastRadii;
uniform vec4 uCastSplits;
uniform float uCastSmoothing;
out vec4 outColor;

#include "corners.glsl"
#include "lighting.glsl"

vec3 readLayer(vec2 uv, vec2 background) {
  vec4 glass = textureLod(uBar, uv, 0.0);
  // A ray leaving the bar lands on the page, including any text outside it.
  if (glass.a < 1.0) glass.rgb += (1.0 - glass.a) * textureLod(uBackdrop, background, 0.0).rgb;
  return glass.rgb;
}

void main() {
  vec2 texel = gl_FragCoord.xy - uOrigin;
  vec4 base = texelFetch(uBar, ivec2(texel), 0);
  vec2 p = gl_FragCoord.xy * uFragToLocal.xy + uFragToLocal.zw;
  // Follow the same continuous shoulders as the refracted selection, even mid-stretch.
  float radius = min(uBox.z, uBox.w);
  vec2 outLens = abs(p - uBox.xy) - uBox.zw;
  float depth = -max(outLens.x, outLens.y);
  vec2 n = vec2(0.0);
  // Most of the bar is outside the lens even before rounding its corners.
  if (depth > -HAIRLINE_WIDTH - uPixel) {
    Corner lens = cornerOf(p, uBox, uRadii, uSplits, uSmoothing);
    depth = -cornerDistance(lens, 0.0, n);
  }
  const float spectralDepth = 0.4;
  const float band = 14.0;
  if (depth > 0.0 && depth < band) {
    // Rotate the sampling axis 15 degrees before exchanging x and y.
    // Across the top the red image trails to the right, along the left
    // side it trails down. The order reverses at the opposite edge.
    vec2 axis = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n;
    // At full lift the outer samples reach 1/19 of the lens diameter.
    vec2 stepLocal = axis * (2.0 * radius * uLift * (1.0 / 57.0));
    vec2 invSize = 1.0 / vec2(textureSize(uBar, 0));
    vec2 uv = texel * invSize;
    vec2 stepUV = stepLocal * invSize / uFragToLocal.xy;
    vec2 bg = p * uLocalToBackdrop.xy + uLocalToBackdrop.zw;
    vec2 stepBG = stepLocal * uLocalToBackdrop.xy;

    // Seven equally spaced images with triangular spectral responses.
    // Reuse the centre read. Both sides contribute to green; the outermost pair has 0 green weight.
    vec3 w1 = readLayer(uv + stepUV, bg + stepBG);
    vec3 c1 = readLayer(uv - stepUV, bg - stepBG);
    vec3 w2 = readLayer(uv + 2.0 * stepUV, bg + 2.0 * stepBG);
    vec3 c2 = readLayer(uv - 2.0 * stepUV, bg - 2.0 * stepBG);
    vec3 w3 = readLayer(uv + 3.0 * stepUV, bg + 3.0 * stepBG);
    vec3 c3 = readLayer(uv - 3.0 * stepUV, bg - 3.0 * stepBG);
    vec3 sum = vec3(
      w1.r + 2.0 * w2.r + 3.0 * w3.r,
      3.0 * base.g + 2.0 * (w1.g + c1.g) + (w2.g + c2.g),
      c1.b + 2.0 * c2.b + 3.0 * c3.b
    );
    // UiUi's control foreground fades across a fixed 14-point edge band.
    float falloff = depth * (1.0 / band);
    float weight = (1.0 - falloff) * smoothstep(0.0, uPixel, depth);
    base.rgb = mix(base.rgb, base.a * sum * vec3(1.0 / 6.0, 1.0 / 9.0, 1.0 / 6.0), weight * uLift);
  }
  // Tabs keep the transmitted colours. Only the segment takes the thumb's face tint.
  vec2 fade = uSegment ? vec2(0.24, 0.65) : vec2(0.16, spectralDepth);
  if (depth > -HAIRLINE_WIDTH - uPixel && depth < radius * fade.y) {
    float face = coverage(-depth);
    float t = max(depth, 0.0) / max(radius, 1.0);
    if (face > 0.0) {
      vec3 seen = base.rgb / max(base.a, 1e-4);
      vec3 lit = uSegment ? thumbFace(seen, n, t, false) : seen;
      lit = finishThumb(lit, n, -depth, false);
      float weight = face * uLift * (1.0 - smoothstep(fade.x, fade.y, t));
      base.rgb = mix(base.rgb, base.a * lit, weight);
    }
    if (face < 1.0) {
      float edge = thumbHairline(p, n, -depth) * (1.0 - face) * uLift;
      base = mix(base, vec4(0.0, 0.0, 0.0, 1.0), edge);
    }
  }
  // As in glass.frag: rays through the lens saw the shadow, but it is drawn on another canvas.
  if (uCast > 0.0 && base.a < 1.0) {
    vec2 sp = p - uShadow.xy;
    float reach = uShadow.w + (uShadow.z > 0.0 ? 4.5 * uShadow.z : 0.8 * uPixel);
    vec2 so = abs(sp - uCastBox.xy) - uCastBox.zw;
    if (max(so.x, so.y) <= reach) {
      Corner body = cornerOf(sp, uCastBox, uCastRadii, uCastSplits, uCastSmoothing);
      float d = cornerDistanceOnly(body) - uShadow.w;
      float shade = uShadow.z > 0.0 ? 1.0 - gaussianEdge(d / uShadow.z) : coverage(d);
      base.a = max(0.0, 1.0 - (1.0 - base.a) / max(1.0 - uCast * shade, 1e-3));
    }
  }
  outColor = base * uOpacity;
}
\`;let Ve=\`uFragToLocal.uLocalToBackdrop.uLocalToFrost.uPixel.uBackdrop.uFrost.uFrosted.uInvFrostGamma.uLabels.uLabeled.uLabelMap.uSelectionColor.uBodyEnd.uInterior.uBodyBounds.uLensEnd.uLensKind.uLensExpansion.uPillEnd.uBox.uRadii.uSplits.uShape.uShapeTint.uShapeLight.uSmoothing.uOptics.uParams.uFace.uLighting.uSharp.uLight.uTint.uShadow.uCast.uCastBox.uCastRadii.uCastSplits.uCastSmoothing.uOpacity.uBar.uOrigin.uSegment.uLift\`.split(\`.\`),He=[0];function Ue(e){let t=e.shapes.length===1?e.shapes[0]:void 0;if(t&&t.role===\`body\`&&We(t))return{shapes:e.shapes,bodyEnd:1,lensEnd:1,merge:He};let n=[],r=0,i=0;for(let t of e.shapes)t.role!==\`body\`||!We(t)||(r+=1,n.length<8&&n.push(t));for(let t of e.shapes)t.role!==\`lens\`&&t.role!==\`thumb\`&&t.role!==\`slider\`||!We(t)||(i+=1,n.length<8&&n.push(t));for(let t of e.shapes)t.role!==\`pill\`||!We(t)||n.length<8&&n.push(t);let a=Math.min(r,8),o=Math.min(r+i,8);return{shapes:n,bodyEnd:a,lensEnd:o,merge:n.map((e,t)=>{let r=t<a?0:t<o?a:o,i=0;for(let a=r;a<t;a+=1){let t=n[a];t&&(i=Math.max(i,Ge(t,e)))}return i})}}function We(e){return e.alpha>0&&e.rect.width>0&&e.rect.height>0}function Ge(e,t){let n=Math.min(e.merge,t.merge,96);if(n<=0)return 0;if(e.fixedMerge&&t.fixedMerge)return n;let r=7.33*n/24,i=Math.abs(e.rect.x+e.rect.width/2-(t.rect.x+t.rect.width/2))-(e.rect.width+t.rect.width)/2,a=Math.abs(e.rect.y+e.rect.height/2-(t.rect.y+t.rect.height/2))-(e.rect.height+t.rect.height)/2,o=Math.max(i,a);if(e.taperMerge&&t.taperMerge&&o>0){let e=r*.8;if(o<e)return 2*o+n*(1-o/e)**2;let t=Math.max(0,(r-o)/(r-e));return 2*e*t*t*(3-2*t)}let s=Math.min(1,Math.max(0,(r-o)/r));return n*s*s*(3-2*s)}function Ke(t){let n=O;for(let r of t.shapes){let t=r.rect,i=e(r);n=A(n,F(t.x-i,t.y-i,t.width+2*i,t.height+2*i))}let r=qe(t);return r>0?P(n,r):n}function qe(e){let t=0;for(let n=1;n<e.bodyEnd;n+=1){let r=e.merge[n]??0;r>t&&(t+=(r-t)**2/(4*r))}return t}function Je(e){let t=[];for(let n of e)n===\`thumb\`?t.push(3,2):n===\`lens\`&&t.push(4,1,8);return t.push(5),[...new Set(t)]}let Ye=[{name:\`glass single\`,macro:\`GLASS_SINGLE\`},{name:\`glass pills\`,macro:\`GLASS_PILLS\`},{name:\`glass slider\`,macro:\`GLASS_SLIDER\`},{name:\`glass switch\`,macro:\`GLASS_SWITCH\`},{name:\`glass bar\`,macro:\`GLASS_BAR\`},{name:\`glass multi\`,macro:\`GLASS_MULTI\`},{name:\`glass extended\`,macro:\`GLASS_EXTENDED\`},{name:\`glass compact bar\`,macro:\`GLASS_COMPACT_BAR\`},{name:\`tab dispersion\`,macro:\`GLASS_TAB_DISPERSION\`,source:Be},{name:\`glass shadow\`,macro:\`GLASS_SHADOW\`}],Xe=Ye.map(({macro:e,source:t=Re})=>t.replace(/^(#version 300 es\\r?\\n)/,\`$1#define \${e}\\n#define REFLECTION_REACH \${60 .toFixed(1)}\\n\`).replace(\`#include "corners.glsl"\`,Le).replace(\`#include "lighting.glsl"\`,ze));function Ze(e){let t=e.shapes.length,n=e.bodyEnd,r=e.lensEnd-n,i=t-e.lensEnd;if(r===0&&i===0)return n===1&&!e.shapes[0]?.fixedMerge?0:5;if(n===1&&r===0&&i>0)return 1;if(n===0&&r===1&&i===0){let t=e.shapes[0]?.role;if(t===\`slider\`)return 2;if(t===\`thumb\`)return 3}return n===1&&r===1&&e.shapes[1]?.role===\`lens\`?4:6}function Qe(e){return e.appearance===\`dark\`?.8:1.4}let $e=5e5;function et(e){let{set:t}=e,[n,r,i,a]=e.scissor,o=(i-n)*(a-r);if(o<$e||!t.bodyEnd||t.lensEnd!==t.bodyEnd||!e.surface.material.shadow?.blur||e.cast)return null;let s=O,c=2+2*e.pixel;for(let e=0;e<t.bodyEnd;e+=1){let n=t.shapes[e];if(n.alpha<1)return null;let r=n.rect;s=A(s,F(r.x,r.y,r.width,r.height)),c+=(t.merge[e]??0)/4}let[l,u,d,f]=e.fragToLocal;if(!(l>0)||!u)return null;let[p,m,h,g]=P(s,c),_=Math.max(n,Math.floor((p-d)/l)),v=Math.max(r,Math.floor(((u<0?g:m)-f)/u)),y=Math.min(i,Math.ceil((h-d)/l)),b=Math.min(a,Math.ceil(((u<0?m:g)-f)/u));return _>=y||v>=b||o-(y-_)*(b-v)<$e?null:[_,v,y,b]}function tt(){return{box:new Float32Array(32).fill(NaN),radii:new Float32Array(32).fill(NaN),splits:new Float32Array(32).fill(NaN),shape:new Float32Array(32).fill(NaN),tint:new Float32Array(32).fill(NaN),light:new Float32Array(8).fill(NaN),smoothing:new Float32Array(8).fill(NaN),bodyEnd:NaN}}function nt(e,t,n){for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r])){for(;r<n;r+=1)e[r]=t[r];return!0}return!1}var rt=class{static begin(e){return it(e,0)}constructor(e,t){this.gl=e,this.programs=Array.from({length:10},()=>null),this.pending=Array.from({length:10},()=>null),this.failed=Array.from({length:10},()=>null),this.box=new Float32Array(32),this.radii=new Float32Array(32),this.splits=new Float32Array(32),this.shape=new Float32Array(32),this.tint=new Float32Array(32),this.light=new Float32Array(8),this.smoothing=new Float32Array(8),this.tabScissor=[0,0,0,0],this.tabFragToLocal=[0,0,0,0],this.bar=null,this.completion=l(e),this.parallel=this.completion!==null,this.programs[0]=this.finish(t??it(e,0)),this.empty=e.createTexture(),r(e).texture(0,this.empty),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4))}finish(e){let t=this.gl,n=c(t,e),i=p(t,n,Ve);return r(t).use(n),i.uBackdrop&&t.uniform1i(i.uBackdrop,0),i.uFrost&&t.uniform1i(i.uFrost,1),i.uLabels&&t.uniform1i(i.uLabels,2),i.uBar&&t.uniform1i(i.uBar,3),{program:n,u:i,held:tt()}}prepare(e,t=!1){t&&this.begin(9),this.begin(this.variant(e)),e.shapes[e.bodyEnd]?.selectionLens&&this.begin(8)}warmNext(e){if(this.gl.isContextLost())return!1;for(let t of e){let e=this.resolve(t);if(!(this.programs[e]||this.pending[e]||this.failed[e]))return this.begin(e),this.parallel||this.settle(),!0}return!1}settle(){let e=!1;for(let t=0;t<10;t+=1){let n=this.pending[t];if(n){if(!u(this.gl,n,this.completion)){e=!0;continue}this.pending[t]=null;try{this.programs[t]=this.finish(n)}catch(e){this.failed[t]=[e]}}}return e}isLinked(e){return this.programs[this.resolve(e)]!==null}begin(e){!this.programs[e]&&!this.pending[e]&&(this.pending[e]=it(this.gl,e))}resolve(e){return!this.parallel&&(e===1||e===4)?7:e}variant(e){return this.resolve(Ze(e))}programFor(e){let t=this.programs[e];if(t)return t;let n=this.failed[e];if(n)throw n[0];let r=this.programs[6],i=this.pending[e];return e!==8&&e!==9&&r&&this.parallel&&(!i||!u(this.gl,i,this.completion))?(this.begin(e),r):(this.pending[e]=null,t=this.finish(i??it(this.gl,e)),this.programs[e]=t,t)}draw(e){let[t,n,r,i]=e.scissor;if(r<=t||i<=n)return;let a=e.set.lensEnd===e.set.bodyEnd+1?e.set.shapes[e.set.bodyEnd]:null;if(a?.selectionLens&&a.lift>0&&a.alpha>0)this.drawTab(e,a);else{let t=this.programs[9],n=t&&et(e);t&&n?(this.drawGlass({...e,scissor:n}),this.drawGlass(e,t,n)):this.drawGlass(e)}}drawCast(e){let[t,n,r,i]=e.scissor;r<=t||i<=n||this.drawGlass({...e,cast:!0},this.programFor(9))}drawTab(e,t){let n=this.gl,[i,a,o,s]=e.scissor,[c,l,u,d]=e.fragToLocal,f=t.rect,p=Math.min(t.lift,1),g=f.x+f.width/2,v=f.y+f.height/2,y=(g-u)/c,b=(v-d)/l,x=f.width/(2*Math.abs(c)),S=f.height/(2*Math.abs(l)),C=Math.min(f.width,f.height)*p/19,w=Math.ceil(C/Math.abs(c))+1,T=Math.ceil(C/Math.abs(l))+1;if(y+x+w<=i||y-x-w>=o||b+S+T<=a||b-S-T>=s)return this.drawGlass(e);let E=Math.min(i,Math.max(i-w,Math.floor(y-x)-w)),D=Math.min(a,Math.max(a-T,Math.floor(b-S)-T)),O=Math.max(o,Math.min(o+w,Math.ceil(y+x)+w))-E,k=Math.max(s,Math.min(s+T,Math.ceil(b+S)+T))-D;if(!this.bar||this.bar.width<O||this.bar.height<k){let e=Math.max(this.bar?.width??0,Math.ceil(O/64)*64),t=Math.max(this.bar?.height??0,Math.ceil(k/64)*64);h(n,this.bar),this.bar=m(n,e,t)}let A=this.tabScissor;A[0]=0,A[1]=0,A[2]=O,A[3]=k;let j=this.tabFragToLocal;j[0]=c,j[1]=l,j[2]=u+E*c,j[3]=d+D*l;let M=r(n);M.framebuffer(this.bar.framebuffer),_(n),this.drawGlass({...e,framebuffer:this.bar.framebuffer,targetWidth:this.bar.width,targetHeight:this.bar.height,scissor:A,fragToLocal:j,blend:!1,opacity:1,cast:!1});let N=this.programFor(8);this.bind(e,N),M.texture(3,this.bar.texture),M.uniform2f(N.u.uOrigin,E,D);let P=e.set.bodyEnd;N.u.uBox&&n.uniform4fv(N.u.uBox,this.box,P*4,4),N.u.uRadii&&n.uniform4fv(N.u.uRadii,this.radii,P*4,4),N.u.uSplits&&n.uniform4fv(N.u.uSplits,this.splits,P*4,4),N.u.uSmoothing&&n.uniform1fv(N.u.uSmoothing,this.smoothing,P,1),this.setLighting(N.u,e.surface.material),M.uniform1i(N.u.uSegment,+(t.selectionLens===\`segment\`)),M.uniform1f(N.u.uLift,p);let F=e.cast&&P>0?e.surface.material.shadow:null;M.uniform1f(N.u.uCast,F?F.color[3]*this.shape[2]:0),F&&(this.setShadow(N.u,F),N.u.uCastBox&&n.uniform4fv(N.u.uCastBox,this.box,0,4),N.u.uCastRadii&&n.uniform4fv(N.u.uCastRadii,this.radii,0,4),N.u.uCastSplits&&n.uniform4fv(N.u.uCastSplits,this.splits,0,4),M.uniform1f(N.u.uCastSmoothing,this.smoothing[0])),M.uniform1f(N.u.uOpacity,Math.min(1,Math.max(0,e.opacity))),n.drawArrays(n.TRIANGLES,0,3)}setShadow(e,t){r(this.gl).uniform4f(e.uShadow,t?.x??0,t?.y??0,(t?.blur??0)/2,t?.spread??0)}setLighting(e,t){let n=r(this.gl);n.uniform4f(e.uOptics,+(t.appearance===\`dark\`),Math.max(0,t.bezel),Math.max(0,t.pull),t.falloff===0?0:Math.max(.5,t.falloff));let i=t.lightAngle??null;n.uniform2f(e.uLight,i===null?0:Math.cos(i),i===null?-1:Math.sin(i)),n.uniform4f(e.uLighting,t.shine,t.sheen,t.hairline,t.hairlineCap)}bind(e,t){let{surface:n}=e,{program:i,u:a}=t,[o,s,c,l]=e.scissor,u=r(this.gl);u.framebuffer(e.framebuffer),u.viewport(0,0,e.targetWidth,e.targetHeight),(e.cast||t!==this.programs[9])&&u.scissor(o,s,c-o,l-s),u.blend(e.blend),u.use(i);let d=(n.size.width>0?n.screen.width/n.size.width:1)||1,f=(n.size.height>0?n.screen.height/n.size.height:1)||1,p=n.screen.x,m=n.screen.y;u.uniform4f(a.uFragToLocal,e.fragToLocal[0],e.fragToLocal[1],e.fragToLocal[2],e.fragToLocal[3]);let h=e.viewport.width,g=e.viewport.height;if(a.uLocalToBackdrop&&u.uniform4f(a.uLocalToBackdrop,d/h,f/g,p/h,m/g),e.frost&&a.uLocalToFrost){let[t,n]=e.frost.uvScale;u.uniform4f(a.uLocalToFrost,d*t,f*n,p*t,m*n)}u.uniform1f(a.uPixel,e.pixel),u.texture(0,e.backdrop)}setBodyBounds(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0,o=0,s=!0,c=0,l=0,u=0,d=0;for(let e=0;e<t;e+=1){let t=4*e,f=Math.min(this.box[t+2]+Math.max(Math.abs(this.splits[t+2]),Math.abs(this.splits[t+3])),this.box[t+3]+Math.max(Math.abs(this.splits[t]),Math.abs(this.splits[t+1]))),p=this.shape[t+3];n=Math.min(n,this.box[t]-this.box[t+2]),r=Math.min(r,this.box[t+1]-this.box[t+3]),i=Math.max(i,this.box[t]+this.box[t+2]),a=Math.max(a,this.box[t+1]+this.box[t+3]),s&&=this.shape[t+2]===1,o+=p/4,f>l?(c=e,l=f,d=u+p):d=Math.max(d,f+p),u=Math.max(u,f)+p/4}let f=c*4,p=Math.max(this.radii[f],this.radii[f+1],this.radii[f+2],this.radii[f+3]);e.uInterior&&this.gl.uniform2f(e.uInterior,c,Math.max(d,p)),e.uBodyBounds&&(s?this.gl.uniform4f(e.uBodyBounds,n-o,r-o,i+o,a+o):this.gl.uniform4f(e.uBodyBounds,0,0,-1,-1))}drawGlass(e,t=this.programFor(this.variant(e.set)),n){let i=this.gl,{surface:a,set:o}=e,s=a.material;this.bind(e,t);let{u:c,held:l}=t,u=r(i);c.uFrost&&u.texture(1,e.frost?.texture??this.empty),u.uniform1i(c.uFrosted,+!!e.frost),e.frost&&u.uniform1f(c.uInvFrostGamma,1/e.frost.gamma),c.uLabels&&u.texture(2,e.labels?.texture??this.empty);let d=o.shapes[0],f=e.labels&&d?.selectionColor,p=f?2:e.labels?1:d?.selectionColor?-1:0;f&&u.uniform4f(c.uSelectionColor,f[0],f[1],f[2],f[3]),u.uniform1i(c.uLabeled,p);let m=e.labels?.map,h=(f||d?.stretchLabels)&&d?.rect,g=m?m[0]*(h?a.size.width/h.width:1):0,_=m?m[1]*(h?a.size.height/h.height:1):0,v=m?m[2]-(h?h.x*g:0):0,y=m?m[3]-(h?h.y*_:0):0;u.uniform4f(c.uLabelMap,g,_,v,y);let b=o.shapes.length,x=this.box,S=this.radii,C=this.splits,w=this.shape,T=this.tint,E=n?0:b;for(let e=0;e<E;e+=1){let t=o.shapes[e],n=t.rect,r=e*4,i=n.width/2,a=n.height/2;x[r]=n.x+i,x[r+1]=n.y+a,x[r+2]=i,x[r+3]=a;let s=t.radii,c=s[0],l=s[1],u=s[2],d=s[3];S[r]=c,S[r+1]=l,S[r+2]=u,S[r+3]=d;let f=c>=.001&&c===l&&c===u&&c===d;C[r]=f?0:a*(2*c/Math.max(c+d,.001)-1),C[r+1]=f?0:a*(2*l/Math.max(l+u,.001)-1),C[r+2]=f?0:i*(2*c/Math.max(c+l,.001)-1),C[r+3]=f?0:i*(2*d/Math.max(d+u,.001)-1),w[r]=Math.min(1,Math.max(0,t.lift)),w[r+1]=t.magnify>0?t.magnify:1,w[r+2]=Math.min(1,t.alpha),w[r+3]=o.merge[e]??0;let p=t.tint;T[r]=p?p[0]:0,T[r+1]=p?p[1]:0,T[r+2]=p?p[2]:0,T[r+3]=p?p[3]:0,this.light[e]=Math.min(1,Math.max(0,t.light)),this.smoothing[e]=Math.min(1,Math.max(0,t.smoothing??1))}let D=l.bodyEnd!==o.bodyEnd;if(D&&(u.uniform1i(c.uBodyEnd,o.bodyEnd),l.bodyEnd=o.bodyEnd),u.uniform1i(c.uLensEnd,o.lensEnd),o.lensEnd>o.bodyEnd){let e=o.lensEnd===o.bodyEnd+1?o.shapes[o.bodyEnd]:null,t=e?.role===\`slider\`?1:e?.role===\`thumb\`?2:e?.selectionLens?3:0;(t===2||t===3)&&u.uniform1f(c.uLensExpansion,e?.expansion??e?.lift??0),u.uniform1i(c.uLensKind,t)}if(u.uniform1i(c.uPillEnd,b),b>0){let e=nt(l.box,x,b*4),t=nt(l.radii,S,b*4),n=nt(l.splits,C,b*4),r=nt(l.shape,w,b*4);e&&c.uBox&&i.uniform4fv(c.uBox,x,0,b*4),t&&c.uRadii&&i.uniform4fv(c.uRadii,S,0,b*4),n&&c.uSplits&&i.uniform4fv(c.uSplits,C,0,b*4),r&&c.uShape&&i.uniform4fv(c.uShape,w,0,b*4),(c.uInterior||c.uBodyBounds)&&o.bodyEnd>0&&(D||e||t||n||r)&&this.setBodyBounds(c,o.bodyEnd),nt(l.tint,T,b*4)&&c.uShapeTint&&i.uniform4fv(c.uShapeTint,T,0,b*4),nt(l.light,this.light,b)&&c.uShapeLight&&i.uniform1fv(c.uShapeLight,this.light,0,b),nt(l.smoothing,this.smoothing,b)&&c.uSmoothing&&i.uniform1fv(c.uSmoothing,this.smoothing,0,b)}let O=Math.min(1,Math.max(0,e.opacity));u.uniform1f(c.uOpacity,O),this.setLighting(c,s);let k=s.shadow;u.uniform3f(c.uParams,Math.min(1,Math.max(0,s.dispersion)),Math.min(1,Math.max(0,s.dim)),k?k.color[3]:0),u.uniform2f(c.uSharp,s.sharp,s.rimSharp),u.uniform4f(c.uFace,s.lift,s.gain,s.curve,s.saturation);let A=s.tint;if(A?u.uniform4f(c.uTint,A[0],A[1],A[2],A[3]):u.uniform4f(c.uTint,0,0,0,0),this.setShadow(c,k),u.uniform1f(c.uCast,+!!e.cast),n){let[t,r,i,a]=e.scissor,[o,s,c,l]=n;this.strip(t,r,i,s),this.strip(t,l,i,a),this.strip(t,s,o,l),this.strip(c,s,i,l)}else i.drawArrays(i.TRIANGLES,0,3)}strip(e,t,n,i){if(e>=n||t>=i)return;let a=this.gl;r(a).scissor(e,t,n-e,i-t),a.drawArrays(a.TRIANGLES,0,3)}dispose(){for(let e=0;e<10;e+=1){let t=this.programs[e];t&&(this.gl.deleteProgram(t.program),this.programs[e]=null);let n=this.pending[e];n&&(d(this.gl,n),this.pending[e]=null)}h(this.gl,this.bar),this.gl.deleteTexture(this.empty)}};function it(e,t){let n=Ye[t];return s(e,n.name,Se,Xe[t])}var at=\`#version 300 es
// What is behind one glass surface, in one texel: the mean luma of its backdrop, how much the
// luma varies (contrast), the share that is bright, and how much fine detail there is (luma
// steps between points 1.5 px apart: high over text, low over photos and flat color). The body
// box is sampled on a 16 x 16 grid, jittered per cell, which is plenty for statistics. One draw
// measures every surface over the same backdrop: texel x reads box x - uOffset.
precision highp float;
precision highp int;

uniform sampler2D uBackdrop;
uniform vec2 uViewport;
// each body's box in screen CSS px: left, top, right, bottom
uniform vec4 uBoxes[64];
// the texel of uBoxes[0]
uniform int uOffset;

out vec4 outColor;

const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
const int GRID = 16;

void main() {
  vec4 box = uBoxes[int(gl_FragCoord.x) - uOffset];
  vec2 size = box.zw - box.xy;
  float sum = 0.0;
  float squares = 0.0;
  float bright = 0.0;
  float detail = 0.0;
  vec2 invViewport = 1.0 / uViewport;
  vec2 offset = 1.5 * invViewport;
  vec2 baseUv = box.xy * invViewport;
  vec2 stepUv = size / float(GRID) * invViewport;
  for (int y = 0; y < GRID; y += 1) {
    for (int x = 0; x < GRID; x += 1) {
      // A fixed jitter per cell (a cheap hash) keeps a regular grid from locking onto text lines.
      vec2 cell = vec2(float(x), float(y));
      vec2 jitter = fract(sin(vec2(dot(cell, vec2(12.9898, 78.233)), dot(cell, vec2(39.3468, 11.135)))) * 43758.5453);
      vec2 uv = baseUv + (cell + jitter) * stepUv;
      float l = dot(textureLod(uBackdrop, uv, 0.0).rgb, LUMA);
      float across = dot(textureLod(uBackdrop, uv + vec2(offset.x, 0.0), 0.0).rgb, LUMA);
      float down = dot(textureLod(uBackdrop, uv + vec2(0.0, offset.y), 0.0).rgb, LUMA);
      detail += abs(across - l) + abs(down - l);
      sum += l;
      squares += l * l;
      bright += step(0.6, l);
    }
  }
  float n = float(GRID * GRID);
  float mean = sum / n;
  float deviation = sqrt(max(squares / n - mean * mean, 0.0));
  outColor = vec4(mean, min(deviation * 2.0, 1.0), bright / n, min(detail / n * 2.0, 1.0));
}
\`;let ot=[\`uBackdrop\`,\`uViewport\`,\`uBoxes\`,\`uOffset\`];var st=class e{static begin(e){return s(e,\`measure\`,Se,at)}constructor(t,n){this.gl=t,this.program=null,this.u=null,this.linkPolledAt=-1/0,this.idle=[],this.pending=[],this.ids=[],this.queued=[],this.boxes=new Float32Array(256),this.bytes=new Uint8Array(256),this.waiting=new Map,this.gathering=!1,this.readAt=-1/0,this.completion=l(t),this.linking=n===void 0?this.completion===null?null:e.begin(t):n,this.target=m(t,64,1);for(let e=0;e<3;e+=1){let e=t.createBuffer();this.idle.push({buffer:e,sync:null,ids:[]})}}linked(){if(this.program)return!0;let t=this.linking;if(!t){if(this.completion!==null||this.gl.isContextLost())return!1;t=e.begin(this.gl)}if(this.completion!==null){let e=performance.now();if(e-this.linkPolledAt<4||(this.linkPolledAt=e,!u(this.gl,t,this.completion)))return!1}this.linking=null;let n=this.gl,i=c(n,t);return this.program=i,this.u=p(n,i,ot),r(n).use(i),n.uniform1i(this.u.uBackdrop,0),!0}get busy(){return this.pending.length>0||this.waiting.size>0}nextPollMs(e){if(this.pending.length>0||this.waiting.size>0&&!this.program)return e;if(this.waiting.size>0&&this.idle.length>0){let t=120-(performance.now()-this.readAt);return Math.max(e,Math.ceil(t))}return-1}measure(e,t,n,r){this.measureDims(e,t,n,r.width,r.height)}measureDims(e,t,n,r,i){if(!(n[2]-n[0]<1||n[3]-n[1]<1)){if(!this.gathering){if(performance.now()-this.readAt<120||this.idle.length===0||!this.linked()){this.waiting.set(e,{backdrop:t,box:n,width:r,height:i});return}this.gathering=!0}if(this.ids.length>=64){this.waiting.set(e,{backdrop:t,box:n,width:r,height:i});return}this.waiting.delete(e),this.ids.push(e),this.queued.push({backdrop:t,box:n,width:r,height:i})}}awaits(e){return this.waiting.has(e)}forget(){let e=[...this.waiting.keys()];return this.waiting.clear(),this.queued.length=0,this.ids=[],this.gathering=!1,e}flush(){if(this.gathering=!1,!this.ids.length)return;this.readAt=performance.now();let e=this.idle.pop();if(!e){this.ids=[],this.queued.length=0;return}let t=this.gl;this.draw(),r(t).readFrom(this.target.framebuffer),t.bindBuffer(t.PIXEL_PACK_BUFFER,e.buffer),t.bufferData(t.PIXEL_PACK_BUFFER,256,t.STREAM_READ),t.readPixels(0,0,64,1,t.RGBA,t.UNSIGNED_BYTE,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),e.sync=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);let n=e.ids;n.length=0,e.ids=this.ids,this.ids=n,this.pending.push(e),t.flush()}draw(){let e=this.gl,t=this.queued,n=this.program,i=this.u;if(!n||!i){t.length=0;return}let a=r(e);a.framebuffer(this.target.framebuffer),_(e),a.viewport(0,0,64,1),a.blend(!1),a.use(n);for(let n=0;n<t.length;){let r=t[n],o=n+1;for(;o<t.length;){let e=t[o];if(e.backdrop!==r.backdrop||e.width!==r.width||e.height!==r.height)break;o+=1}let s=o-n;for(let e=0;e<s;e+=1){let r=t[n+e].box,i=e*4;this.boxes[i]=r[0],this.boxes[i+1]=r[1],this.boxes[i+2]=r[2],this.boxes[i+3]=r[3]}a.scissor(n,0,s,1),a.texture(0,r.backdrop),a.uniform2f(i.uViewport,r.width,r.height),a.uniform1i(i.uOffset,n),e.uniform4fv(i.uBoxes,this.boxes,0,s*4),e.drawArrays(e.TRIANGLES,0,3),n=o}t.length=0}collect(){let e=this.gl;if(e.isContextLost())return[];if(this.waiting.size>0&&this.idle.length>0&&performance.now()-this.readAt>=120){let e=[...this.waiting];this.waiting.clear();for(let[t,{backdrop:n,box:r,width:i,height:a}]of e)this.measureDims(t,n,r,i,a);this.flush()}let t=[],n=this.bytes;for(;this.pending.length&&!e.isContextLost();){let r=this.pending[0],i=r.sync;if(i&&e.getSyncParameter(i,e.SYNC_STATUS)!==e.SIGNALED)break;this.pending.shift(),i&&e.deleteSync(i),r.sync=null,e.bindBuffer(e.PIXEL_PACK_BUFFER,r.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,n),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);let a=r.ids;for(let e=0;e<a.length;e+=1){let r=e*4;t.push({id:a[e],luma:(n[r]??0)/255,contrast:(n[r+1]??0)/255,bright:(n[r+2]??0)/255,detail:(n[r+3]??0)/255})}a.length=0,this.idle.push(r)}return t}reset(){let e=this.gl;this.forget(),this.readAt=-1/0;for(let t of this.pending)t.sync&&e.deleteSync(t.sync),t.sync=null,t.ids=[],this.idle.push(t);this.pending.length=0}dispose(){let e=this.gl;for(let t of[...this.idle,...this.pending])t.sync&&e.deleteSync(t.sync),e.deleteBuffer(t.buffer);this.idle.length=0,this.pending.length=0,h(e,this.target),this.program&&e.deleteProgram(this.program),d(e,this.linking),this.program=null,this.linking=null}},ct=\`#version 300 es
// Paints one display list item: a rounded, bordered box, its outer box-shadows, or a bitmap,
// clipped by its chain of (rounded) clips. Output is premultiplied, blended ONE, 1 - SRC_ALPHA.
precision highp float;
precision highp int;

in vec4 vPos;
in vec2 vUv;
flat in vec4 vGeom;
flat in vec4 vRadii;
flat in vec4 vPaint;
flat in vec4 vExtra;
flat in vec4 vSubRadii;
flat in vec4 vInk;
flat in vec4 vClipBox;
flat in vec4 vClipRadii;
flat in vec3 vBaseSigma;
flat in ivec4 vMeta;

uniform highp sampler2D uScroll;
uniform highp sampler2D uClips;
uniform sampler2D uPage[4];

out vec4 outColor;

// Signed distance to a rounded box centred at the origin, radii clockwise from the top left
// (y grows downwards).
float roundedBox(vec2 p, vec2 halfSize, vec4 radii) {
  float radius = p.x < 0.0 ? (p.y < 0.0 ? radii.x : radii.w) : (p.y < 0.0 ? radii.y : radii.z);
  radius = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - halfSize + radius;
  return (q.x > 0.0 && q.y > 0.0 ? length(q) : max(q.x, q.y)) - radius;
}

float cover(float d) {
  return clamp(0.5 - d * vGeom.w, 0.0, 1.0);
}

// Abramowitz-Stegun erf: the share of a Gaussian blob past a straight edge.
float gaussianEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  float e = 1.0 - 1.0 / (t2 * t2);
  return 0.5 * (1.0 + sign(x) * e);
}

vec2 scrollOffset(int index) {
  return texelFetch(uScroll, ivec2(index & 1023, index >> 10), 0).xy;
}

float clipCoverage(vec2 p) {
  float amount = cover(roundedBox(p - vClipBox.xy, vClipBox.zw, vClipRadii));
  if (amount <= 0.0) return 0.0;
  int index = vMeta.z;
  for (int depth = 1; depth < 8; depth += 1) {
    if (index < 0) break;
    ivec2 at = ivec2((index & 255) * 3, index >> 8);
    vec4 rect = texelFetch(uClips, at, 0);
    vec4 radii = texelFetch(uClips, at + ivec2(1, 0), 0);
    vec4 link = texelFetch(uClips, at + ivec2(2, 0), 0);
    vec2 shift = scrollOffset(int(link.x + 0.5)) - vBaseSigma.xy;
    vec2 halfC = rect.zw * 0.5;
    amount *= cover(roundedBox(p - rect.xy - shift - halfC, halfC, radii));
    if (amount <= 0.0) return 0.0;
    index = int(link.y + (link.y < 0.0 ? -0.5 : 0.5));
  }
  return amount;
}

void main() {
  vec2 halfSize = vGeom.xy;
  vec2 p = vPos.zw;
  int kind = vMeta.x;
  int flags = vMeta.w;
  vec4 color;
  if (kind == 1) {
    vec2 uv = clamp(vUv, vPaint.xy, vPaint.zw);
    // Sampler arrays require constant indices in GLSL ES 3.00. The choice is flat
    // over each quad, and every atlas page has only level zero and linear filtering.
    int page = (flags >> 2) & 3;
    if (page == 0) color = textureLod(uPage[0], uv, 0.0);
    else if (page == 1) color = textureLod(uPage[1], uv, 0.0);
    else if (page == 2) color = textureLod(uPage[2], uv, 0.0);
    else color = textureLod(uPage[3], uv, 0.0);
    if (!any(notEqual(color, vec4(0.0)))) discard;
    // Most bitmaps (text runs) are square: no rounded box to cover.
    if ((flags & 1) != 0) color *= cover(roundedBox(p, halfSize, vRadii));
  } else if (kind == 2) {
    float outer = cover(roundedBox(p, halfSize, vRadii));
    // An outer shadow only shows outside the border box it belongs to.
    if (outer >= 1.0) discard;
    float d = roundedBox(p - vExtra.xy, vExtra.zw, vSubRadii);
    float shade = (flags & 2) != 0 ? 1.0 - gaussianEdge(d * vBaseSigma.z) : cover(d);
    color = vInk * (shade * (1.0 - outer));
  } else {
    float outer = cover(roundedBox(p, halfSize, vRadii));
    if (outer <= 0.0) discard;
    vec4 fill = vPaint * outer;
    if ((flags & 2) != 0) {
      float inner = vExtra.z > 0.0 && vExtra.w > 0.0
        ? cover(roundedBox(p - vExtra.xy, vExtra.zw, vSubRadii))
        : 0.0;
      vec4 ring = vInk * max(outer - inner, 0.0);
      color = ring + fill * (1.0 - ring.a);
    } else {
      color = fill;
    }
  }
  // Empty bitmap texels and the masked centre of an outer shadow stay zero
  // under every clip. Avoid the chain of dependent texture reads there.
  float clipped = 1.0;
  if (vMeta.y != 0 && any(notEqual(color, vec4(0.0)))) clipped = clipCoverage(vPos.xy);
  outColor = color * (vGeom.z * clipped);
}
\`,lt=\`#version 300 es
// Display list items as instanced quads (four vertices from gl_VertexID, no vertex buffer).
// Items are captured in viewport CSS px. Each frame they shift by how far their scroller has
// moved, and items owned by a glass surface also follow that surface (anchor -> now).
precision highp float;
precision highp int;

layout(location = 0) in vec4 aRect;
layout(location = 1) in vec4 aRadii;
// box: fill; bitmap: uv rect in its atlas page (all colors premultiplied)
layout(location = 2) in vec4 aPaint;
// box: border widths (top, right, bottom, left); shadow: sigma, spread, x, y; bitmap: 1 / page size, sampler index
layout(location = 3) in vec4 aExtra;
// box: border color; shadow: color
layout(location = 4) in vec4 aInk;
// kind, clip index (-1 none), scroller index, opacity
layout(location = 5) in vec4 aMeta;
// the owner's screen origin and scale when the item was captured
layout(location = 6) in vec4 aAnchor;
// owner slot (0: the page)
layout(location = 7) in vec4 aOwner;

uniform highp sampler2D uScroll;
uniform highp sampler2D uOwners;
uniform highp sampler2D uClips;
// 0: the target is the viewport; 1: the target is one surface's own canvas space (labels)
uniform int uSpace;
// label space: where local (0, 0) of the surface lands, in CSS px (the bleed)
uniform vec2 uLocalOrigin;
// target device px per CSS px
uniform float uScale;
// target size in device px
uniform vec2 uTarget;
// target region in device px [x0, y0, x1, y1]; quads wholly outside are culled
uniform vec4 uCull;
// 1: draw only the page's items in the scrollers the scroll table marks (its third number)
uniform int uOnly;

out vec4 vPos;
out vec2 vUv;
flat out vec4 vGeom;
flat out vec4 vRadii;
flat out vec4 vPaint;
flat out vec4 vExtra;
flat out vec4 vSubRadii;
flat out vec4 vInk;
flat out vec4 vClipBox;
flat out vec4 vClipRadii;
flat out vec3 vBaseSigma;
flat out ivec4 vMeta;

// xy: how far the scroller has moved; z: 1 when it is marked (see uOnly).
vec3 scrollerAt(int index) {
  return texelFetch(uScroll, ivec2(index & 1023, index >> 10), 0).xyz;
}

// The item's clip chain against its whole quad [low, high] (item space), walked as
// items.frag's clipCoverage walks it: at most 8 clips. Returns -2 when one clip leaves every
// fragment of the quad uncovered, else the chain to apply per fragment, with the clips at its
// head that cover every fragment fully peeled off (-1 when they all do). Outputs the first
// active clip's resolved box, radii and next index so single-clip items do zero texelFetches
// in the fragment shader. \\\`margin\\\` keeps both tests at least two output pixels clear of AA.
int clipChain(
  int first,
  vec2 base,
  vec2 low,
  vec2 high,
  float margin,
  out vec4 firstBox,
  out vec4 firstRadii,
  out int firstNext
) {
  firstBox = vec4(0.0);
  firstRadii = vec4(0.0);
  firstNext = -1;
  vec4 origBox = vec4(0.0);
  vec4 origRadii = vec4(0.0);
  int origNext = -1;
  int index = first;
  int start = first;
  bool peeling = true;
  for (int depth = 0; depth < 8; depth += 1) {
    if (index < 0) return start;
    ivec2 at = ivec2((index & 255) * 3, index >> 8);
    vec4 rect = texelFetch(uClips, at, 0);
    vec4 radii = texelFetch(uClips, at + ivec2(1, 0), 0);
    vec4 link = texelFetch(uClips, at + ivec2(2, 0), 0);
    vec2 cMin = rect.xy + scrollerAt(int(link.x + 0.5)).xy - base;
    vec2 cMax = cMin + rect.zw;
    // Wholly outside: the rounded box distance is at least the margin, so cover() is 0.
    if (high.x <= cMin.x - margin || high.y <= cMin.y - margin || low.x >= cMax.x + margin || low.y >= cMax.y + margin) return -2;
    int next = int(link.y + (link.y < 0.0 ? -0.5 : 0.5));
    vec2 cHalf = rect.zw * 0.5;
    vec4 cBox = vec4(cMin + cHalf, cHalf);
    if (depth == 0) {
      origBox = cBox;
      origRadii = radii;
      origNext = next;
    }
    // Wholly inside: inside the rect shrunk by the margin and clear of every corner's square
    // (radius plus margin) the distance is at most -margin, so cover() is exactly 1.
    vec2 inLow = cMin + margin;
    vec2 inHigh = cMax - margin;
    bool inside = low.x >= inLow.x && low.y >= inLow.y && high.x <= inHigh.x && high.y <= inHigh.y
      && !(low.x < inLow.x + radii.x && low.y < inLow.y + radii.x)
      && !(high.x > inHigh.x - radii.y && low.y < inLow.y + radii.y)
      && !(high.x > inHigh.x - radii.z && high.y > inHigh.y - radii.z)
      && !(low.x < inLow.x + radii.w && high.y > inHigh.y - radii.w);
    if (peeling && inside) {
      start = next;
    } else {
      if (peeling) {
        firstBox = cBox;
        firstRadii = radii;
        firstNext = next;
      }
      peeling = false;
    }
    index = next;
  }
  // A chain longer than 8 keeps its start, so the fragment walks the same 8 clips.
  if (index >= 0) {
    firstBox = origBox;
    firstRadii = origRadii;
    firstNext = origNext;
    return first;
  }
  return start;
}

void main() {
  int kind = int(aMeta.x + 0.5);
  int slot = int(aOwner.x + 0.5);
  vec4 now = slot > 0 ? texelFetch(uOwners, ivec2(0, slot), 0) : vec4(0.0, 0.0, 1.0, 1.0);
  vec2 base = slot > 0 ? texelFetch(uOwners, ivec2(1, slot), 0).xy : vec2(0.0);
  // Item space: capture coordinates plus scrolling. An owned item moves with its surface, so
  // the scrolling the surface itself already shows (its base scroller) is taken out.
  vec3 scroller = scrollerAt(int(aMeta.z + 0.5));
  vec2 shift = scroller.xy - base;
  vec4 rect = vec4(aRect.xy + shift, aRect.zw);

  // Item space -> target CSS px is a scale and an offset.
  vec2 scale = vec2(1.0);
  vec2 offset = vec2(0.0);
  if (slot > 0) {
    vec2 anchorScale = max(aAnchor.zw, vec2(1e-4));
    if (uSpace == 1) {
      scale = 1.0 / anchorScale;
      offset = uLocalOrigin - aAnchor.xy * scale;
    } else {
      scale = now.zw / anchorScale;
      offset = now.xy - aAnchor.xy * scale;
    }
  } else if (uSpace == 1) {
    offset = uLocalOrigin;
  }
  float invPixel = uScale * min(scale.x, scale.y);
  float pixel = 1.0 / invPixel;

  float grow = 0.0;
  if (kind == 0) grow = pixel;
  if (kind == 2) grow = aExtra.y + 3.0 * aExtra.x + max(abs(aExtra.z), abs(aExtra.w)) + pixel;
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vec2 origin = rect.xy - grow;
  vec2 span = rect.zw + 2.0 * grow;
  vec2 point = origin + corner * span;

  vec2 low = (origin * scale + offset) * uScale;
  vec2 high = ((origin + span) * scale + offset) * uScale;
  bool outside = high.x <= uCull.x || high.y <= uCull.y || low.x >= uCull.z || low.y >= uCull.w || aMeta.w <= 0.0;
  if (uOnly == 1 && (slot > 0 || scroller.z < 0.5)) outside = true;
  int clip = int(aMeta.y + (aMeta.y < 0.0 ? -0.5 : 0.5));
  vec4 firstBox = vec4(0.0);
  vec4 firstRadii = vec4(0.0);
  int firstNext = -1;
  if (!outside && clip >= 0) {
    // The fragment's point never leaves the quad by more than a pixel (multisampling); a whole
    // pixel past that, plus a float margin, both clip tests stay exact.
    clip = clipChain(clip, base, origin, origin + span, 2.0 * pixel + 0.0625, firstBox, firstRadii, firstNext);
    if (clip == -2) outside = true;
  }
  vec2 target = (point * scale + offset) * uScale;
  // Targets are stored top row first, so CSS y grows with clip-space y.
  gl_Position = outside ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(target / uTarget * 2.0 - 1.0, 0.0, 1.0);

  vec2 halfSize = rect.zw * 0.5;
  vPos = vec4(point, point - rect.xy - halfSize);
  vUv = kind == 1 ? mix(aPaint.xy, aPaint.zw, corner) : vec2(0.0);
  vGeom = vec4(halfSize, aMeta.w, invPixel);
  vRadii = aRadii;
  vInk = aInk;
  vClipBox = firstBox;
  vClipRadii = firstRadii;
  int flags = max(max(aRadii.x, aRadii.y), max(aRadii.z, aRadii.w)) > 0.0 ? 1 : 0;
  float invSigma = 0.0;
  if (kind == 1) {
    // Stay half a texel inside the source rect so filtering never reads a neighbour.
    vPaint = vec4(
      min(aPaint.xy, aPaint.zw) + aExtra.xy * 0.5,
      max(aPaint.xy, aPaint.zw) - aExtra.xy * 0.5
    );
    flags |= (int(aExtra.z + 0.5) & 3) << 2;
    vExtra = vec4(0.0);
    vSubRadii = vec4(0.0);
  } else if (kind == 2) {
    float spread = aExtra.y;
    vPaint = vec4(0.0);
    vExtra = vec4(aExtra.zw, max(halfSize + spread, vec2(0.0)));
    vSubRadii = vec4(
      aRadii.x > 0.0 ? max(aRadii.x + spread, 0.0) : 0.0,
      aRadii.y > 0.0 ? max(aRadii.y + spread, 0.0) : 0.0,
      aRadii.z > 0.0 ? max(aRadii.z + spread, 0.0) : 0.0,
      aRadii.w > 0.0 ? max(aRadii.w + spread, 0.0) : 0.0
    );
    if (aExtra.x > 0.0) {
      invSigma = 1.0 / aExtra.x;
      flags |= 2;
    }
  } else {
    vPaint = aPaint;
    if (max(max(aExtra.x, aExtra.y), max(aExtra.z, aExtra.w)) > 0.0) {
      flags |= 2;
      vec2 innerLow = vec2(aExtra.w, aExtra.x);
      vec2 innerHalf = max(rect.zw - vec2(aExtra.y + aExtra.w, aExtra.x + aExtra.z), vec2(0.0)) * 0.5;
      vExtra = vec4(innerLow + innerHalf - halfSize, innerHalf);
      vSubRadii = max(
        aRadii - vec4(max(aExtra.w, aExtra.x), max(aExtra.x, aExtra.y), max(aExtra.y, aExtra.z), max(aExtra.z, aExtra.w)),
        vec4(0.0)
      );
    } else {
      vExtra = vec4(0.0);
      vSubRadii = vec4(0.0);
    }
  }
  vBaseSigma = vec3(base, invSigma);
  vMeta = ivec4(kind, clip >= 0 ? 1 : 0, firstNext, flags);
}
\`;let ut=[\`uScroll\`,\`uOwners\`,\`uClips\`,\`uPage\`,\`uSpace\`,\`uLocalOrigin\`,\`uScale\`,\`uTarget\`,\`uCull\`,\`uOnly\`],dt=new Float32Array(32);function ft(e,t,n,r,i,a){let o=(i[0]-1)/r,s=(i[1]-1)/r,c=(i[2]+1)/r,l=(i[3]+1)/r,u=[],d=-1,f=-1,p=-1;for(let i of e)for(let e=i.start;e<i.start+i.count;e+=1){let m=e*32;if(!(t[m+23]>0))continue;let h=t[m+22]*4;if(a&&!(n[h+2]>=.5))continue;let g=t[m+20],_=0;g===0?_=1/r:g===2&&(_=t[m+13]+3*t[m+12]+Math.max(Math.abs(t[m+14]),Math.abs(t[m+15]))+1/r);let v=t[m]+(n[h]??0)-_,y=t[m+1]+(n[h+1]??0)-_;if(v>=c||y>=l||v+t[m+2]+2*_<=o||y+t[m+3]+2*_<=s)continue;let b=g===1?i.page:-1;d>=0&&b>=0&&p>=0&&b!==p&&(u.push({start:d,count:f-d,page:p}),d=-1,p=-1),d<0&&(d=e),b>=0&&(p=b),f=e+1}return d>=0&&u.push({start:d,count:f-d,page:p}),u}var pt=class e{static begin(e){return s(e,\`item\`,lt,ct)}constructor(t,n){this.gl=t,this.vaos=new Map,this.groups=new Map,this.data=new Float32Array,this.clipVersion=-1,this.frameScroll=new Float32Array(4),this.frameScrollVersion=NaN,this.uploadedScrollVersion=NaN,this.frameOwners=null,this.ownersStale=!1,this.program=c(t,n??e.begin(t)),this.u=p(t,this.program,ut),this.buffer=t.createBuffer(),this.scroll=new b(t,1024,4),this.scrollOnly=new b(t,1024,4),this.owners=new b(t,2,5),this.clips=new b(t,768,6),this.empty=t.createTexture(),r(t).texture(0,this.empty),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),r(t).use(this.program),t.uniform1i(this.u.uScroll,4),t.uniform1i(this.u.uOwners,5),t.uniform1i(this.u.uClips,6),t.uniform1iv(this.u.uPage,Int32Array.from({length:4},(e,t)=>7+t)),this.scroll.upload(new Float32Array(4),1),this.scrollOnly.upload(new Float32Array(4),1),this.owners.upload(new Float32Array(8),2),this.clips.upload(new Float32Array(12),3)}clearVaos(){let e=this.gl;for(let t of this.vaos.values())e.deleteVertexArray(t);this.vaos.clear()}vaoFor(e){let t=this.vaos.get(e);if(t)return t;this.vaos.size>=1024&&this.clearVaos();let n=this.gl,r=n.createVertexArray();n.bindVertexArray(r),n.bindBuffer(n.ARRAY_BUFFER,this.buffer);for(let t=0;t<8;t+=1)n.enableVertexAttribArray(t),n.vertexAttribDivisor(t,1),n.vertexAttribPointer(t,4,n.FLOAT,!1,128,e*128+t*16);return this.vaos.set(e,r),r}sync(e,t,n){let r=this.gl,{data:i,groups:a,rebuilt:o,dirtyStart:s,dirtyEnd:c}=e.instances(t);if(this.data=i,o?(r.bindBuffer(r.ARRAY_BUFFER,this.buffer),r.bufferData(r.ARRAY_BUFFER,i.byteLength?i:dt,r.DYNAMIC_DRAW),this.groups=a):c>s&&(r.bindBuffer(r.ARRAY_BUFFER,this.buffer),r.bufferSubData(r.ARRAY_BUFFER,s*32*4,i.subarray(s*32,c*32))),n!==this.clipVersion){let t=e.clipData();this.clips.upload(t.data,Math.max(1,t.count)*3),this.clipVersion=n}}setFrame(e,t,n){this.frameScroll=e,this.frameScrollVersion=t,this.frameOwners=n,this.ownersStale=!0}hasItems(e){return(this.groups.get(e)?.count??0)>0}paint(e,t,n,r){let i=this.groups.get(e);if(!i||i.count===0)return;let a=e===0&&n.space===0?ft(i.runs,this.data,n.only??this.frameScroll,n.scale,n.region,n.only!==void 0):i.runs;if(!a.length||!this.beginPaint(e!==0,t,n))return;let o=this.gl;for(let e of a)this.drawRun(e,r);o.bindVertexArray(null)}paintMany(e,t,n,r){if(!e.length||!this.beginPaint(!0,t,n))return;let i=this.gl;for(let t=0;t<e.length;t+=1){let n=this.groups.get(e[t]);if(!(!n||n.count===0))for(let e of n.runs)this.drawRun(e,r)}i.bindVertexArray(null)}drawRun(e,t){let n=this.gl,i=r(n),a=Math.max(0,e.page);for(let e=0;e<4;e+=1)i.texture(7+e,t.texture(a+e)??this.empty);n.bindVertexArray(this.vaoFor(e.start)),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,e.count)}reset(){this.clearVaos(),this.groups=new Map,this.clipVersion=-1,this.frameScrollVersion=NaN,this.uploadedScrollVersion=NaN,this.frameOwners=null,this.ownersStale=!1}dispose(){let e=this.gl;this.clearVaos(),e.deleteBuffer(this.buffer),e.deleteTexture(this.empty),this.scroll.dispose(),this.scrollOnly.dispose(),this.owners.dispose(),this.clips.dispose(),e.deleteProgram(this.program)}beginPaint(e,t,n){let i=this.gl,[a,o,s,c]=n.region;if(s<=a||c<=o)return!1;if(!n.only&&this.uploadedScrollVersion!==this.frameScrollVersion){let e=this.frameScroll;this.scroll.upload(e,Math.max(1,e.length/4)),this.uploadedScrollVersion=this.frameScrollVersion}if(e&&this.ownersStale&&this.frameOwners){let e=this.frameOwners();this.owners.upload(e,Math.max(2,e.length/4)),this.ownersStale=!1}let l=r(i);l.framebuffer(t.framebuffer),l.viewport(0,0,t.width,t.height),l.scissor(a,o,s-a,c-o),l.blend(!0),l.use(this.program);let u=this.u;return l.uniform1i(u.uSpace,n.space),l.uniform2f(u.uLocalOrigin,n.localOrigin[0],n.localOrigin[1]),l.uniform1f(u.uScale,n.scale),l.uniform2f(u.uTarget,t.width,t.height),l.uniform4f(u.uCull,a,o,s,c),l.uniform1i(u.uOnly,+!!n.only),n.only?(this.scrollOnly.upload(n.only,Math.max(1,n.only.length/4)),l.texture(4,this.scrollOnly.texture)):l.texture(4,this.scroll.texture),l.texture(5,this.owners.texture),l.texture(6,this.clips.texture),!0}},mt=class{constructor(e,t,n){this.canvas=e,this.gl=t,this.onPage=n,this.list=new oe,this.gpu=null,this.starting=null,this.slots=new Map,this.kept=new Map,this.facts=new Map,this.page={target:null,signature:\`\`,valid:[],usedAt:0,paintedAt:-1/0},this.layers=[],this.sceneWidth=0,this.sceneHeight=0,this.scrollVersion=0,this.lastOffsets=new Float32Array,this.frameIndex=0,this.compactedAt=-1/0,this.recentWidths=new Float64Array(60),this.recentHeights=new Float64Array(60),this.recentCount=0,this.recentNext=0,this.planned=new Set,this.regions=new Map,this.active=new Set,this.spots=new Map,this.frostNeed=new Map,this.frosts=new Map,this.drawn=[],this.jobs=[],this.sortedJobs=[],this.textureOrder=new Map,this.ownerById=new Map,this.ownerBuf=new Float32Array,this.viewBuf=[0,0,0,0],this.viewportBuf={width:0,height:0},this.plansBuf=[],this.waitingBuf=[],this.dirtyBuf=[],this.drawnBuf=[],this.unmeasuredBuf=[],this.castsBuf=[],this.placeItems=[],this.packPrimary=new rn(0,0),this.packDry=new rn(0,0),this.packOverflow=new rn(0,0),this.layerOwners=[],this.atlas=new w(t),this.maxTexture=t.getParameter(t.MAX_TEXTURE_SIZE);let r=t.getParameter(t.MAX_VIEWPORT_DIMS);this.maxCanvas=Math.min(this.maxTexture,r[0]??4096,r[1]??4096,8192);let i=l(t)!==null;this.starting=ht(t,i),i||this.start()}start(){if(this.gpu)return!0;let e=this.starting;if(!e||this.gl.isContextLost())return!1;let t=l(this.gl);return!u(this.gl,e.item,t)||!u(this.gl,e.glass,t)?!1:(this.starting=null,this.gpu=gt(this.gl,e),!0)}warm(e){let t=this.gpu?.glass;return!t||this.gl.isContextLost()?!1:t.settle()?!0:!!t.warmNext(Je(e))}get startPending(){return this.starting!==null&&!this.gl.isContextLost()}get linksInBackground(){return this.gpu?.glass.parallel??!1}attach(e,t,n=!1){let r=Dt(e,t,n);if(n){let t=this.slots.get(e);t&&(t.cast={...r,lo:NaN,hi:NaN});return}this.detach(e),this.slots.set(e,{...r,cast:null,signatureLo:NaN,signatureHi:NaN,stillLo:NaN,stillHi:NaN,drawnAt:-1/0,seenFrame:NaN,seenAt:-1/0,under:new Map,labels:null,labelSigLo:NaN,labelSigHi:NaN,shown:null})}detach(e){this.kept.delete(e),this.facts.delete(e);let t=this.slots.get(e);t&&(h(this.gl,t.labels),this.slots.delete(e))}complete(e){let t=e.surfaces,n=0;for(let e of t){let t=this.kept.get(e.id),r=e.material??t?.material,i=e.shapes??t?.shapes;if(!r||!i){n+=1;continue}t?(t.material=r,t.shapes=i):this.kept.set(e.id,{material:r,shapes:i}),e.material=r,e.shapes=i}let r=n?e.surfaces.filter(e=>e.material&&e.shapes):e.surfaces;return{...e,surfaces:r}}display(e){this.list.apply(e,this.atlas);let t=performance.now();t-this.compactedAt>1e3&&this.atlas.compact()&&(this.compactedAt=t);for(let e of this.atlas.dropped)console.warn(\`liquid-glass: bitmap \${e} does not fit the texture atlas and is not drawn\`);this.atlas.dropped.clear()}lose(){this.starting=null,this.gpu=null}restore(e){i(e),this.gl=e,this.atlas.restore(e),this.list.invalidate(),this.page={target:null,signature:\`\`,valid:[],usedAt:0,paintedAt:-1/0},this.layers=[],this.sceneWidth=0,this.sceneHeight=0;for(let e of this.slots.values())kt(e),e.labels=null,e.labelSigLo=NaN,e.labelSigHi=NaN;this.starting=ht(e,!1);let t=this.starting;this.starting=null,this.gpu=gt(e,t)}get measuring(){return this.gpu?.meter.busy??!1}nextReadingPollMs(e){return this.gpu?.meter.nextPollMs(e)??-1}readings(){let e=this.gpu;return!e||this.gl.isContextLost()?[]:e.meter.collect()}get ready(){return this.gpu?.backlog.ready(performance.now())??!0}get lost(){return this.gpu===null||this.gl.isContextLost()}render(e,t=!0){let n=this.draw(e,t);return this.onPage||(n.copy+=this.present(t)),n}present(e){if(!this.drawn.length)return 0;let t=e?performance.now():0;for(let{bitmap:e,copies:t}of this.drawn){for(let n of t)this.copy(e,n);e.close()}return this.drawn.length=0,e?performance.now()-t:0}takePictures(){return this.drawn.splice(0).map(({bitmap:e,copies:t})=>({bitmap:e,parts:t.map(({slot:e,...t})=>({...t,surface:e.surface,cast:e.shadow}))}))}discard(){for(let{bitmap:e}of this.drawn)e.close();this.drawn.length=0}draw(e,t){this.discard();let n={underlay:0,frost:0,glass:0,copy:0,surfaces:0,partial:0,pixels:0,held:0},i=this.gpu;if(!i||this.gl.isContextLost())return n;let a=this.gl;this.frameIndex+=1,i.frost.beginFrame();let{width:o,height:s,dpr:c}=e.viewport;if(o<=0||s<=0)return n;let l=Math.min(c,this.maxTexture/o,this.maxTexture/s),u=Math.max(1,Math.round(o*l)),d=Math.max(1,Math.round(s*l));(u!==this.sceneWidth||d!==this.sceneHeight)&&this.resizeScene(u,d);let f=this.viewBuf;f[0]=0,f[1]=0,f[2]=o,f[3]=s;let p=performance.now(),m=p,h=this.viewportBuf;h.width=o,h.height=s;let g=this.list.scrollOffsets(e.scroll);tn(g,this.lastOffsets)||(this.scrollVersion+=1,this.lastOffsets.length!==g.length&&(this.lastOffsets=new Float32Array(g.length)),this.lastOffsets.set(g));let _=this.lastOffsets;this.list.assignAnchors(e.surfaces,_),this.list.assignAnchors(e.offscreen,_);let v=this.plansBuf;v.length=0;let y=this.planned;y.clear();let b=null,x=1/0;for(let t of e.surfaces){let n=this.slots.get(t.id);if(!n)continue;let r=_t(t,this.factsFor(t),this.list.ownerSpan(t.id),f,c);if(!(k(r.shows)&&k(r.paint))){if(y.add(t.id),vt(r)&&!Number.isNaN(n.signatureLo)){if(n.seenFrame===e.sequence)continue;b&&b.slot.seenAt<=n.seenAt?x=Math.min(x,n.seenAt):(b&&(x=Math.min(x,b.slot.seenAt)),b={plan:r,slot:n});continue}n.seenFrame=e.sequence,n.seenAt=p,v.push(r)}}b&&(b.slot.seenAt+400<=p?(b.slot.seenFrame=e.sequence,b.slot.seenAt=p,v.push(b.plan)):x=b.slot.seenAt);let S=x===1/0?0:Math.max(50,x+400-p);for(let[e,t]of this.slots)y.has(e)||kt(t);v.sort(Ft);for(let e=0;e<v.length;e+=1){let t=v[e],{material:n,shapes:r}=t.facts;V.begin(),Kt(V,t.surface,r.lo,r.hi,n.lo,n.hi),V.exact(this.list.ownerVersion(t.surface.id)),this.hashOwnerScroll(t.surface.id),V.finish(),t.selfLo=V.lo,t.selfHi=V.hi}let C=[];for(let e=0;e<v.length;e+=1){let t=v[e],n=0,r=t.surface.rank;for(let i=0;i<e;i+=1){let e=v[i];if(e.surface.rank>=r)break;vt(e)||e.level<n||(M(e.ink,t.paint)||M(t.ink,e.paint))&&(n=e.level+1)}t.level=n;let i=C[n];i||(i=[],C[n]=i),i.push(t)}let w=C.map(()=>[]);for(let e=C.length-1;e>=0;--e){let t=w[e+1]??[];for(let n of C[e]??[])t=ee(t,j(n.paint,f));w[e]=t}let T=[];for(let e=0;e<C.length;e+=1){let t=T[e-1];if(!t){V.begin(),V.exact(this.list.pageVersion),V.exact(this.scrollVersion),V.exact(u),V.exact(d),V.finish(),T.push({key:\`page\`,signature:\`\${this.list.pageVersion}:\${this.scrollVersion}:\${u}x\${d}\`,lo:V.lo,hi:V.hi,layer:this.page});continue}let n=(C[e-1]??[]).filter(e=>!vt(e)),r=w[e]??[];if(!n.some(e=>r.some(t=>M(e.ink,t)))){T.push(t);continue}let i=this.layers[e]??={target:null,signature:\`\`,valid:[],usedAt:0,paintedAt:-1/0};V.begin(),V.pair(t.lo,t.hi);for(let e of n)zt(e.ink,i.valid,r)&&V.pair(e.selfLo,e.selfHi);V.finish(),T.push({key:\`layer\${e}\`,signature:\`\${V.lo}:\${V.hi}\`,lo:V.lo,hi:V.hi,layer:i})}for(let e of v){let t=e.surface.screen;V.begin(),V.exact(this.list.pageStamp(e.paint,_));let n=this.list.pageMovers(e.paint,f,_);V.exact(n.flat.length);for(let e of n.flat)V.exact(e);for(let e of n.scrollers)V.exact(this.list.scrollerId(e)),V.exact(U(((_[e*4]??0)-t.x)*l)),V.exact(U(((_[e*4+1]??0)-t.y)*l));V.exact(U(t.x*l)&$t-1),V.exact(U(t.y*l)&$t-1);let{reach:r}=e;V.exact(r[0]<0?U(-t.x*l):NaN),V.exact(r[1]<0?U(-t.y*l):NaN),V.exact(r[2]>o?U((o-t.x)*l):NaN),V.exact(r[3]>s?U((s-t.y)*l):NaN),V.exact(u/o),V.exact(d/s),V.exact(t.width),V.exact(t.height),V.finish();let i=V.lo,a=V.hi;this.onPage&&e.sigma>0&&(V.begin(),V.pair(i,a),this.hashOwn(e),V.finish(),e.stillLo=V.lo,e.stillHi=V.hi),V.begin(),V.pair(i,a);let c=e.surface.rank;for(let n=0;n<v.length;n+=1){let r=v[n];if(r===e||r.surface.rank>=c)break;yt(r,e)&&(V.pair(r.lo,r.hi),V.exact(U((r.surface.screen.x-t.x)*l)),V.exact(U((r.surface.screen.y-t.y)*l)))}V.finish(),e.backdropLo=V.lo,e.backdropHi=V.hi,V.begin(),V.pair(e.backdropLo,e.backdropHi),this.hashOwn(e),V.finish(),e.lo=V.lo,e.hi=V.hi}let E=this.waitingBuf;E.length=0;let D=this.dirtyBuf;D.length=0;for(let e=0;e<v.length;e+=1){let t=v[e],n=this.slots.get(t.surface.id);if(n){if(k(t.footprint)){kt(n);continue}if(!(n.signatureLo===t.lo&&n.signatureHi===t.hi)){if(!this.onPage||vt(t)||t.sigma<=0||n.stillLo!==t.stillLo||n.stillHi!==t.stillHi){D.push(t);continue}if(St(t,v,n.under)>.5){D.push(t);continue}E.push({plan:t,slot:n})}}}if(E.length){E.sort(It);let e=e=>e.drawnAt+400-p;e(E[0].slot)<=0&&D.push(E.shift().plan),E[0]&&(n.held=Math.max(1,e(E[0].slot))),E.length=0}S&&(n.held=n.held?Math.min(n.held,S):S);let O=this.regions;O.clear();let A=this.drawnBuf;A.length=0;for(let e=0;e<D.length;e+=1){let t=D[e],n=this.slots.get(t.surface.id);if(!n)continue;let r=this.changedRegion(t,n);if(k(r)){n.signatureLo=t.lo,n.signatureHi=t.hi;continue}A.push(t),O.set(t,r)}D.length=0;let N=this.castsDue(v);if(n.surfaces=A.length,e.trace&&(n.redrawn=A.map(e=>e.surface.id)),!A.length&&!N.length)return v.length=0,this.sweep(i),n;let P=this.unmeasuredBuf;P.length=0;for(let e=0;e<v.length;e+=1){let t=v[e];!O.has(t)&&i.meter.awaits(t.surface.id)&&P.push(t)}let F=C.map(()=>[]),I=this.frostNeed;I.clear();let L=this.active;L.clear();for(let e of A)L.add(e);for(let e of P)L.add(e);for(let e=C.length-1;e>=0;--e){let t=F[e+1]??[],n=t;for(let r of C[e]??[]){if(!(!vt(r)&&zt(r.ink,[],t))&&!L.has(r))continue;n=ee(n,r.paint);let i=T[e];if(!i||r.sigma<=0)continue;let a=Qt(i,r.sigma,r.gamma),o=I.get(a);o?o.push(r.read):I.set(a,[r.read])}F[e]=n}for(let e of A)e.set.shapes.length&&i.glass.prepare(e.set);i.painter.sync(this.list,this.atlas,this.list.clipVersion),i.painter.setFrame(_,this.scrollVersion,()=>this.ownerTable(e.surfaces,_));let te=this.place(A,O,N),R=this.packOverflow;R.reset(this.canvas.width,this.canvas.height);let ne=this.frosts;ne.clear();let re=(e,r)=>{if(e.sigma<=0)return null;let a=Qt(r,e.sigma,e.gamma),o=ne.get(a);if(!o){let s=t?performance.now():0,c=r.layer.target;if(!c)return null;o=i.frost.ensure(r.key,{target:c,signature:r.signature,valid:r.layer.valid},e.sigma,e.gamma,I.get(a)??[e.read],h),ne.set(a,o),t&&(n.frost+=performance.now()-s)}return o},ie=[],z=this.jobs;z.length=0,this.textureOrder.clear();for(let e of N){let{cast:t,width:n,height:r}=e;if(e.spot=te.get(e)??R.place(n,r),!e.spot)continue;let[i,a]=e.spot;ie.push({slot:t,x:i,y:a,width:n,height:r,dx:0,dy:0,canvasWidth:n,canvasHeight:r})}let B=-1;for(let e of L)B=Math.max(B,e.level);for(let e=0;e<=B;e+=1){let r=T[e],a=C[e];if(!(!r||!a)){t&&(m=performance.now()),e===0?this.ensurePage(i,r,F[0]??[],l,f):r.key!==T[e-1]?.key&&this.ensureLayer(i,r,T[e-1],C[e-1]??[],F[e]??[],l,f,h,re),r.layer.usedAt=this.frameIndex,t&&(n.underlay+=performance.now()-m);for(let e of a){let a=O.get(e),o=this.slots.get(e.surface.id);if(!a||!o)continue;let s=r.layer.target;if(!s)continue;let c=a[2]-a[0],u=a[3]-a[1];(c!==e.width||u!==e.height)&&(n.partial+=1),n.pixels+=c*u;let d=re(e,r);t&&(m=performance.now());let f=te.get(e)??R.place(c,u);if(f||=(this.drawJobs(i,z,N.splice(0),h),z.length=0,n.copy+=this.take(ie,t),ie=[],R.reset(),R.place(c,u)),!f)continue;let g=this.labelsFor(i,e,o,l),_={plan:e,x:f[0]-a[0],y:f[1]-a[1],region:a,backdrop:s,frost:d,labels:g,backdropKey:this.textureKey(s.texture),frostKey:d?this.textureKey(d.texture):-1};if(o.signatureLo=e.lo,o.signatureHi=e.hi,o.stillLo=e.stillLo,o.stillHi=e.stillHi,o.drawnAt=p,this.onPage&&e.sigma>0){o.under.clear();let t=e.surface.rank;for(let n=0;n<v.length;n+=1){let r=v[n];if(r.surface.rank>=t)break;yt(r,e)&&o.under.set(r.surface.id,xt(e,r))}}z.push(_),ie.push({slot:o,x:f[0],y:f[1],width:c,height:u,dx:a[0],dy:a[1],canvasWidth:e.width,canvasHeight:e.height}),t&&(n.glass+=performance.now()-m)}}}this.drawJobs(i,z,N,h),z.length=0;for(let e of P){let t=T[e.level]?.layer.target;t&&this.measure(i,e,t,h)}return L.clear(),O.clear(),te.clear(),ne.clear(),I.clear(),v.length=0,A.length=0,P.length=0,N.length=0,r(a).unclip(),n.copy+=this.take(ie,t),i.meter.flush(),r(a).unclip(),i.backlog.add(t?performance.now():p),this.sweep(i),n}reset(){let e=this.gl;this.discard();for(let t of this.slots.values())h(e,t.labels);this.slots.clear(),this.kept.clear(),this.facts.clear(),h(e,this.page.target);for(let t of this.layers)h(e,t?.target);this.page={target:null,signature:\`\`,valid:[],usedAt:0,paintedAt:-1/0},this.layers=[],this.sceneWidth=0,this.sceneHeight=0,this.scrollVersion=0,this.lastOffsets=new Float32Array,this.frameIndex=0,this.compactedAt=-1/0,this.recentCount=0,this.recentNext=0,this.list.reset(),this.atlas.reset(),i(e),this.gpu&&(this.gpu.painter.reset(),this.gpu.frost.reset(),this.gpu.meter.reset(),this.gpu.backlog.clear())}dispose(){let e=this.gl;if(this.discard(),this.gpu&&(this.gpu.painter.dispose(),this.gpu.frost.dispose(),this.gpu.glass.dispose(),this.gpu.meter.dispose(),this.gpu.backlog.clear()),this.starting){let{item:t,frost:n,glass:r,measure:i}=this.starting;d(e,t),n&&(d(e,n.down),d(e,n.blur)),d(e,r),i&&d(e,i),this.starting=null}h(e,this.page.target);for(let t of this.layers)h(e,t?.target);for(let t of this.slots.values())h(e,t.labels);this.atlas.dispose(),this.slots.clear(),e.getExtension(\`WEBGL_lose_context\`)?.loseContext()}resizeScene(e,t){this.forgetMeasurements(this.gpu),h(this.gl,this.page.target);for(let e of this.layers)h(this.gl,e?.target);this.page={target:null,signature:\`\`,valid:[],usedAt:0,paintedAt:-1/0},this.layers=[],this.sceneWidth=e,this.sceneHeight=t}factsFor(e){let t=this.facts.get(e.id);if(t&&t.material.material===e.material&&t.shapes.shapes===e.shapes)return t;let n=t&&t.material.material===e.material?t.material:wt(e.material),r=t&&t.shapes.shapes===e.shapes?t.shapes:Et(e),i=t!==void 0&&t.shapes===r&&t.material.shadowReach===n.shadowReach,a={material:n,shapes:r,draw:i?t.draw:Mt(r.set,n.shadowReach),boxes:i?t.boxes:jt(r.set,n.shadowReach)};return this.facts.set(e.id,a),a}textureKey(e){let t=this.textureOrder.get(e);return t===void 0&&(t=this.textureOrder.size,this.textureOrder.set(e,t)),t}ownerTable(e,t){let n=this.list.ownerSlots(),r=Math.max(1,n.size)*8;this.ownerBuf.length===r?this.ownerBuf.fill(0):this.ownerBuf=new Float32Array(r);let i=this.ownerBuf,a=this.ownerById;a.clear();for(let t of e)a.set(t.id,t);for(let[e,r]of n){if(e===0)continue;let n=a.get(e),o=this.list.ownerBaseScroller(e),s=r*8;if(n){let[e,t]=ge(n);i[s]=n.screen.x,i[s+1]=n.screen.y,i[s+2]=e,i[s+3]=t}else i[s+2]=1,i[s+3]=1;i[s+4]=t[o*4]??0,i[s+5]=t[o*4+1]??0}return a.clear(),i}changedRegion(e,t){let n=e.surface,r=e.set,{material:i,boxes:a}=e.facts,o=e.facts.shapes.hashes,s=[0,0,e.width,e.height],c=r.shapes.length;V.begin(),V.exact(e.width),V.exact(e.height),V.exact(e.dpr),V.exact(n.bleed.length);for(let e of n.bleed)V.exact(e);V.exact(n.size.width),V.exact(n.size.height),n.cast&&r.lensEnd===r.bodyEnd?(V.text(e.surface.material.kind),V.text(e.surface.material.appearance)):V.pair(i.wholeLo,i.wholeHi),V.flag(n.cast!==void 0),V.flag(n.labelsInGlass),n.labelsInGlass&&(V.exact(this.list.ownerVersion(n.id)),this.hashOwnerScroll(n.id)),V.exact(r.bodyEnd),V.exact(r.lensEnd),V.exact(c),V.finish();let l=V.lo,u=V.hi;V.begin(),V.pair(e.backdropLo,e.backdropHi),V.pair(i.lo,i.hi),V.finish();let d=V.lo,f=V.hi,p=t.shown;if(t.shown={wholeLo:l,wholeHi:u,insideLo:d,insideHi:f,shapes:o,boxes:a},!p||p.wholeLo!==l||p.wholeHi!==u)return s;let m=p.insideLo!==d||p.insideHi!==f?e.facts.shapes.inside:O;if(p.shapes!==o||p.boxes!==a)for(let e=0;e<c;e+=1)o[e*2]===p.shapes[e*2]&&o[e*2+1]===p.shapes[e*2+1]||(m=A(m,A(a[e]??O,p.boxes[e]??O)));if(k(m))return O;for(let e=!0;e;){e=!1;for(let t=r.bodyEnd;t<r.lensEnd;t+=1){let n=a[t];!n||N(m,n)||!M(m,n)||(m=A(m,n),e=!0)}}let[h,,,g]=n.bleed,_=I(P([m[0]+g,m[1]+h,m[2]+g,m[3]+h],1/e.dpr),e.dpr,e.width,e.height);return Pt(_)>.7*Pt(s)?s:_}marginFor(e,t){if(t)return 64;let n=this.frameIndex-e.paintedAt<=2;return e.paintedAt=this.frameIndex,n?0:64}ensurePage(e,t,n,i,a){let o=t.layer,s=o.signature===t.signature&&o.target!==null,c=s?n.filter(e=>!R(o.valid,e)):n;if(!c.length)return;let l=this.marginFor(o,s),u=this.gl;o.target??=m(u,this.sceneWidth,this.sceneHeight);let d=r(u);s||(d.framebuffer(o.target.framebuffer),_(u));let f=[],[p,h,g,v]=this.list.backdrop;for(let t of c){let n=I(j(P(t,l),a),i,this.sceneWidth,this.sceneHeight);k(n)||(d.framebuffer(o.target.framebuffer),d.viewport(0,0,this.sceneWidth,this.sceneHeight),d.scissor(n[0],n[1],n[2]-n[0],n[3]-n[1]),d.clear(p*v,h*v,g*v,v),e.painter.paint(0,o.target,{space:0,localOrigin:[0,0],scale:i,region:n},this.atlas),f.push(en(n,i)))}o.valid=ne(s?o.valid:[],f),o.signature=t.signature}ensureLayer(e,t,n,i,a,o,s,c,l){let u=t.layer,d=n?.layer.target;if(!n||!d)return;let f=u.signature===t.signature&&u.target!==null,p=f?a.filter(e=>!R(u.valid,e)):a;if(!p.length)return;let h=this.marginFor(u,f),g=this.gl,v=u.target??=m(g,this.sceneWidth,this.sceneHeight),y=[],b=[];for(let e of p){let t=j(j(P(e,h),te(n.layer.valid,e)),s),r=I(t,o,this.sceneWidth,this.sceneHeight);k(r)||b.push({region:t,pixels:r})}let x=[];for(let t of i){if(vt(t))continue;let r=!1;for(let e=0;e<b.length;e+=1)if(M(t.ink,b[e].region)){r=!0;break}if(!r)continue;let i=this.slots.get(t.surface.id);x.push({plan:t,labels:i?this.labelsFor(e,t,i,o):null,frost:l(t,n)})}let S=r(g);!f&&b.length>0&&(S.framebuffer(v.framebuffer),_(g));let C=this.layerOwners;for(let{region:t,pixels:n}of b){S.unclip(),S.framebuffer(v.framebuffer),S.readFrom(d.framebuffer),g.blitFramebuffer(n[0],n[1],n[2],n[3],n[0],n[1],n[2],n[3],g.COLOR_BUFFER_BIT,g.NEAREST);let r=!0;for(let e=0;e<x.length&&r;e+=1){let n=x[e].plan.ink;if(M(n,t))for(let i=e+1;i<x.length;i+=1){let e=x[i].plan.ink;if(M(e,t)&&M(n,e)){r=!1;break}}}if(r){C.length=0;for(let{plan:n,labels:r,frost:i}of x){if(!M(n.ink,t))continue;let a=n.surface,[s,l]=n.scale;e.glass.draw({surface:a,set:n.set,framebuffer:v.framebuffer,targetWidth:this.sceneWidth,targetHeight:this.sceneHeight,scissor:I(j(n.ink,t),o,this.sceneWidth,this.sceneHeight),fragToLocal:[1/(o*s),1/(o*l),-a.screen.x/s,-a.screen.y/l],pixel:1/(o*Math.min(s,l)),backdrop:d.texture,viewport:c,frost:i,labels:r,blend:!0,opacity:a.opacity}),!(a.labelsInGlass&&r)&&e.painter.hasItems(a.id)&&C.push(a.id)}C.length&&=(e.painter.paintMany(C,v,{space:0,localOrigin:[0,0],scale:o,region:n},this.atlas),0)}else for(let{plan:r,labels:i,frost:a}of x){if(!M(r.ink,t))continue;let s=r.surface,[l,u]=r.scale;e.glass.draw({surface:s,set:r.set,framebuffer:v.framebuffer,targetWidth:this.sceneWidth,targetHeight:this.sceneHeight,scissor:I(j(r.ink,t),o,this.sceneWidth,this.sceneHeight),fragToLocal:[1/(o*l),1/(o*u),-s.screen.x/l,-s.screen.y/u],pixel:1/(o*Math.min(l,u)),backdrop:d.texture,viewport:c,frost:a,labels:i,blend:!0,opacity:s.opacity}),!(s.labelsInGlass&&i)&&e.painter.hasItems(s.id)&&e.painter.paint(s.id,v,{space:0,localOrigin:[0,0],scale:o,region:n},this.atlas)}y.push(en(n,o))}u.valid=ne(f?u.valid:[],y),u.signature=t.signature}labelsFor(e,t,n,i){let a=t.surface;if(!a.labelsInGlass||!e.painter.hasItems(a.id))return null;let o=this.gl,s=t.set.shapes[0]?.selectionColor&&t.dpr<2&&Math.max(t.width,t.height)*2<=this.maxTexture,c=t.dpr*(s?2:1),l=s?1:a.bleed[0],u=s?1:a.bleed[3],d=s?Math.ceil((a.size.width+2)*c):t.width,f=s?Math.ceil((a.size.height+2)*c):t.height;if((!n.labels||n.labels.width!==d||n.labels.height!==f)&&(h(o,n.labels),n.labels=m(o,d,f),n.labelSigLo=NaN,n.labelSigHi=NaN),V.begin(),V.exact(this.list.ownerVersion(a.id)),this.hashOwnerScroll(a.id),V.numbers(a.bleed),V.exact(c),V.exact(i),V.finish(),n.labelSigLo!==V.lo||n.labelSigHi!==V.hi){let t=r(o);t.framebuffer(n.labels.framebuffer),t.unclip(),t.clear(0,0,0,0),e.painter.paint(a.id,n.labels,{space:1,localOrigin:[u,l],scale:c,region:[0,0,d,f]},this.atlas),n.labelSigLo=V.lo,n.labelSigHi=V.hi}return{texture:n.labels.texture,map:[c/d,c/f,u*c/d,l*c/f]}}drawJobs(e,t,n,i){if(!t.length&&!n.length)return;let a=this.gl,o=r(a);o.framebuffer(null),o.viewport(0,0,this.canvas.width,this.canvas.height),o.unclip(),o.clear(0,0,0,0);let s=this.sortedJobs;s.length=0;for(let e of t)s.push(e);s.sort(Rt);for(let t of s)this.drawPlaceholder(e,t,i);s.length=0;for(let t of n)this.drawCast(e,t,i);for(let{plan:n,backdrop:r}of t)this.measure(e,n,r,i)}measure(e,t,n,r){let i=Nt(t);k(i)||e.meter.measure(t.surface.id,n.texture,i,r)}forgetMeasurements(e){if(e)for(let t of e.meter.forget()){let e=this.slots.get(t);e&&kt(e)}}hashOwn({surface:e,facts:t,dpr:n}){let{material:r,shapes:i}=t;qt(V,e,i.lo,i.hi,r.lo,r.hi),V.exact(this.list.ownerVersion(e.id)),this.hashOwnerScroll(e.id),V.exact(n)}hashOwnerScroll(e){let t=this.list.ownerScrollers(e);if(!t.length)return;let n=this.lastOffsets,r=this.list.ownerBaseScroller(e);for(let e of t)V.exact(this.list.scrollerId(e)),V.exact(Math.fround((n[e*4]??0)-(n[r*4]??0))),V.exact(Math.fround((n[e*4+1]??0)-(n[r*4+1]??0)))}drawPlaceholder(e,{plan:t,x:n,y:r,region:i,backdrop:a,frost:o,labels:s},c){let l=t.surface,{width:u,height:d,dpr:f}=t,[p,m,h,g]=l.bleed,_=this.canvas.height;if(t.set.shapes.length===0)return;let v=j(t.facts.draw,[-g,-p,l.size.width+m,l.size.height+h]),y=j(I([v[0]+g,v[1]+p,v[2]+g,v[3]+p],f,u,d),i);k(y)||e.glass.draw({surface:l,set:t.set,framebuffer:null,targetWidth:this.canvas.width,targetHeight:_,scissor:[n+y[0],_-r-y[3],n+y[2],_-r-y[1]],fragToLocal:[1/f,-1/f,-n/f-g,(_-r)/f-p],pixel:1/f,backdrop:a.texture,viewport:c,frost:o,labels:s,blend:!1,opacity:1,cast:l.cast!==void 0})}castsDue(e){let t=this.castsBuf;t.length=0;for(let n of e){let{cast:e,size:r,material:i}=n.surface,a=this.slots.get(n.surface.id)?.cast;if(!a||!e)continue;let{shadow:o}=i,{bodyEnd:s}=n.set;V.begin(),V.numbers(e),V.exact(r.width),V.exact(r.height),V.exact(n.dpr),V.exact(s);for(let e=0;e<s*2;e+=1)V.exact(n.facts.shapes.hashes[e]);if(V.flag(o!==null),o&&(V.exact(o.x),V.exact(o.y),V.exact(o.blur),V.exact(o.spread),V.exact(o.color[3])),V.finish(),a.lo===V.lo&&a.hi===V.hi)continue;a.lo=V.lo,a.hi=V.hi;let c=Math.max(1/n.dpr,(o?.blur??0)/2/4),[l,u,d,f]=e,p=Math.max(1,Math.ceil((r.width+f+u)/c)),m=Math.max(1,Math.ceil((r.height+l+d)/c));t.push({cast:a,plan:n,width:p,height:m,spot:null})}return t}drawCast(e,{plan:t,width:n,height:r,spot:i},a){let{surface:o,set:s}=t;if(!i||!o.cast||!o.material.shadow||!s.bodyEnd)return;let[c,l]=i,[u,d,f,p]=o.cast,m=(o.size.width+p+d)/n,h=(o.size.height+u+f)/r,g=this.canvas.height-l;e.glass.drawCast({surface:o,set:{...s,shapes:s.shapes.slice(0,s.bodyEnd),lensEnd:s.bodyEnd},framebuffer:null,targetWidth:this.canvas.width,targetHeight:this.canvas.height,scissor:[c,g-r,c+n,g],fragToLocal:[m,-h,-c*m-p,g*h-u],pixel:Math.max(m,h),backdrop:e.glass.empty,viewport:a,frost:null,labels:null,blend:!1,opacity:1})}take(e,t){if(!e.length)return 0;let n=t?performance.now():0;return this.drawn.push({bitmap:this.canvas.transferToImageBitmap(),copies:e}),t?performance.now()-n:0}copy(e,t){let{slot:n,x:r,y:i,width:a,height:o,dx:s,dy:c,canvasWidth:l,canvasHeight:u}=t,{canvas:d,context:f}=n;!d||!f||((d.width!==l||d.height!==u)&&(d.width=l,d.height=u,n.compositeOp=\`source-over\`),a===l&&o===u?n.compositeOp!==\`copy\`&&(f.globalCompositeOperation=\`copy\`,n.compositeOp=\`copy\`):(n.compositeOp!==\`source-over\`&&(f.globalCompositeOperation=\`source-over\`,n.compositeOp=\`source-over\`),f.clearRect(s,c,a,o)),f.drawImage(e,r,i,a,o,s,c,a,o))}place(e,t,n){let r=this.spots;r.clear();let i=this.placeItems;i.length=0;let a=0,o=0;for(let n=0;n<e.length;n+=1){let r=e[n],s=t.get(r),c=s?s[2]-s[0]:r.width,l=s?s[3]-s[1]:r.height;i.push({what:r,w:c,h:l}),a+=c*l,c>o&&(o=c)}for(let e=0;e<n.length;e+=1){let t=n[e];i.push({what:t,w:t.width,h:t.height}),a+=t.width*t.height,t.width>o&&(o=t.width)}i.sort(Lt);let s=this.packPrimary,c=(e,t)=>{r.clear(),s.reset(e,t);for(let e=0;e<i.length;e+=1){let t=i[e],n=s.place(t.w,t.h);if(!n)return!1;r.set(t.what,n)}return!0},l=Math.min(this.maxCanvas,nn(Math.max(o,Math.sqrt(a)*1.25,128),128)),u=this.packDry;u.reset(l,this.maxCanvas);for(let e=0;e<i.length;e+=1){let t=i[e];u.place(t.w,t.h)}let d=Math.min(this.maxCanvas,nn(Math.max(u.used,128),128));this.recentWidths[this.recentNext]=l,this.recentHeights[this.recentNext]=d,this.recentNext=(this.recentNext+1)%60,this.recentCount=Math.min(this.recentCount+1,60);let f=0,p=0,m=this.canvas.width*this.canvas.height,h=!1;for(let e=1;e<=this.recentCount;e+=1){let t=(this.recentNext+60-e)%60;if(f=Math.max(f,this.recentWidths[t]??0),p=Math.max(p,this.recentHeights[t]??0),this.onPage&&e===12&&m>2*f*p){this.recentCount=e,h=!0;break}}return h||=this.recentCount>=60&&m>2*f*p,!h&&c(this.canvas.width,this.canvas.height)?(i.length=0,r):(this.canvas.width=Math.max(l,f),this.canvas.height=Math.max(d,p),c(this.canvas.width,this.canvas.height)||r.clear(),i.length=0,r)}sweep(e){e.frost.sweep();for(let t=0;t<this.layers.length;t+=1){let n=this.layers[t];n?.target&&this.frameIndex-n.usedAt>120&&(this.forgetMeasurements(e),h(this.gl,n.target),n.target=null,n.signature=\`\`,n.valid=[])}}};function ht(e,t){return t?{item:pt.begin(e),frost:Oe.begin(e),glass:rt.begin(e),measure:st.begin(e)}:{item:pt.begin(e),glass:rt.begin(e)}}function gt(e,t){let{item:n,frost:r,glass:i,measure:a}=t,o=null,s=null,c=null;try{o=new pt(e,n),s=new Oe(e,r),c=new rt(e,i);let t=new st(e,a);return{painter:o,frost:s,glass:c,meter:t,backlog:new E(e)}}catch(t){throw o?o.dispose():d(e,n),s?s.dispose():r&&(d(e,r.down),d(e,r.blur)),c?c.dispose():d(e,i),a&&d(e,a),t}}function _t(e,t,n,r,i){let a=ge(e),o=Ct(e,a,t.shapes.read),s=j(o,r),{sigma:c,gamma:l,frostReach:u}=t.material,d=c>0?j(P(s,u),r):s,f=c>0?P(o,u):o,[p,m,h,g]=e.bleed,_=([t,n,i,o])=>j(Ct(e,a,[-o,-t,e.size.width+n,e.size.height+i]),r),v=_(e.bleed),y=e.cast?A(v,_(e.cast)):v;return{ink:n?j(Ct(e,a,A(t.draw,n)),y):y,shows:y,surface:e,facts:t,set:t.shapes.set,scale:a,read:s,paint:d,reach:f,footprint:v,sigma:c,gamma:l,width:Ot(e.size.width+g+m,i),height:Ot(e.size.height+p+h,i),dpr:i,level:0,selfLo:0,selfHi:0,lo:0,hi:0,backdropLo:0,backdropHi:0,stillLo:0,stillHi:0}}let vt=e=>e.surface.opacity<=0,yt=(e,t)=>!vt(e)&&e.surface.rank<t.surface.rank&&M(e.ink,t.paint),bt=({surface:e,scale:t,facts:n})=>Ct(e,t,n.shapes.inside),xt=({surface:e},t)=>{let{x:n,y:r}=e.screen,[i,a,o,s]=bt(t);return[i-n,a-r,o-n,s-r]};function St(e,t,n){let r=bt(e),i=0,a=0;for(let o of t){if(!yt(o,e))continue;a+=1;let s=n.get(o.surface.id);if(!s)return 1/0;let c=xt(e,o),l=e.sigma;for(let n of t)n.sigma>l&&yt(o,n)&&yt(n,e)&&N(bt(n),r)&&(l=n.sigma);for(let e=0;e<4;e+=1)i=Math.max(i,Math.abs(c[e]-s[e])/l)}return a===n.size?i:1/0}function Ct(e,t,n){return k(n)?O:[e.screen.x+n[0]*t[0],e.screen.y+n[1]*t[1],e.screen.x+n[2]*t[0],e.screen.y+n[3]*t[1]]}function wt(e){H.begin(),Xt(H,e),H.finish();let t=H.lo,n=H.hi;H.begin(),H.text(e.kind),H.text(e.appearance),Zt(H,e.shadow),H.finish();let r=e.frost>=.5?e.frost:0,i=e.shadow;return{material:e,lo:t,hi:n,wholeLo:H.lo,wholeHi:H.hi,sigma:r,gamma:Qe(e),frostReach:Te(r),shadowReach:i&&i.color[3]>0?Tt(i)+Math.max(Math.abs(i.x),Math.abs(i.y))+Math.max(0,i.spread):0}}function Tt(e){let t=e.blur/2,n=e=>{let t=e*Math.SQRT1_2,n=1+t*(.278393+t*(.230389+t*(972e-6+t*.078108)));return .5/(n*n*n*n)},r=0;for(;r<3&&e.color[3]*n(r)>.000980392156862745;)r+=.125;return r*t}function Et(e){let t=Ue(e),n=t.merge.reduce((e,t)=>Math.max(e,t),0),r=O,i=O,a=[];return t.shapes.forEach((e,o)=>{let s=At(e.rect);o<t.bodyEnd&&(r=A(r,s)),i=A(i,P(s,n+3)),H.begin(),Yt(H,e),H.exact(t.merge[o]??NaN),H.finish(),a.push(H.lo,H.hi)}),H.begin(),Jt(H,e.shapes),H.finish(),{shapes:e.shapes,set:t,variant:Ze(t),read:Ke(t),body:r,inside:i,lo:H.lo,hi:H.hi,hashes:a}}let Dt=(e,t,n)=>{let r=t?.getContext(\`2d\`,{alpha:!0})??null;if(t&&!r)throw Error(\`Cannot present glass without a worker 2D canvas\`);return{surface:e,shadow:n,canvas:t,context:r,compositeOp:\`source-over\`}},Ot=(e,t)=>Math.min(8192,Math.max(1,Math.ceil(e*t)));function kt(e){e.signatureLo=NaN,e.signatureHi=NaN,e.stillLo=NaN,e.stillHi=NaN,e.shown=null,e.cast&&(e.cast.lo=e.cast.hi=NaN)}function At(e){return F(e.x,e.y,e.width,e.height)}function jt(e,n){let r=e.merge.reduce((e,t)=>Math.max(e,t),0);return e.shapes.map((i,a)=>{let o=a<e.bodyEnd?n+3:a<e.lensEnd?t(i)+3:3;return P(At(i.rect),o+r)})}function Mt(e,n){let r=Math.max(3,n)+qe(e),i=O;return e.shapes.forEach((n,a)=>{let o=r;a>=e.bodyEnd&&a<e.lensEnd&&(o=Math.max(o,t(n))),i=A(i,P(F(n.rect.x,n.rect.y,n.rect.width,n.rect.height),o))}),i}function Nt(e){let t=e.facts.shapes.body;if(k(t))return O;let{screen:n}=e.surface,[r,i]=e.scale;return j(e.read,[n.x+t[0]*r,n.y+t[1]*i,n.x+t[2]*r,n.y+t[3]*i])}function Pt(e){return(e[2]-e[0])*(e[3]-e[1])}function Ft(e,t){return e.surface.rank-t.surface.rank||e.surface.id-t.surface.id}function It(e,t){return e.slot.drawnAt-t.slot.drawnAt}function Lt(e,t){return t.h-e.h||t.w-e.w}function Rt(e,t){let n=e.plan.facts.material,r=t.plan.facts.material;return e.plan.facts.shapes.variant-t.plan.facts.shapes.variant||e.backdropKey-t.backdropKey||e.frostKey-t.frostKey||n.lo-r.lo||n.hi-r.hi}function zt(e,t,n){if(k(e))return!1;for(let n of t)if(M(e,n))return!0;for(let t of n)if(!k(t)&&e[0]<t[2]+64&&t[0]-64<e[2]&&e[1]<t[3]+64&&t[1]-64<e[3])return!0;return!1}let Bt=new Float64Array(1),Vt=new Uint32Array(Bt.buffer),Ht=2146435073,Ut=2146435074;var Wt=class{constructor(){this.lo=0,this.hi=0}begin(){this.lo=625341585,this.hi=2654435769}finish(){this.lo=Gt(this.lo),this.hi=Gt(this.hi^1540483477)}json(e){Number.isFinite(e)?this.number(e):this.token(Ht)}exact(e){e===e?this.number(e):this.token(2146435078)}optional(e){e===void 0?this.token(Ut):e===null?this.token(Ht):this.json(e)}flag(e){this.token(e===void 0?Ut:e?2146435075:2146435076)}text(e){this.exact(e.length);for(let t=0;t<e.length;t+=1)this.word(e.charCodeAt(t))}numbers(e){if(e===void 0)return this.token(Ut);if(e===null)return this.token(Ht);this.exact(e.length);for(let t of e)typeof t==\`number\`?this.json(t):this.token(Ht)}pair(e,t){this.word(e),this.word(t)}present(){this.token(2146435077)}number(e){Bt[0]=e+0,this.word(Vt[0]??0),this.word(Vt[1]??0)}token(e){this.word(e),this.word(e)}word(e){let t=Math.imul(e,3432918353);t=t<<15|t>>>17;let n=this.lo^Math.imul(t,461845907);n=n<<13|n>>>19,this.lo=Math.imul(n,5)+3864292196|0;let r=this.hi^Math.imul(e^e>>>15,2246822507);r=Math.imul(r^r>>>13,3266489909),this.hi=r^r>>>16}};function Gt(e){let t=e^e>>>16;return t=Math.imul(t,2246822507),t^=t>>>13,t=Math.imul(t,3266489909),(t^t>>>16)>>>0}let V=new Wt,H=new Wt;function Kt(e,t,n,r,i,a){e.json(t.screen.x),e.json(t.screen.y),qt(e,t,n,r,i,a)}function qt(e,t,n,r,i,a){e.json(t.id),e.json(t.rank),e.json(t.screen.width),e.json(t.screen.height),e.json(t.size.width),e.json(t.size.height),e.pair(n,r),e.pair(i,a),e.json(t.opacity),e.numbers(t.bleed),e.flag(t.cast!==void 0),t.cast&&e.numbers(t.cast),e.flag(t.labelsInGlass)}function Jt(e,t){e.exact(t.length);for(let n of t)Yt(e,n)}function Yt(e,t){e.text(t.role),e.json(t.rect.x),e.json(t.rect.y),e.json(t.rect.width),e.json(t.rect.height),e.numbers(t.radii),e.optional(t.smoothing),e.json(t.lift),e.optional(t.expansion),e.json(t.magnify),e.json(t.alpha),e.json(t.merge),e.flag(!!t.taperMerge),e.flag(!!t.fixedMerge),e.numbers(t.tint),t.selectionColor&&e.numbers(t.selectionColor),e.text(t.selectionLens??\`\`),e.flag(!!t.stretchLabels),e.json(t.light)}function Xt(e,t){e.text(t.kind),e.text(t.appearance),e.json(t.frost),e.json(t.bezel),e.json(t.pull),e.json(t.falloff),e.json(t.dispersion),e.json(t.sharp),e.json(t.rimSharp),e.json(t.lift),e.json(t.gain),e.json(t.curve),e.json(t.saturation),e.json(t.shine),e.json(t.sheen),e.json(t.hairline),e.json(t.hairlineCap),e.numbers(t.tint),e.json(t.dim),Zt(e,t.shadow),e.optional(t.lightAngle)}function Zt(e,t){if(t===void 0)return e.optional(void 0);if(t===null)return e.optional(null);e.present(),e.json(t.x),e.json(t.y),e.json(t.blur),e.json(t.spread),e.numbers(t.color)}function Qt(e,t,n){return\`\${e.key}|\${t}|\${n}\`}let $t=64;function U(e){return Math.round(e*64)}function en(e,t){return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]}function tn(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function nn(e,t){return Math.ceil(e/t)*t}var rn=class{constructor(e,t){this.width=e,this.height=t,this.x=0,this.y=0,this.row=0,this.used=0}place(e,t){if(e>this.width||t>this.height||(this.x+e>this.width&&(this.y+=this.row,this.x=0,this.row=0),this.y+t>this.height))return null;let n=[this.x,this.y];return this.x+=e,this.row=Math.max(this.row,t),this.used=Math.max(this.used,this.y+this.row),n}reset(e,t){e!==void 0&&(this.width=e),t!==void 0&&(this.height=t),this.x=0,this.y=0,this.row=0,this.used=0}};let an=globalThis,on={antialias:!1,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1,powerPreference:\`high-performance\`,depth:!1,stencil:!1},W=null,G=null,sn=!1,cn=!1,ln=null,K=0,q=null,J,un,dn=-1/0,fn,Y,pn=!1,mn=[],hn=null;function gn(){hn||(hn=new MessageChannel,hn.port1.onmessage=e=>{cn&&$(\`worker.commit\`,performance.now()-e.data)}),hn.port2.postMessage(performance.now())}let _n=new Set,vn=new Map,X,yn=.02,Z,bn=new Map;function xn(){if(Z!==void 0||!W||W.lost)return;let e=W.nextReadingPollMs(4);e>=0&&(Z=setTimeout(Sn,e))}function Sn(){if(Z=void 0,!W||W.lost)return;let e;try{e=W.readings()}catch(e){Q(Ln(e));return}let t=[];for(let n of e){let e=bn.get(n.id);e&&Math.abs(e.luma-n.luma)<yn&&Math.abs(e.contrast-n.contrast)<yn&&Math.abs(e.bright-n.bright)<yn&&Math.abs(e.detail-n.detail)<yn||(bn.set(n.id,n),t.push(n))}t.length&&Cn({type:\`backdrop\`,readings:t,epoch:K}),xn()}function Cn(e){an.postMessage(e)}function Q(e){_n.has(e)||(_n.add(e),Cn({type:\`error\`,message:e,epoch:K}))}function wn(e){if(sn=e.pictures,cn=e.telemetry,K=e.epoch??0,typeof OffscreenCanvas>\`u\`){Q(\`OffscreenCanvas is not available in workers here, so glass cannot be drawn\`);return}if(sn&&!ln)try{ln=new ArrayBuffer(268435456)}catch{}G=new OffscreenCanvas(256,256);let t=G.getContext(\`webgl2\`,{...on,desynchronized:sn});if(!t){Q(\`WebGL2 is not available in workers here, so glass cannot be drawn\`);return}G.addEventListener(\`webglcontextlost\`,e=>{e.preventDefault(),W?.lose(),pn=!1,Y&&clearTimeout(Y),Y=void 0,Cn({type:\`lost\`,epoch:K})}),G.addEventListener(\`webglcontextrestored\`,()=>{let e=G?.getContext(\`webgl2\`,{...on,desynchronized:sn})??null;if(!(!W||!e)){try{W.restore(e)}catch(e){Q(Ln(e));return}Cn({type:\`ready\`,epoch:K})}});try{W=new mt(G,t,sn)}catch(e){Q(Ln(e));return}Tn()}function Tn(){fn=void 0;let e=W;if(!e)return;let t;try{t=e.start()}catch(t){W=null,e.dispose(),Q(Ln(t));return}if(!t){e.startPending&&(fn=setTimeout(Tn,2));return}Cn({type:\`ready\`,epoch:K})}function En(e){Y!==void 0||!pn||!W||W.lost||(Y=setTimeout(Dn,e))}function Dn(){if(Y=void 0,!W||W.lost)return;if(!W.linksInBackground){let e=performance.now()-dn;if(q||J!==void 0||e<300){En(Math.max(16,300-e));return}}let e;try{e=W.warm(mn)}catch(e){Q(Ln(e));return}e&&En(W.linksInBackground?16:300)}function On(e){K=e,J&&clearTimeout(J),J=void 0,clearTimeout(un),Z&&clearTimeout(Z),Z=void 0,q=null,dn=-1/0,Y&&clearTimeout(Y),Y=void 0,pn=!1,mn=[],bn.clear(),_n.clear(),Fn(!1),W?.reset()}let kn=[],An={type:\`presented\`,sequence:0,at:0,epoch:0};function jn(){J=void 0,Nn()}function Mn(){if(J)return;let e=dn+6.25-performance.now();if(e<=0){Nn();return}J=setTimeout(jn,e)}function Nn(){if(!q)return;if(W&&!W.lost&&!W.ready){J=setTimeout(jn,1);return}let e=q;q=null,clearTimeout(un);let t=performance.now();dn=t;let n=null;if(W&&!W.lost)try{n=W.render(e,cn)}catch(e){Q(Ln(e))}if(xn(),!n||W?.lost)return;n.held&&(un=setTimeout(()=>{q??=e,Mn()},n.held));let r=W?.takePictures()??[],i=performance.timeOrigin+performance.now();if(!n.redrawn&&!r.length)An.sequence=e.sequence,An.at=i,An.epoch=K,an.postMessage(An,kn);else{let t={type:\`presented\`,sequence:e.sequence,at:i,...n.redrawn&&{redrawn:n.redrawn},...r.length&&{pictures:r},epoch:K},a=r.length?r.map(({bitmap:e})=>e):kn;an.postMessage(t,a)}pn||(pn=!0,En(32)),cn&&(gn(),$(\`worker.present\`,performance.now()-t),$(\`worker.underlay\`,n.underlay),$(\`worker.frost\`,n.frost),$(\`worker.glass\`,n.glass,n.surfaces),$(\`worker.copy\`,n.copy,n.surfaces),n.partial&&$(\`worker.partial\`,0,n.partial),$(\`worker.kpx\`,0,Math.round(n.pixels/1e3)),X||=setTimeout(Pn,250))}function $(e,t,n=1){let r=vn.get(e);r?(r.count+=n,r.ms+=t):vn.set(e,{count:n,ms:t})}function Pn(){if(X=void 0,!vn.size)return;let e={};for(let[t,n]of vn)e[t]={count:n.count,ms:n.ms};vn.clear(),Cn({type:\`telemetry\`,counters:e,epoch:K})}function Fn(e){e!==cn&&(cn=e,!e&&(vn.clear(),X&&clearTimeout(X),X=void 0))}function In(){J&&clearTimeout(J),clearTimeout(un),fn&&clearTimeout(fn),Y&&clearTimeout(Y),X&&clearTimeout(X),Z&&clearTimeout(Z),W?.dispose(),W=null,G=null,ln=null,an.close()}function Ln(e){return e instanceof Error?e.message:String(e)}function Rn(e){switch(e.type){case\`start\`:wn(e);return;case\`attach\`:W?.attach(e.surface,e.canvas,e.cast);return;case\`detach\`:W?.detach(e.surface),bn.delete(e.surface);return;case\`display\`:if(W)W.display(e.patch);else for(let t of e.patch.bitmaps)t.image.close?.();return;case\`frame\`:if(!W)return;q=W.complete(e),Mn();return;case\`telemetry\`:Fn(e.enabled);return;case\`prepare\`:mn=e.motion,En(16);return;case\`reset\`:On(e.epoch);return;case\`dispose\`:In();return}}an.addEventListener(\`message\`,e=>{try{Rn(e.data)}catch(e){Q(Ln(e))}})})();`,n=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,t],{type:`text/javascript;charset=utf-8`});function r(e){let r;try{if(r=n&&(self.URL||self.webkitURL).createObjectURL(n),!r)throw``;let t=new Worker(r,{name:e?.name});return t.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(r)}),t}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(t),{name:e?.name})}}var i=()=>typeof Worker<`u`&&typeof OffscreenCanvas<`u`&&typeof HTMLCanvasElement<`u`&&`transferControlToOffscreen`in HTMLCanvasElement.prototype,a=null,o=15e3,s=15e3,c=1,l=!1;function u(){if(!a)return;let e=a;a=null,e.idleTimer!==void 0&&clearTimeout(e.idleTimer),e.detach(),e.worker.postMessage({type:`dispose`},[])}function d(){l||typeof window>`u`||(l=!0,window.addEventListener(`pagehide`,u,{passive:!0}))}var f=!1,p=()=>{f||(f=!0,typeof performance<`u`&&typeof performance.mark==`function`&&performance.mark(`liquid-glass:worker`))};function m(){if(a||!i())return;let t=e();try{let e=new r({name:`liquid-glass`}),n=e=>{e.data.type===`error`&&(s.failure=e.data.message),e.data.type===`lost`&&(s.ready=!1),e.data.type===`ready`&&(s.ready=!0,p())},i=e=>{e.preventDefault(),s.failure=e.message||`The glass worker failed to start`},o=c++,s={worker:e,pictures:t,ready:!1,epoch:o,failure:null,detach:()=>{e.removeEventListener(`message`,n),e.removeEventListener(`error`,i)}};e.addEventListener(`message`,n),e.addEventListener(`error`,i);let l={type:`start`,pictures:t,telemetry:!1,epoch:o};e.postMessage(l,[]),a=s,d()}catch{}}function h(e){if(e.type===`presented`)for(let{bitmap:t}of e.pictures??[])t.close()}function g(e,t){for(let{bitmap:n,parts:r}of e){for(let e of r){let r=t.get(e.surface)?.[e.cast?`cast`:`glass`];if(!r)continue;let{canvas:i}=r,{width:a,height:o,canvasWidth:s,canvasHeight:c,dx:l,dy:u}=e;(i.width!==s||i.height!==c)&&(i.width!==s&&(i.width=s),i.height!==c&&(i.height=c),r.compositeOp=null);let d=r.context??=i.getContext(`2d`);if(!d)continue;let f=a===s&&o===c,p=f?`copy`:`source-over`;r.compositeOp!==p&&(d.globalCompositeOperation=p,r.compositeOp=p),f||d.clearRect(l,u,a,o),d.drawImage(n,e.x,e.y,a,o,l,u,a,o)}n.close()}}function _(e){let t=new Set,n=new Set,l=[],f=null,m=!1,_=!1,v=0,y=null,b=null,x,S=0,C=new Map,w=()=>{x!==void 0&&(clearTimeout(x),x=void 0)},T=t=>{m||(m=!0,w(),l.length=0,b?.(),b=null,f?.terminate(),f=null,e.onError(t))},E=()=>{if(x=void 0,m||_&&!l.length)return;let e=S+s-performance.now();if(e<=0){T(`The glass worker stopped responding`);return}x=setTimeout(E,e)},D=()=>{S=performance.now(),x===void 0&&(x=setTimeout(E,s))},O=(e,t=[])=>{if(!f||m)return!1;try{return f.postMessage(e,t),!0}catch(e){return T(e instanceof Error?e.message:String(e)),!1}};if(!i())queueMicrotask(()=>T(`This browser cannot hand canvases to a worker (OffscreenCanvas), so glass cannot be drawn`));else try{let i=null;if(a){let t=a;a=null,t.idleTimer!==void 0&&clearTimeout(t.idleTimer),t.detach(),t.pictures===e.pictures?i=t:t.worker.terminate()}let o=i?.worker??new r({name:`liquid-glass`});f=o,_=i?.ready??!1,_||D(),v=i?i.epoch:c++,i?.failure&&queueMicrotask(()=>T(i.failure??``));let s=r=>{let i=r.data;if(i.epoch!==void 0&&i.epoch!==v)return h(i);switch(i.type){case`presented`:{for(i.pictures&&g(i.pictures,C);l.length&&(l[0]??1/0)<=i.sequence;)l.shift();l.length?D():w();let n=i.at-performance.timeOrigin;for(let e of t)e(i.sequence,n);i.redrawn&&e.telemetry.frame(n,i.redrawn);return}case`backdrop`:for(let e of n)e(i.readings);return;case`telemetry`:e.telemetry.merge(i.counters);return;case`error`:T(i.message);return;case`lost`:_=!1,l.length=0,D(),e.onLost();return;case`ready`:w(),_=!0,p(),e.onReady();return}},u=e=>{e.preventDefault(),T(e.message||`The glass worker failed to start`)};o.addEventListener(`message`,s),o.addEventListener(`error`,u),b=()=>{o.removeEventListener(`message`,s),o.removeEventListener(`error`,u)};let d=e.telemetry;O(i?{type:`telemetry`,enabled:d.workerWanted}:{type:`start`,pictures:e.pictures,telemetry:d.workerWanted,epoch:v}),y=d.watchWorkerWanted(e=>O({type:`telemetry`,enabled:e}))}catch(e){queueMicrotask(()=>T(e instanceof Error?e.message:String(e)))}let k=e=>({canvas:e,context:null,compositeOp:null});return{attach(t,n,r=!1){if(!f||m)return;if(e.pictures){let e=C.get(t);r?C.set(t,{glass:e?.glass??null,cast:k(n)}):C.set(t,{glass:k(n),cast:null}),O({type:`attach`,surface:t,canvas:null,cast:r});return}let i;try{i=n.transferControlToOffscreen()}catch(e){T(e instanceof Error?e.message:String(e));return}O({type:`attach`,surface:t,canvas:i,cast:r},[i])},detach(e){C.delete(e),O({type:`detach`,surface:e})},display(e,t){if(!O({type:`display`,patch:e},t))for(let t of e.bitmaps)t.image.close?.()},frame(t){let n={type:`frame`,...t};O(e.telemetry.tracing?{...n,trace:!0}:n)&&(l.length||D(),l.push(t.sequence))},prepare(e){O({type:`prepare`,motion:e})},inFlight(){return _&&!m?l.length:1/0},onPresented(e){return t.add(e),()=>t.delete(e)},onBackdrop(e){return n.add(e),()=>n.delete(e)},dispose(){w();let r=f,i=r!==null&&!m&&_&&a===null;if(b?.(),b=null,y?.(),y=null,f=null,m=!0,l.length=0,t.clear(),n.clear(),C.clear(),i){let t=c++,n=e=>{if(e.data.epoch!==void 0&&e.data.epoch!==t)return h(e.data);e.data.type===`error`&&(s.failure=e.data.message),e.data.type===`lost`&&(s.ready=!1),e.data.type===`ready`&&(s.ready=!0)},i=e=>{e.preventDefault(),s.failure=e.message||`The glass worker failed`},s={worker:r,pictures:e.pictures,ready:!0,epoch:t,failure:null,detach:()=>{r.removeEventListener(`message`,n),r.removeEventListener(`error`,i)},idleTimer:setTimeout(()=>{a===s&&u()},o)};r.addEventListener(`message`,n),r.addEventListener(`error`,i);let l={type:`reset`,epoch:t};r.postMessage(l,[]),a=s,d();return}r&&(r.postMessage({type:`dispose`},[]),_||setTimeout(()=>r.terminate(),2e3))}}}export{_ as createRenderClient,m as warmRenderWorker};