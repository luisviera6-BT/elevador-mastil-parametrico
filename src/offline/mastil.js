/* Generado con npm run build:file para file://. Fuentes editables en src/. */
(()=>{var mf=Object.defineProperty;var _l=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var ff=(i,e)=>{for(var t in e)mf(i,t,{get:e[t],enumerable:!0})};function er(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Nt[255&i]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[255&e]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[63&t|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[255&n]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function sc(i,e){return(i%e+e)%e}function ys(i,e,t){return(1-t)*i+t*e}function Tr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}function nh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function op(){let i=Ss("canvas");return i.style.display="block",i}function Ir(i){i in Wu||(Wu[i]=!0,console.warn(i))}function lp(i,e,t){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}function If(){let i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===st&&(r.r=Kn(r.r),r.g=Kn(r.g),r.b=Kn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:e,whitePoint:n,transfer:Ms,toXYZ:ju,fromXYZ:Xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:st,toXYZ:ju,fromXYZ:Xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}function Kn(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function wr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}function Pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ll(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ki.fromArray(i,s);let o=r.x*Math.abs(ki.x)+r.y*Math.abs(ki.y)+r.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}function Gf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Da(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ra),i.getVertexPosition(l,Ca),i.getVertexPosition(c,Pa);let h=(function(d,u,p,f,g,m,v,x){let y;if(y=u.side===1?f.intersectTriangle(v,m,g,!0,x):f.intersectTriangle(g,m,v,u.side===0,x),y===null)return null;La.copy(x),La.applyMatrix4(d.matrixWorld);let _=p.ray.origin.distanceTo(La);return _<p.near||_>p.far?null:{distance:_,point:La.clone(),object:d}})(i,e,t,n,Ra,Ca,Pa,id);if(h){let d=new R;Yn.getBarycoord(id,Ra,Ca,Pa,d),r&&(h.uv=Yn.getInterpolatedAttribute(r,o,l,c,d,new me)),s&&(h.uv1=Yn.getInterpolatedAttribute(s,o,l,c,d,new me)),a&&(h.normal=Yn.getInterpolatedAttribute(a,o,l,c,d,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new R,materialIndex:0};Yn.getNormal(Ra,Ca,Pa,u.normal),h.face=u,h.barycoord=d}return h}function tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=tr(i[t]);for(let r in n)e[r]=n[r]}return e}function ih(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}function rh(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,r(a,o,u,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}function ad(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function xs(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function _s(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}function Yf(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=od(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,d,u,p){let f=[];for(let g=0,m=d.length;g<m;g++){let v=od(h,d[g]*p,g<m-1?d[g+1]*p:h.length,p,!1);v===v.next&&(v.steiner=!0),f.push(ig(v))}f.sort(eg);for(let g=0;g<f.length;g++)u=tg(f[g],u);return u})(i,e,s,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=t;u<r;u+=t){let p=i[u],f=i[u+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>d&&(d=f)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return zs(s,a,t,o,l,c,0),a}function od(i,e,t,n,r){let s;if(r===(function(a,o,l,c){let h=0;for(let d=o,u=l-c;d<l;d+=c)h+=(a[u]-a[d])*(a[d+1]+a[u+1]),u=d;return h})(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=ld(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=ld(a/n|0,i[a],i[a+1],s);return s&&Fr(s,s.next)&&(Hs(s),s=s.next),s}function qi(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Fr(n,n.next)&&mt(n.prev,n,n.next)!==0)n=n.next;else{if(Hs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function zs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(l,c,h,d){let u=l;do u.z===0&&(u.z=oc(u.x,u.y,c,h,d)),u.prevZ=u.prev,u.nextZ=u.next,u=u.next;while(u!==l);u.prevZ.nextZ=null,u.prevZ=null,(function(p){let f,g=1;do{let m,v=p;p=null;let x=null;for(f=0;v;){f++;let y=v,_=0;for(let S=0;S<g&&(_++,y=y.nextZ,y);S++);let M=g;for(;_>0||M>0&&y;)_!==0&&(M===0||!y||v.z<=y.z)?(m=v,v=v.nextZ,_--):(m=y,y=y.nextZ,M--),x?x.nextZ=m:p=m,m.prevZ=x,x=m;v=y}x.nextZ=null,g*=2}while(f>1)})(u)})(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Zf(i,n,r,s):Kf(i))e.push(l.i,i.i,c.i),Hs(i),i=c.next,o=c.next;else if((i=c)===o){a?a===1?zs(i=Jf(qi(i),e),e,t,n,r,s,2):a===2&&Qf(i,e,t,n,r,s):zs(qi(i),e,t,n,r,s,1);break}}}function Kf(i){let e=i.prev,t=i,n=i.next;if(mt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(r,s,a),d=Math.min(o,l,c),u=Math.max(r,s,a),p=Math.max(o,l,c),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&vs(r,o,s,l,a,c,f.x,f.y)&&mt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Zf(i,e,t,n){let r=i.prev,s=i,a=i.next;if(mt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,u=a.y,p=Math.min(o,l,c),f=Math.min(h,d,u),g=Math.max(o,l,c),m=Math.max(h,d,u),v=oc(p,f,e,t,n),x=oc(g,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=v&&_&&_.z<=x;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&vs(o,h,l,d,c,u,y.x,y.y)&&mt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&vs(o,h,l,d,c,u,_.x,_.y)&&mt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=v;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&vs(o,h,l,d,c,u,y.x,y.y)&&mt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&vs(o,h,l,d,c,u,_.x,_.y)&&mt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Jf(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Fr(n,r)&&dp(n,t,t.next,r)&&ks(n,r)&&ks(r,n)&&(e.push(n.i,t.i,r.i),Hs(t),Hs(t.next),t=i=r),t=t.next}while(t!==i);return qi(t)}function Qf(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rg(a,o)){let l=pp(a,o);return a=qi(a,a.next),l=qi(l,l.next),zs(a,e,t,n,r,s,0),void zs(l,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function eg(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function tg(i,e){let t=(function(r,s){let a=s,o=r.x,l=r.y,c,h=-1/0;if(Fr(r,a))return a;do{if(Fr(r,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let g=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>h&&(h=g,c=a.x<a.next.x?a:a.next,g===o))return c}a=a.next}while(a!==s);if(!c)return null;let d=c,u=c.x,p=c.y,f=1/0;a=c;do{if(o>=a.x&&a.x>=u&&o!==a.x&&up(l<p?o:h,l,u,p,l<p?h:o,l,a.x,a.y)){let g=Math.abs(l-a.y)/(o-a.x);ks(a,r)&&(g<f||g===f&&(a.x>c.x||a.x===c.x&&ng(c,a)))&&(c=a,f=g)}a=a.next}while(a!==d);return c})(i,e);if(!t)return e;let n=pp(t,i);return qi(n,n.next),qi(t,t.next)}function ng(i,e){return mt(i.prev,i,e.prev)<0&&mt(e.next,i,i.next)<0}function oc(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function ig(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function up(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function vs(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&up(i,e,t,n,r,s,a,o)}function rg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&dp(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(ks(i,e)&&ks(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(mt(i.prev,i,e.prev)||mt(i,e.prev,e))||Fr(i,e)&&mt(i.prev,i,i.next)>0&&mt(e.prev,e,e.next)>0)}function mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fr(i,e){return i.x===e.x&&i.y===e.y}function dp(i,e,t,n){let r=ka(mt(i,e,t)),s=ka(mt(i,e,n)),a=ka(mt(t,n,i)),o=ka(mt(t,n,e));return r!==s&&a!==o||!(r!==0||!za(i,t,e))||!(s!==0||!za(i,n,e))||!(a!==0||!za(t,i,n))||!(o!==0||!za(t,e,n))}function za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ka(i){return i>0?1:i<0?-1:0}function ks(i,e){return mt(i.prev,i,i.next)<0?mt(i,e,i.next)>=0&&mt(i,i.prev,e)>=0:mt(i,e,i.prev)<0||mt(i,i.next,e)<0}function pp(i,e){let t=lc(i.i,i.x,i.y),n=lc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ld(i,e,t,n){let r=lc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function ud(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}function Ha(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function ag(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fd(i,e){return i.distance-e.distance}function dc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)dc(s[a],e,t,!0)}}function ah(i,e,t,n){let r=(function(s){switch(s){case Fn:case xc:return{byteLength:1,components:1};case Xr:case _c:case qr:return{byteLength:2,components:1};case zo:case ko:return{byteLength:2,components:4};case Qi:case Bo:case Bn:return{byteLength:4,components:1};case Mc:case bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return i*e;case Sc:case Ho:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case nn:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}var gd,pc,vd,mc,Ro,On,Hr,tn,pn,Ci,Xs,fc,gc,vc,yd,Gr,xd,_d,Md,bd,Sd,Td,Ed,wd,Ad,Rd,Cd,Pd,Id,Ld,Dd,Nd,Ud,Od,Fd,Co,Po,Io,qs,Lo,Do,No,Uo,Bd,zd,kd,ri,Hd,Gd,Vd,Wd,jd,Xd,qd,yc,Vr,Zi,Wr,Oo,$s,Ar,bi,Rr,hn,Fo,Ji,un,jr,si,Fn,xc,_c,Xr,Bo,Qi,Bn,qr,zo,ko,$r,Mc,bc,$d,Yd,nn,Ys,Ks,Sc,Ho,Kd,Tc,Ec,Go,Vo,Wo,jo,wc,Ac,Rc,Cc,Pc,Ic,Lc,Dc,Nc,Uc,Oc,Fc,Bc,zc,kc,Hc,Gc,Vc,Wc,jc,Xc,qc,$c,Yc,Kc,Zc,Jc,Qc,Wi,Cr,Ga,tc,nc,ic,Zd,Jd,Qd,ai,Et,ji,Ms,st,Vi,ep,tp,np,eh,ip,rp,sp,ap,rc,Xo,th,Zn,bs,Jn,Nt,Gu,Er,Pr,Mt,me,ft,R,Rl,Vu,He,Cl,Wu,ju,Xu,et,pr,Lr,Lf,Si,Df,Il,Ft,ct,Va,dn,Ts,Wa,It,Wn,Sn,ya,mr,fr,gr,mi,fi,zi,ps,xa,_a,ki,Nf,ms,Dl,wn,jn,Nl,Ma,gi,Ul,ba,Ol,Ti,Ne,vr,Tn,Uf,Of,vi,Sa,Kt,qu,$u,An,Dr,Ff,Yu,yr,Xn,Ta,fs,Bf,zf,Ku,Zu,Ju,Qu,kf,xr,Fl,Bt,En,qn,Bl,$n,_r,Mr,ed,zl,kl,Hl,Gl,Vl,Wl,Yn,cp,yi,Ea,Be,Ut,Hf,Qn,Ei,xy,Tt,wa,Vf,yt,Es,ws,Ie,Wf,ln,Xl,br,Zt,gs,Ct,at,td,Hi,Aa,nd,Ra,Ca,Pa,ql,Ia,id,La,xt,ei,hp,Qt,Nr,xi,rd,sd,Ot,Sr,ja,As,Xa,Pt,jf,Ur,wi,_y,My,by,Sy,Ty,Ey,wy,Ay,Ry,Cy,Py,Iy,Ly,Dy,Ny,Uy,Oy,Fy,By,zy,ky,Hy,Gy,Vy,Rs,Wy,jy,Xy,qy,$y,Yy,Ky,Zy,$l,Xf,qf,cn,Gi,$f,Na,Ai,Dn,Nn,qa,ac,Jy,Qy,ex,tx,nx,ix,rx,sx,ax,ox,lx,cx,hx,ux,dx,px,mx,fx,gx,vx,yx,xx,_x,Mx,Xi,Cs,Ps,Is,$a,Ya,ti,Ka,Ri,Za,Ua,Oa,Yl,Fa,Ja,en,Or,Qa,Ba,Kl,Zl,Jl,eo,Ls,to,Ds,no,Ns,Us,Os,io,ro,Fs,Bs,cc,Un,so,sg,ao,Br,oo,ni,lo,co,zr,ho,uo,po,mo,fo,bx,Gs,$i,go,vo,Yi,yo,xo,_o,Jt,_i,Mo,bo,So,Vs,Mi,To,Eo,mp,wo,Ws,js,Ql,dd,pd,hc,Sx,Tx,Ex,ii,uc,kr,wx,Ax,Rx,Ao,Cx,Px,Ix,Lx,Dx,Nx,Ux,Ox,Fx,sh,og,ec,lg,cg,hg,rt,Bx,md,Ki,zx,kx,Hx,Gx,Vx,Wx,jx,Xx,qx,$x,Yx,Kx,Zx,Jx,Qx,e_,t_,n_,i_,r_,s_,a_,oh=_l(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */gd=0,pc=1,vd=2,mc=1,Ro=2,On=3,Hr=0,tn=1,pn=2,Ci=0,Xs=1,fc=2,gc=3,vc=4,yd=5,Gr=100,xd=101,_d=102,Md=103,bd=104,Sd=200,Td=201,Ed=202,wd=203,Ad=204,Rd=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Nd=211,Ud=212,Od=213,Fd=214,Co=0,Po=1,Io=2,qs=3,Lo=4,Do=5,No=6,Uo=7,Bd=0,zd=1,kd=2,ri=0,Hd=1,Gd=2,Vd=3,Wd=4,jd=5,Xd=6,qd=7,yc=300,Vr=301,Zi=302,Wr=303,Oo=304,$s=306,Ar=1e3,bi=1001,Rr=1002,hn=1003,Fo=1004,Ji=1005,un=1006,jr=1007,si=1008,Fn=1009,xc=1010,_c=1011,Xr=1012,Bo=1013,Qi=1014,Bn=1015,qr=1016,zo=1017,ko=1018,$r=1020,Mc=35902,bc=35899,$d=1021,Yd=1022,nn=1023,Ys=1026,Ks=1027,Sc=1028,Ho=1029,Kd=1030,Tc=1031,Ec=1033,Go=33776,Vo=33777,Wo=33778,jo=33779,wc=35840,Ac=35841,Rc=35842,Cc=35843,Pc=36196,Ic=37492,Lc=37496,Dc=37808,Nc=37809,Uc=37810,Oc=37811,Fc=37812,Bc=37813,zc=37814,kc=37815,Hc=37816,Gc=37817,Vc=37818,Wc=37819,jc=37820,Xc=37821,qc=36492,$c=36494,Yc=36495,Kc=36283,Zc=36284,Jc=36285,Qc=36286,Wi=2300,Cr=2301,Ga=2302,tc=2400,nc=2401,ic=2402,Zd=3201,Jd=0,Qd=1,ai="",Et="srgb",ji="srgb-linear",Ms="linear",st="srgb",Vi=7680,ep=512,tp=513,np=514,eh=515,ip=516,rp=517,sp=518,ap=519,rc=35044,Xo=35048,th="300 es",Zn=2e3,bs=2001,Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gu=1234567,Er=Math.PI/180,Pr=180/Math.PI;Mt={DEG2RAD:Er,RAD2DEG:Pr,generateUUID:er,clamp:Ye,euclideanModulo:sc,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:ys,damp:function(i,e,t,n){return ys(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(sc(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Gu=i);let e=Gu+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*Er},radToDeg:function(i){return i*Pr},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*f,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*f,o*c);break;case"ZYZ":i.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:jt,denormalize:Tr},me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],u=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(d!==g||l!==u||c!==p||h!==f){let m=1-o,v=l*u+c*p+h*f+d*g,x=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let M=Math.sqrt(y),S=Math.atan2(M,v*x);m=Math.sin(m*S)/M,o=Math.sin(o*S)/M}let _=o*x;if(l=l*m+u*_,c=c*m+p*_,h=h*m+f*_,d=d*m+g*_,m===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],u=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),u=l(n/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new R,Vu=new ft,He=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],g=r[0],m=r[3],v=r[6],x=r[1],y=r[4],_=r[7],M=r[2],S=r[5],E=r[8];return s[0]=a*g+o*x+l*M,s[3]=a*m+o*y+l*S,s[6]=a*v+o*_+l*E,s[1]=c*g+h*x+d*M,s[4]=c*m+h*y+d*S,s[7]=c*v+h*_+d*E,s[2]=u*g+p*x+f*M,s[5]=u*m+p*y+f*S,s[8]=u*v+p*_+f*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,f=t*d+n*u+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=d*g,e[1]=(r*c-h*n)*g,e[2]=(o*n-r*a)*g,e[3]=u*g,e[4]=(h*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new He;Wu={};ju=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et=If();Lr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=Ss("canvas")),pr.width=e.width,pr.height=e.height;let r=pr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Kn(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Kn(t[n]/255)):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lf=0,Si=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Pl(r[a].image)):s.push(Pl(r[a]))}else s=Pl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};Df=0,Il=new R,Ft=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=er(),this.name="",this.source=new Si(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ar:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ar:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null,Ft.DEFAULT_MAPPING=yc,Ft.DEFAULT_ANISOTROPY=1;ct=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,M=(v+1)/2,S=(h+u)/4,E=(d+g)/4,L=(f+m)/4;return y>_&&y>M?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=S/n,s=E/n):_>M?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=S/r,s=L/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=E/s,r=L/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(d-g)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Ft(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Si(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ts=class extends Ft{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Wa=class extends Ft{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},It=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(s,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),xa.subVectors(this.max,ps),mr.subVectors(e.a,ps),fr.subVectors(e.b,ps),gr.subVectors(e.c,ps),mi.subVectors(fr,mr),fi.subVectors(gr,fr),zi.subVectors(mr,gr);let t=[0,-mi.z,mi.y,0,-fi.z,fi.y,0,-zi.z,zi.y,mi.z,0,-mi.x,fi.z,0,-fi.x,zi.z,0,-zi.x,-mi.y,mi.x,0,-fi.y,fi.x,0,-zi.y,zi.x,0];return!!Ll(t,mr,fr,gr,xa)&&(t=[1,0,0,0,1,0,0,0,1],!!Ll(t,mr,fr,gr,xa)&&(_a.crossVectors(mi,fi),t=[_a.x,_a.y,_a.z],Ll(t,mr,fr,gr,xa)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Sn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wn=[new R,new R,new R,new R,new R,new R,new R,new R],Sn=new R,ya=new It,mr=new R,fr=new R,gr=new R,mi=new R,fi=new R,zi=new R,ps=new R,xa=new R,_a=new R,ki=new R;Nf=new It,ms=new R,Dl=new R,wn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);let t=ms.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(ms,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(Dl)),this.expandByPoint(ms.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jn=new R,Nl=new R,Ma=new R,gi=new R,Ul=new R,ba=new R,Ol=new R,Ti=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Nl.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(Nl);let s=.5*e.distanceTo(t),a=-this.direction.dot(Ma),o=gi.dot(this.direction),l=-gi.dot(Ma),c=gi.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let g=1/h;d*=g,u*=g,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Nl).addScaledVector(Ma,u),p}intersectSphere(e,t){jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),r=jn.dot(jn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,r,s){Ul.subVectors(t,e),ba.subVectors(n,e),Ol.crossVectors(Ul,ba);let a,o=this.direction.dot(Ol);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}gi.subVectors(this.origin,e);let l=a*this.direction.dot(ba.crossVectors(gi,ba));if(l<0)return null;let c=a*this.direction.dot(Ul.cross(gi));if(c<0||l+c>o)return null;let h=-a*gi.dot(Ol);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class i{constructor(e,t,n,r,s,a,o,l,c,h,d,u,p,f,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,d,u,p,f,g,m)}set(e,t,n,r,s,a,o,l,c,h,d,u,p,f,g,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=r,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),s=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,g=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,g=c*d;t[0]=u+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,g=c*d;t[0]=u-g*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,g=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+g,t[1]=l*d,t[5]=g*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-g*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+g,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=g*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uf,e,Of)}lookAt(e,t,n){let r=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),vi.crossVectors(n,Kt),vi.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),vi.crossVectors(n,Kt)),vi.normalize(),Sa.crossVectors(Kt,vi),r[0]=vi.x,r[4]=Sa.x,r[8]=Kt.x,r[1]=vi.y,r[5]=Sa.y,r[9]=Kt.y,r[2]=vi.z,r[6]=Sa.z,r[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],g=n[6],m=n[10],v=n[14],x=n[3],y=n[7],_=n[11],M=n[15],S=r[0],E=r[4],L=r[8],A=r[12],D=r[1],U=r[5],I=r[9],V=r[13],H=r[2],X=r[6],q=r[10],J=r[14],K=r[3],ye=r[7],ve=r[11],_e=r[15];return s[0]=a*S+o*D+l*H+c*K,s[4]=a*E+o*U+l*X+c*ye,s[8]=a*L+o*I+l*q+c*ve,s[12]=a*A+o*V+l*J+c*_e,s[1]=h*S+d*D+u*H+p*K,s[5]=h*E+d*U+u*X+p*ye,s[9]=h*L+d*I+u*q+p*ve,s[13]=h*A+d*V+u*J+p*_e,s[2]=f*S+g*D+m*H+v*K,s[6]=f*E+g*U+m*X+v*ye,s[10]=f*L+g*I+m*q+v*ve,s[14]=f*A+g*V+m*J+v*_e,s[3]=x*S+y*D+_*H+M*K,s[7]=x*E+y*U+_*X+M*ye,s[11]=x*L+y*I+_*q+M*ve,s[15]=x*A+y*V+_*J+M*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-r*c*d-s*o*u+n*c*u+r*o*p-n*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+n*a*p+s*o*h-n*c*h)+e[15]*(-r*o*h-t*l*d+t*o*u+r*a*d-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],g=e[13],m=e[14],v=e[15],x=d*m*c-g*u*c+g*l*p-o*m*p-d*l*v+o*u*v,y=f*u*c-h*m*c-f*l*p+a*m*p+h*l*v-a*u*v,_=h*g*c-f*d*c+f*o*p-a*g*p-h*o*v+a*d*v,M=f*d*l-h*g*l-f*o*u+a*g*u+h*o*m-a*d*m,S=t*x+n*y+r*_+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=x*E,e[1]=(g*u*s-d*m*s-g*r*p+n*m*p+d*r*v-n*u*v)*E,e[2]=(o*m*s-g*l*s+g*r*c-n*m*c-o*r*v+n*l*v)*E,e[3]=(d*l*s-o*u*s-d*r*c+n*u*c+o*r*p-n*l*p)*E,e[4]=y*E,e[5]=(h*m*s-f*u*s+f*r*p-t*m*p-h*r*v+t*u*v)*E,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*v-t*l*v)*E,e[7]=(a*u*s-h*l*s+h*r*c-t*u*c-a*r*p+t*l*p)*E,e[8]=_*E,e[9]=(f*d*s-h*g*s-f*n*p+t*g*p+h*n*v-t*d*v)*E,e[10]=(a*g*s-f*o*s+f*n*c-t*g*c-a*n*v+t*o*v)*E,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*p-t*o*p)*E,e[12]=M*E,e[13]=(h*g*r-f*d*r+f*n*u-t*g*u-h*n*m+t*d*m)*E,e[14]=(f*o*r-a*g*r-f*n*l+t*g*l+a*n*m-t*o*m)*E,e[15]=(a*d*r-h*o*r+h*n*l-t*d*l-a*n*u+t*o*u)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,f=s*d,g=a*h,m=a*d,v=o*d,x=l*c,y=l*h,_=l*d,M=n.x,S=n.y,E=n.z;return r[0]=(1-(g+v))*M,r[1]=(p+_)*M,r[2]=(f-y)*M,r[3]=0,r[4]=(p-_)*S,r[5]=(1-(u+v))*S,r[6]=(m+x)*S,r[7]=0,r[8]=(f+y)*E,r[9]=(m-x)*E,r[10]=(1-(u+g))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=vr.set(r[0],r[1],r[2]).length(),a=vr.set(r[4],r[5],r[6]).length(),o=vr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Tn.copy(this);let l=1/s,c=1/a,h=1/o;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=c,Tn.elements[5]*=c,Tn.elements[6]*=c,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,t.setFromRotationMatrix(Tn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r),f,g;if(l)f=s/(a-s),g=a*s/(a-s);else if(o===Zn)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==bs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),g=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r),f,g;if(l)f=1/(a-s),g=a/(a-s);else if(o===Zn)f=-2/(a-s),g=-(a+s)/(a-s);else{if(o!==bs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(a-s),g=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new R,Tn=new Ne,Uf=new R(0,0,0),Of=new R(1,1,1),vi=new R,Sa=new R,Kt=new R,qu=new Ne,$u=new ft,An=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $u.setFromEuler(this),this.setFromQuaternion($u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";Dr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ff=0,Yu=new R,yr=new ft,Xn=new Ne,Ta=new R,fs=new R,Bf=new R,zf=new ft,Ku=new R(1,0,0),Zu=new R(0,1,0),Ju=new R(0,0,1),Qu={type:"added"},kf={type:"removed"},xr={type:"childadded",child:null},Fl={type:"childremoved",child:null},Bt=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new An,n=new ft,r=new R(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new He}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Ku,e)}rotateY(e){return this.rotateOnAxis(Zu,e)}rotateZ(e){return this.rotateOnAxis(Ju,e)}translateOnAxis(e,t){return Yu.copy(e).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ku,e)}translateY(e){return this.translateOnAxis(Zu,e)}translateZ(e){return this.translateOnAxis(Ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(fs,Ta,this.up):Xn.lookAt(Ta,fs,this.up),this.quaternion.setFromRotationMatrix(Xn),r&&(Xn.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(Xn),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),xr.child=e,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kf),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,Bf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,zf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Bt.DEFAULT_UP=new R(0,1,0),Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;En=new R,qn=new R,Bl=new R,$n=new R,_r=new R,Mr=new R,ed=new R,zl=new R,kl=new R,Hl=new R,Gl=new ct,Vl=new ct,Wl=new ct,Yn=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),En.subVectors(e,t),r.cross(En);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){En.subVectors(r,t),qn.subVectors(n,t),Bl.subVectors(e,t);let a=En.dot(En),o=En.dot(qn),l=En.dot(Bl),c=qn.dot(qn),h=qn.dot(Bl),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,$n)!==null&&$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Gl.setScalar(0),Vl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gl,s.x),a.addScaledVector(Vl,s.y),a.addScaledVector(Wl,s.z),a}static isFrontFacing(e,t,n,r){return En.subVectors(n,t),qn.subVectors(e,t),En.cross(qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),.5*En.cross(qn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;_r.subVectors(r,n),Mr.subVectors(s,n),zl.subVectors(e,n);let l=_r.dot(zl),c=Mr.dot(zl);if(l<=0&&c<=0)return t.copy(n);kl.subVectors(e,r);let h=_r.dot(kl),d=Mr.dot(kl);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(_r,a);Hl.subVectors(e,s);let p=_r.dot(Hl),f=Mr.dot(Hl);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Mr,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return ed.subVectors(s,r),o=(d-h)/(d-h+(p-f)),t.copy(r).addScaledVector(ed,o);let v=1/(m+g+u);return a=g*v,o=u*v,t.copy(n).addScaledVector(_r,a).addScaledVector(Mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Ea={h:0,s:0,l:0};Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=et.workingColorSpace){if(e=sc(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=jl(a,s,e+1/3),this.g=jl(a,s,e),this.b=jl(a,s,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=Et){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return et.workingToColorSpace(Ut.copy(this),e),65536*Math.round(Ye(255*Ut.r,0,255))+256*Math.round(Ye(255*Ut.g,0,255))+Math.round(Ye(255*Ut.b,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Ut.copy(this),t);let n=Ut.r,r=Ut.g,s=Ut.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Et){et.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,r=Ut.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(Ea);let n=ys(yi.h,Ea.h,t),r=ys(yi.s,Ea.s,t),s=ys(yi.l,Ea.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Be;Be.NAMES=cp;Hf=0,Qn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=er(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ei=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xy=Gf();Tt=new R,wa=new me,Vf=0,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}},Es=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ws=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ie=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wf=0,ln=new Ne,Xl=new Bt,br=new R,Zt=new It,gs=new It,Ct=new R,at=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nh(e)?ws:Es)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new It);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Zt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Zt.min,gs.min),Zt.expandByPoint(Ct),Ct.addVectors(Zt.max,gs.max),Zt.expandByPoint(Ct)):(Zt.expandByPoint(gs.min),Zt.expandByPoint(gs.max))}Zt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ct.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ct));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ct.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(e,c),Ct.add(br)),r=Math.max(r,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new R,l[L]=new R;let c=new R,h=new R,d=new R,u=new me,p=new me,f=new me,g=new R,m=new R;function v(L,A,D){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,D),u.fromBufferAttribute(s,L),p.fromBufferAttribute(s,A),f.fromBufferAttribute(s,D),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let U=1/(p.x*f.y-f.x*p.y);isFinite(U)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(U),o[L].add(g),o[A].add(g),o[D].add(g),l[L].add(m),l[A].add(m),l[D].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,A=x.length;L<A;++L){let D=x[L],U=D.start;for(let I=U,V=U+D.count;I<V;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new R,_=new R,M=new R,S=new R;function E(L){M.fromBufferAttribute(r,L),S.copy(M);let A=o[L];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),_.crossVectors(S,A);let D=_.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,D)}for(let L=0,A=x.length;L<A;++L){let D=x[L],U=D.start;for(let I=U,V=U+D.count;I<V;I+=3)E(e.getX(I+0)),E(e.getX(I+1)),E(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let r=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let v=0;v<h;v++)u[f++]=c[p++]}return new yt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},td=new Ne,Hi=new Ti,Aa=new wn,nd=new R,Ra=new R,Ca=new R,Pa=new R,ql=new R,Ia=new R,id=new R,La=new R,xt=class extends Bt{constructor(e=new at,t=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ia.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(ql.fromBufferAttribute(d,e),a?Ia.addScaledVector(ql,h):Ia.addScaledVector(ql.sub(t),h))}t.add(Ia)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Hi.copy(e.ray).recast(e.near),Aa.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Aa,nd)===null||Hi.origin.distanceToSquared(nd)>(e.far-e.near)**2))return;td.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(td),n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Hi)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){let m=u[f],v=a[m.materialIndex];for(let x=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<y;x+=3)r=Da(this,v,e,n,c,h,d,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)r=Da(this,a,e,n,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){let m=u[f],v=a[m.materialIndex];for(let x=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<y;x+=3)r=Da(this,v,e,n,c,h,d,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)r=Da(this,a,e,n,c,h,d,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};ei=class i extends at{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function f(g,m,v,x,y,_,M,S,E,L,A){let D=_/E,U=M/L,I=_/2,V=M/2,H=S/2,X=E+1,q=L+1,J=0,K=0,ye=new R;for(let ve=0;ve<q;ve++){let _e=ve*U-V;for(let we=0;we<X;we++){let ae=we*D-I;ye[g]=ae*x,ye[m]=_e*y,ye[v]=H,c.push(ye.x,ye.y,ye.z),ye[g]=0,ye[m]=0,ye[v]=S>0?1:-1,h.push(ye.x,ye.y,ye.z),d.push(we/E),d.push(1-ve/L),J+=1}}for(let ve=0;ve<L;ve++)for(let _e=0;_e<E;_e++){let we=u+_e+X*ve,ae=u+_e+X*(ve+1),ue=u+(_e+1)+X*(ve+1),pe=u+(_e+1)+X*ve;l.push(we,ae,pe),l.push(ae,ue,pe),K+=6}o.addGroup(p,K,A),p+=K,u+=J}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,r,a,2),f("x","z","y",1,-1,e,n,-t,r,a,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};hp={clone:tr,merge:zt},Qt=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nr=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new R,rd=new me,sd=new me,Ot=class extends Nr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Pr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Er*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Pr*Math.atan(Math.tan(.5*Er*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,rd,sd),t.subVectors(sd,rd)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Er*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sr=-90,ja=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(Sr,1,e,t);r.layers=this.layers,this.add(r);let s=new Ot(Sr,1,e,t);s.layers=this.layers,this.add(s);let a=new Ot(Sr,1,e,t);a.layers=this.layers,this.add(a);let o=new Ot(Sr,1,e,t);o.layers=this.layers,this.add(o);let l=new Ot(Sr,1,e,t);l.layers=this.layers,this.add(l);let c=new Ot(Sr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==bs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},As=class extends Ft{constructor(e=[],t=301,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xa=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new As(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ei(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new xt(r,s),o=t.minFilter;return t.minFilter===si&&(t.minFilter=un),new ja(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Pt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),v=this._getHandJoint(c,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wi=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_y=new R,My=new R,by=new R,Sy=new R,Ty=new me,Ey=new me,wy=new Ne,Ay=new R,Ry=new R,Cy=new R,Py=new me,Iy=new me,Ly=new me,Dy=new R,Ny=new R,Uy=new R,Oy=new ct,Fy=new ct,By=new R,zy=new Ne,ky=new R,Hy=new wn,Gy=new Ne,Vy=new Ti,Rs=class extends Ft{constructor(e=null,t=1,n=1,r,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wy=new Ne,jy=new Ne,Xy=new Ne,qy=new Ne,$y=new It,Yy=new Ne,Ky=new xt,Zy=new wn,$l=new R,Xf=new R,qf=new He,cn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=$l.subVectors(n,t).cross(Xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($l),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qf.getNormalMatrix(e),r=this.coplanarPoint($l).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new wn,$f=new me(.5,.5),Na=new R,Ai=class{constructor(e=new cn,t=new cn,n=new cn,r=new cn,s=new cn,a=new cn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],p=s[7],f=s[8],g=s[9],m=s[10],v=s[11],x=s[12],y=s[13],_=s[14],M=s[15];if(r[0].setComponents(c-a,p-h,v-f,M-x).normalize(),r[1].setComponents(c+a,p+h,v+f,M+x).normalize(),r[2].setComponents(c+o,p+d,v+g,M+y).normalize(),r[3].setComponents(c-o,p-d,v-g,M-y).normalize(),n)r[4].setComponents(l,u,m,_).normalize(),r[5].setComponents(c-l,p-u,v-m,M-_).normalize();else if(r[4].setComponents(c-l,p-u,v-m,M-_).normalize(),t===Zn)r[5].setComponents(c+l,p+u,v+m,M+_).normalize();else{if(t!==bs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,u,m,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=$f.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Na.x=r.normal.x>0?e.max.x:e.min.x,Na.y=r.normal.y>0?e.max.y:e.min.y,Na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dn=new Ne,Nn=new Ai,qa=class i{constructor(){this.coordinateSystem=Zn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Dn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Nn.setFromProjectionMatrix(Dn,r.coordinateSystem,r.reversedDepth),Nn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Dn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Nn.setFromProjectionMatrix(Dn,r.coordinateSystem,r.reversedDepth),Nn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Dn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Nn.setFromProjectionMatrix(Dn,r.coordinateSystem,r.reversedDepth),Nn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Dn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Nn.setFromProjectionMatrix(Dn,r.coordinateSystem,r.reversedDepth),Nn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Dn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Nn.setFromProjectionMatrix(Dn,r.coordinateSystem,r.reversedDepth),Nn.containsPoint(e))return!0}return!1}clone(){return new i}},ac=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Jy=new Ne,Qy=new Be(1,1,1),ex=new Ai,tx=new qa,nx=new It,ix=new wn,rx=new R,sx=new R,ax=new R,ox=new ac,lx=new xt,cx=new R,hx=new R,ux=new Ne,dx=new Ti,px=new wn,mx=new R,fx=new R,gx=new R,vx=new R,yx=new Ne,xx=new Ti,_x=new wn,Mx=new R,Xi=class extends Ft{constructor(e,t,n,r,s,a,o,l,c,h,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Cs=class extends Ft{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ps=class extends Ft{constructor(e,t,n=1014,r,s,a,o=1003,l=1003,c,h=1026,d=1){if(h!==Ys&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:d},r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Si(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Is=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$a=class i extends at{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,f=2*n+s,g=r+1,m=new R,v=new R;for(let x=0;x<=f;x++){let y=0,_=0,M=0,S=0;if(x<=n){let A=x/n,D=A*Math.PI/2;_=-h-e*Math.cos(D),M=e*Math.sin(D),S=-e*Math.cos(D),y=A*d}else if(x<=n+s){let A=(x-n)/s;_=A*t-h,M=e,S=0,y=d+A*u}else{let A=(x-n-s)/n,D=A*Math.PI/2;_=h+e*Math.sin(D),M=e*Math.cos(D),S=e*Math.sin(D),y=d+u+A*d}let E=Math.max(0,Math.min(1,y/p)),L=0;x===0?L=.5/r:x===f&&(L=-.5/r);for(let A=0;A<=r;A++){let D=A/r,U=D*Math.PI*2,I=Math.sin(U),V=Math.cos(U);v.x=-M*V,v.y=_,v.z=M*I,o.push(v.x,v.y,v.z),m.set(-M*V,S,M*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(D+L,E)}if(x>0){let A=(x-1)*g;for(let D=0;D<r;D++){let U=A+D,I=A+D+1,V=x*g+D,H=x*g+D+1;a.push(U,I,V),a.push(I,H,V)}}}this.setIndex(a),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ya=class i extends at{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new R,h=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(o,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ti=class i extends at{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,g=[],m=n/2,v=0;function x(y){let _=f,M=new me,S=new R,E=0,L=y===!0?e:t,A=y===!0?1:-1;for(let U=1;U<=r;U++)d.push(0,m*A,0),u.push(0,A,0),p.push(.5,.5),f++;let D=f;for(let U=0;U<=r;U++){let I=U/r*l+o,V=Math.cos(I),H=Math.sin(I);S.x=L*H,S.y=m*A,S.z=L*V,d.push(S.x,S.y,S.z),u.push(0,A,0),M.x=.5*V+.5,M.y=.5*H*A+.5,p.push(M.x,M.y),f++}for(let U=0;U<r;U++){let I=_+U,V=D+U;y===!0?h.push(V,V+1,I):h.push(V+1,V,I),E+=3}c.addGroup(v,E,y===!0?1:2),v+=E}(function(){let y=new R,_=new R,M=0,S=(t-e)/n;for(let E=0;E<=s;E++){let L=[],A=E/s,D=A*(t-e)+e;for(let U=0;U<=r;U++){let I=U/r,V=I*l+o,H=Math.sin(V),X=Math.cos(V);_.x=D*H,_.y=-A*n+m,_.z=D*X,d.push(_.x,_.y,_.z),y.set(H,S,X).normalize(),u.push(y.x,y.y,y.z),p.push(I,1-A),L.push(f++)}g.push(L)}for(let E=0;E<r;E++)for(let L=0;L<s;L++){let A=g[L][E],D=g[L+1][E],U=g[L+1][E+1],I=g[L][E+1];(e>0||L!==0)&&(h.push(A,D,I),M+=3),(t>0||L!==s-1)&&(h.push(D,U,I),M+=3)}c.addGroup(v,M,0),v+=M})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ka=class i extends ti{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ri=class i extends at{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(p,f,g,m){let v=m+1,x=[];for(let y=0;y<=v;y++){x[y]=[];let _=p.clone().lerp(g,y/v),M=f.clone().lerp(g,y/v),S=v-y;for(let E=0;E<=S;E++)x[y][E]=E===0&&y===v?_:_.clone().lerp(M,E/S)}for(let y=0;y<v;y++)for(let _=0;_<2*(v-y)-1;_++){let M=Math.floor(_/2);_%2==0?(l(x[y][M+1]),l(x[y+1][M]),l(x[y][M])):(l(x[y][M+1]),l(x[y+1][M+1]),l(x[y+1][M]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,f){let g=3*p;f.x=e[g+0],f.y=e[g+1],f.z=e[g+2]}function h(p,f,g,m){m<0&&p.x===1&&(a[f]=p.x-1),g.x===0&&g.z===0&&(a[f]=m/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}function u(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new R,g=new R,m=new R;for(let v=0;v<t.length;v+=3)c(t[v+0],f),c(t[v+1],g),c(t[v+2],m),o(f,g,m,p)})(r),(function(p){let f=new R;for(let g=0;g<s.length;g+=3)f.x=s[g+0],f.y=s[g+1],f.z=s[g+2],f.normalize().multiplyScalar(p),s[g+0]=f.x,s[g+1]=f.y,s[g+2]=f.z})(n),(function(){let p=new R;for(let f=0;f<s.length;f+=3){p.x=s[f+0],p.y=s[f+1],p.z=s[f+2];let g=d(p)/2/Math.PI+.5,m=u(p)/Math.PI+.5;a.push(g,1-m)}(function(){let f=new R,g=new R,m=new R,v=new R,x=new me,y=new me,_=new me;for(let M=0,S=0;M<s.length;M+=9,S+=6){f.set(s[M+0],s[M+1],s[M+2]),g.set(s[M+3],s[M+4],s[M+5]),m.set(s[M+6],s[M+7],s[M+8]),x.set(a[S+0],a[S+1]),y.set(a[S+2],a[S+3]),_.set(a[S+4],a[S+5]),v.copy(f).add(g).add(m).divideScalar(3);let E=d(v);h(x,S+0,f,E),h(y,S+2,g,E),h(_,S+4,m,E)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],v=a[f+4],x=Math.max(g,m,v),y=Math.min(g,m,v);x>.9&&y<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(s.slice(),3)),this.setAttribute("uv",new Ie(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Za=class i extends Ri{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ua=new R,Oa=new R,Yl=new R,Fa=new Yn,Ja=class extends at{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Er*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:v}=Fa;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),Fa.getNormal(Yl),d[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let x=0;x<3;x++){let y=(x+1)%3,_=d[x],M=d[y],S=Fa[h[x]],E=Fa[h[y]],L=`${_}_${M}`,A=`${M}_${_}`;A in u&&u[A]?(Yl.dot(u[A].normal)<=s&&(p.push(S.x,S.y,S.z),p.push(E.x,E.y,E.z)),u[A]=null):L in u||(u[L]={index0:c[x],index1:c[y],normal:Yl.clone()})}}for(let f in u)if(u[f]){let{index0:g,index1:m}=u[f];Ua.fromBufferAttribute(o,g),Oa.fromBufferAttribute(o,m),p.push(Ua.x,Ua.y,Ua.z),p.push(Oa.x,Oa.y,Oa.z)}this.setAttribute("position",new Ie(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new me:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,r=[],s=[],a=[],o=new R,l=new Ne;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ye(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ye(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Or=class extends en{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qa=class extends Or{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ba=new R,Kl=new rh,Zl=new rh,Jl=new rh,eo=class extends en{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ba.subVectors(r[0],r[1]).add(r[0]),o=Ba);let d=r[c%s],u=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ba.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ba),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),Kl.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,f,g,m),Zl.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,f,g,m),Jl.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),Zl.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),Jl.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return n.set(Kl.calc(h),Zl.calc(h),Jl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ls=class extends en{constructor(e=new me,t=new me,n=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new me){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,r.x,s.x,a.x,o.x),_s(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},to=class extends en{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,r.x,s.x,a.x,o.x),_s(e,r.y,s.y,a.y,o.y),_s(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ds=class extends en{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends en{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends en{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(xs(e,r.x,s.x,a.x),xs(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends en{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(xs(e,r.x,s.x,a.x),xs(e,r.y,s.y,a.y),xs(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends en{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(ad(o,l.x,c.x,h.x,d.x),ad(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new me().fromArray(r))}return this}},io=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:eo,CubicBezierCurve:Ls,CubicBezierCurve3:to,EllipseCurve:Or,LineCurve:Ds,LineCurve3:no,QuadraticBezierCurve:Ns,QuadraticBezierCurve3:Us,SplineCurve:Os}),ro=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new io[r.type]().fromJSON(r))}return this}},Fs=class extends ro{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ds(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ns(this.currentPoint.clone(),new me(e,t),new me(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Ls(this.currentPoint.clone(),new me(e,t),new me(n,r),new me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Os(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new Or(e,t,n,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bs=class extends Fs{constructor(e){super(e),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Fs().fromJSON(r))}return this}};cc=class{static triangulate(e,t,n=2){return Yf(e,t,n)}},Un=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];cd(e),hd(n,e);let a=e.length;t.forEach(cd);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,hd(n,t[l]);let o=cc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};so=class i extends at{constructor(e=new Bs([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:sg,y,_,M,S,E,L=!1;v&&(y=v.getSpacedPoints(h),L=!0,u=!1,_=v.computeFrenetFrames(h,!1),M=new R,S=new R,E=new R),u||(m=0,p=0,f=0,g=0);let A=o.extractPoints(c),D=A.shape,U=A.holes;if(!Un.isClockWise(D)){D=D.reverse();for(let O=0,b=U.length;O<b;O++){let P=U[O];Un.isClockWise(P)&&(U[O]=P.reverse())}}function I(O){let b=10000000000000001e-36,P=O[0];for(let B=1;B<=O.length;B++){let N=B%O.length,Q=O[N],j=Q.x-P.x,$=Q.y-P.y,de=j*j+$*$,be=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(P.x),Math.abs(P.y));de<=b*be*be?(O.splice(N,1),B--):P=Q}}I(D),U.forEach(I);let V=U.length,H=D;for(let O=0;O<V;O++){let b=U[O];D=D.concat(b)}function X(O,b,P){return b||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(b,P)}let q=D.length;function J(O,b,P){let B,N,Q,j=O.x-b.x,$=O.y-b.y,de=P.x-O.x,be=P.y-O.y,F=j*j+$*$,ee=j*be-$*de;if(Math.abs(ee)>Number.EPSILON){let se=Math.sqrt(F),W=Math.sqrt(de*de+be*be),ne=b.x-$/se,oe=b.y+j/se,xe=((P.x-be/W-ne)*be-(P.y+de/W-oe)*de)/(j*be-$*de);B=ne+j*xe-O.x,N=oe+$*xe-O.y;let re=B*B+N*N;if(re<=2)return new me(B,N);Q=Math.sqrt(re/2)}else{let se=!1;j>Number.EPSILON?de>Number.EPSILON&&(se=!0):j<-Number.EPSILON?de<-Number.EPSILON&&(se=!0):Math.sign($)===Math.sign(be)&&(se=!0),se?(B=-$,N=j,Q=Math.sqrt(F)):(B=j,N=$,Q=Math.sqrt(F/2))}return new me(B/Q,N/Q)}let K=[];for(let O=0,b=H.length,P=b-1,B=O+1;O<b;O++,P++,B++)P===b&&(P=0),B===b&&(B=0),K[O]=J(H[O],H[P],H[B]);let ye=[],ve,_e,we=K.concat();for(let O=0,b=V;O<b;O++){let P=U[O];ve=[];for(let B=0,N=P.length,Q=N-1,j=B+1;B<N;B++,Q++,j++)Q===N&&(Q=0),j===N&&(j=0),ve[B]=J(P[B],P[Q],P[j]);ye.push(ve),we=we.concat(ve)}if(m===0)_e=Un.triangulateShape(H,U);else{let O=[],b=[];for(let P=0;P<m;P++){let B=P/m,N=p*Math.cos(B*Math.PI/2),Q=f*Math.sin(B*Math.PI/2)+g;for(let j=0,$=H.length;j<$;j++){let de=X(H[j],K[j],Q);Pe(de.x,de.y,-N),B===0&&O.push(de)}for(let j=0,$=V;j<$;j++){let de=U[j];ve=ye[j];let be=[];for(let F=0,ee=de.length;F<ee;F++){let se=X(de[F],ve[F],Q);Pe(se.x,se.y,-N),B===0&&be.push(se)}B===0&&b.push(be)}}_e=Un.triangulateShape(O,b)}let ae=_e.length,ue=f+g;for(let O=0;O<q;O++){let b=u?X(D[O],we[O],ue):D[O];L?(S.copy(_.normals[0]).multiplyScalar(b.x),M.copy(_.binormals[0]).multiplyScalar(b.y),E.copy(y[0]).add(S).add(M),Pe(E.x,E.y,E.z)):Pe(b.x,b.y,0)}for(let O=1;O<=h;O++)for(let b=0;b<q;b++){let P=u?X(D[b],we[b],ue):D[b];L?(S.copy(_.normals[O]).multiplyScalar(P.x),M.copy(_.binormals[O]).multiplyScalar(P.y),E.copy(y[O]).add(S).add(M),Pe(E.x,E.y,E.z)):Pe(P.x,P.y,d/h*O)}for(let O=m-1;O>=0;O--){let b=O/m,P=p*Math.cos(b*Math.PI/2),B=f*Math.sin(b*Math.PI/2)+g;for(let N=0,Q=H.length;N<Q;N++){let j=X(H[N],K[N],B);Pe(j.x,j.y,d+P)}for(let N=0,Q=U.length;N<Q;N++){let j=U[N];ve=ye[N];for(let $=0,de=j.length;$<de;$++){let be=X(j[$],ve[$],B);L?Pe(be.x,be.y+y[h-1].y,y[h-1].x+P):Pe(be.x,be.y,d+P)}}}function pe(O,b){let P=O.length;for(;--P>=0;){let B=P,N=P-1;N<0&&(N=O.length-1);for(let Q=0,j=h+2*m;Q<j;Q++){let $=q*Q,de=q*(Q+1);w(b+B+$,b+N+$,b+N+de,b+B+de)}}}function Pe(O,b,P){l.push(O),l.push(b),l.push(P)}function De(O,b,P){T(O),T(b),T(P);let B=r.length/3,N=x.generateTopUV(n,r,B-3,B-2,B-1);G(N[0]),G(N[1]),G(N[2])}function w(O,b,P,B){T(O),T(b),T(B),T(b),T(P),T(B);let N=r.length/3,Q=x.generateSideWallUV(n,r,N-6,N-3,N-2,N-1);G(Q[0]),G(Q[1]),G(Q[3]),G(Q[1]),G(Q[2]),G(Q[3])}function T(O){r.push(l[3*O+0]),r.push(l[3*O+1]),r.push(l[3*O+2])}function G(O){s.push(O.x),s.push(O.y)}(function(){let O=r.length/3;if(u){let b=0,P=q*b;for(let B=0;B<ae;B++){let N=_e[B];De(N[2]+P,N[1]+P,N[0]+P)}b=h+2*m,P=q*b;for(let B=0;B<ae;B++){let N=_e[B];De(N[0]+P,N[1]+P,N[2]+P)}}else{for(let b=0;b<ae;b++){let P=_e[b];De(P[2],P[1],P[0])}for(let b=0;b<ae;b++){let P=_e[b];De(P[0]+q*h,P[1]+q*h,P[2]+q*h)}}n.addGroup(O,r.length/3-O,0)})(),(function(){let O=r.length/3,b=0;pe(H,b),b+=H.length;for(let P=0,B=U.length;P<B;P++){let N=U[P];pe(N,b),b+=N.length}n.addGroup(O,r.length/3-O,1)})()}this.setAttribute("position",new Ie(r,3)),this.setAttribute("uv",new Ie(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new io[r.type]().fromJSON(r)),new i(n,e.options)}},sg={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new me(s,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*r],p=e[3*r+1],f=e[3*r+2],g=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-d),new me(u,1-f),new me(g,1-v)]:[new me(o,1-l),new me(h,1-d),new me(p,1-f),new me(m,1-v)]}},ao=class i extends Ri{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Br=class i extends at{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ye(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new R,u=new me,p=new R,f=new R,g=new R,m=0,v=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let x=0;x<=t;x++){let y=n+x*h*r,_=Math.sin(y),M=Math.cos(y);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*_,d.y=e[S].y,d.z=e[S].x*M,a.push(d.x,d.y,d.z),u.x=x/t,u.y=S/(e.length-1),o.push(u.x,u.y);let E=l[3*S+0]*_,L=l[3*S+1],A=l[3*S+0]*M;c.push(E,L,A)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,M=_,S=_+e.length,E=_+e.length+1,L=_+1;s.push(M,S,L),s.push(E,L,S)}this.setIndex(s),this.setAttribute("position",new Ie(a,3)),this.setAttribute("uv",new Ie(o,2)),this.setAttribute("normal",new Ie(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},oo=class i extends Ri{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ni=class i extends at{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let x=v*u-a;for(let y=0;y<c;y++){let _=y*d-s;f.push(_,-x,0),g.push(0,0,1),m.push(y/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<o;x++){let y=x+c*v,_=x+c*(v+1),M=x+1+c*(v+1),S=x+1+c*v;p.push(y,_,S),p.push(_,M,S)}this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},lo=class i extends at{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(r=Math.max(1,r)),p=new R,f=new me;for(let g=0;g<=r;g++){for(let m=0;m<=n;m++){let v=s+m/n*a;p.x=d*Math.cos(v),p.y=d*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let g=0;g<r;g++){let m=g*(n+1);for(let v=0;v<n;v++){let x=v+m,y=x,_=x+n+1,M=x+n+2,S=x+1;o.push(y,_,S),o.push(_,M,S)}}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},co=class i extends at{constructor(e=new Bs([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=r.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;Un.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let x=f[m];Un.isClockWise(x)===!0&&(f[m]=x.reverse())}let g=Un.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let x=f[m];p=p.concat(x)}for(let m=0,v=p.length;m<v;m++){let x=p[m];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,v=g.length;m<v;m++){let x=g[m],y=x[0]+d,_=x[1]+d,M=x[2]+d;n.push(y,_,M),l+=3}}this.setIndex(n),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(s,3)),this.setAttribute("uv",new Ie(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},zr=class i extends at{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new R,u=new R,p=[],f=[],g=[],m=[];for(let v=0;v<=n;v++){let x=[],y=v/n,_=0;v===0&&a===0?_=.5/t:v===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let S=M/t;d.x=-e*Math.cos(r+S*s)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(r+S*s)*Math.sin(a+y*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(S+_,1-y),x.push(c++)}h.push(x)}for(let v=0;v<n;v++)for(let x=0;x<t;x++){let y=h[v][x+1],_=h[v][x],M=h[v+1][x],S=h[v+1][x+1];(v!==0||a>0)&&p.push(y,_,S),(v!==n-1||l<Math.PI)&&p.push(_,M,S)}this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ho=class i extends Ri{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},uo=class i extends at{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new R,d=new R,u=new R;for(let p=0;p<=n;p++)for(let f=0;f<=r;f++){let g=f/r*s,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=r;f++){let g=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,v=(r+1)*(p-1)+f,x=(r+1)*p+f;a.push(g,m,x),a.push(m,v,x)}this.setIndex(a),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},po=class i extends at{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=new R,u=new R,p=new R,f=new R,g=new R,m=new R,v=new R;for(let y=0;y<=n;++y){let _=y/n*s*Math.PI*2;x(_,s,a,e,p),x(_+.01,s,a,e,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let M=0;M<=r;++M){let S=M/r*Math.PI*2,E=-t*Math.cos(S),L=t*Math.sin(S);d.x=p.x+(E*v.x+L*g.x),d.y=p.y+(E*v.y+L*g.y),d.z=p.z+(E*v.z+L*g.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(y/n),h.push(M/r)}}for(let y=1;y<=n;y++)for(let _=1;_<=r;_++){let M=(r+1)*(y-1)+(_-1),S=(r+1)*y+(_-1),E=(r+1)*y+_,L=(r+1)*(y-1)+_;o.push(M,S,L),o.push(S,E,L)}function x(y,_,M,S,E){let L=Math.cos(y),A=Math.sin(y),D=M/_*y,U=Math.cos(D);E.x=S*(2+U)*.5*L,E.y=S*(2+U)*A*.5,E.z=S*Math.sin(D)*.5}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},mo=class i extends at{constructor(e=new Us(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new me,h=new R,d=[],u=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let v=a.normals[m],x=a.binormals[m];for(let y=0;y<=r;y++){let _=y/r*Math.PI*2,M=Math.sin(_),S=-Math.cos(_);l.x=S*v.x+M*x.x,l.y=S*v.y+M*x.y,l.z=S*v.z+M*x.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=r;v++)c.x=m/t,c.y=v/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=r;v++){let x=(r+1)*(m-1)+(v-1),y=(r+1)*m+(v-1),_=(r+1)*m+v,M=(r+1)*(m-1)+v;f.push(x,y,M),f.push(y,_,M)}})()})(),this.setIndex(f),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new io[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},fo=class extends at{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new R,s=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),ud(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),ud(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ie(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};bx=Object.freeze({__proto__:null,BoxGeometry:ei,CapsuleGeometry:$a,CircleGeometry:Ya,ConeGeometry:Ka,CylinderGeometry:ti,DodecahedronGeometry:Za,EdgesGeometry:Ja,ExtrudeGeometry:so,IcosahedronGeometry:ao,LatheGeometry:Br,OctahedronGeometry:oo,PlaneGeometry:ni,PolyhedronGeometry:Ri,RingGeometry:lo,ShapeGeometry:co,SphereGeometry:zr,TetrahedronGeometry:ho,TorusGeometry:uo,TorusKnotGeometry:po,TubeGeometry:mo,WireframeGeometry:fo}),Gs=class extends Qn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Be(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},$i=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},go=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Yi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yo=class extends Yi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tc,endingEnd:tc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case nc:s=e,o=2*t-n;break;case ic:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nc:a=e,l=2*n-t;break;case ic:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-t)/(r-t),g=f*f,m=g*f,v=-u*m+2*u*g-u*f,x=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*f+1,y=(-1-p)*m+(1.5+p)*g+.5*f,_=p*m-p*g;for(let M=0;M!==o;++M)s[M]=v*a[h+M]+x*a[c+M]+y*a[l+M]+_*a[d+M];return s}},xo=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},_o=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wi:t=this.InterpolantFactoryMethodDiscrete;break;case Cr:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wi;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&ag(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ga,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Jt.prototype.ValueTypeName="",Jt.prototype.TimeBufferType=Float32Array,Jt.prototype.ValueBufferType=Float32Array,Jt.prototype.DefaultInterpolation=Cr;_i=class extends Jt{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool",_i.prototype.ValueBufferType=Array,_i.prototype.DefaultInterpolation=Wi,_i.prototype.InterpolantFactoryMethodLinear=void 0,_i.prototype.InterpolantFactoryMethodSmooth=void 0;Mo=class extends Jt{constructor(e,t,n,r){super(e,t,n,r)}};Mo.prototype.ValueTypeName="color";bo=class extends Jt{constructor(e,t,n,r){super(e,t,n,r)}};bo.prototype.ValueTypeName="number";So=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)ft.slerpFlat(s,0,a,c-o,a,c,l);return s}},Vs=class extends Jt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion",Vs.prototype.InterpolantFactoryMethodSmooth=void 0;Mi=class extends Jt{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string",Mi.prototype.ValueBufferType=Array,Mi.prototype.DefaultInterpolation=Wi,Mi.prototype.InterpolantFactoryMethodLinear=void 0,Mi.prototype.InterpolantFactoryMethodSmooth=void 0;To=class extends Jt{constructor(e,t,n,r){super(e,t,n,r)}};To.prototype.ValueTypeName="vector";Eo=class{constructor(e,t,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mp=new Eo,wo=class{constructor(e){this.manager=e!==void 0?e:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";Ws=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},js=class extends Ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ql=new Ne,dd=new R,pd=new R,hc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),Ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sx=new Ne,Tx=new R,Ex=new R,ii=class extends Nr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uc=class extends hc{constructor(){super(new ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new uc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wx=new Ne,Ax=new Ne,Rx=new Ne,Ao=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Cx=new R,Px=new ft,Ix=new R,Lx=new R,Dx=new R,Nx=new R,Ux=new ft,Ox=new R,Fx=new R,sh="\\[\\]\\.:\\/",og=new RegExp("["+sh+"]","g"),ec="[^"+sh+"]",lg="[^"+sh.replace("\\.","")+"]",cg=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ec)+/(WCOD+)?/.source.replace("WCOD",lg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec)+"$"),hg=["material","materials","bones","map"],rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(og,"")}static parseTrackName(e){let t=cg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);hg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=class{constructor(i,e,t){let n=t||rt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray],rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Bx=new Float32Array(1),md=new Ne,Ki=class{constructor(e,t,n=0,r=1/0){this.ray=new Ti(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return md.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(e,t=!0,n=[]){return dc(e,this,n,t),n.sort(fd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)dc(e[r],this,n,t);return n.sort(fd),n}};zx=new me,kx=new R,Hx=new R,Gx=new R,Vx=new R,Wx=new R,jx=new R,Xx=new R,qx=new R,$x=new R,Yx=new Ne,Kx=new Ne,Zx=new R,Jx=new Be,Qx=new Be,e_=new R,t_=new R,n_=new R,i_=new R,r_=new Nr,s_=new It,a_=new R;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Bp(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ug(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),d;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=i.HALF_FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=i.SHORT;else if(o instanceof Uint32Array)d=i.UNSIGNED_INT;else if(o instanceof Int32Array)d=i.INT;else if(o instanceof Int8Array)d=i.BYTE;else if(o instanceof Uint8Array)d=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=i.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}function pg(i,e,t,n,r,s,a){let o=new Be(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function g(m,v){m.getRGB(qo,ih(i)),n.buffers.color.setClear(qo.r,qo.g,qo.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let v=!1,x=f(m);x===null?g(o,h):x&&x.isColor&&(g(x,1),v=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(m,v){let x=f(v);x&&(x.isCubeTexture||x.mapping===$s)?(c===void 0&&(c=new xt(new ei(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:tr(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),nr.copy(v.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(nr)),c.material.toneMapped=et.getTransfer(x.colorSpace)!==st,d===x&&u===x.version&&p===i.toneMapping||(c.material.needsUpdate=!0,d=x,u=x.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new xt(new ni(2,2),new Qt({name:"BackgroundMaterial",uniforms:tr(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=et.getTransfer(x.colorSpace)!==st,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),d===x&&u===x.version&&p===i.toneMapping||(l.material.needsUpdate=!0,d=x,u=x.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function mg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(v){return i.bindVertexArray(v)}function l(v){return i.deleteVertexArray(v)}function c(v){let x=[],y=[],_=[];for(let M=0;M<t;M++)x[M]=0,y[M]=0,_[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,attributeDivisors:_,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let x=0,y=v.length;x<y;x++)v[x]=0}function d(v){u(v,0)}function u(v,x){let y=s.newAttributes,_=s.enabledAttributes,M=s.attributeDivisors;y[v]=1,_[v]===0&&(i.enableVertexAttribArray(v),_[v]=1),M[v]!==x&&(i.vertexAttribDivisor(v,x),M[v]=x)}function p(){let v=s.newAttributes,x=s.enabledAttributes;for(let y=0,_=x.length;y<_;y++)x[y]!==v[y]&&(i.disableVertexAttribArray(y),x[y]=0)}function f(v,x,y,_,M,S,E){E===!0?i.vertexAttribIPointer(v,x,y,M,S):i.vertexAttribPointer(v,x,y,_,M,S)}function g(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,x,y,_,M){let S=!1,E=(function(L,A,D){let U=D.wireframe===!0,I=n[L.id];I===void 0&&(I={},n[L.id]=I);let V=I[A.id];V===void 0&&(V={},I[A.id]=V);let H=V[U];return H===void 0&&(H=c(i.createVertexArray()),V[U]=H),H})(_,y,x);s!==E&&(s=E,o(s.object)),S=(function(L,A,D,U){let I=s.attributes,V=A.attributes,H=0,X=D.getAttributes();for(let q in X)if(X[q].location>=0){let J=I[q],K=V[q];if(K===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),J===void 0||J.attribute!==K||K&&J.data!==K.data)return!0;H++}return s.attributesNum!==H||s.index!==U})(v,_,y,M),S&&(function(L,A,D,U){let I={},V=A.attributes,H=0,X=D.getAttributes();for(let q in X)if(X[q].location>=0){let J=V[q];J===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(J=L.instanceColor));let K={};K.attribute=J,J&&J.data&&(K.data=J.data),I[q]=K,H++}s.attributes=I,s.attributesNum=H,s.index=U})(v,_,y,M),M!==null&&e.update(M,i.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(L,A,D,U){h();let I=U.attributes,V=D.getAttributes(),H=A.defaultAttributeValues;for(let X in V){let q=V[X];if(q.location>=0){let J=I[X];if(J===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let K=J.normalized,ye=J.itemSize,ve=e.get(J);if(ve===void 0)continue;let _e=ve.buffer,we=ve.type,ae=ve.bytesPerElement,ue=we===i.INT||we===i.UNSIGNED_INT||J.gpuType===Bo;if(J.isInterleavedBufferAttribute){let pe=J.data,Pe=pe.stride,De=J.offset;if(pe.isInstancedInterleavedBuffer){for(let w=0;w<q.locationSize;w++)u(q.location+w,pe.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let w=0;w<q.locationSize;w++)d(q.location+w);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let w=0;w<q.locationSize;w++)f(q.location+w,ye/q.locationSize,we,K,Pe*ae,(De+ye/q.locationSize*w)*ae,ue)}else{if(J.isInstancedBufferAttribute){for(let pe=0;pe<q.locationSize;pe++)u(q.location+pe,J.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let pe=0;pe<q.locationSize;pe++)d(q.location+pe);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let pe=0;pe<q.locationSize;pe++)f(q.location+pe,ye/q.locationSize,we,K,ye*ae,ye/q.locationSize*pe*ae,ue)}}else if(H!==void 0){let K=H[X];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(q.location,K);break;case 3:i.vertexAttrib3fv(q.location,K);break;case 4:i.vertexAttrib4fv(q.location,K);break;default:i.vertexAttrib1fv(q.location,K)}}}}p()})(v,x,y,_),M!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in n){let x=n[v];for(let y in x){let _=x[y];for(let M in _)l(_[M].object),delete _[M];delete x[y]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let x=n[v.id];for(let y in x){let _=x[y];for(let M in _)l(_[M].object),delete _[M];delete x[y]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let x in n){let y=n[x];if(y[v.id]===void 0)continue;let _=y[v.id];for(let M in _)l(_[M].object),delete _[M];delete y[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function fg(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*l[d];t.update(h,n,1)}}}function gg(i,e,t,n){let r;function s(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(u){return u===nn||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Fn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==Bn&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function vg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new cn,o=new He,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=u+4*f,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=u;x!==f;++x,y+=4)a.copy(h[x]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||r;return r=d,n=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,x=4*v,y=m.clippingState||null;l.value=y,y=c(p,d,x,u);for(let _=0;_!==x;++_)y[_]=t[_];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function yg(i){let e=new WeakMap;function t(r,s){return s===Wr?r.mapping=Vr:s===Oo&&(r.mapping=Zi),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Wr||s===Oo){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Xa(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}function yp(i,e,t){let n=new dn(i,e,t);return n.texture.mapping=$s,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function xp(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function _p(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Sh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _g(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Wr||s===Oo,o=s===Vr||s===Zi;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Ko(i)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new Ko(i)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Mg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function bg(i,e,t,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let g=h.array;u=h.version;for(let m=0,v=g.length;m<v;m+=3){let x=g[m+0],y=g[m+1],_=g[m+2];c.push(x,y,y,_,_,x)}}else{if(d===void 0)return;{let g=d.array;u=d.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let x=m+0,y=m+1,_=m+2;c.push(x,y,y,_,_,x)}}}let p=new(nh(c)?ws:Es)(c,1);p.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Sg(i,e,t){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,n,1)}}}function Tg(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Eg(i,e,t){let n=new WeakMap,r=new ct;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==h){let L=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;u===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let y=a.attributes.position.count*x,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*_*4*h),S=new Ts(M,y,_,h);S.type=Bn,S.needsUpdate=!0;let E=4*x;for(let A=0;A<h;A++){let D=g[A],U=m[A],I=v[A],V=y*_*4*A;for(let H=0;H<D.count;H++){let X=H*E;u===!0&&(r.fromBufferAttribute(D,H),M[V+X+0]=r.x,M[V+X+1]=r.y,M[V+X+2]=r.z,M[V+X+3]=0),p===!0&&(r.fromBufferAttribute(U,H),M[V+X+4]=r.x,M[V+X+5]=r.y,M[V+X+6]=r.z,M[V+X+7]=0),f===!0&&(r.fromBufferAttribute(I,H),M[V+X+8]=r.x,M[V+X+9]=r.y,M[V+X+10]=r.z,M[V+X+11]=I.itemSize===4?r.w:1)}}d={count:h,texture:S,size:new me(y,_)},n.set(a,d),a.addEventListener("dispose",L)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}}}function wg(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}function Zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=bp[r];if(s===void 0&&(s=new Float32Array(r),bp[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jo(i,e){let t=Sp[e];t===void 0&&(t=new Int32Array(e),Sp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function Ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;wp.set(n),i.uniformMatrix2fv(this.addr,!1,wp),Rt(t,n)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;Ep.set(n),i.uniformMatrix3fv(this.addr,!1,Ep),Rt(t,n)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;Tp.set(n),i.uniformMatrix4fv(this.addr,!1,Tp),Rt(t,n)}}function Ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ug(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function Gg(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(Mp.compareFunction=eh,s=Mp):s=zp,t.setTexture2D(e||s,r)}function Vg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Hp,r)}function Wg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Gp,r)}function jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||kp,r)}function Xg(i,e){i.uniform1fv(this.addr,e)}function qg(i,e){let t=Zr(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){let t=Zr(e,this.size,3);i.uniform3fv(this.addr,t)}function Yg(i,e){let t=Zr(e,this.size,4);i.uniform4fv(this.addr,t)}function Kg(i,e){let t=Zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zg(i,e){let t=Zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jg(i,e){let t=Zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qg(i,e){i.uniform1iv(this.addr,e)}function e0(i,e){i.uniform2iv(this.addr,e)}function t0(i,e){i.uniform3iv(this.addr,e)}function n0(i,e){i.uniform4iv(this.addr,e)}function i0(i,e){i.uniform1uiv(this.addr,e)}function r0(i,e){i.uniform2uiv(this.addr,e)}function s0(i,e){i.uniform3uiv(this.addr,e)}function a0(i,e){i.uniform4uiv(this.addr,e)}function o0(i,e,t){let n=this.cache,r=e.length,s=Jo(t,r);At(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||zp,s[a])}function l0(i,e,t){let n=this.cache,r=e.length,s=Jo(t,r);At(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Hp,s[a])}function c0(i,e,t){let n=this.cache,r=e.length,s=Jo(t,r);At(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Gp,s[a])}function h0(i,e,t){let n=this.cache,r=e.length,s=Jo(t,r);At(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||kp,s[a])}function Ap(i,e){i.seq.push(e),i.map[e.id]=e}function u0(i,e,t){let n=i.name,r=n.length;for(ph.lastIndex=0;;){let s=ph.exec(n),a=ph.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Ap(t,c===void 0?new mh(o,i,e):new fh(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new gh(o),Ap(t,h)),t=h}}}function Rp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Pp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function p0(i,e){let t=(function(n){et._getMatrix(Cp,et.workingColorSpace,n);let r=`mat3( ${Cp.elements.map(s=>s.toFixed(4))} )`;switch(et.getTransfer(n)){case Ms:return[r,"LinearTransferOETF"];case st:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function m0(i,e){let t;switch(e){case Hd:t="Linear";break;case Gd:t="Reinhard";break;case Vd:t="Cineon";break;case Wd:t="ACESFilmic";break;case Xd:t="AgX";break;case qd:t="Neutral";break;case jd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function f0(){return et.getLuminanceCoefficients(Yo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Yo.x.toFixed(4)}, ${Yo.y.toFixed(4)}, ${Yo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Js(i){return i!==""}function Ip(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function vh(i){return i.replace(g0,y0)}function y0(i,e){let t=Xe[e];if(t===void 0){let n=v0.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return vh(t)}function Dp(i){return i.replace(x0,_0)}function _0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Np(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function M0(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(U){let I="SHADOWMAP_TYPE_BASIC";return U.shadowMapType===mc?I="SHADOWMAP_TYPE_PCF":U.shadowMapType===Ro?I="SHADOWMAP_TYPE_PCF_SOFT":U.shadowMapType===On&&(I="SHADOWMAP_TYPE_VSM"),I})(t),c=(function(U){let I="ENVMAP_TYPE_CUBE";if(U.envMap)switch(U.envMapMode){case Vr:case Zi:I="ENVMAP_TYPE_CUBE";break;case $s:I="ENVMAP_TYPE_CUBE_UV"}return I})(t),h=(function(U){let I="ENVMAP_MODE_REFLECTION";return U.envMap&&U.envMapMode===Zi&&(I="ENVMAP_MODE_REFRACTION"),I})(t),d=(function(U){let I="ENVMAP_BLENDING_NONE";if(U.envMap)switch(U.combine){case Bd:I="ENVMAP_BLENDING_MULTIPLY";break;case zd:I="ENVMAP_BLENDING_MIX";break;case kd:I="ENVMAP_BLENDING_ADD"}return I})(t),u=(function(U){let I=U.envMapCubeUVHeight;if(I===null)return null;let V=Math.log2(I)-2,H=1/I;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:H,maxMip:V}})(t),p=(function(U){return[U.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",U.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)})(t),f=(function(U){let I=[];for(let V in U){let H=U[V];H!==!1&&I.push("#define "+V+" "+H)}return I.join(`
`)})(s),g=r.createProgram(),m,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Js).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Js).join(`
`),v.length>0&&(v+=`
`)):(m=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),v=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ri?m0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,p0("linearToOutputTexel",t.outputColorSpace),f0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),a=vh(a),a=Ip(a,t),a=Lp(a,t),o=vh(o),o=Ip(o,t),o=Lp(o,t),a=Dp(a),o=Dp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=x+m+a,_=x+v+o,M=Rp(r,r.VERTEX_SHADER,y),S=Rp(r,r.FRAGMENT_SHADER,_);function E(U){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(g)||"",V=r.getShaderInfoLog(M)||"",H=r.getShaderInfoLog(S)||"",X=I.trim(),q=V.trim(),J=H.trim(),K=!0,ye=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,M,S);else{let ve=Pp(r,M,"vertex"),_e=Pp(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+ve+`
`+_e)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):q!==""&&J!==""||(ye=!1);ye&&(U.diagnostics={runnable:K,programLog:X,vertexShader:{log:q,prefix:m},fragmentShader:{log:J,prefix:v}})}r.deleteShader(M),r.deleteShader(S),L=new Kr(r,g),A=(function(I,V){let H={},X=I.getProgramParameter(V,I.ACTIVE_ATTRIBUTES);for(let q=0;q<X;q++){let J=I.getActiveAttrib(V,q),K=J.name,ye=1;J.type===I.FLOAT_MAT2&&(ye=2),J.type===I.FLOAT_MAT3&&(ye=3),J.type===I.FLOAT_MAT4&&(ye=4),H[K]={type:J.type,location:I.getAttribLocation(V,K),locationSize:ye}}return H})(r,g)}let L,A;r.attachShader(g,M),r.attachShader(g,S),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return L===void 0&&E(this),L},this.getAttributes=function(){return A===void 0&&E(this),A};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(g,37297)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=S,this}function S0(i,e,t,n,r,s,a){let o=new Dr,l=new yh,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,x,y,_){let M=y.fog,S=_.geometry,E=m.isMeshStandardMaterial?y.environment:null,L=(m.isMeshStandardMaterial?t:e).get(m.envMap||E),A=L&&L.mapping===$s?L.image.height:null,D=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let U=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,I=U!==void 0?U.length:0,V,H,X,q,J=0;if(S.morphAttributes.position!==void 0&&(J=1),S.morphAttributes.normal!==void 0&&(J=2),S.morphAttributes.color!==void 0&&(J=3),D){let lt=zn[D];V=lt.vertexShader,H=lt.fragmentShader}else V=m.vertexShader,H=m.fragmentShader,l.update(m),X=l.getVertexShaderID(m),q=l.getFragmentShaderID(m);let K=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),ve=_.isInstancedMesh===!0,_e=_.isBatchedMesh===!0,we=!!m.map,ae=!!m.matcap,ue=!!L,pe=!!m.aoMap,Pe=!!m.lightMap,De=!!m.bumpMap,w=!!m.normalMap,T=!!m.displacementMap,G=!!m.emissiveMap,O=!!m.metalnessMap,b=!!m.roughnessMap,P=m.anisotropy>0,B=m.clearcoat>0,N=m.dispersion>0,Q=m.iridescence>0,j=m.sheen>0,$=m.transmission>0,de=P&&!!m.anisotropyMap,be=B&&!!m.clearcoatMap,F=B&&!!m.clearcoatNormalMap,ee=B&&!!m.clearcoatRoughnessMap,se=Q&&!!m.iridescenceMap,W=Q&&!!m.iridescenceThicknessMap,ne=j&&!!m.sheenColorMap,oe=j&&!!m.sheenRoughnessMap,xe=!!m.specularMap,re=!!m.specularColorMap,fe=!!m.specularIntensityMap,Re=$&&!!m.transmissionMap,he=$&&!!m.thicknessMap,le=!!m.gradientMap,Ae=!!m.alphaMap,Se=m.alphaTest>0,it=!!m.alphaHash,_t=!!m.extensions,k=ri;m.toneMapped&&(K!==null&&K.isXRRenderTarget!==!0||(k=i.toneMapping));let ot={shaderID:D,shaderType:m.type,shaderName:m.name,vertexShader:V,fragmentShader:H,defines:m.defines,customVertexShaderID:X,customFragmentShaderID:q,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:_e,batchingColor:_e&&_._colorsTexture!==null,instancing:ve,instancingColor:ve&&_.instanceColor!==null,instancingMorph:ve&&_.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ji,alphaToCoverage:!!m.alphaToCoverage,map:we,matcap:ae,envMap:ue,envMapMode:ue&&L.mapping,envMapCubeUVHeight:A,aoMap:pe,lightMap:Pe,bumpMap:De,normalMap:w,displacementMap:u&&T,emissiveMap:G,normalMapObjectSpace:w&&m.normalMapType===Qd,normalMapTangentSpace:w&&m.normalMapType===Jd,metalnessMap:O,roughnessMap:b,anisotropy:P,anisotropyMap:de,clearcoat:B,clearcoatMap:be,clearcoatNormalMap:F,clearcoatRoughnessMap:ee,dispersion:N,iridescence:Q,iridescenceMap:se,iridescenceThicknessMap:W,sheen:j,sheenColorMap:ne,sheenRoughnessMap:oe,specularMap:xe,specularColorMap:re,specularIntensityMap:fe,transmission:$,transmissionMap:Re,thicknessMap:he,gradientMap:le,opaque:m.transparent===!1&&m.blending===Xs&&m.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Se,alphaHash:it,combine:m.combine,mapUv:we&&g(m.map.channel),aoMapUv:pe&&g(m.aoMap.channel),lightMapUv:Pe&&g(m.lightMap.channel),bumpMapUv:De&&g(m.bumpMap.channel),normalMapUv:w&&g(m.normalMap.channel),displacementMapUv:T&&g(m.displacementMap.channel),emissiveMapUv:G&&g(m.emissiveMap.channel),metalnessMapUv:O&&g(m.metalnessMap.channel),roughnessMapUv:b&&g(m.roughnessMap.channel),anisotropyMapUv:de&&g(m.anisotropyMap.channel),clearcoatMapUv:be&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:F&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:W&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:oe&&g(m.sheenRoughnessMap.channel),specularMapUv:xe&&g(m.specularMap.channel),specularColorMapUv:re&&g(m.specularColorMap.channel),specularIntensityMapUv:fe&&g(m.specularIntensityMap.channel),transmissionMapUv:Re&&g(m.transmissionMap.channel),thicknessMapUv:he&&g(m.thicknessMap.channel),alphaMapUv:Ae&&g(m.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(w||P),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!S.attributes.uv&&(we||Ae),fog:!!M,useFog:m.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:_.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:J,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:k,decodeVideoTexture:we&&m.map.isVideoTexture===!0&&et.getTransfer(m.map.colorSpace)===st,decodeVideoTextureEmissive:G&&m.emissiveMap.isVideoTexture===!0&&et.getTransfer(m.emissiveMap.colorSpace)===st,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===pn,flipSided:m.side===tn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:_t&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&m.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)v.push(x),v.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)})(v,m),(function(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)})(v,m),v.push(i.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],x;if(v){let y=zn[v];x=hp.clone(y.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,v){let x;for(let y=0,_=h.length;y<_;y++){let M=h[y];if(M.cacheKey===v){x=M,++x.usedTimes;break}}return x===void 0&&(x=new M0(i,v,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes===0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function T0(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function E0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Up(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Op(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,l,c,h,d){let u=i[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},i[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?n.push(u):l.transparent===!0?r.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?n.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||E0),n.length>1&&n.sort(o||Up),r.length>1&&r.sort(o||Up)}}}function w0(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Op,i.set(e,[r])):t>=n.length?(r=new Op,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function A0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Be};break;case"SpotLight":t={position:new R,direction:new R,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new R,halfWidth:new R,halfHeight:new R}}return i[e.id]=t,t}}}function C0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P0(i){let e=new A0,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new R);let r=new R,s=new Ne,a=new Ne;return{setup:function(o){let l=0,c=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,u=0,p=0,f=0,g=0,m=0,v=0,x=0,y=0,_=0,M=0;o.sort(C0);for(let E=0,L=o.length;E<L;E++){let A=o[E],D=A.color,U=A.intensity,I=A.distance,V=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)l+=D.r*U,c+=D.g*U,h+=D.b*U;else if(A.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(A.sh.coefficients[H],U);M++}else if(A.isDirectionalLight){let H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let X=A.shadow,q=t.get(A);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=A.shadow.matrix,m++}n.directional[d]=H,d++}else if(A.isSpotLight){let H=e.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(D).multiplyScalar(U),H.distance=I,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,n.spot[p]=H;let X=A.shadow;if(A.map&&(n.spotLightMap[y]=A.map,y++,X.updateMatrices(A),A.castShadow&&_++),n.spotLightMatrix[p]=X.matrix,A.castShadow){let q=t.get(A);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.spotShadow[p]=q,n.spotShadowMap[p]=V,x++}p++}else if(A.isRectAreaLight){let H=e.get(A);H.color.copy(D).multiplyScalar(U),H.halfWidth.set(.5*A.width,0,0),H.halfHeight.set(0,.5*A.height,0),n.rectArea[f]=H,f++}else if(A.isPointLight){let H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let X=A.shadow,q=t.get(A);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,n.pointShadow[u]=q,n.pointShadowMap[u]=V,n.pointShadowMatrix[u]=A.shadow.matrix,v++}n.point[u]=H,u++}else if(A.isHemisphereLight){let H=e.get(A);H.skyColor.copy(A.color).multiplyScalar(U),H.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[g]=H,g++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let S=n.hash;S.directionalLength===d&&S.pointLength===u&&S.spotLength===p&&S.rectAreaLength===f&&S.hemiLength===g&&S.numDirectionalShadows===m&&S.numPointShadows===v&&S.numSpotShadows===x&&S.numSpotMaps===y&&S.numLightProbes===M||(n.directional.length=d,n.spot.length=p,n.rectArea.length=f,n.point.length=u,n.hemi.length=g,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+y-_,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=M,S.directionalLength=d,S.pointLength=u,S.spotLength=p,S.rectAreaLength=f,S.hemiLength=g,S.numDirectionalShadows=m,S.numPointShadows=v,S.numSpotShadows=x,S.numSpotMaps=y,S.numLightProbes=M,n.version=R0++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),c++}else if(v.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),d++}else if(v.isRectAreaLight){let x=n.rectArea[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),x.halfWidth.set(.5*v.width,0,0),x.halfHeight.set(0,.5*v.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),u++}else if(v.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(f),p++}}},state:n}}function Fp(i){let e=new P0(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function I0(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new Fp(i),e.set(t,[s])):n>=r.length?(s=new Fp(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}function L0(i,e,t){let n=new Ai,r=new me,s=new me,a=new ct,o=new go({depthPacking:Zd}),l=new vo,c={},h=t.maxTextureSize,d={[Hr]:tn,[tn]:Hr,[pn]:pn},u=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new at;f.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new xt(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mc;let v=this.type;function x(S,E){let L=e.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new dn(r.x,r.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,L,u,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,L,p,g,null)}function y(S,E,L,A){let D=null,U=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)D=U;else if(D=L.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let I=D.uuid,V=E.uuid,H=c[I];H===void 0&&(H={},c[I]=H);let X=H[V];X===void 0&&(X=D.clone(),H[V]=X,E.addEventListener("dispose",M)),D=X}return D.visible=E.visible,D.wireframe=E.wireframe,D.side=A===On?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:d[E.side],D.alphaMap=E.alphaMap,D.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,D.map=E.map,D.clipShadows=E.clipShadows,D.clippingPlanes=E.clippingPlanes,D.clipIntersection=E.clipIntersection,D.displacementMap=E.displacementMap,D.displacementScale=E.displacementScale,D.displacementBias=E.displacementBias,D.wireframeLinewidth=E.wireframeLinewidth,D.linewidth=E.linewidth,L.isPointLight===!0&&D.isMeshDistanceMaterial===!0&&(i.properties.get(D).light=L),D}function _(S,E,L,A,D){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===On)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let I=e.update(S),V=S.material;if(Array.isArray(V)){let H=I.groups;for(let X=0,q=H.length;X<q;X++){let J=H[X],K=V[J.materialIndex];if(K&&K.visible){let ye=y(S,K,A,D);S.onBeforeShadow(i,S,E,L,I,ye,J),i.renderBufferDirect(L,null,I,ye,S,J),S.onAfterShadow(i,S,E,L,I,ye,J)}}}else if(V.visible){let H=y(S,V,A,D);S.onBeforeShadow(i,S,E,L,I,H,null),i.renderBufferDirect(L,null,I,H,S,null),S.onAfterShadow(i,S,E,L,I,H,null)}}let U=S.children;for(let I=0,V=U.length;I<V;I++)_(U[I],E,L,A,D)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let L=c[E],A=S.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}this.render=function(S,E,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let A=i.getRenderTarget(),D=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ci),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let V=v!==On&&this.type===On,H=v===On&&this.type!==On;for(let X=0,q=S.length;X<q;X++){let J=S[X],K=J.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let ye=K.getFrameExtents();if(r.multiply(ye),s.copy(K.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ye.x),r.x=s.x*ye.x,K.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ye.y),r.y=s.y*ye.y,K.mapSize.y=s.y)),K.map===null||V===!0||H===!0){let _e=this.type!==On?{minFilter:hn,magFilter:hn}:{};K.map!==null&&K.map.dispose(),K.map=new dn(r.x,r.y,_e),K.map.texture.name=J.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let ve=K.getViewportCount();for(let _e=0;_e<ve;_e++){let we=K.getViewport(_e);a.set(s.x*we.x,s.y*we.y,s.x*we.z,s.y*we.w),I.viewport(a),K.updateMatrices(J,_e),n=K.getFrustum(),_(E,L,K.camera,J,this.type)}K.isPointLightShadow!==!0&&this.type===On&&x(K,L),K.needsUpdate=!1}v=this.type,m.needsUpdate=!1,i.setRenderTarget(A,D,U)}}function N0(i,e){let t=new function(){let b=!1,P=new ct,B=null,N=new ct(0,0,0,0);return{setMask:function(Q){B===Q||b||(i.colorMask(Q,Q,Q,Q),B=Q)},setLocked:function(Q){b=Q},setClear:function(Q,j,$,de,be){be===!0&&(Q*=de,j*=de,$*=de),P.set(Q,j,$,de),N.equals(P)===!1&&(i.clearColor(Q,j,$,de),N.copy(P))},reset:function(){b=!1,B=null,N.set(-1,0,0,0)}}},n=new function(){let b=!1,P=!1,B=null,N=null,Q=null;return{setReversed:function(j){if(P!==j){let $=e.get("EXT_clip_control");j?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT),P=j;let de=Q;Q=null,this.setClear(de)}},getReversed:function(){return P},setTest:function(j){j?ue(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(j){B===j||b||(i.depthMask(j),B=j)},setFunc:function(j){if(P&&(j=D0[j]),N!==j){switch(j){case Co:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}N=j}},setLocked:function(j){b=j},setClear:function(j){Q!==j&&(P&&(j=1-j),i.clearDepth(j),Q=j)},reset:function(){b=!1,B=null,N=null,Q=null,P=!1}}},r=new function(){let b=!1,P=null,B=null,N=null,Q=null,j=null,$=null,de=null,be=null;return{setTest:function(F){b||(F?ue(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(F){P===F||b||(i.stencilMask(F),P=F)},setFunc:function(F,ee,se){B===F&&N===ee&&Q===se||(i.stencilFunc(F,ee,se),B=F,N=ee,Q=se)},setOp:function(F,ee,se){j===F&&$===ee&&de===se||(i.stencilOp(F,ee,se),j=F,$=ee,de=se)},setLocked:function(F){b=F},setClear:function(F){be!==F&&(i.clearStencil(F),be=F)},reset:function(){b=!1,P=null,B=null,N=null,Q=null,j=null,$=null,de=null,be=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,g=null,m=null,v=null,x=null,y=null,_=new Be(0,0,0),M=0,S=!1,E=null,L=null,A=null,D=null,U=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,H=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=H>=1):X.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=H>=2);let q=null,J={},K=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),ve=new ct().fromArray(K),_e=new ct().fromArray(ye);function we(b,P,B,N){let Q=new Uint8Array(4),j=i.createTexture();i.bindTexture(b,j),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $=0;$<B;$++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(P,0,i.RGBA,1,1,N,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(P+$,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return j}let ae={};function ue(b){o[b]!==!0&&(i.enable(b),o[b]=!0)}function pe(b){o[b]!==!1&&(i.disable(b),o[b]=!1)}ae[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ue(i.DEPTH_TEST),n.setFunc(qs),T(!1),G(pc),ue(i.CULL_FACE),w(Ci);let Pe={[Gr]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[_d]:i.FUNC_REVERSE_SUBTRACT};Pe[Md]=i.MIN,Pe[bd]=i.MAX;let De={[Sd]:i.ZERO,[Td]:i.ONE,[Ed]:i.SRC_COLOR,[Ad]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Cd]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[Rd]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[Ud]:i.ONE_MINUS_CONSTANT_COLOR,[Od]:i.CONSTANT_ALPHA,[Fd]:i.ONE_MINUS_CONSTANT_ALPHA};function w(b,P,B,N,Q,j,$,de,be,F){if(b!==Ci){if(u===!1&&(ue(i.BLEND),u=!0),b===yd)Q=Q||P,j=j||B,$=$||N,P===f&&Q===v||(i.blendEquationSeparate(Pe[P],Pe[Q]),f=P,v=Q),B===g&&N===m&&j===x&&$===y||(i.blendFuncSeparate(De[B],De[N],De[j],De[$]),g=B,m=N,x=j,y=$),de.equals(_)!==!1&&be===M||(i.blendColor(de.r,de.g,de.b,be),_.copy(de),M=be),p=b,S=!1;else if(b!==p||F!==S){if(f===Gr&&v===Gr||(i.blendEquation(i.FUNC_ADD),f=Gr,v=Gr),F)switch(b){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fc:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}g=null,m=null,x=null,y=null,_.set(0,0,0),M=0,p=b,S=F}}else u===!0&&(pe(i.BLEND),u=!1)}function T(b){E!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),E=b)}function G(b){b!==gd?(ue(i.CULL_FACE),b!==L&&(b===pc?i.cullFace(i.BACK):b===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),L=b}function O(b,P,B){b?(ue(i.POLYGON_OFFSET_FILL),D===P&&U===B||(i.polygonOffset(P,B),D=P,U=B)):pe(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:ue,disable:pe,bindFramebuffer:function(b,P){return l[b]!==P&&(i.bindFramebuffer(b,P),l[b]=P,b===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=P),b===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=P),!0)},drawBuffers:function(b,P){let B=h,N=!1;if(b){B=c.get(P),B===void 0&&(B=[],c.set(P,B));let Q=b.textures;if(B.length!==Q.length||B[0]!==i.COLOR_ATTACHMENT0){for(let j=0,$=Q.length;j<$;j++)B[j]=i.COLOR_ATTACHMENT0+j;B.length=Q.length,N=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,N=!0);N&&i.drawBuffers(B)},useProgram:function(b){return d!==b&&(i.useProgram(b),d=b,!0)},setBlending:w,setMaterial:function(b,P){b.side===pn?pe(i.CULL_FACE):ue(i.CULL_FACE);let B=b.side===tn;P&&(B=!B),T(B),b.blending===Xs&&b.transparent===!1?w(Ci):w(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),t.setMask(b.colorWrite);let N=b.stencilWrite;r.setTest(N),N&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),O(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:T,setCullFace:G,setLineWidth:function(b){b!==A&&(V&&i.lineWidth(b),A=b)},setPolygonOffset:O,setScissorTest:function(b){b?ue(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=i.TEXTURE0+I-1),q!==b&&(i.activeTexture(b),q=b)},bindTexture:function(b,P,B){B===void 0&&(B=q===null?i.TEXTURE0+I-1:q);let N=J[B];N===void 0&&(N={type:void 0,texture:void 0},J[B]=N),N.type===b&&N.texture===P||(q!==B&&(i.activeTexture(B),q=B),i.bindTexture(b,P||ae[b]),N.type=b,N.texture=P)},unbindTexture:function(){let b=J[q];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,P){let B=a.get(P);B===void 0&&(B=new WeakMap,a.set(P,B));let N=B.get(b);N===void 0&&(N=i.getUniformBlockIndex(P,b.name),B.set(b,N))},uniformBlockBinding:function(b,P){let B=a.get(P).get(b);s.get(P)!==B&&(i.uniformBlockBinding(P,B,b.__bindingPointIndex),s.set(P,B))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){ve.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),ve.copy(b))},viewport:function(b){_e.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),_e.copy(b))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},q=null,J={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,g=null,m=null,v=null,x=null,y=null,_=new Be(0,0,0),M=0,S=!1,E=null,L=null,A=null,D=null,U=null,ve.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function U0(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,T){return p?new OffscreenCanvas(w,T):Ss("canvas")}function g(w,T,G){let O=1,b=De(w);if((b.width>G||b.height>G)&&(O=G/Math.max(b.width,b.height)),O<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let P=Math.floor(O*b.width),B=Math.floor(O*b.height);d===void 0&&(d=f(P,B));let N=T?f(P,B):d;return N.width=P,N.height=B,N.getContext("2d").drawImage(w,0,0,P,B),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+P+"x"+B+")."),N}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),w}return w}function m(w){return w.generateMipmaps}function v(w){i.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,T,G,O,b=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let P=T;if(T===i.RED&&(G===i.FLOAT&&(P=i.R32F),G===i.HALF_FLOAT&&(P=i.R16F),G===i.UNSIGNED_BYTE&&(P=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(P=i.R8UI),G===i.UNSIGNED_SHORT&&(P=i.R16UI),G===i.UNSIGNED_INT&&(P=i.R32UI),G===i.BYTE&&(P=i.R8I),G===i.SHORT&&(P=i.R16I),G===i.INT&&(P=i.R32I)),T===i.RG&&(G===i.FLOAT&&(P=i.RG32F),G===i.HALF_FLOAT&&(P=i.RG16F),G===i.UNSIGNED_BYTE&&(P=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(P=i.RG8UI),G===i.UNSIGNED_SHORT&&(P=i.RG16UI),G===i.UNSIGNED_INT&&(P=i.RG32UI),G===i.BYTE&&(P=i.RG8I),G===i.SHORT&&(P=i.RG16I),G===i.INT&&(P=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(P=i.RGB8UI),G===i.UNSIGNED_SHORT&&(P=i.RGB16UI),G===i.UNSIGNED_INT&&(P=i.RGB32UI),G===i.BYTE&&(P=i.RGB8I),G===i.SHORT&&(P=i.RGB16I),G===i.INT&&(P=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(P=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(P=i.RGBA16UI),G===i.UNSIGNED_INT&&(P=i.RGBA32UI),G===i.BYTE&&(P=i.RGBA8I),G===i.SHORT&&(P=i.RGBA16I),G===i.INT&&(P=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(P=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(P=i.R11F_G11F_B10F)),T===i.RGBA){let B=b?Ms:et.getTransfer(O);G===i.FLOAT&&(P=i.RGBA32F),G===i.HALF_FLOAT&&(P=i.RGBA16F),G===i.UNSIGNED_BYTE&&(P=B===st?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(P=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(P=i.RGB5_A1)}return P!==i.R16F&&P!==i.R32F&&P!==i.RG16F&&P!==i.RG32F&&P!==i.RGBA16F&&P!==i.RGBA32F||e.get("EXT_color_buffer_float"),P}function _(w,T){let G;return w?T===null||T===Qi||T===$r?G=i.DEPTH24_STENCIL8:T===Bn?G=i.DEPTH32F_STENCIL8:T===Xr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qi||T===$r?G=i.DEPTH_COMPONENT24:T===Bn?G=i.DEPTH_COMPONENT32F:T===Xr&&(G=i.DEPTH_COMPONENT16),G}function M(w,T){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==hn&&w.minFilter!==un?Math.log2(Math.max(T.width,T.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?T.mipmaps.length:1}function S(w){let T=w.target;T.removeEventListener("dispose",S),(function(G){let O=n.get(G);if(O.__webglInit===void 0)return;let b=G.source,P=u.get(b);if(P){let B=P[O.__cacheKey];B.usedTimes--,B.usedTimes===0&&L(G),Object.keys(P).length===0&&u.delete(b)}n.remove(G)})(T),T.isVideoTexture&&h.delete(T)}function E(w){let T=w.target;T.removeEventListener("dispose",E),(function(G){let O=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(O.__webglFramebuffer[P]))for(let B=0;B<O.__webglFramebuffer[P].length;B++)i.deleteFramebuffer(O.__webglFramebuffer[P][B]);else i.deleteFramebuffer(O.__webglFramebuffer[P]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[P])}else{if(Array.isArray(O.__webglFramebuffer))for(let P=0;P<O.__webglFramebuffer.length;P++)i.deleteFramebuffer(O.__webglFramebuffer[P]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let P=0;P<O.__webglColorRenderbuffer.length;P++)O.__webglColorRenderbuffer[P]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[P]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let b=G.textures;for(let P=0,B=b.length;P<B;P++){let N=n.get(b[P]);N.__webglTexture&&(i.deleteTexture(N.__webglTexture),a.memory.textures--),n.remove(b[P])}n.remove(G)})(T)}function L(w){let T=n.get(w);i.deleteTexture(T.__webglTexture);let G=w.source;delete u.get(G)[T.__cacheKey],a.memory.textures--}let A=0;function D(w,T){let G=n.get(w);if(w.isVideoTexture&&(function(O){let b=a.render.frame;h.get(O)!==b&&(h.set(O,b),O.update())})(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let O=w.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(O.complete!==!1)return void J(G,w,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}let U={[Ar]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Rr]:i.MIRRORED_REPEAT},I={[hn]:i.NEAREST,[Fo]:i.NEAREST_MIPMAP_NEAREST,[Ji]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[jr]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},V={[ep]:i.NEVER,[ap]:i.ALWAYS,[tp]:i.LESS,[eh]:i.LEQUAL,[np]:i.EQUAL,[sp]:i.GEQUAL,[ip]:i.GREATER,[rp]:i.NOTEQUAL};function H(w,T){if(T.type!==Bn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==un&&T.magFilter!==jr&&T.magFilter!==Ji&&T.magFilter!==si&&T.minFilter!==un&&T.minFilter!==jr&&T.minFilter!==Ji&&T.minFilter!==si||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,U[T.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,U[T.wrapT]),w!==i.TEXTURE_3D&&w!==i.TEXTURE_2D_ARRAY||i.texParameteri(w,i.TEXTURE_WRAP_R,U[T.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,I[T.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,I[T.minFilter]),T.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,V[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==Ji&&T.minFilter!==si||T.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function X(w,T){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,T.addEventListener("dispose",S));let O=T.source,b=u.get(O);b===void 0&&(b={},u.set(O,b));let P=(function(B){let N=[];return N.push(B.wrapS),N.push(B.wrapT),N.push(B.wrapR||0),N.push(B.magFilter),N.push(B.minFilter),N.push(B.anisotropy),N.push(B.internalFormat),N.push(B.format),N.push(B.type),N.push(B.generateMipmaps),N.push(B.premultiplyAlpha),N.push(B.flipY),N.push(B.unpackAlignment),N.push(B.colorSpace),N.join()})(T);if(P!==w.__cacheKey){b[P]===void 0&&(b[P]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),b[P].usedTimes++;let B=b[w.__cacheKey];B!==void 0&&(b[w.__cacheKey].usedTimes--,B.usedTimes===0&&L(T)),w.__cacheKey=P,w.__webglTexture=b[P].texture}return G}function q(w,T,G){return Math.floor(Math.floor(w/G)/T)}function J(w,T,G){let O=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(O=i.TEXTURE_3D);let b=X(w,T),P=T.source;t.bindTexture(O,w.__webglTexture,i.TEXTURE0+G);let B=n.get(P);if(P.version!==B.__version||b===!0){t.activeTexture(i.TEXTURE0+G);let N=et.getPrimaries(et.workingColorSpace),Q=T.colorSpace===ai?null:et.getPrimaries(T.colorSpace),j=T.colorSpace===ai||N===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let $=g(T.image,!1,r.maxTextureSize);$=Pe(T,$);let de=s.convert(T.format,T.colorSpace),be=s.convert(T.type),F,ee=y(T.internalFormat,de,be,T.colorSpace,T.isVideoTexture);H(O,T);let se=T.mipmaps,W=T.isVideoTexture!==!0,ne=B.__version===void 0||b===!0,oe=P.dataReady,xe=M(T,$);if(T.isDepthTexture)ee=_(T.format===Ks,T.type),ne&&(W?t.texStorage2D(i.TEXTURE_2D,1,ee,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,ee,$.width,$.height,0,de,be,null));else if(T.isDataTexture)if(se.length>0){W&&ne&&t.texStorage2D(i.TEXTURE_2D,xe,ee,se[0].width,se[0].height);for(let re=0,fe=se.length;re<fe;re++)F=se[re],W?oe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,F.width,F.height,de,be,F.data):t.texImage2D(i.TEXTURE_2D,re,ee,F.width,F.height,0,de,be,F.data);T.generateMipmaps=!1}else W?(ne&&t.texStorage2D(i.TEXTURE_2D,xe,ee,$.width,$.height),oe&&(function(re,fe,Re,he){let le=re.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Re,he,fe.data);else{le.sort((k,ot)=>k.start-ot.start);let Ae=0;for(let k=1;k<le.length;k++){let ot=le[Ae],lt=le[k],nt=ot.start+ot.count,Yt=q(lt.start,fe.width,4),Rn=q(ot.start,fe.width,4);lt.start<=nt+1&&Yt===Rn&&q(lt.start+lt.count-1,fe.width,4)===Yt?ot.count=Math.max(ot.count,lt.start+lt.count-ot.start):(++Ae,le[Ae]=lt)}le.length=Ae+1;let Se=i.getParameter(i.UNPACK_ROW_LENGTH),it=i.getParameter(i.UNPACK_SKIP_PIXELS),_t=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,fe.width);for(let k=0,ot=le.length;k<ot;k++){let lt=le[k],nt=Math.floor(lt.start/4),Yt=Math.ceil(lt.count/4),Rn=nt%fe.width,ci=Math.floor(nt/fe.width),aa=Yt;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rn),i.pixelStorei(i.UNPACK_SKIP_ROWS,ci),t.texSubImage2D(i.TEXTURE_2D,0,Rn,ci,aa,1,Re,he,fe.data)}re.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,it),i.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}})(T,$,de,be)):t.texImage2D(i.TEXTURE_2D,0,ee,$.width,$.height,0,de,be,$.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){W&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ee,se[0].width,se[0].height,$.depth);for(let re=0,fe=se.length;re<fe;re++)if(F=se[re],T.format!==nn)if(de!==null)if(W){if(oe)if(T.layerUpdates.size>0){let Re=ah(F.width,F.height,T.format,T.type);for(let he of T.layerUpdates){let le=F.data.subarray(he*Re/F.data.BYTES_PER_ELEMENT,(he+1)*Re/F.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,he,F.width,F.height,1,de,le)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,F.width,F.height,$.depth,de,F.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,ee,F.width,F.height,$.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,F.width,F.height,$.depth,de,be,F.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,ee,F.width,F.height,$.depth,0,de,be,F.data)}else{W&&ne&&t.texStorage2D(i.TEXTURE_2D,xe,ee,se[0].width,se[0].height);for(let re=0,fe=se.length;re<fe;re++)F=se[re],T.format!==nn?de!==null?W?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,F.width,F.height,de,F.data):t.compressedTexImage2D(i.TEXTURE_2D,re,ee,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?oe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,F.width,F.height,de,be,F.data):t.texImage2D(i.TEXTURE_2D,re,ee,F.width,F.height,0,de,be,F.data)}else if(T.isDataArrayTexture)if(W){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ee,$.width,$.height,$.depth),oe)if(T.layerUpdates.size>0){let re=ah($.width,$.height,T.format,T.type);for(let fe of T.layerUpdates){let Re=$.data.subarray(fe*re/$.data.BYTES_PER_ELEMENT,(fe+1)*re/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,$.width,$.height,1,de,be,Re)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,de,be,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,$.width,$.height,$.depth,0,de,be,$.data);else if(T.isData3DTexture)W?(ne&&t.texStorage3D(i.TEXTURE_3D,xe,ee,$.width,$.height,$.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,de,be,$.data)):t.texImage3D(i.TEXTURE_3D,0,ee,$.width,$.height,$.depth,0,de,be,$.data);else if(T.isFramebufferTexture){if(ne)if(W)t.texStorage2D(i.TEXTURE_2D,xe,ee,$.width,$.height);else{let re=$.width,fe=$.height;for(let Re=0;Re<xe;Re++)t.texImage2D(i.TEXTURE_2D,Re,ee,re,fe,0,de,be,null),re>>=1,fe>>=1}}else if(se.length>0){if(W&&ne){let re=De(se[0]);t.texStorage2D(i.TEXTURE_2D,xe,ee,re.width,re.height)}for(let re=0,fe=se.length;re<fe;re++)F=se[re],W?oe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,de,be,F):t.texImage2D(i.TEXTURE_2D,re,ee,de,be,F);T.generateMipmaps=!1}else if(W){if(ne){let re=De($);t.texStorage2D(i.TEXTURE_2D,xe,ee,re.width,re.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,be,$)}else t.texImage2D(i.TEXTURE_2D,0,ee,de,be,$);m(T)&&v(O),B.__version=P.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function K(w,T,G,O,b,P){let B=s.convert(G.format,G.colorSpace),N=s.convert(G.type),Q=y(G.internalFormat,B,N,G.colorSpace),j=n.get(T),$=n.get(G);if($.__renderTarget=T,!j.__hasExternalTextures){let de=Math.max(1,T.width>>P),be=Math.max(1,T.height>>P);b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?t.texImage3D(b,P,Q,de,be,T.depth,0,B,N,null):t.texImage2D(b,P,Q,de,be,0,B,N,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),pe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,b,$.__webglTexture,0,ue(T)):(b===i.TEXTURE_2D||b>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,b,$.__webglTexture,P),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(w,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),T.depthBuffer){let O=T.depthTexture,b=O&&O.isDepthTexture?O.type:null,P=_(T.stencilBuffer,b),B=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=ue(T);pe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N,P,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,N,P,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,w)}else{let O=T.textures;for(let b=0;b<O.length;b++){let P=O[b],B=s.convert(P.format,P.colorSpace),N=s.convert(P.type),Q=y(P.internalFormat,B,N,P.colorSpace),j=ue(T);G&&pe(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,Q,T.width,T.height):pe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(w,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(T.depthTexture);G.__renderTarget=T,G.__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),D(T.depthTexture,0);let O=G.__webglTexture,b=ue(T);if(T.depthTexture.format===Ys)pe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0,b):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0);else{if(T.depthTexture.format!==Ks)throw new Error("Unknown depthTexture format");pe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0,b):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0)}}function _e(w){let T=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==w.depthTexture){let O=w.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),O){let b=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,O.removeEventListener("dispose",b)};O.addEventListener("dispose",b),T.__depthDisposeCallback=b}T.__boundDepthTexture=O}if(w.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let O=w.texture.mipmaps;O&&O.length>0?ve(T.__webglFramebuffer[0],w):ve(T.__webglFramebuffer,w)}else if(G){T.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[O]),T.__webglDepthbuffer[O]===void 0)T.__webglDepthbuffer[O]=i.createRenderbuffer(),ye(T.__webglDepthbuffer[O],w,!1);else{let b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=T.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,P)}}else{let O=w.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ye(T.__webglDepthbuffer,w,!1);else{let b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,P)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}let we=[],ae=[];function ue(w){return Math.min(r.maxSamples,w.samples)}function pe(w){let T=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pe(w,T){let G=w.colorSpace,O=w.format,b=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==ji&&G!==ai&&(et.getTransfer(G)===st?O===nn&&b===Fn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function De(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=A;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),A+=1,w},this.resetTextureUnits=function(){A=0},this.setTexture2D=D,this.setTexture2DArray=function(w,T){let G=n.get(w);w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version?J(G,w,T):t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)},this.setTexture3D=function(w,T){let G=n.get(w);w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version?J(G,w,T):t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)},this.setTextureCube=function(w,T){let G=n.get(w);w.version>0&&G.__version!==w.version?(function(O,b,P){if(b.image.length!==6)return;let B=X(O,b),N=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+P);let Q=n.get(N);if(N.version!==Q.__version||B===!0){t.activeTexture(i.TEXTURE0+P);let j=et.getPrimaries(et.workingColorSpace),$=b.colorSpace===ai?null:et.getPrimaries(b.colorSpace),de=b.colorSpace===ai||j===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let be=b.isCompressedTexture||b.image[0].isCompressedTexture,F=b.image[0]&&b.image[0].isDataTexture,ee=[];for(let le=0;le<6;le++)ee[le]=be||F?F?b.image[le].image:b.image[le]:g(b.image[le],!0,r.maxCubemapSize),ee[le]=Pe(b,ee[le]);let se=ee[0],W=s.convert(b.format,b.colorSpace),ne=s.convert(b.type),oe=y(b.internalFormat,W,ne,b.colorSpace),xe=b.isVideoTexture!==!0,re=Q.__version===void 0||B===!0,fe=N.dataReady,Re,he=M(b,se);if(H(i.TEXTURE_CUBE_MAP,b),be){xe&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,oe,se.width,se.height);for(let le=0;le<6;le++){Re=ee[le].mipmaps;for(let Ae=0;Ae<Re.length;Ae++){let Se=Re[Ae];b.format!==nn?W!==null?xe?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,0,0,Se.width,Se.height,W,Se.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,oe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,0,0,Se.width,Se.height,W,ne,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,oe,Se.width,Se.height,0,W,ne,Se.data)}}}else{if(Re=b.mipmaps,xe&&re){Re.length>0&&he++;let le=De(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,oe,le.width,le.height)}for(let le=0;le<6;le++)if(F){xe?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ee[le].width,ee[le].height,W,ne,ee[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,oe,ee[le].width,ee[le].height,0,W,ne,ee[le].data);for(let Ae=0;Ae<Re.length;Ae++){let Se=Re[Ae].image[le].image;xe?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,0,0,Se.width,Se.height,W,ne,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,oe,Se.width,Se.height,0,W,ne,Se.data)}}else{xe?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,W,ne,ee[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,oe,W,ne,ee[le]);for(let Ae=0;Ae<Re.length;Ae++){let Se=Re[Ae];xe?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,0,0,W,ne,Se.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,oe,W,ne,Se.image[le])}}}m(b)&&v(i.TEXTURE_CUBE_MAP),Q.__version=N.version,b.onUpdate&&b.onUpdate(b)}O.__version=b.version})(G,w,T):t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)},this.rebindTextures=function(w,T,G){let O=n.get(w);T!==void 0&&K(O.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&_e(w)},this.setupRenderTarget=function(w){let T=w.texture,G=n.get(w),O=n.get(T);w.addEventListener("dispose",E);let b=w.textures,P=w.isWebGLCubeRenderTarget===!0,B=b.length>1;if(B||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=T.version,a.memory.textures++),P){G.__webglFramebuffer=[];for(let N=0;N<6;N++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[N]=[];for(let Q=0;Q<T.mipmaps.length;Q++)G.__webglFramebuffer[N][Q]=i.createFramebuffer()}else G.__webglFramebuffer[N]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let N=0;N<T.mipmaps.length;N++)G.__webglFramebuffer[N]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(B)for(let N=0,Q=b.length;N<Q;N++){let j=n.get(b[N]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&pe(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let N=0;N<b.length;N++){let Q=b[N];G.__webglColorRenderbuffer[N]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[N]);let j=s.convert(Q.format,Q.colorSpace),$=s.convert(Q.type),de=y(Q.internalFormat,j,$,Q.colorSpace,w.isXRRenderTarget===!0),be=ue(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,be,de,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,G.__webglColorRenderbuffer[N])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(G.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(P){t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),H(i.TEXTURE_CUBE_MAP,T);for(let N=0;N<6;N++)if(T.mipmaps&&T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)K(G.__webglFramebuffer[N][Q],w,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,Q);else K(G.__webglFramebuffer[N],w,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);m(T)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(B){for(let N=0,Q=b.length;N<Q;N++){let j=b[N],$=n.get(j),de=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(de=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,$.__webglTexture),H(de,j),K(G.__webglFramebuffer,w,j,i.COLOR_ATTACHMENT0+N,de,0),m(j)&&v(de)}t.unbindTexture()}else{let N=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(N=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,O.__webglTexture),H(N,T),T.mipmaps&&T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)K(G.__webglFramebuffer[Q],w,T,i.COLOR_ATTACHMENT0,N,Q);else K(G.__webglFramebuffer,w,T,i.COLOR_ATTACHMENT0,N,0);m(T)&&v(N),t.unbindTexture()}w.depthBuffer&&_e(w)},this.updateRenderTargetMipmap=function(w){let T=w.textures;for(let G=0,O=T.length;G<O;G++){let b=T[G];if(m(b)){let P=x(w),B=n.get(b).__webglTexture;t.bindTexture(P,B),v(P),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(pe(w)===!1){let T=w.textures,G=w.width,O=w.height,b=i.COLOR_BUFFER_BIT,P=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=n.get(w),N=T.length>1;if(N)for(let j=0;j<T.length;j++)t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer);let Q=w.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let j=0;j<T.length;j++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(b|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(b|=i.STENCIL_BUFFER_BIT)),N){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let $=n.get(T[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,G,O,0,0,G,O,b,i.NEAREST),l===!0&&(we.length=0,ae.length=0,we.push(i.COLOR_ATTACHMENT0+j),w.depthBuffer&&w.resolveDepthBuffer===!1&&(we.push(P),ae.push(P),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),N)for(let j=0;j<T.length;j++){t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let $=n.get(T[j]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,$,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let T=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=K,this.useMultisampledRTT=pe}function O0(i,e){return{convert:function(t,n=ai){let r,s=et.getTransfer(n);if(t===Fn)return i.UNSIGNED_BYTE;if(t===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(t===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===xc)return i.BYTE;if(t===_c)return i.SHORT;if(t===Xr)return i.UNSIGNED_SHORT;if(t===Bo)return i.INT;if(t===Qi)return i.UNSIGNED_INT;if(t===Bn)return i.FLOAT;if(t===qr)return i.HALF_FLOAT;if(t===$d)return i.ALPHA;if(t===Yd)return i.RGB;if(t===nn)return i.RGBA;if(t===Ys)return i.DEPTH_COMPONENT;if(t===Ks)return i.DEPTH_STENCIL;if(t===Sc)return i.RED;if(t===Ho)return i.RED_INTEGER;if(t===Kd)return i.RG;if(t===Tc)return i.RG_INTEGER;if(t===Ec)return i.RGBA_INTEGER;if(t===Go||t===Vo||t===Wo||t===jo)if(s===st){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===wc||t===Ac||t===Rc||t===Cc){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Pc||t===Ic||t===Lc){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Pc||t===Ic)return s===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Lc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Dc||t===Nc||t===Uc||t===Oc||t===Fc||t===Bc||t===zc||t===kc||t===Hc||t===Gc||t===Vc||t===Wc||t===jc||t===Xc){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Dc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Nc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Uc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Oc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Fc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Bc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===zc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===kc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Hc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Gc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Vc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Wc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===jc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Xc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===qc||t===$c||t===Yc){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===qc)return s===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Kc||t===Zc||t===Jc||t===Qc){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===$r?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}function B0(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===tn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===tn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,ir.copy(l),ir.x*=-1,ir.y*=-1,ir.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),r.envMapRotation.value.setFromMatrix4(F0.makeRotationFromEuler(ir)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,ih(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===tn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function z0(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,f){let g=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[u.id]),delete r[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=r[d.id];p===void 0&&((function(m){let v=m.uniforms,x=0,y=16;for(let M=0,S=v.length;M<S;M++){let E=Array.isArray(v[M])?v[M]:[v[M]];for(let L=0,A=E.length;L<A;L++){let D=E[L],U=Array.isArray(D.value)?D.value:[D.value];for(let I=0,V=U.length;I<V;I++){let H=c(U[I]),X=x%y,q=X%H.boundary,J=X+q;x+=q,J!==0&&y-J<H.storage&&(x+=y-J),D.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=H.storage}}}let _=x%y;_>0&&(x+=y-_),m.__size=x,m.__cache={}})(d),p=(function(m){let v=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let x=i.createBuffer(),y=m.__size,_=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x})(d),r[d.id]=p,d.addEventListener("dispose",h));let f=u.program;n.updateUBOMapping(d,f);let g=e.render.frame;s[d.id]!==g&&((function(m){let v=r[m.id],x=m.uniforms,y=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let _=0,M=x.length;_<M;_++){let S=Array.isArray(x[_])?x[_]:[x[_]];for(let E=0,L=S.length;E<L;E++){let A=S[E];if(l(A,_,E,y)===!0){let D=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],I=0;for(let V=0;V<U.length;V++){let H=U[V],X=c(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+I,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,I),I+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(d),s[d.id]=g)},dispose:function(){for(let d in r)i.deleteBuffer(r[d]);a=[],r={},s={}}}}var Xe,Te,zn,qo,nr,dg,fp,Zs,lh,gp,ch,hh,uh,dh,rr,Yr,vp,xg,Ko,zp,Mp,kp,Hp,Gp,bp,Sp,Tp,Ep,wp,mh,fh,gh,ph,Kr,d0,Cp,Yo,g0,v0,x0,b0,yh,xh,R0,D0,_h,Mh,ir,F0,Zo,Pi=_l(()=>{oh();oh();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Xe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Te={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},zn={basic:{uniforms:zt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:zt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Be(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:zt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:zt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:zt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Be(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:zt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:zt([Te.points,Te.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:zt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:zt([Te.common,Te.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:zt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:zt([Te.sprite,Te.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:zt([Te.common,Te.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:zt([Te.lights,Te.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};zn.physical={uniforms:zt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};qo={r:0,b:0,g:0},nr=new An,dg=new Ne;fp=[.125,.215,.35,.446,.526,.582],Zs=20,lh=new ii,gp=new Be,ch=null,hh=0,uh=0,dh=!1,rr=(1+Math.sqrt(5))/2,Yr=1/rr,vp=[new R(-rr,Yr,0),new R(rr,Yr,0),new R(-Yr,0,rr),new R(Yr,0,rr),new R(0,rr,-Yr),new R(0,rr,Yr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],xg=new R,Ko=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=xg}=s;ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,hh,uh),this._renderer.xr.enabled=dh,e.scissorTest=!1,$o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vr||e.mapping===Zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:qr,format:nn,colorSpace:ji,depthBuffer:!1},r=yp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+fp.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>a-4?f=fp[u-a+4-1]:u===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,v=1+g,x=[m,m,v,m,v,v,m,m,v,v,m,v],y=6,_=6,M=3,S=2,E=1,L=new Float32Array(M*_*y),A=new Float32Array(S*_*y),D=new Float32Array(E*_*y);for(let I=0;I<y;I++){let V=I%3*2/3-1,H=I>2?0:-1,X=[V,H,0,V+2/3,H,0,V+2/3,H+1,0,V,H,0,V+2/3,H+1,0,V,H+1,0];L.set(X,M*_*I),A.set(x,S*_*I);let q=[I,I,I,I,I,I];D.set(q,E*_*I)}let U=new at;U.setAttribute("position",new yt(L,M)),U.setAttribute("uv",new yt(A,S)),U.setAttribute("faceIndex",new yt(D,E)),o.push(U),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Zs),h=new R(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,lh)}_sceneToCubeUV(e,t,n,r,s){let a=new Ot(90,1,t,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,d=c.toneMapping;c.getClearColor(gp),c.toneMapping=ri,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let u=new Ei({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),p=new xt(new ei,u),f=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,f=!0):(u.color.copy(gp),f=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[m],s.y,s.z)):v===1?(a.up.set(0,0,o[m]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[m],s.z)):(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[m]));let x=this._cubeSize;$o(r,v*x,m>2?x:0,x,x),c.setRenderTarget(r),f&&c.render(p,a),c.render(e,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=d,c.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Vr||e.mapping===Zi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xp());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new xt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;$o(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,lh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=vp[(r-s-1)%vp.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new xt(this._lodPlanes[r],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):Zs;g>Zs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let _=0;_<Zs;++_){let M=_/f,S=Math.exp(-M*M/2);m.push(S),_===0?v+=S:_<g&&(v+=2*S)}for(let _=0;_<m.length;_++)m[_]=m[_]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;let y=this._sizeLods[r];$o(t,3*y*(r>x-4?r-x+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,lh)}};zp=new Ft,Mp=new Ps(1,1),kp=new Ts,Hp=new Wa,Gp=new As,bp=[],Sp=[],Tp=new Float32Array(16),Ep=new Float32Array(9),wp=new Float32Array(4);mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Ig;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Og;case 35669:case 35673:return Fg;case 5125:return Bg;case 36294:return zg;case 36295:return kg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return jg}})(t.type)}},fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Xg;case 35664:return qg;case 35665:return $g;case 35666:return Yg;case 35674:return Kg;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return e0;case 35668:case 35672:return t0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return r0;case 36295:return s0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return h0}})(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);u0(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};d0=0,Cp=new He;Yo=new R;g0=/^[ \t]*#include +<([\w\d./]+)>/gm;v0=new Map;x0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;b0=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xh(e),t.set(e,n)),n}},xh=class{constructor(e){this.id=b0++,this.code=e,this.usedTimes=0}};R0=0;D0={[Co]:Po,[Io]:No,[Lo]:Uo,[qs]:Do,[Po]:Co,[No]:Io,[Uo]:Lo,[Do]:qs};_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Is(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends Jn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,g=typeof XRWebGLBinding<"u",m=new _h,v={},x=t.getContextAttributes(),y=null,_=null,M=[],S=[],E=new me,L=null,A=new Ot;A.viewport=new ct;let D=new Ot;D.viewport=new ct;let U=[A,D],I=new Ao,V=null,H=null;function X(ae){let ue=S.indexOf(ae.inputSource);if(ue===-1)return;let pe=M[ue];pe!==void 0&&(pe.update(ae.inputSource,ae.frame,c||a),pe.dispatchEvent({type:ae.type,data:ae.inputSource}))}function q(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",J);for(let ae=0;ae<M.length;ae++){let ue=S[ae];ue!==null&&(S[ae]=null,M[ae].disconnect(ue))}V=null,H=null,m.reset();for(let ae in v)delete v[ae];e.setRenderTarget(y),p=null,u=null,d=null,r=null,_=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}function J(ae){for(let ue=0;ue<ae.removed.length;ue++){let pe=ae.removed[ue],Pe=S.indexOf(pe);Pe>=0&&(S[Pe]=null,M[Pe].disconnect(pe))}for(let ue=0;ue<ae.added.length;ue++){let pe=ae.added[ue],Pe=S.indexOf(pe);if(Pe===-1){for(let w=0;w<M.length;w++){if(w>=S.length){S.push(pe),Pe=w;break}if(S[w]===null){S[w]=pe,Pe=w;break}}if(Pe===-1)break}let De=M[Pe];De&&De.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ue=M[ae];return ue===void 0&&(ue=new Ur,M[ae]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ae){let ue=M[ae];return ue===void 0&&(ue=new Ur,M[ae]=ue),ue.getGripSpace()},this.getHand=function(ae){let ue=M[ae];return ue===void 0&&(ue=new Ur,M[ae]=ue),ue.getHandSpace()},this.setFramebufferScaleFactor=function(ae){s=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",q),r.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,pe=null,Pe=null;x.depth&&(Pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=x.stencil?Ks:Ys,pe=x.stencil?$r:Qi);let De={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(De),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new dn(u.textureWidth,u.textureHeight,{format:nn,type:Fn,depthTexture:new Ps(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ue={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new dn(p.framebufferWidth,p.framebufferHeight,{format:nn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),we.setContext(r),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let K=new R,ye=new R;function ve(ae,ue){ue===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ue.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let ue=ae.near,pe=ae.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),I.near=D.near=A.near=ue,I.far=D.far=A.far=pe,V===I.near&&H===I.far||(r.updateRenderState({depthNear:I.near,depthFar:I.far}),V=I.near,H=I.far),I.layers.mask=6|ae.layers.mask,A.layers.mask=3&I.layers.mask,D.layers.mask=5&I.layers.mask;let Pe=ae.parent,De=I.cameras;ve(I,Pe);for(let w=0;w<De.length;w++)ve(De[w],Pe);De.length===2?(function(w,T,G){K.setFromMatrixPosition(T.matrixWorld),ye.setFromMatrixPosition(G.matrixWorld);let O=K.distanceTo(ye),b=T.projectionMatrix.elements,P=G.projectionMatrix.elements,B=b[14]/(b[10]-1),N=b[14]/(b[10]+1),Q=(b[9]+1)/b[5],j=(b[9]-1)/b[5],$=(b[8]-1)/b[0],de=(P[8]+1)/P[0],be=B*$,F=B*de,ee=O/(-$+de),se=ee*-$;if(T.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(se),w.translateZ(ee),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),b[10]===-1)w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let W=B+ee,ne=N+ee,oe=be-se,xe=F+(O-se),re=Q*N/ne*W,fe=j*N/ne*W;w.projectionMatrix.makePerspective(oe,xe,re,fe,W,ne),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(I,A,D):I.projectionMatrix.copy(A.projectionMatrix),(function(w,T,G){G===null?w.matrix.copy(T.matrixWorld):(w.matrix.copy(G.matrixWorld),w.matrix.invert(),w.matrix.multiply(T.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Pr*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(ae,I,Pe)},this.getCamera=function(){return I},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(ae){l=ae,u!==null&&(u.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(ae){return v[ae]};let _e=null,we=new Bp;we.setAnimationLoop(function(ae,ue){if(h=ue.getViewerPose(c||a),f=ue,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Pe=!1;pe.length!==I.cameras.length&&(I.cameras.length=0,Pe=!0);for(let w=0;w<pe.length;w++){let T=pe[w],G=null;if(p!==null)G=p.getViewport(T);else{let b=d.getViewSubImage(u,T);G=b.viewport,w===0&&(e.setRenderTargetTextures(_,b.colorTexture,b.depthStencilTexture),e.setRenderTarget(_))}let O=U[w];O===void 0&&(O=new Ot,O.layers.enable(w),O.viewport=new ct,U[w]=O),O.matrix.fromArray(T.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(T.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(G.x,G.y,G.width,G.height),w===0&&(I.matrix.copy(O.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pe===!0&&I.cameras.push(O)}let De=r.enabledFeatures;if(De&&De.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let w=d.getDepthInformation(pe[0]);w&&w.isValid&&w.texture&&m.init(w,r.renderState)}if(De&&De.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let w=0;w<pe.length;w++){let T=pe[w].camera;if(T){let G=v[T];G||(G=new Is,v[T]=G);let O=d.getCameraImage(T);G.sourceTexture=O}}}}for(let pe=0;pe<M.length;pe++){let Pe=S[pe],De=M[pe];Pe!==null&&De!==void 0&&De.update(Pe,ue,c||a)}_e&&_e(ae,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),f=null}),this.setAnimationLoop=function(ae){_e=ae},this.dispose=function(){}}},ir=new An,F0=new Ne;Zo=class{constructor(e={}){let{canvas:t=op(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=Et;let S=0,E=0,L=null,A=-1,D=null,U=new ct,I=new ct,V=null,H=new Be(0),X=0,q=t.width,J=t.height,K=1,ye=null,ve=null,_e=new ct(0,0,q,J),we=new ct(0,0,q,J),ae=!1,ue=new Ai,pe=!1,Pe=!1,De=new Ne,w=new R,T=new ct,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function b(){return L===null?K:1}let P,B,N,Q,j,$,de,be,F,ee,se,W,ne,oe,xe,re,fe,Re,he,le,Ae,Se,it,_t,k=n;function ot(C,Z){return t.getContext(C,Z)}try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Yt,!1),t.addEventListener("webglcontextrestored",Rn,!1),t.addEventListener("webglcontextcreationerror",ci,!1),k===null){let Z="webgl2";if(k=ot(Z,C),k===null)throw ot(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function lt(){P=new Mg(k),P.init(),Se=new O0(k,P),B=new gg(k,P,e,Se),N=new N0(k,P),B.reversedDepthBuffer&&u&&N.buffers.depth.setReversed(!0),Q=new Tg(k),j=new T0,$=new U0(k,P,N,j,B,Se,Q),de=new yg(_),be=new _g(_),F=new ug(k),it=new mg(k,F),ee=new bg(k,F,Q,it),se=new wg(k,ee,F,Q),he=new Eg(k,B,$),re=new vg(j),W=new S0(_,de,be,P,B,it,re),ne=new B0(_,j),oe=new w0,xe=new I0(P),Re=new pg(_,de,be,N,se,p,l),fe=new L0(_,se,B),_t=new z0(k,Q,B,N),le=new fg(k,P,Q),Ae=new Sg(k,P,Q),Q.programs=W.programs,_.capabilities=B,_.extensions=P,_.properties=j,_.renderLists=oe,_.shadowMap=fe,_.state=N,_.info=Q}lt();let nt=new Mh(_,k);function Yt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Rn(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=Q.autoReset,Z=fe.enabled,ie=fe.autoUpdate,ce=fe.needsUpdate,te=fe.type;lt(),Q.autoReset=C,fe.enabled=Z,fe.autoUpdate=ie,fe.needsUpdate=ce,fe.type=te}function ci(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function aa(C){let Z=C.target;Z.removeEventListener("dispose",aa),(function(ie){(function(ce){let te=j.get(ce).programs;te!==void 0&&(te.forEach(function(ge){W.releaseProgram(ge)}),ce.isShaderMaterial&&W.releaseShaderCache(ce))})(ie),j.remove(ie)})(Z)}function dl(C,Z,ie){C.transparent===!0&&C.side===pn&&C.forceSinglePass===!1?(C.side=tn,C.needsUpdate=!0,la(C,Z,ie),C.side=Hr,C.needsUpdate=!0,la(C,Z,ie),C.side=pn):la(C,Z,ie)}this.xr=nt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=P.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=P.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C!==void 0&&(K=C,this.setSize(q,J,!1))},this.getSize=function(C){return C.set(q,J)},this.setSize=function(C,Z,ie=!0){nt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(q=C,J=Z,t.width=Math.floor(C*K),t.height=Math.floor(Z*K),ie===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z))},this.getDrawingBufferSize=function(C){return C.set(q*K,J*K).floor()},this.setDrawingBufferSize=function(C,Z,ie){q=C,J=Z,K=ie,t.width=Math.floor(C*ie),t.height=Math.floor(Z*ie),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(_e)},this.setViewport=function(C,Z,ie,ce){C.isVector4?_e.set(C.x,C.y,C.z,C.w):_e.set(C,Z,ie,ce),N.viewport(U.copy(_e).multiplyScalar(K).round())},this.getScissor=function(C){return C.copy(we)},this.setScissor=function(C,Z,ie,ce){C.isVector4?we.set(C.x,C.y,C.z,C.w):we.set(C,Z,ie,ce),N.scissor(I.copy(we).multiplyScalar(K).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(C){N.setScissorTest(ae=C)},this.setOpaqueSort=function(C){ye=C},this.setTransparentSort=function(C){ve=C},this.getClearColor=function(C){return C.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,ie=!0){let ce=0;if(C){let te=!1;if(L!==null){let ge=L.texture.format;te=ge===Ec||ge===Tc||ge===Ho}if(te){let ge=L.texture.type,Ee=ge===Fn||ge===Qi||ge===Xr||ge===$r||ge===zo||ge===ko,Ce=Re.getClearColor(),Le=Re.getClearAlpha(),Oe=Ce.r,ke=Ce.g,Fe=Ce.b;Ee?(f[0]=Oe,f[1]=ke,f[2]=Fe,f[3]=Le,k.clearBufferuiv(k.COLOR,0,f)):(g[0]=Oe,g[1]=ke,g[2]=Fe,g[3]=Le,k.clearBufferiv(k.COLOR,0,g))}else ce|=k.COLOR_BUFFER_BIT}Z&&(ce|=k.DEPTH_BUFFER_BIT),ie&&(ce|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Yt,!1),t.removeEventListener("webglcontextrestored",Rn,!1),t.removeEventListener("webglcontextcreationerror",ci,!1),Re.dispose(),oe.dispose(),xe.dispose(),j.dispose(),de.dispose(),be.dispose(),se.dispose(),it.dispose(),_t.dispose(),W.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Su),nt.removeEventListener("sessionend",Tu),Ni.stop()},this.renderBufferDirect=function(C,Z,ie,ce,te,ge){Z===null&&(Z=G);let Ee=te.isMesh&&te.matrixWorld.determinant()<0,Ce=(function(Ze,pt,Lt,$e,Ge){pt.isScene!==!0&&(pt=G),$.resetTextureUnits();let yn=pt.fog,fl=$e.isMeshStandardMaterial?pt.environment:null,ca=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ji,hi=($e.isMeshStandardMaterial?be:de).get($e.envMap||fl),Cn=$e.vertexColors===!0&&!!Lt.attributes.color&&Lt.attributes.color.itemSize===4,lr=!!Lt.attributes.tangent&&(!!$e.normalMap||$e.anisotropy>0),Vn=!!Lt.morphAttributes.position,gl=!!Lt.morphAttributes.normal,cr=!!Lt.morphAttributes.color,Pu=ri;$e.toneMapped&&(L!==null&&L.isXRRenderTarget!==!0||(Pu=_.toneMapping));let Iu=Lt.morphAttributes.position||Lt.morphAttributes.normal||Lt.morphAttributes.color,uf=Iu!==void 0?Iu.length:0,Je=j.get($e),df=v.state.lights;if(pe===!0&&(Pe===!0||Ze!==D)){let on=Ze===D&&$e.id===A;re.setState($e,Ze,on)}let xn=!1;$e.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==df.state.version||Je.outputColorSpace!==ca||Ge.isBatchedMesh&&Je.batching===!1?xn=!0:Ge.isBatchedMesh||Je.batching!==!0?Ge.isBatchedMesh&&Je.batchingColor===!0&&Ge.colorTexture===null||Ge.isBatchedMesh&&Je.batchingColor===!1&&Ge.colorTexture!==null||Ge.isInstancedMesh&&Je.instancing===!1?xn=!0:Ge.isInstancedMesh||Je.instancing!==!0?Ge.isSkinnedMesh&&Je.skinning===!1?xn=!0:Ge.isSkinnedMesh||Je.skinning!==!0?Ge.isInstancedMesh&&Je.instancingColor===!0&&Ge.instanceColor===null||Ge.isInstancedMesh&&Je.instancingColor===!1&&Ge.instanceColor!==null||Ge.isInstancedMesh&&Je.instancingMorph===!0&&Ge.morphTexture===null||Ge.isInstancedMesh&&Je.instancingMorph===!1&&Ge.morphTexture!==null||Je.envMap!==hi||$e.fog===!0&&Je.fog!==yn?xn=!0:Je.numClippingPlanes===void 0||Je.numClippingPlanes===re.numPlanes&&Je.numIntersection===re.numIntersection?(Je.vertexAlphas!==Cn||Je.vertexTangents!==lr||Je.morphTargets!==Vn||Je.morphNormals!==gl||Je.morphColors!==cr||Je.toneMapping!==Pu||Je.morphTargetsCount!==uf)&&(xn=!0):xn=!0:xn=!0:xn=!0:xn=!0:(xn=!0,Je.__version=$e.version);let Ui=Je.currentProgram;xn===!0&&(Ui=la($e,pt,Ge));let Lu=!1,us=!1,vl=!1,St=Ui.getUniforms(),ui=Je.uniforms;if(N.useProgram(Ui.program)&&(Lu=!0,us=!0,vl=!0),$e.id!==A&&(A=$e.id,us=!0),Lu||D!==Ze){N.buffers.depth.getReversed()&&Ze.reversedDepth!==!0&&(Ze._reversedDepth=!0,Ze.updateProjectionMatrix()),St.setValue(k,"projectionMatrix",Ze.projectionMatrix),St.setValue(k,"viewMatrix",Ze.matrixWorldInverse);let on=St.map.cameraPosition;on!==void 0&&on.setValue(k,w.setFromMatrixPosition(Ze.matrixWorld)),B.logarithmicDepthBuffer&&St.setValue(k,"logDepthBufFC",2/(Math.log(Ze.far+1)/Math.LN2)),($e.isMeshPhongMaterial||$e.isMeshToonMaterial||$e.isMeshLambertMaterial||$e.isMeshBasicMaterial||$e.isMeshStandardMaterial||$e.isShaderMaterial)&&St.setValue(k,"isOrthographic",Ze.isOrthographicCamera===!0),D!==Ze&&(D=Ze,us=!0,vl=!0)}if(Ge.isSkinnedMesh){St.setOptional(k,Ge,"bindMatrix"),St.setOptional(k,Ge,"bindMatrixInverse");let on=Ge.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),St.setValue(k,"boneTexture",on.boneTexture,$))}Ge.isBatchedMesh&&(St.setOptional(k,Ge,"batchingTexture"),St.setValue(k,"batchingTexture",Ge._matricesTexture,$),St.setOptional(k,Ge,"batchingIdTexture"),St.setValue(k,"batchingIdTexture",Ge._indirectTexture,$),St.setOptional(k,Ge,"batchingColorTexture"),Ge._colorsTexture!==null&&St.setValue(k,"batchingColorTexture",Ge._colorsTexture,$));let yl=Lt.morphAttributes;yl.position===void 0&&yl.normal===void 0&&yl.color===void 0||he.update(Ge,Lt,Ui),(us||Je.receiveShadow!==Ge.receiveShadow)&&(Je.receiveShadow=Ge.receiveShadow,St.setValue(k,"receiveShadow",Ge.receiveShadow)),$e.isMeshGouraudMaterial&&$e.envMap!==null&&(ui.envMap.value=hi,ui.flipEnvMap.value=hi.isCubeTexture&&hi.isRenderTargetTexture===!1?-1:1),$e.isMeshStandardMaterial&&$e.envMap===null&&pt.environment!==null&&(ui.envMapIntensity.value=pt.environmentIntensity),us&&(St.setValue(k,"toneMappingExposure",_.toneMappingExposure),Je.needsLights&&(_n=vl,(Pn=ui).ambientLightColor.needsUpdate=_n,Pn.lightProbe.needsUpdate=_n,Pn.directionalLights.needsUpdate=_n,Pn.directionalLightShadows.needsUpdate=_n,Pn.pointLights.needsUpdate=_n,Pn.pointLightShadows.needsUpdate=_n,Pn.spotLights.needsUpdate=_n,Pn.spotLightShadows.needsUpdate=_n,Pn.rectAreaLights.needsUpdate=_n,Pn.hemisphereLights.needsUpdate=_n),yn&&$e.fog===!0&&ne.refreshFogUniforms(ui,yn),ne.refreshMaterialUniforms(ui,$e,K,J,v.state.transmissionRenderTarget[Ze.id]),Kr.upload(k,Ru(Je),ui,$));var Pn,_n;if($e.isShaderMaterial&&$e.uniformsNeedUpdate===!0&&(Kr.upload(k,Ru(Je),ui,$),$e.uniformsNeedUpdate=!1),$e.isSpriteMaterial&&St.setValue(k,"center",Ge.center),St.setValue(k,"modelViewMatrix",Ge.modelViewMatrix),St.setValue(k,"normalMatrix",Ge.normalMatrix),St.setValue(k,"modelMatrix",Ge.matrixWorld),$e.isShaderMaterial||$e.isRawShaderMaterial){let on=$e.uniformsGroups;for(let xl=0,pf=on.length;xl<pf;xl++){let Du=on[xl];_t.update(Du,Ui),_t.bind(Du,Ui)}}return Ui})(C,Z,ie,ce,te);N.setMaterial(ce,Ee);let Le=ie.index,Oe=1;if(ce.wireframe===!0){if(Le=ee.getWireframeAttribute(ie),Le===void 0)return;Oe=2}let ke=ie.drawRange,Fe=ie.attributes.position,qe=ke.start*Oe,ut=(ke.start+ke.count)*Oe;ge!==null&&(qe=Math.max(qe,ge.start*Oe),ut=Math.min(ut,(ge.start+ge.count)*Oe)),Le!==null?(qe=Math.max(qe,0),ut=Math.min(ut,Le.count)):Fe!=null&&(qe=Math.max(qe,0),ut=Math.min(ut,Fe.count));let gt=ut-qe;if(gt<0||gt===1/0)return;let bt;it.setup(te,ce,Ce,ie,Le);let dt=le;if(Le!==null&&(bt=F.get(Le),dt=Ae,dt.setIndex(bt)),te.isMesh)ce.wireframe===!0?(N.setLineWidth(ce.wireframeLinewidth*b()),dt.setMode(k.LINES)):dt.setMode(k.TRIANGLES);else if(te.isLine){let Ze=ce.linewidth;Ze===void 0&&(Ze=1),N.setLineWidth(Ze*b()),te.isLineSegments?dt.setMode(k.LINES):te.isLineLoop?dt.setMode(k.LINE_LOOP):dt.setMode(k.LINE_STRIP)}else te.isPoints?dt.setMode(k.POINTS):te.isSprite&&dt.setMode(k.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)Ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(P.get("WEBGL_multi_draw"))dt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Ze=te._multiDrawStarts,pt=te._multiDrawCounts,Lt=te._multiDrawCount,$e=Le?F.get(Le).bytesPerElement:1,Ge=j.get(ce).currentProgram.getUniforms();for(let yn=0;yn<Lt;yn++)Ge.setValue(k,"_gl_DrawID",yn),dt.render(Ze[yn]/$e,pt[yn])}else if(te.isInstancedMesh)dt.renderInstances(qe,gt,te.count);else if(ie.isInstancedBufferGeometry){let Ze=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,pt=Math.min(ie.instanceCount,Ze);dt.renderInstances(qe,gt,pt)}else dt.render(qe,gt)},this.compile=function(C,Z,ie=null){ie===null&&(ie=C),v=xe.get(ie),v.init(Z),y.push(v),ie.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(v.pushLight(te),te.castShadow&&v.pushShadow(te))}),C!==ie&&C.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(v.pushLight(te),te.castShadow&&v.pushShadow(te))}),v.setupLights();let ce=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let ge=te.material;if(ge)if(Array.isArray(ge))for(let Ee=0;Ee<ge.length;Ee++){let Ce=ge[Ee];dl(Ce,ie,te),ce.add(Ce)}else dl(ge,ie,te),ce.add(ge)}),v=y.pop(),ce},this.compileAsync=function(C,Z,ie=null){let ce=this.compile(C,Z,ie);return new Promise(te=>{function ge(){ce.forEach(function(Ee){j.get(Ee).currentProgram.isReady()&&ce.delete(Ee)}),ce.size!==0?setTimeout(ge,10):te(C)}P.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let pl=null;function Su(){Ni.stop()}function Tu(){Ni.start()}let Ni=new Bp;function ml(C,Z,ie,ce){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ue.intersectsSprite(C)){ce&&T.setFromMatrixPosition(C.matrixWorld).applyMatrix4(De);let ge=se.update(C),Ee=C.material;Ee.visible&&m.push(C,ge,Ee,ie,T.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ue.intersectsObject(C))){let ge=se.update(C),Ee=C.material;if(ce&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),T.copy(C.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),T.copy(ge.boundingSphere.center)),T.applyMatrix4(C.matrixWorld).applyMatrix4(De)),Array.isArray(Ee)){let Ce=ge.groups;for(let Le=0,Oe=Ce.length;Le<Oe;Le++){let ke=Ce[Le],Fe=Ee[ke.materialIndex];Fe&&Fe.visible&&m.push(C,ge,Fe,ie,T.z,ke)}}else Ee.visible&&m.push(C,ge,Ee,ie,T.z,null)}}let te=C.children;for(let ge=0,Ee=te.length;ge<Ee;ge++)ml(te[ge],Z,ie,ce)}function Eu(C,Z,ie,ce){let te=C.opaque,ge=C.transmissive,Ee=C.transparent;v.setupLightsView(ie),pe===!0&&re.setGlobalState(_.clippingPlanes,ie),ce&&N.viewport(U.copy(ce)),te.length>0&&oa(te,Z,ie),ge.length>0&&oa(ge,Z,ie),Ee.length>0&&oa(Ee,Z,ie),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function wu(C,Z,ie,ce){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ce.id]===void 0&&(v.state.transmissionRenderTarget[ce.id]=new dn(1,1,{generateMipmaps:!0,type:P.has("EXT_color_buffer_half_float")||P.has("EXT_color_buffer_float")?qr:Fn,minFilter:si,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let te=v.state.transmissionRenderTarget[ce.id],ge=ce.viewport||U;te.setSize(ge.z*_.transmissionResolutionScale,ge.w*_.transmissionResolutionScale);let Ee=_.getRenderTarget(),Ce=_.getActiveCubeFace(),Le=_.getActiveMipmapLevel();_.setRenderTarget(te),_.getClearColor(H),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),O&&Re.render(ie);let Oe=_.toneMapping;_.toneMapping=ri;let ke=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),v.setupLightsView(ce),pe===!0&&re.setGlobalState(_.clippingPlanes,ce),oa(C,ie,ce),$.updateMultisampleRenderTarget(te),$.updateRenderTargetMipmap(te),P.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let qe=0,ut=Z.length;qe<ut;qe++){let gt=Z[qe],bt=gt.object,dt=gt.geometry,Ze=gt.material,pt=gt.group;if(Ze.side===pn&&bt.layers.test(ce.layers)){let Lt=Ze.side;Ze.side=tn,Ze.needsUpdate=!0,Au(bt,ie,ce,dt,Ze,pt),Ze.side=Lt,Ze.needsUpdate=!0,Fe=!0}}Fe===!0&&($.updateMultisampleRenderTarget(te),$.updateRenderTargetMipmap(te))}_.setRenderTarget(Ee,Ce,Le),_.setClearColor(H,X),ke!==void 0&&(ce.viewport=ke),_.toneMapping=Oe}function oa(C,Z,ie){let ce=Z.isScene===!0?Z.overrideMaterial:null;for(let te=0,ge=C.length;te<ge;te++){let Ee=C[te],Ce=Ee.object,Le=Ee.geometry,Oe=Ee.group,ke=Ee.material;ke.allowOverride===!0&&ce!==null&&(ke=ce),Ce.layers.test(ie.layers)&&Au(Ce,Z,ie,Le,ke,Oe)}}function Au(C,Z,ie,ce,te,ge){C.onBeforeRender(_,Z,ie,ce,te,ge),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(_,Z,ie,ce,C,ge),te.transparent===!0&&te.side===pn&&te.forceSinglePass===!1?(te.side=tn,te.needsUpdate=!0,_.renderBufferDirect(ie,Z,ce,te,C,ge),te.side=Hr,te.needsUpdate=!0,_.renderBufferDirect(ie,Z,ce,te,C,ge),te.side=pn):_.renderBufferDirect(ie,Z,ce,te,C,ge),C.onAfterRender(_,Z,ie,ce,te,ge)}function la(C,Z,ie){Z.isScene!==!0&&(Z=G);let ce=j.get(C),te=v.state.lights,ge=v.state.shadowsArray,Ee=te.state.version,Ce=W.getParameters(C,te.state,ge,Z,ie),Le=W.getProgramCacheKey(Ce),Oe=ce.programs;ce.environment=C.isMeshStandardMaterial?Z.environment:null,ce.fog=Z.fog,ce.envMap=(C.isMeshStandardMaterial?be:de).get(C.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Oe===void 0&&(C.addEventListener("dispose",aa),Oe=new Map,ce.programs=Oe);let ke=Oe.get(Le);if(ke!==void 0){if(ce.currentProgram===ke&&ce.lightsStateVersion===Ee)return Cu(C,Ce),ke}else Ce.uniforms=W.getUniforms(C),C.onBeforeCompile(Ce,_),ke=W.acquireProgram(Ce,Le),Oe.set(Le,ke),ce.uniforms=Ce.uniforms;let Fe=ce.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Fe.clippingPlanes=re.uniform),Cu(C,Ce),ce.needsLights=(function(qe){return qe.isMeshLambertMaterial||qe.isMeshToonMaterial||qe.isMeshPhongMaterial||qe.isMeshStandardMaterial||qe.isShadowMaterial||qe.isShaderMaterial&&qe.lights===!0})(C),ce.lightsStateVersion=Ee,ce.needsLights&&(Fe.ambientLightColor.value=te.state.ambient,Fe.lightProbe.value=te.state.probe,Fe.directionalLights.value=te.state.directional,Fe.directionalLightShadows.value=te.state.directionalShadow,Fe.spotLights.value=te.state.spot,Fe.spotLightShadows.value=te.state.spotShadow,Fe.rectAreaLights.value=te.state.rectArea,Fe.ltc_1.value=te.state.rectAreaLTC1,Fe.ltc_2.value=te.state.rectAreaLTC2,Fe.pointLights.value=te.state.point,Fe.pointLightShadows.value=te.state.pointShadow,Fe.hemisphereLights.value=te.state.hemi,Fe.directionalShadowMap.value=te.state.directionalShadowMap,Fe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Fe.spotShadowMap.value=te.state.spotShadowMap,Fe.spotLightMatrix.value=te.state.spotLightMatrix,Fe.spotLightMap.value=te.state.spotLightMap,Fe.pointShadowMap.value=te.state.pointShadowMap,Fe.pointShadowMatrix.value=te.state.pointShadowMatrix),ce.currentProgram=ke,ce.uniformsList=null,ke}function Ru(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Kr.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Cu(C,Z){let ie=j.get(C);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.batchingColor=Z.batchingColor,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.instancingMorph=Z.instancingMorph,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}Ni.setAnimationLoop(function(C){pl&&pl(C)}),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(C){pl=C,nt.setAnimationLoop(C),C===null?Ni.stop():Ni.start()},nt.addEventListener("sessionstart",Su),nt.addEventListener("sessionend",Tu),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(Z),Z=nt.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,Z,L),v=xe.get(C,y.length),v.init(Z),y.push(v),De.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ue.setFromProjectionMatrix(De,Zn,Z.reversedDepth),Pe=this.localClippingEnabled,pe=re.init(this.clippingPlanes,Pe),m=oe.get(C,x.length),m.init(),x.push(m),nt.enabled===!0&&nt.isPresenting===!0){let ge=_.xr.getDepthSensingMesh();ge!==null&&ml(ge,Z,-1/0,_.sortObjects)}ml(C,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ye,ve),O=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,O&&Re.addToRenderList(m,C),this.info.render.frame++,pe===!0&&re.beginShadows();let ie=v.state.shadowsArray;fe.render(ie,C,Z),pe===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=m.opaque,te=m.transmissive;if(v.setupLights(),Z.isArrayCamera){let ge=Z.cameras;if(te.length>0)for(let Ee=0,Ce=ge.length;Ee<Ce;Ee++)wu(ce,te,C,ge[Ee]);O&&Re.render(C);for(let Ee=0,Ce=ge.length;Ee<Ce;Ee++){let Le=ge[Ee];Eu(m,C,Le,Le.viewport)}}else te.length>0&&wu(ce,te,C,Z),O&&Re.render(C),Eu(m,C,Z);L!==null&&E===0&&($.updateMultisampleRenderTarget(L),$.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(_,C,Z),it.resetDefaultState(),A=-1,D=null,y.pop(),y.length>0?(v=y[y.length-1],pe===!0&&re.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,Z,ie){let ce=j.get(C);ce.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),j.get(C.texture).__webglTexture=Z,j.get(C.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:ie,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let ie=j.get(C);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0};let lf=k.createFramebuffer();this.setRenderTarget=function(C,Z=0,ie=0){L=C,S=Z,E=ie;let ce=!0,te=null,ge=!1,Ee=!1;if(C){let Ce=j.get(C);if(Ce.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(k.FRAMEBUFFER,null),ce=!1;else if(Ce.__webglFramebuffer===void 0)$.setupRenderTarget(C);else if(Ce.__hasExternalTextures)$.rebindTextures(C,j.get(C.texture).__webglTexture,j.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ke=C.depthTexture;if(Ce.__boundDepthTexture!==ke){if(ke!==null&&j.has(ke)&&(C.width!==ke.image.width||C.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(C)}}let Le=C.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ee=!0);let Oe=j.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(te=Array.isArray(Oe[Z])?Oe[Z][ie]:Oe[Z],ge=!0):te=C.samples>0&&$.useMultisampledRTT(C)===!1?j.get(C).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[ie]:Oe,U.copy(C.viewport),I.copy(C.scissor),V=C.scissorTest}else U.copy(_e).multiplyScalar(K).floor(),I.copy(we).multiplyScalar(K).floor(),V=ae;if(ie!==0&&(te=lf),N.bindFramebuffer(k.FRAMEBUFFER,te)&&ce&&N.drawBuffers(C,te),N.viewport(U),N.scissor(I),N.setScissorTest(V),ge){let Ce=j.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ce.__webglTexture,ie)}else if(Ee){let Ce=Z;for(let Le=0;Le<C.textures.length;Le++){let Oe=j.get(C.textures[Le]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Le,Oe.__webglTexture,ie,Ce)}}else if(C!==null&&ie!==0){let Ce=j.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ce.__webglTexture,ie)}A=-1},this.readRenderTargetPixels=function(C,Z,ie,ce,te,ge,Ee,Ce=0){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le){N.bindFramebuffer(k.FRAMEBUFFER,Le);try{let Oe=C.textures[Ce],ke=Oe.format,Fe=Oe.type;if(!B.textureFormatReadable(ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Fe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Z>=0&&Z<=C.width-ce&&ie>=0&&ie<=C.height-te&&(C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ce),k.readPixels(Z,ie,ce,te,Se.convert(ke),Se.convert(Fe),ge))}finally{let Oe=L!==null?j.get(L).__webglFramebuffer:null;N.bindFramebuffer(k.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,Z,ie,ce,te,ge,Ee,Ce=0){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le){if(Z>=0&&Z<=C.width-ce&&ie>=0&&ie<=C.height-te){N.bindFramebuffer(k.FRAMEBUFFER,Le);let Oe=C.textures[Ce],ke=Oe.format,Fe=Oe.type;if(!B.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,qe),k.bufferData(k.PIXEL_PACK_BUFFER,ge.byteLength,k.STREAM_READ),C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ce),k.readPixels(Z,ie,ce,te,Se.convert(ke),Se.convert(Fe),0);let ut=L!==null?j.get(L).__webglFramebuffer:null;N.bindFramebuffer(k.FRAMEBUFFER,ut);let gt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await lp(k,gt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,qe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ge),k.deleteBuffer(qe),k.deleteSync(gt),ge}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Z=null,ie=0){let ce=Math.pow(2,-ie),te=Math.floor(C.image.width*ce),ge=Math.floor(C.image.height*ce),Ee=Z!==null?Z.x:0,Ce=Z!==null?Z.y:0;$.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,ie,0,0,Ee,Ce,te,ge),N.unbindTexture()};let cf=k.createFramebuffer(),hf=k.createFramebuffer();this.copyTextureToTexture=function(C,Z,ie=null,ce=null,te=0,ge=null){let Ee,Ce,Le,Oe,ke,Fe,qe,ut,gt;ge===null&&(te!==0?(Ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=te,te=0):ge=0);let bt=C.isCompressedTexture?C.mipmaps[ge]:C.image;if(ie!==null)Ee=ie.max.x-ie.min.x,Ce=ie.max.y-ie.min.y,Le=ie.isBox3?ie.max.z-ie.min.z:1,Oe=ie.min.x,ke=ie.min.y,Fe=ie.isBox3?ie.min.z:0;else{let Cn=Math.pow(2,-te);Ee=Math.floor(bt.width*Cn),Ce=Math.floor(bt.height*Cn),Le=C.isDataArrayTexture?bt.depth:C.isData3DTexture?Math.floor(bt.depth*Cn):1,Oe=0,ke=0,Fe=0}ce!==null?(qe=ce.x,ut=ce.y,gt=ce.z):(qe=0,ut=0,gt=0);let dt=Se.convert(Z.format),Ze=Se.convert(Z.type),pt;Z.isData3DTexture?($.setTexture3D(Z,0),pt=k.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?($.setTexture2DArray(Z,0),pt=k.TEXTURE_2D_ARRAY):($.setTexture2D(Z,0),pt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let Lt=k.getParameter(k.UNPACK_ROW_LENGTH),$e=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ge=k.getParameter(k.UNPACK_SKIP_PIXELS),yn=k.getParameter(k.UNPACK_SKIP_ROWS),fl=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,bt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Oe),k.pixelStorei(k.UNPACK_SKIP_ROWS,ke),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Fe);let ca=C.isDataArrayTexture||C.isData3DTexture,hi=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let Cn=j.get(C),lr=j.get(Z),Vn=j.get(Cn.__renderTarget),gl=j.get(lr.__renderTarget);N.bindFramebuffer(k.READ_FRAMEBUFFER,Vn.__webglFramebuffer),N.bindFramebuffer(k.DRAW_FRAMEBUFFER,gl.__webglFramebuffer);for(let cr=0;cr<Le;cr++)ca&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,j.get(C).__webglTexture,te,Fe+cr),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,j.get(Z).__webglTexture,ge,gt+cr)),k.blitFramebuffer(Oe,ke,Ee,Ce,qe,ut,Ee,Ce,k.DEPTH_BUFFER_BIT,k.NEAREST);N.bindFramebuffer(k.READ_FRAMEBUFFER,null),N.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||j.has(C)){let Cn=j.get(C),lr=j.get(Z);N.bindFramebuffer(k.READ_FRAMEBUFFER,cf),N.bindFramebuffer(k.DRAW_FRAMEBUFFER,hf);for(let Vn=0;Vn<Le;Vn++)ca?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Cn.__webglTexture,te,Fe+Vn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Cn.__webglTexture,te),hi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,lr.__webglTexture,ge,gt+Vn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,lr.__webglTexture,ge),te!==0?k.blitFramebuffer(Oe,ke,Ee,Ce,qe,ut,Ee,Ce,k.COLOR_BUFFER_BIT,k.NEAREST):hi?k.copyTexSubImage3D(pt,ge,qe,ut,gt+Vn,Oe,ke,Ee,Ce):k.copyTexSubImage2D(pt,ge,qe,ut,Oe,ke,Ee,Ce);N.bindFramebuffer(k.READ_FRAMEBUFFER,null),N.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else hi?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(pt,ge,qe,ut,gt,Ee,Ce,Le,dt,Ze,bt.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(pt,ge,qe,ut,gt,Ee,Ce,Le,dt,bt.data):k.texSubImage3D(pt,ge,qe,ut,gt,Ee,Ce,Le,dt,Ze,bt):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ge,qe,ut,Ee,Ce,dt,Ze,bt.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ge,qe,ut,bt.width,bt.height,dt,bt.data):k.texSubImage2D(k.TEXTURE_2D,ge,qe,ut,Ee,Ce,dt,Ze,bt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Lt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,$e),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),k.pixelStorei(k.UNPACK_SKIP_ROWS,yn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,fl),ge===0&&Z.generateMipmaps&&k.generateMipmap(pt),N.unbindTexture()},this.initRenderTarget=function(C){j.get(C).__webglFramebuffer===void 0&&$.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?$.setTextureCube(C,0):C.isData3DTexture?$.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?$.setTexture2DArray(C,0):$.setTexture2D(C,0),N.unbindTexture()},this.resetState=function(){S=0,E=0,L=null,N.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}});var mm={};ff(mm,{GLTFExporter:()=>es});function na(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function mv(i){return new TextEncoder().encode(i).buffer}function fv(i){return na(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function gv(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let r=e;r<e+t;r++)for(let s=0;s<i.itemSize;s++){let a;i.itemSize>4?a=i.array[r*i.itemSize+s]:(s===0?a=i.getX(r):s===1?a=i.getY(r):s===2?a=i.getZ(r):s===3&&(a=i.getW(r)),i.normalized===!0&&(a=Mt.normalize(a,i.array))),n.min[s]=Math.min(n.min[s],a),n.max[s]=Math.max(n.max[s],a)}return n}function pm(i){return Math.ceil(i/4)*4}function Ph(i,e=0){let t=pm(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let r=i.byteLength;r<t;r++)n[r]=e;return n.buffer}return i}function dm(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function vv(i,e){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}else return new Promise(t=>i.toBlob(t,e))}var lm,es,Ke,Ch,sn,cm,cv,hm,hv,uv,um,dv,pv,Ih,Lh,Dh,Nh,Uh,Oh,Fh,Bh,zh,kh,Hh,Gh,Vh,Wh,jh,fm=_l(()=>{Pi();lm={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},es=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Lh(e)}),this.register(function(e){return new Dh(e)}),this.register(function(e){return new Fh(e)}),this.register(function(e){return new Bh(e)}),this.register(function(e){return new zh(e)}),this.register(function(e){return new kh(e)}),this.register(function(e){return new Nh(e)}),this.register(function(e){return new Uh(e)}),this.register(function(e){return new Oh(e)}),this.register(function(e){return new Hh(e)}),this.register(function(e){return new Gh(e)}),this.register(function(e){return new Vh(e)}),this.register(function(e){return new Wh(e)}),this.register(function(e){return new jh(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,r){let s=new Ih,a=[];for(let o=0,l=this.pluginCallbacks.length;o<l;o++)a.push(this.pluginCallbacks[o](s));s.setPlugins(a),s.setTextureUtils(this.textureUtils),s.writeAsync(e,t,r).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,r,s,t)})}},Ke={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Ch="KHR_mesh_quantization",sn={};sn[hn]=Ke.NEAREST;sn[Fo]=Ke.NEAREST_MIPMAP_NEAREST;sn[Ji]=Ke.NEAREST_MIPMAP_LINEAR;sn[un]=Ke.LINEAR;sn[jr]=Ke.LINEAR_MIPMAP_NEAREST;sn[si]=Ke.LINEAR_MIPMAP_LINEAR;sn[bi]=Ke.CLAMP_TO_EDGE;sn[Ar]=Ke.REPEAT;sn[Rr]=Ke.MIRRORED_REPEAT;cm={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},cv=new Be,hm=12,hv=1179937895,uv=2,um=8,dv=1313821514,pv=5130562;Ih=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let r=this,s=r.buffers,a=r.json;n=r.options;let o=r.extensionsUsed,l=r.extensionsRequired,c=new Blob(s,{type:"application/octet-stream"}),h=Object.keys(o),d=Object.keys(l);if(h.length>0&&(a.extensionsUsed=h),d.length>0&&(a.extensionsRequired=d),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=c.size),n.binary===!0){let u=new FileReader;u.readAsArrayBuffer(c),u.onloadend=function(){let p=Ph(u.result),f=new DataView(new ArrayBuffer(um));f.setUint32(0,p.byteLength,!0),f.setUint32(4,pv,!0);let g=Ph(mv(JSON.stringify(a)),32),m=new DataView(new ArrayBuffer(um));m.setUint32(0,g.byteLength,!0),m.setUint32(4,dv,!0);let v=new ArrayBuffer(hm),x=new DataView(v);x.setUint32(0,hv,!0),x.setUint32(4,uv,!0);let y=hm+m.byteLength+g.byteLength+f.byteLength+p.byteLength;x.setUint32(8,y,!0);let _=new Blob([v,m,g,f,p],{type:"application/octet-stream"}),M=new FileReader;M.readAsArrayBuffer(_),M.onloadend=function(){t(M.result)}}}else if(a.buffers&&a.buffers.length>0){let u=new FileReader;u.readAsDataURL(c),u.onloadend=function(){let p=u.result;a.buffers[0].uri=p,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,r=this.extensionsUsed;try{let s=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&s.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let a in s.gltfExtensions)t.extensions[a]=s.gltfExtensions[a],r[a]=!0;delete s.gltfExtensions}Object.keys(s).length>0&&(t.extras=s)}catch(s){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+s.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let r=new Map;r.set(!0,this.uid++),r.set(!1,this.uid++),this.uids.set(e,r)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new R;for(let r=0,s=e.count;r<s;r++)if(Math.abs(n.fromBufferAttribute(e,r).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),r=new R;for(let s=0,a=n.count;s<a;s++)r.fromBufferAttribute(n,s),r.x===0&&r.y===0&&r.z===0?r.setX(1):r.normalize(),n.setXYZ(s,r.x,r.y,r.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,r={};(t.offset.x!==0||t.offset.y!==0)&&(r.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(r.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(r.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=r,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(p){return p.colorSpace===Et?function(g){return g<.04045?g*.0773993808:Math.pow(g*.9478672986+.0521327014,2.4)}:function(g){return g}}e instanceof Xi&&(e=await this.decompressTextureAsync(e)),t instanceof Xi&&(t=await this.decompressTextureAsync(t));let r=e?e.image:null,s=t?t.image:null,a=Math.max(r?r.width:0,s?s.width:0),o=Math.max(r?r.height:0,s?s.height:0),l=dm();l.width=a,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,a,o);let h=c.getImageData(0,0,a,o);if(r){c.drawImage(r,0,0,a,o);let p=n(e),f=c.getImageData(0,0,a,o).data;for(let g=2;g<f.length;g+=4)h.data[g]=p(f[g]/256)*256}if(s){c.drawImage(s,0,0,a,o);let p=n(t),f=c.getImageData(0,0,a,o).data;for(let g=1;g<f.length;g+=4)h.data[g]=p(f[g]/256)*256}c.putImageData(h,0,0);let u=(e||t).clone();return u.source=new Si(l),u.colorSpace=ai,u.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),u}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,r,s){let a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(t){case Ke.BYTE:case Ke.UNSIGNED_BYTE:o=1;break;case Ke.SHORT:case Ke.UNSIGNED_SHORT:o=2;break;default:o=4}let l=e.itemSize*o;s===Ke.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=pm(r*l),h=new DataView(new ArrayBuffer(c)),d=0;for(let f=n;f<n+r;f++){for(let g=0;g<e.itemSize;g++){let m;e.itemSize>4?m=e.array[f*e.itemSize+g]:(g===0?m=e.getX(f):g===1?m=e.getY(f):g===2?m=e.getZ(f):g===3&&(m=e.getW(f)),e.normalized===!0&&(m=Mt.normalize(m,e.array))),t===Ke.FLOAT?h.setFloat32(d,m,!0):t===Ke.INT?h.setInt32(d,m,!0):t===Ke.UNSIGNED_INT?h.setUint32(d,m,!0):t===Ke.SHORT?h.setInt16(d,m,!0):t===Ke.UNSIGNED_SHORT?h.setUint16(d,m,!0):t===Ke.BYTE?h.setInt8(d,m):t===Ke.UNSIGNED_BYTE&&h.setUint8(d,m),d+=o}d%l!==0&&(d+=l-d%l)}let u={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return s!==void 0&&(u.target=s),s===Ke.ARRAY_BUFFER&&(u.byteStride=l),this.byteOffset+=c,a.bufferViews.push(u),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(r){let s=new FileReader;s.readAsArrayBuffer(e),s.onloadend=function(){let a=Ph(s.result),o={buffer:t.processBuffer(a),byteOffset:t.byteOffset,byteLength:a.byteLength};t.byteOffset+=a.byteLength,r(n.bufferViews.push(o)-1)}})}processAccessor(e,t,n,r){let s=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=Ke.FLOAT;else if(e.array.constructor===Int32Array)o=Ke.INT;else if(e.array.constructor===Uint32Array)o=Ke.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=Ke.SHORT;else if(e.array.constructor===Uint16Array)o=Ke.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=Ke.BYTE;else if(e.array.constructor===Uint8Array)o=Ke.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(r===void 0||r===1/0)&&(r=e.count),r===0)return null;let l=gv(e,n,r),c;t!==void 0&&(c=e===t.index?Ke.ELEMENT_ARRAY_BUFFER:Ke.ARRAY_BUFFER);let h=this.processBufferView(e,o,n,r,c),d={bufferView:h.id,byteOffset:h.byteOffset,componentType:o,count:r,max:l.max,min:l.min,type:a[e.itemSize]};return e.normalized===!0&&(d.normalized=!0),s.accessors||(s.accessors=[]),s.accessors.push(d)-1}processImage(e,t,n,r="image/png"){if(e!==null){let s=this,a=s.cache,o=s.json,l=s.options,c=s.pending;a.images.has(e)||a.images.set(e,{});let h=a.images.get(e),d=r+":flipY/"+n.toString();if(h[d]!==void 0)return h[d];o.images||(o.images=[]);let u={mimeType:r},p=dm();p.width=Math.min(e.width,l.maxTextureSize),p.height=Math.min(e.height,l.maxTextureSize);let f=p.getContext("2d",{willReadFrequently:!0});if(n===!0&&(f.translate(0,p.height),f.scale(1,-1)),e.data!==void 0){t!==nn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let m=new Uint8ClampedArray(e.height*e.width*4);for(let v=0;v<m.length;v+=4)m[v+0]=e.data[v+0],m[v+1]=e.data[v+1],m[v+2]=e.data[v+2],m[v+3]=e.data[v+3];f.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)f.drawImage(e,0,0,p.width,p.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(vv(p,r).then(m=>s.processBufferViewImage(m)).then(m=>{u.bufferView=m})):u.uri=Lr.getDataURL(p,r);let g=o.images.push(u)-1;return h[d]=g,g}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:sn[e.magFilter],minFilter:sn[e.minFilter],wrapS:sn[e.wrapS],wrapT:sn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,r=this.cache,s=this.json;if(r.textures.has(e))return r.textures.get(e);s.textures||(s.textures=[]),e instanceof Xi&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let a=e.userData.mimeType;a==="image/webp"&&(a="image/png");let o={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,a)};e.name&&(o.name=e.name),await this._invokeAllAsync(async function(c){c.writeTexture&&await c.writeTexture(e,o)});let l=s.textures.push(o)-1;return r.textures.set(e,l),l}async processMaterialAsync(e){let t=this.cache,n=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let r={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let s=e.color.toArray().concat([e.opacity]);if(na(s,[1,1,1,1])||(r.pbrMetallicRoughness.baseColorFactor=s),e.isMeshStandardMaterial?(r.pbrMetallicRoughness.metallicFactor=e.metalness,r.pbrMetallicRoughness.roughnessFactor=e.roughness):(r.pbrMetallicRoughness.metallicFactor=0,r.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let o=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),l={index:await this.processTextureAsync(o),texCoord:o.channel};this.applyTextureTransform(l,o),r.pbrMetallicRoughness.metallicRoughnessTexture=l}if(e.map){let o={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(o,e.map),r.pbrMetallicRoughness.baseColorTexture=o}if(e.emissive){let o=e.emissive;if(Math.max(o.r,o.g,o.b)>0&&(r.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let c={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(c,e.emissiveMap),r.emissiveTexture=c}}if(e.normalMap){let o={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(o.scale=e.normalScale.x),this.applyTextureTransform(o,e.normalMap),r.normalTexture=o}if(e.aoMap){let o={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(o.strength=e.aoMapIntensity),this.applyTextureTransform(o,e.aoMap),r.occlusionTexture=o}e.transparent?r.alphaMode="BLEND":e.alphaTest>0&&(r.alphaMode="MASK",r.alphaCutoff=e.alphaTest),e.side===pn&&(r.doubleSided=!0),e.name!==""&&(r.name=e.name),this.serializeUserData(e,r),await this._invokeAllAsync(async function(o){o.writeMaterialAsync&&await o.writeMaterialAsync(e,r)});let a=n.materials.push(r)-1;return t.materials.set(e,a),a}async processMeshAsync(e){let t=this.cache,n=this.json,r=[e.geometry.uuid];if(Array.isArray(e.material))for(let _=0,M=e.material.length;_<M;_++)r.push(e.material[_].uuid);else r.push(e.material.uuid);let s=r.join(":");if(t.meshes.has(s))return t.meshes.get(s);let a=e.geometry,o;e.isLineSegments?o=Ke.LINES:e.isLineLoop?o=Ke.LINE_LOOP:e.isLine?o=Ke.LINE_STRIP:e.isPoints?o=Ke.POINTS:o=e.material.wireframe?Ke.LINES:Ke.TRIANGLES;let l={},c={},h=[],d=[],u={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},p=a.getAttribute("normal");p!==void 0&&!this.isNormalizedNormalAttribute(p)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(p)));let f=null;for(let _ in a.attributes){if(_.slice(0,5)==="morph")continue;let M=a.attributes[_];if(_=u[_]||_.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(_)||(_="_"+_),t.attributes.has(this.getUID(M))){c[_]=t.attributes.get(this.getUID(M));continue}f=null;let E=M.array;_==="JOINTS_0"&&!(E instanceof Uint16Array)&&!(E instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),f=new yt(new Uint16Array(E),M.itemSize,M.normalized)):(E instanceof Uint32Array||E instanceof Int32Array)&&!_.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${_}" converted to type FLOAT.`),f=es.Utils.toFloat32BufferAttribute(M));let L=this.processAccessor(f||M,a);L!==null&&(_.startsWith("_")||this.detectMeshQuantization(_,M),c[_]=L,t.attributes.set(this.getUID(M),L))}if(p!==void 0&&a.setAttribute("normal",p),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let _=[],M=[],S={};if(e.morphTargetDictionary!==void 0)for(let E in e.morphTargetDictionary)S[e.morphTargetDictionary[E]]=E;for(let E=0;E<e.morphTargetInfluences.length;++E){let L={},A=!1;for(let D in a.morphAttributes){if(D!=="position"&&D!=="normal"){A||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),A=!0);continue}let U=a.morphAttributes[D][E],I=D.toUpperCase(),V=a.attributes[D];if(t.attributes.has(this.getUID(U,!0))){L[I]=t.attributes.get(this.getUID(U,!0));continue}let H=U.clone();if(!a.morphTargetsRelative)for(let X=0,q=U.count;X<q;X++)for(let J=0;J<U.itemSize;J++)J===0&&H.setX(X,U.getX(X)-V.getX(X)),J===1&&H.setY(X,U.getY(X)-V.getY(X)),J===2&&H.setZ(X,U.getZ(X)-V.getZ(X)),J===3&&H.setW(X,U.getW(X)-V.getW(X));L[I]=this.processAccessor(H,a),t.attributes.set(this.getUID(V,!0),L[I])}d.push(L),_.push(e.morphTargetInfluences[E]),e.morphTargetDictionary!==void 0&&M.push(S[E])}l.weights=_,M.length>0&&(l.extras={},l.extras.targetNames=M)}let g=Array.isArray(e.material);if(g&&a.groups.length===0)return null;let m=!1;if(g&&a.index===null){let _=[];for(let M=0,S=a.attributes.position.count;M<S;M++)_[M]=M;a.setIndex(_),m=!0}let v=g?e.material:[e.material],x=g?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let _=0,M=x.length;_<M;_++){let S={mode:o,attributes:c};if(this.serializeUserData(a,S),d.length>0&&(S.targets=d),a.index!==null){let L=this.getUID(a.index);(x[_].start!==void 0||x[_].count!==void 0)&&(L+=":"+x[_].start+":"+x[_].count),t.attributes.has(L)?S.indices=t.attributes.get(L):(S.indices=this.processAccessor(a.index,a,x[_].start,x[_].count),t.attributes.set(L,S.indices)),S.indices===null&&delete S.indices}let E=await this.processMaterialAsync(v[x[_].materialIndex]);E!==null&&(S.material=E),h.push(S)}m===!0&&a.setIndex(null),l.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(_){_.writeMesh&&_.writeMesh(e,l)});let y=n.meshes.push(l)-1;return t.meshes.set(s,y),y}detectMeshQuantization(e,t){if(this.extensionsUsed[Ch])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let r=e.split("_",1)[0];lm[r]&&lm[r].includes(n)&&(this.extensionsUsed[Ch]=!0,this.extensionsRequired[Ch]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,r={type:n?"orthographic":"perspective"};return n?r.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:r.perspective={aspectRatio:e.aspect,yfov:Mt.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(r.name=e.type),t.cameras.push(r)-1}processAnimation(e,t){let n=this.json,r=this.nodeMap;n.animations||(n.animations=[]),e=es.Utils.mergeMorphTargetTracks(e.clone(),t);let s=e.tracks,a=[],o=[];for(let c=0;c<s.length;++c){let h=s[c],d=rt.parseTrackName(h.name),u=rt.findNode(t,d.nodeName),p=cm[d.propertyName];if(d.objectName==="bones"&&(u.isSkinnedMesh===!0?u=u.skeleton.getBoneByName(d.objectIndex):u=void 0),!u||!p){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let f=1,g=h.values.length/h.times.length;p===cm.morphTargetInfluences&&(g/=u.morphTargetInfluences.length);let m;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",g/=3):h.getInterpolation()===Wi?m="STEP":m="LINEAR",o.push({input:this.processAccessor(new yt(h.times,f)),output:this.processAccessor(new yt(h.values,g)),interpolation:m}),a.push({sampler:o.length-1,target:{node:r.get(u),path:p}})}let l={name:e.name||"clip_"+n.animations.length,samplers:o,channels:a};return this.serializeUserData(e,l),n.animations.push(l),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,r=t.nodes[n.get(e)],s=e.skeleton;if(s===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],l=new Float32Array(s.bones.length*16),c=new Ne;for(let d=0;d<s.bones.length;++d)o.push(n.get(s.bones[d])),c.copy(s.boneInverses[d]),c.multiply(e.bindMatrix).toArray(l,d*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new yt(l,16)),joints:o,skeleton:n.get(a)}),r.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,r=this.nodeMap;t.nodes||(t.nodes=[]);let s={};if(n.trs){let o=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();na(o,[0,0,0,1])||(s.rotation=o),na(l,[0,0,0])||(s.translation=l),na(c,[1,1,1])||(s.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),fv(e.matrix)===!1&&(s.matrix=e.matrix.elements);if(e.name!==""&&(s.name=String(e.name)),this.serializeUserData(e,s),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(s.mesh=o)}else e.isCamera&&(s.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(s)-1;if(r.set(e,a),e.children.length>0){let o=[];for(let l=0,c=e.children.length;l<c;l++){let h=e.children[l];if(h.visible||n.onlyVisible===!1){let d=await this.processNodeAsync(h);d!==null&&o.push(d)}}o.length>0&&(s.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,s)}),a}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let r={};e.name!==""&&(r.name=e.name),t.scenes.push(r);let s=[];for(let a=0,o=e.children.length;a<o;a++){let l=e.children[a];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&s.push(c)}}s.length>0&&(r.nodes=s),this.serializeUserData(e,r)}async processObjectsAsync(e){let t=new wi;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(r){r.beforeParse&&r.beforeParse(e)});let n=[];for(let r=0;r<e.length;r++)e[r]instanceof wi?await this.processSceneAsync(e[r]):n.push(e[r]);n.length>0&&await this.processObjectsAsync(n);for(let r=0;r<this.skins.length;++r)this.processSkin(this.skins[r]);for(let r=0;r<t.animations.length;++r)this.processAnimation(t.animations[r],e[0]);await this._invokeAllAsync(function(r){r.afterParse&&r.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},Lh=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,r=n.json,s=n.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),s[this.name]||(r.extensions=r.extensions||{},r.extensions[this.name]={lights:[]},s[this.name]=!0);let o=r.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},Dh=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let r=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},r[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Nh=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.clearcoatFactor=e.clearcoat,e.clearcoatMap){let a={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(a,e.clearcoatMap),s.clearcoatTexture=a}if(s.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let a={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(a,e.clearcoatRoughnessMap),s.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){let a={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(a.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(a,e.clearcoatNormalMap),s.clearcoatNormalTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Uh=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let r=this.writer.extensionsUsed,s={};s.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Oh=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.iridescenceFactor=e.iridescence,e.iridescenceMap){let a={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(a,e.iridescenceMap),s.iridescenceTexture=a}if(s.iridescenceIor=e.iridescenceIOR,s.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],s.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let a={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(a,e.iridescenceThicknessMap),s.iridescenceThicknessTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Fh=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.transmissionFactor=e.transmission,e.transmissionMap){let a={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(a,e.transmissionMap),s.transmissionTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Bh=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.thicknessFactor=e.thickness,e.thicknessMap){let a={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(a,e.thicknessMap),s.thicknessTexture=a}e.attenuationDistance!==1/0&&(s.attenuationDistance=e.attenuationDistance),s.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},zh=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let r=this.writer.extensionsUsed,s={};s.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},kh=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(cv)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.specularIntensityMap){let a={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(a,e.specularIntensityMap),s.specularTexture=a}if(e.specularColorMap){let a={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(a,e.specularColorMap),s.specularColorTexture=a}s.specularFactor=e.specularIntensity,s.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Hh=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.sheenRoughnessMap){let a={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(a,e.sheenRoughnessMap),s.sheenRoughnessTexture=a}if(e.sheenColorMap){let a={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(a,e.sheenColorMap),s.sheenColorTexture=a}s.sheenRoughnessFactor=e.sheenRoughness,s.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Gh=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.anisotropyMap){let a={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(a,e.anisotropyMap),s.anisotropyTexture=a}s.anisotropyStrength=e.anisotropy,s.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Vh=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let r=this.writer.extensionsUsed,s={};s.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Wh=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.bumpMap){let a={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(a,e.bumpMap),s.bumpTexture=a}s.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},jh=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,r=e,s=new Float32Array(r.count*3),a=new Float32Array(r.count*4),o=new Float32Array(r.count*3),l=new Ne,c=new R,h=new ft,d=new R;for(let p=0;p<r.count;p++)r.getMatrixAt(p,l),l.decompose(c,h,d),c.toArray(s,p*3),h.toArray(a,p*4),d.toArray(o,p*3);let u={TRANSLATION:n.processAccessor(new yt(s,3)),ROTATION:n.processAccessor(new yt(a,4)),SCALE:n.processAccessor(new yt(o,3))};r.instanceColor&&(u._COLOR_0=n.processAccessor(r.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:u},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};es.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),r=new i.TimeBufferType(i.times.length+1),s=new i.ValueBufferType(i.values.length+n),a=i.createInterpolant(new i.ValueBufferType(n)),o;if(i.times.length===0){r[0]=e;for(let l=0;l<n;l++)s[l]=0;o=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;r[0]=e,r.set(i.times,1),s.set(a.evaluate(e),0),s.set(i.values,n),o=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;r[r.length-1]=e,r.set(i.times,0),s.set(i.values,0),s.set(a.evaluate(e),i.values.length),o=r.length-1}else for(let l=0;l<i.times.length;l++){if(Math.abs(i.times[l]-e)<.001)return l;if(i.times[l]<e&&i.times[l+1]>e){r.set(i.times.slice(0,l+1),0),r[l+1]=e,r.set(i.times.slice(l+1),l+2),s.set(i.values.slice(0,(l+1)*n),0),s.set(a.evaluate(e),(l+1)*n),s.set(i.values.slice((l+1)*n),(l+2)*n),o=l+1;break}}return i.times=r,i.values=s,o},mergeMorphTargetTracks:function(i,e){let t=[],n={},r=i.tracks;for(let s=0;s<r.length;++s){let a=r[s],o=rt.parseTrackName(a.name),l=rt.findNode(e,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){t.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(Cr)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[o.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let d;if(n[l.uuid]===void 0){d=a.clone();let p=new d.ValueBufferType(c*d.times.length);for(let f=0;f<d.times.length;f++)p[f*c+h]=d.values[f];d.name=(o.nodeName||"")+".morphTargetInfluences",d.values=p,n[l.uuid]=d,t.push(d);continue}let u=a.createInterpolant(new a.ValueBufferType(1));d=n[l.uuid];for(let p=0;p<d.times.length;p++)d.values[p*c+h]=u.evaluate(d.times[p]);for(let p=0;p<a.times.length;p++){let f=this.insertKeyframe(d,a.times[p]);d.values[f*c+h]=a.values[p]}}return i.tracks=t,i},toFloat32BufferAttribute:function(i){let e=new yt(new Float32Array(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return e.array.set(i.array),e;for(let t=0,n=i.count;t<n;t++)for(let r=0;r<i.itemSize;r++)e.setComponent(t,r,i.getComponent(t,r));return e}}});var Qe=Object.freeze({gravity:9.81,dynamicFactor:1.15,referenceBreakingKN:34.8,referenceDiameterMm:8,airDensity:1.225,dragCoefficient:1.3,towerSolidity:.22,loadAreaM2:1.5,loadCenterHeightM:.65,payloadEccentricityM:.2,movingHardwareKg:8,steelDensity:7850,terminalEfficiency:.8,windMS:10,slopeDeg:1,manualForceN:100,minCableFS:8,minPowerReservePct:20,minStabilityRatio:1.5,minPulleyRatio:18,maxFleetAngleDeg:2,maxSlenderness:5});function di(i){let e=i.tubeSize/1e3,t=i.drumDiameter/1e3,n=i.cableDiameter/1e3,r=i.wheelDiameter/1e3+.152,s=t+.283,a=t+.065+20*n,o=9*n,l=i.reeving===2?a+o+.03:a+.04;if(i.mastMode!=="telescopic"){let M=i.guardHeight/1e3+.1;return{telescopic:!1,stages:1,start:r,tube:e,lowDeck:s,hoistMount:0,movingRadius:o,retracted:i.mastHeight,extended:i.mastHeight,stageTravel:0,overlap:0,requiredOverlap:0,travelMin:r+s,travelMax:r+i.mastHeight-M,travelRatio:1}}let c=i.stageCount,h=Math.max(.03,Math.round(e*450)/1e3),d=h+.026,u=i.retractedHeight-.02-(c-2)*.05,p=(i.mastHeight-i.retractedHeight)/(c-1),f=u-.05-p,g=Math.max(i.stageOverlap/1e3,s+.1,i.reeving===2?t+.175+38*n:0),m=i.baseDepth/2e3-e/2,v=[m];for(let M=1;M<c;M++)v.push(m-e/2-.026-h/2-(M-1)*d);let x=[null];for(let M=1;M<c;M++)x.push(v[M]+d/2);x.push(v[c-1]-d/2);let y=[r];for(let M=1;M<c;M++)y.push(r+.02+(M-1)*.05);let _=y.map((M,S)=>S===0?y[1]+u-.05:M+u);return{telescopic:!0,stages:c,start:r,tube:e,stageTube:h,pitch:d,stageLength:u,stageTravel:p,overlap:f,requiredOverlap:g,lowDeck:s,hoistMount:l,movingRadius:o,planes:v,corridors:x,feet:y,tops:_,sheaveRadius:d/2,retracted:i.retractedHeight,extended:i.mastHeight,roomM:i.baseDepth/2e3-e-i.platformDepth/2e3,requiredRoomM:(c-1)*d+.026,minStageTravel:.2,travelMin:r+s,travelMax:r+s+c*p,travelRatio:c}}var vt=(i,e,t,n,r,s)=>({key:i,label:e,type:"number",unit:t,min:n,max:r,step:s}),ha=(i,e,t)=>({key:i,label:e,type:"select",options:t.map(([n,r])=>({value:n,label:r}))}),In=(i,...e)=>({...vt(i,...e),optionalDefault:Qe[i]}),hr=i=>Number(i).toLocaleString("es-EC"),ua=[{id:"mast",label:"Geometr\xEDa del m\xE1stil",fields:[ha("mastMode","Modo de m\xE1stil",[["telescopic","Telesc\xF3pico"],["fixed","Torre fija"]]),{...vt("mastHeight","Altura extendida del m\xE1stil","m",4,10,.01),continuous:!0},{...vt("stageCount","N\xFAmero de etapas","",2,5,1),optionalDefault:4},{...vt("retractedHeight","Altura retra\xEDda","m",1.5,4,.1),optionalDefault:3.2},{...vt("stageOverlap","Solape m\xEDnimo entre etapas","mm",300,1500,10),optionalDefault:400},vt("moduleLength","Longitud de m\xF3dulo","m",1,3,.5)]},{id:"frame",label:"Perfil y arriostramiento",fields:[vt("tubeSize","Lado del tubo","mm",60,120,5),vt("wallThickness","Espesor de pared","mm",3,8,.5),ha("bracing","Arriostramiento",[["x","Cruz de San Andr\xE9s (X)"],["k","Arriostramiento en K"],["diagonal","Diagonal simple"],["none","Sin diagonales"]])]},{id:"base",label:"Base y estabilizadores",fields:[vt("baseWidth","Ancho de base","mm",1e3,2200,10),vt("baseDepth","Fondo de base","mm",1100,2400,10),vt("wheelDiameter","Di\xE1metro de rueda","mm",100,250,10),{key:"outriggers",label:"Estabilizadores desplegados",type:"boolean"},vt("outriggerLength","Extensi\xF3n de brazo","mm",200,900,10)]},{id:"platform",label:"Plataforma y carga",fields:[vt("platformWidth","Ancho de plataforma","mm",700,1600,10),vt("platformDepth","Fondo de plataforma","mm",650,1800,10),vt("guardHeight","Altura de baranda","mm",900,1300,10),vt("payload","Carga \xFAtil","kg",0,1e3,10),{key:"showPeople",label:"Figuras de escala",type:"boolean",optionalDefault:!0}]},{id:"ropes",label:"Cables y poleas",fields:[ha("cableCount","N\xFAmero de cables",[[2,"2 cables"],[4,"4 cables"]]),vt("cableDiameter","Di\xE1metro de cable","mm",6,12,1),In("terminalEfficiency","Eficiencia de terminal","",.4,1,.01),ha("reeving","Disposici\xF3n de poleas",[[1,"Directa \xB7 1:1"],[2,"Reenv\xEDo m\xF3vil \xB7 2:1"]])]},{id:"drive",label:"Motor y winche",fields:[vt("motorPower","Potencia instalada","kW",.5,7.5,.1),vt("drumDiameter","Di\xE1metro efectivo del tambor","mm",100,320,10),vt("motorRpm","R\xE9gimen del motor","rpm",900,3e3,10),vt("reduction","Relaci\xF3n de reducci\xF3n",":1",30,240,1),vt("efficiency","Rendimiento global","",.5,.95,.01)]},{id:"stability",label:"Acciones laterales",fields:[In("windMS","Velocidad del viento","m/s",0,40,.5),In("slopeDeg","Pendiente adversa","\xB0",0,10,.1),In("manualForceN","Empuje manual","N",0,1e3,10)]},{id:"criteria",label:"Umbrales orientativos",fields:[In("minCableFS","FS m\xEDnimo de cable","",1,40,.5),In("minPowerReservePct","Reserva m\xEDnima de potencia","%",0,95,1),In("minStabilityRatio","R m\xEDnimo de vuelco","",1,10,.1),In("minPulleyRatio","D/d m\xEDnimo de polea","",5,60,1),In("maxSlenderness","Esbeltez m\xE1xima H/(2 b)","",1,20,.5),In("maxFleetAngleDeg","Desv\xEDo m\xE1ximo en tambor","\xB0",.5,20,.1)]},{id:"finish",label:"Acabado",fields:[{key:"color",label:"Color de la estructura",type:"color"}]}],ur=Object.freeze({...Object.fromEntries(ua.flatMap(({fields:i})=>i.filter(e=>Object.hasOwn(e,"optionalDefault")).map(e=>[e.key,e.optionalDefault]))),mastMode:"telescopic",mastHeight:10,moduleLength:2,tubeSize:80,wallThickness:5,bracing:"x",baseWidth:1200,baseDepth:1500,wheelDiameter:150,outriggers:!0,outriggerLength:450,platformWidth:1100,platformDepth:900,guardHeight:1100,payload:250,cableCount:4,cableDiameter:10,reeving:2,motorPower:2.2,drumDiameter:160,motorRpm:1450,reduction:120,efficiency:.8,color:"#ce4934"}),Xt={revj:{label:"Rev J \xB7 configuraci\xF3n base",params:ur},video:{label:"Estilo video",params:{...ur,mastHeight:6,stageCount:3,retractedHeight:2.6,baseWidth:1500,baseDepth:1600,platformWidth:1300,platformDepth:1020,tubeSize:70,wallThickness:4,cableCount:4,cableDiameter:8,reeving:2,showPeople:!0,color:"#c8402c"}},compact:{label:"Torre compacta",params:{...ur,mastHeight:4,stageCount:2,retractedHeight:2.4,moduleLength:1.5,baseWidth:1100,baseDepth:1250,platformWidth:950,platformDepth:780,bracing:"diagonal",cableDiameter:8,reeving:1,payload:150,motorPower:1.5,color:"#35699f"}}};function gf(i,e){let{label:t,type:n}=i;if(n==="number"){let r=i.unit?` ${i.unit}`:"",s=typeof e=="string"&&e.trim()!==""?Number(e):e;if(!Number.isFinite(s)||s<i.min||s>i.max)throw new Error(`${t} debe estar entre ${hr(i.min)} y ${hr(i.max)}${r}.`);let a=(s-i.min)/i.step;if(!i.continuous&&Math.abs(a-Math.round(a))>1e-7)throw new Error(`El incremento de \xAB${t}\xBB es ${hr(i.step)}${r}.`);return s}if(n==="select"){let r=i.options.find(({value:s})=>s===e||String(s)===e);if(r)return r.value}if(n==="boolean"&&typeof e=="boolean")return e;if(n==="color"&&typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e))return e.toLowerCase();throw new Error(`Valor no v\xE1lido para \xAB${t}\xBB.`)}function Ln(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Se esperaba un objeto de par\xE1metros.");Object.hasOwn(i,"mastMode")||(i={...i,mastMode:i.mastType==="sliding"?"telescopic":"fixed"});let e={};for(let{fields:n}of ua)for(let r of n){if(!Object.hasOwn(i,r.key)&&Object.hasOwn(r,"optionalDefault")){e[r.key]=r.optionalDefault;continue}if(!Object.hasOwn(i,r.key))throw new Error(`Falta el par\xE1metro \xAB${r.label}\xBB.`);e[r.key]=gf(r,i[r.key])}if(e.platformWidth>e.baseWidth-80)throw new Error("El ancho de la plataforma debe dejar 80 mm libres respecto a la base.");if(e.platformDepth>e.baseDepth-2*e.tubeSize-150)throw new Error("El fondo de la plataforma debe dejar espacio para ambos montantes y 150 mm de gu\xEDas.");let t=di(e);if(t.telescopic){let n=r=>hr(Math.round(r*1e3));if(t.stageTravel<t.minStageTravel-1e-9)throw new Error(`La altura extendida debe superar a la retra\xEDda en al menos ${hr(t.minStageTravel)} m por etapa m\xF3vil.`);if(t.overlap<t.requiredOverlap-1e-9)throw new Error(`Solape insuficiente: ${e.stageCount} etapas de ${hr(e.retractedHeight)} m dejan ${n(t.overlap)} mm y se requieren ${n(t.requiredOverlap)} mm. A\xF1ade etapas, aumenta la altura retra\xEDda o reduce la extendida.`);if(t.roomM<t.requiredRoomM-1e-9)throw new Error(`Las ${e.stageCount-1} etapas anidadas necesitan ${n(t.requiredRoomM)} mm por lado entre montante y plataforma; hay ${n(t.roomM)} mm.`)}return e}var Ve=(i,e=2)=>i.toLocaleString("es-EC",{maximumFractionDigits:e});function Uu(i){let e=di(i),t=e.telescopic;return[t?{title:"M\xE1stil telesc\xF3pico: altura actual y extendida",formula:"c = (H\u2091 \u2212 H\u1D63) / (N \u2212 1)   \xB7   s = L \u2212 c   \xB7   H(f) = H\u1D63 + (N \u2212 1) c f   \xB7   z(f) = z\u2080 + N c f",assumption:`N = ${Ve(e.stages)} etapas anidadas, contando la base fija. H\u1D63 = ${Ve(e.retracted)} m y H\u2091 = ${Ve(e.extended)} m son las alturas retra\xEDda y extendida sobre la base del m\xE1stil, c = ${Ve(e.stageTravel,3)} m la carrera de cada etapa sobre la anterior y f la fracci\xF3n de recorrido. L = ${Ve(e.stageLength-.05,3)} m es la longitud guiada de etapa y s = ${Ve(e.overlap,3)} m el solape que queda con todo extendido; se exige s \u2265 ${Ve(e.requiredOverlap,3)} m. El piso corre sobre la \xFAltima etapa con la misma carrera c, as\xED que sube N c en total desde z\u2080. La extensi\xF3n simult\xE1nea y la cascada 1:1 son una hip\xF3tesis compatible con el video; el aparejo real no se ve completo.`}:{title:"Torre fija modular",formula:"H(f) = H   \xB7   z(f) = z\u2080 + (z\u2081 \u2212 z\u2080) f",assumption:"La torre conserva su altura completa y solo se desplaza el carro entre los topes z\u2080 y z\u2081. Es la opci\xF3n alternativa al m\xE1stil telesc\xF3pico que muestra el video."},{title:"Tensi\xF3n por cable y terminales",formula:t?"F\u2091 = \u03A3 i m\u1D62 + N (m\u2080 + Q)   \xB7   T\u2095 = \u03C6 F\u2091 g / (n r)   \xB7   T\u{1D4B8} = \u03C6 F\u2081 g / n   \xB7   T = m\xE1x(T\u2095, T\u{1D4B8})   \xB7   T\u2081 = T n / (n \u2212 1)":"T = \u03C6 (m\u2080 + Q) g / (n r)   \xB7   T\u2081 = \u03C6 (m\u2080 + Q) g / [(n \u2212 1) r]",assumption:(t?"F\u2091 es la carga equivalente en el izaje: la etapa i (masa m\u1D62) sube i veces la carrera de la primera y el piso N veces, de modo que el winche trabaja con m\xE1s fuerza y menos recorrido. F\u2081 = (F\u2091 \u2212 m\u2081) / 2 + F\u2082 / 2 sale del equilibrio de cada etapa (peso, dos ramales en su polea y el anclaje del cable siguiente). T\u2095 es la tensi\xF3n del cable de izaje y T\u{1D4B8} la del primer cable de cascada; gobierna la mayor. ":"")+`m\u2080 es la masa m\xF3vil, Q la carga \xFAtil, n el n\xFAmero de cables y r los ramales portantes por cable. g = ${Ve(Qe.gravity)} m/s\xB2 y \u03C6 = ${Ve(Qe.dynamicFactor)}. Con un cable flojo la carga se distribuye por igual entre los restantes. Esta hip\xF3tesis de sensibilidad omite el rozamiento de gu\xEDas y poleas, la inclinaci\xF3n del carro, el impacto y la redistribuci\xF3n real por las gu\xEDas. La tensi\xF3n no depende de la altura.`},{title:"Resistencia y factor de seguridad del cable",formula:`F\u1D63 \u2248 ${Ve(Qe.referenceBreakingKN)} (d / ${Ve(Qe.referenceDiameterMm)})\xB2 kN   \xB7   FS = \u03B7\u209C F\u1D63 / T   \xB7   FS\u2081 = \u03B7\u209C F\u1D63 / T\u2081`,assumption:`Di\xE1metro d en mm. Punto de cat\xE1logo PFEIFER 6\xD719M-FC, grado 1770 MPa. La eficiencia supuesta de terminal \u03B7\u209C es ${Ve(i.terminalEfficiency)}. Se compara FS\u2081 con la referencia editable ${Ve(i.minCableFS)}. La extrapolaci\xF3n presupone la misma construcci\xF3n de cable.`,source:"https://www.pfeifer.info/en/products-services/products/ropes-and-rope-accessories/unassembled-ropes/unassembled-round-strand-ropes/standard-round-strand-ropes/6x19m-fc.html"},{title:"Velocidad, potencia y par",formula:t?"n\u209C = n\u2098 / i   \xB7   v\u2081 = \u03C0 D n\u209C / (60 r)   \xB7   v = N v\u2081   \xB7   P\u1D63 = F\u2091 g v\u2081 / \u03B7   \xB7   P\u{1D4B9} = \u03C6 P\u1D63   \xB7   M\u209C = n T\u2095 D / 2":"n\u209C = n\u2098 / i   \xB7   v = \u03C0 D n\u209C / (60 r)   \xB7   P\u1D63 = m g v / \u03B7   \xB7   P\u{1D4B9} = \u03C6 P\u1D63   \xB7   M\u209C = n T D / 2",assumption:(t?"v\u2081 es la velocidad de la primera etapa m\xF3vil y v la del piso. P\u1D63 equivale a la suma del peso de cada masa por su propia velocidad. ":"")+`D es el di\xE1metro efectivo del tambor en m, v la velocidad en m/s y T la tensi\xF3n en N. P\u1D63 describe el r\xE9gimen uniforme y P\u{1D4B9} la potencia de dise\xF1o. El rendimiento global es ${Ve(i.efficiency)}. Reserva = 100 (1 \u2212 P\u{1D4B9} / P instalada), referida a la potencia instalada. El radio efectivo supuesto corresponde a una capa.`},{title:"Tambor y poleas",formula:(t?"\u0394z\u2081 = \u0394z / N   \xB7   N\u{1D4CB} = r \u0394z\u2081 / (\u03C0 D)":"N\u{1D4CB} = r \u0394z / (\u03C0 D)")+"   \xB7   B = \u2308N\u{1D4CB}\u2309 d   \xB7   \u03B1 = atan[(B \u2212 d) / (2 L)]   \xB7   D\u209A/d = 2 R\u209A / d",assumption:(t?`El tambor solo recoge la carrera \u0394z\u2081 de la primera etapa. Las poleas de cascada tienen el di\xE1metro del paso entre bastidores, ${Ve(2e3*e.sheaveRadius)} mm, y entran en la comprobaci\xF3n D\u209A/d. `:"")+`Para cada cable se suponen espiras contiguas a paso d, centradas en su carril. B es el ancho ocupado por las vueltas de carrera, sin vueltas muertas ni holguras. Se toma el menor ancho sim\xE9trico hasta una brida o la mediatriz del carril vecino. L es la distancia desde el tambor a la tangencia con la gu\xEDa. \u03B1 usa la posici\xF3n extrema del centro del cable. Si B excede el carril, \u03B1 describe el ancho que har\xEDa falta. La comprobaci\xF3n D\u209A/d usa el menor di\xE1metro primitivo de las poleas activas. Se usan las referencias editables D\u209A/d \u2265 ${Ve(i.minPulleyRatio)} y \u03B1 \u2264 ${Ve(i.maxFleetAngleDeg)}\xB0.`},{title:"Masa de acero",formula:"m = \u03C1 \u03A3 V   \xB7   A = b\xB2 \u2212 (b \u2212 2t)\xB2",assumption:`\u03C1 = ${Ve(Qe.steelDensity)} kg/m\xB3. La secci\xF3n idealiza esquinas vivas y omite los radios de laminaci\xF3n. Para cada tubo se usa V = A L. La masa m\xF3vil suma ${Ve(Qe.movingHardwareKg)} kg de herrajes estimados al acero del carro.${t?" Cada etapa telesc\xF3pica se pesa por separado para la carga equivalente.":""} Los equipos comerciales figuran por separado. La masa no cambia con la altura.`},{title:"Equilibrio al vuelco y esbeltez",formula:"M\u2091 = (m\u2090 + Q) g b cos \u03B2   \xB7   M\u1D65(f) = M\u1D64(f) + Q g e cos \u03B2 + g \u03A3[m\u2C7C z\u2C7C(f)] sin \u03B2 + F\u2095 z\u2095(f)   \xB7   R(f) = M\u2091 / M\u1D65(f)   \xB7   \u03BB(f) = H(f) / (2 b)",assumption:`Se usa el apoyo m\xE1s estrecho con todos los pies en contacto. Se calcula con la altura actual de la simulaci\xF3n y con la altura m\xE1xima extendida (f = 1), que es el caso cr\xEDtico y el que se compara con los criterios. m\u2090 es el acero de la lista de materiales, e = ${Ve(Qe.payloadEccentricityM)} m y \u03B2 = ${Ve(i.slopeDeg)}\xB0. Para la pendiente se suma masa por altura del centro de cada pieza de acero en esa posici\xF3n y se sit\xFAa Q a ${Ve(Qe.loadCenterHeightM)} m sobre el piso. La masa comercial pendiente de especificaci\xF3n queda fuera del balance de vuelco. Se aplica el empuje horizontal de ${Ve(i.manualForceN)} N a la baranda superior. Las acciones laterales usan brazos nominales y se suman en el sentido desfavorable con factores parciales unitarios. El cociente H/(2 b) representa la esbeltez del conjunto.`},{title:"Acci\xF3n lateral del viento",formula:"F = \xBD \u03C1\u2090 C\u1D05 u\xB2 A   \xB7   A\u209C(f) = \u03C3 H(f) a   \xB7   M\u1D64(f) = F\u209C [h\u2080 + H(f) / 2] + F\u209A z\u209A(f)",assumption:`Se adoptan u = ${Ve(i.windMS)} m/s, \u03C1\u2090 = ${Ve(Qe.airDensity,3)} kg/m\xB3 y C\u1D05 = ${Ve(Qe.dragCoefficient)}. La torre ocupa el \u03C3 = ${Ve(Qe.towerSolidity*100)} % de su alzado mayor, de ancho a y altura actual H(f) sobre la base h\u2080. Su fuerza act\xFAa a media altura. Plataforma y carga aportan ${Ve(Qe.loadAreaM2)} m\xB2 a ${Ve(Qe.loadCenterHeightM)} m sobre el piso.`,source:"https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/"}]}function Oi(i){let e=0;for(let t=1;t<i.points.length;t++)e+=i.points[t-1].distanceTo(i.points[t]);return e}function yf(i,e){let{metrics:t}=e,n=(e.deckHeight-t.travelMin)/t.travelRatio,r=e.routes.reduce((o,l)=>o+Oi(l)+n*i.reeving,0),s=(o,l,c=null)=>({name:o,quantity:l,lengthM:c,massKg:null,material:"Equipo comercial"}),a=[s(`Cable de izaje \xD8 ${i.cableDiameter} mm \xB7 tendido m\xE1ximo`,i.cableCount,r),s("Poleas fijas de gu\xEDa y cabeza",2*i.cableCount),s("Ruedas giratorias",4),s("Motorreductor y winche",1)];return i.reeving===2&&a.splice(2,0,s("Poleas m\xF3viles",i.cableCount)),e.links.length&&a.splice(1,0,s(`Cable de cascada \xD8 ${i.cableDiameter} mm \xB7 longitud fija`,e.links.length,e.links.reduce((o,l)=>o+Oi(l),0)),s("Poleas de cascada en cabeza de etapa",e.links.length)),a}function xf(i,e,t){let n=i.reeving*t/(Math.PI*i.drumDiameter/1e3),r=Math.ceil(n)*i.cableDiameter,s=e.routes.map(({anchor:p})=>p.x).sort((p,f)=>p-f),a=s.map(p=>2*(e.metrics.drumHalfWidthM-Math.abs(p)));for(let p=1;p<s.length;p++)a.push(s[p]-s[p-1]);let o=1e3*Math.min(...a),l=Math.min(...e.routes.map(({points:p,pulleys:f})=>p[0].distanceTo(p[f[0].start]))),c=(r-i.cableDiameter)/2e3,h=Math.atan2(c,l)*180/Math.PI,d=[...e.routes,...e.links].flatMap(({pulleys:p})=>p.map(({radius:f})=>f)),u=2e3*Math.min(...d)/i.cableDiameter;return{drumTurns:n,occupiedWidthMm:r,availableWidthMm:o,fleetAngleDeg:h,pulleyRatio:u}}function _f(i,e){let t=i.length+1,n=new Array(t+1).fill(0);n[t-1]=e;for(let r=t-1;r>=1;r--)n[r-1]=i[r-1]+2*n[r]-n[r+1];return n.slice(0,t)}var Nu=(i,e,t)=>i+(e-i)*t;function Fi(i,e,t){let n=Nu(e.retractedM,e.extendedM,t),r=Nu(e.travelMin,e.travelMax,t),s=Math.min(e.supportHalfWidth,e.supportHalfDepth),a=i.slopeDeg*Math.PI/180,o=(e.steelKg+i.payload)*Qe.gravity*s*Math.cos(a)/1e3,l=.5*Qe.airDensity*Qe.dragCoefficient*i.windMS**2,c=n*Math.max(i.baseWidth,i.baseDepth)/1e3*Qe.towerSolidity,h=l*c,d=l*Qe.loadAreaM2,u=e.mastBaseHeight+n/2,p=r+Qe.loadCenterHeightM,f=(h*u+d*p)/1e3,g=i.payload*Qe.gravity*Qe.payloadEccentricityM*Math.cos(a)/1e3,v=e.staticMassHeightKgM+e.platformSteelKg*r+e.stageMassesKg.reduce((M,S,E)=>M+S*(E+1)*e.stageTravelM*t,0)+i.payload*p,x=Qe.gravity*v*Math.sin(a)/1e3,y=i.manualForceN*(r+i.guardHeight/1e3)/1e3,_=f+g+x+y;return{fraction:t,towerHeightM:n,deckHeightM:r,supportLeverM:s,slenderness:n/(2*s),windMomentKNm:f,eccentricMomentKNm:g,slopeMomentKNm:x,manualMomentKNm:y,stabilizingKNm:o,overturningKNm:_,stabilityRatio:_===0?1/0:o/_}}function Mf(i,e){let t=(n,r,s)=>({label:n,status:r,detail:s});return{cable:t("FS con un cable flojo",e.slackSafetyFactor>=i.minCableFS?"ok":"red",`${Ve(e.slackSafetyFactor,1)} \xD7 \xB7 m\xEDnimo ${Ve(i.minCableFS)} \xD7`),power:t("Reserva de potencia",e.powerReserveKW<0?"red":e.powerReservePct<i.minPowerReservePct?"amber":"ok",`${Ve(e.powerReservePct,1)} % \xB7 m\xEDnimo ${Ve(i.minPowerReservePct)} %`),stability:t("Relaci\xF3n de vuelco",e.stabilityRatio<=1?"red":e.stabilityRatio<i.minStabilityRatio?"amber":"ok",`${Ve(e.stabilityRatio)} \xD7 \xB7 m\xEDnimo ${Ve(i.minStabilityRatio)} \xD7`),pulley:t("Relaci\xF3n D/d de poleas",e.pulleyRatio<i.minPulleyRatio?"amber":"ok",`${Ve(e.pulleyRatio)} \xB7 m\xEDnimo ${Ve(i.minPulleyRatio)}`),drum:t("Cabida en una capa",e.occupiedWidthMm>e.availableWidthMm+1e-7?"amber":"ok",`${Ve(e.occupiedWidthMm,1)} mm por cable \xB7 ${Ve(e.availableWidthMm,1)} mm disponibles`),fleet:t("\xC1ngulo de desv\xEDo",e.fleetAngleDeg>i.maxFleetAngleDeg?"amber":"ok",`${Ve(e.fleetAngleDeg)}\xB0 \xB7 m\xE1ximo ${Ve(i.maxFleetAngleDeg)}\xB0`),slenderness:t("Esbeltez H/(2 b)",e.slenderness>i.maxSlenderness?"amber":"ok",`${Ve(e.slenderness)} \xB7 m\xE1ximo ${Ve(i.maxSlenderness)}`)}}function Ou(i,e){let{metrics:t}=e,n=t.movingKg+i.payload,r=_f(t.stageMassesKg,n),s=r[0],a=Qe.dynamicFactor*Qe.gravity/1e3,o=a*s/(i.cableCount*i.reeving),l=r.length>1?a*r[1]/i.cableCount:0,c=Math.max(o,l),h=c*i.cableCount/(i.cableCount-1),d=Qe.referenceBreakingKN*(i.cableDiameter/Qe.referenceDiameterMm)**2,u=i.terminalEfficiency*d,p=i.drumDiameter/1e3,f=i.motorRpm/i.reduction,g=Math.PI*p*f/i.reeving,m=g*t.travelRatio,v=s*Qe.gravity*g/(60*1e3*i.efficiency),x=Qe.dynamicFactor*v,y=i.motorPower-x,_=t.travelMax-t.travelMin,M=_/t.travelRatio,S=Fi(i,t,1),E=Fi(i,t,e.travel),L={tensionKN:c,slackTensionKN:h,hoistTensionKN:o,cascadeTensionKN:l,breakingKN:d,effectiveBreakingKN:u,safetyFactor:u/c,slackSafetyFactor:u/h,drumRpm:f,drumTorqueNm:i.cableCount*o*1e3*p/2,speedMMin:m,hoistSpeedMMin:g,strokeM:_,hoistStrokeM:M,tripSeconds:60*_/m,runningKW:v,requiredKW:x,powerReserveKW:y,installedKW:i.motorPower,powerReservePct:100*y/i.motorPower,steelKg:t.steelKg,movingKg:t.movingKg,stagesKg:t.stagesKg,liftedKg:n,equivalentKg:s,stageCount:t.stageCount,retractedHeightM:t.retractedM,extendedHeightM:t.extendedM,stageTravelM:t.stageTravelM,overlapM:t.overlapM,maxDeckHeightM:t.travelMax,moduleCount:t.telescopic?t.stageCount:Math.ceil(i.mastHeight/i.moduleLength),...xf(i,e,M),...S,bom:[...t.bom.map(I=>({...I,lengthM:I.lengthM||null})),...yf(i,e)]};for(let[I,V]of Object.entries(L))if(!(I==="bom"||I==="stabilityRatio"&&L.overturningKNm===0)&&!Number.isFinite(V))throw new Error("El modelo contiene una magnitud de c\xE1lculo no finita.");let A=Mf(i,L),D=Object.values(A).map(({status:I})=>I),U=D.includes("red")?"red":D.includes("amber")?"amber":"ok";return{...L,critical:S,current:E,telescopic:t.telescopic,criteria:A,designStatus:U}}function ds(i,e){let t=i.a.clone().lerp(i.b,.5),r=e.a.clone().lerp(e.b,.5).sub(t),s=a=>{let o=a.length();if(o<1e-8)return!1;let l=0;for(let c=0;c<3;c++)l+=Math.abs(a.dot(i.axes[c]))*i.half[c]+Math.abs(a.dot(e.axes[c]))*e.half[c];return Math.abs(r.dot(a))>=l-1e-4*o};if(i.axes.some(s)||e.axes.some(s))return!1;for(let a of i.axes)for(let o of e.axes)if(s(a.clone().cross(o)))return!1;return!0}var Mn=[{id:"board",label:"Suben las personas",short:"Subir personas"},{id:"raise",label:"Sube la plataforma",short:"Elevar"},{id:"lower",label:"Baja la plataforma",short:"Bajar"},{id:"alight",label:"Bajan las personas",short:"Descender personas"}],da=1.2,bf=1.5,Fu=.95,Bu=.55,pa=.95,Sf=1.05,Bi=i=>Math.max(0,Math.min(1,i)),pi=i=>i*i*(3-2*i),Ml=(i,e,t)=>i+(e-i)*t;function bl(i,e,t){let n=Math.atan2(Math.sin(e-i),Math.cos(e-i));return i+n*t}function zu(i,e,{startYaw:t,endYaw:n}={}){let r=[0];for(let l=1;l<i.length;l++)r.push(r[l-1]+i[l].seconds);let s=r.at(-1),a=i.slice(1).map((l,c)=>Math.atan2(l.x-i[c].x,l.z-i[c].z)),o=l=>e[l.level];return{total:s,nodes:i,starts:r,poseAt(l){let c=Math.max(0,Math.min(s,l)),h=1;for(;h<i.length-1&&c>r[h];)h++;let d=i[h-1],u=i[h],p=u.seconds>0?Bi((c-r[h-1])/u.seconds):1,f=d.level!==u.level,g=Ml(o(d),o(u),f?pi(p):p),m=c-r[h-1],v=h>1?a[h-2]:t??a[0],x=bl(v,a[h-1],pi(Bi(m/Math.min(.4,u.seconds/2))));if(d.level==="deck"&&u.level==="deck"){let M=h===i.length-1,S=M?n??a[h-1]:a[h];x=bl(v,S,pi(Bi(M?p/.55:(p-.45)/.55)))}else n!==void 0&&h===i.length-1&&(x=bl(x,n,pi(Bi((c-(s-.45))/.45))));let y=Bi(Math.min(c/.3,(s-c)/.3)),_=f?.5:d.level==="deck"?.3:.42;return{x:Ml(d.x,u.x,p),z:Ml(d.z,u.z,p),y:g,yaw:x,swing:l<=0||l>=s?0:_*y*Math.sin(2*Math.PI*c/Sf),onDeck:d.level==="deck"&&u.level==="deck",level:f?"pelda\xF1o":u.level}}}}var ma=(i,e,t)=>Math.max(.5,Math.hypot(e.x-i.x,e.z-i.z)/t);function ga(i,{tripSeconds:e}){let t=i.access;if(!t||!i.people.length)return{available:!1,reason:"La secuencia con personas necesita el m\xE1stil telesc\xF3pico: en la torre fija las riostras y los travesa\xF1os de m\xF3dulo cierran el acceso al piso."};let n=i.metrics.travelMin,r={ground:0,step:t.stepY,deck:n},s=(t.stepInner+t.stepOuter)/2,a=t.side,o={x:t.stepOuter+a*.32,z:0,level:"ground"},l={x:s,z:0,level:"step"},c={x:t.gateX-a*.27,z:0,level:"deck"},h=i.people.map((U,I)=>({x:t.stepOuter+a*1.8,z:i.people.length>1?I===0?-.5:.5:0,level:"ground"})),d=-a*Math.PI/2,u=i.people.map((U,I)=>I).sort((U,I)=>a*(i.people[I].home.x-i.people[U].home.x)),p=[...u].reverse(),f=[],g=[],m=0;for(let U of p){let I={x:i.people[U].home.x,z:i.people[U].home.z,level:"deck"},V=zu([h[U],{...o,seconds:ma(h[U],o,Fu)},{...l,seconds:pa},{...c,seconds:pa},{...I,seconds:ma(c,I,Bu)}],r,{startYaw:d,endYaw:i.people[U].home.yaw});f[U]={path:V,delay:m},m+=V.starts[3]-V.starts[1]+.25}m=0;for(let U of u){let I={x:i.people[U].home.x,z:i.people[U].home.z,level:"deck"},V=zu([I,{...c,seconds:ma(I,c,Bu)},{...l,seconds:pa},{...o,seconds:pa},{...h[U],seconds:ma(o,h[U],Fu)}],r,{startYaw:i.people[U].home.yaw});g[U]={path:V,delay:m},m+=V.starts[3]+.25}let v=U=>Math.max(...U.map(({path:I,delay:V})=>V+I.total)),x=[],y=0;for(let[U,I,V,H]of[["board","walkOn",v(f),!1],["board","gateClose",da,!1],["raise","travelUp",e,!0],["raise","hold",bf,!1],["lower","travelDown",e,!0],["alight","gateOpen",da,!1],["alight","walkOff",v(g),!1],["alight","gateClose",da,!1]])x.push({phase:U,kind:I,start:y,end:y+V,seconds:V,scaled:H}),y+=V;let _=y,M=Mn.map((U,I)=>{let V=x.filter(H=>H.phase===U.id);return{...U,index:I,start:V[0].start,end:V.at(-1).end}}),S=U=>x.find(I=>I.kind===U);function E(U){let I=Math.max(0,Math.min(_,U)),V=x.find(ve=>I<ve.end)||x.at(-1),H=Bi((I-V.start)/V.seconds),X=Mn.findIndex(({id:ve})=>ve===V.phase),q=0,J=0,K,ye=i.people.map(ve=>({...ve.home,y:0,swing:0,onDeck:!0,level:"deck"}));return V.kind==="walkOn"?(J=pi(Bi(I/da)),K=f.map(({path:ve,delay:_e})=>ve.poseAt(I-V.start-_e))):V.kind==="walkOff"?(J=1,K=g.map(({path:ve,delay:_e})=>ve.poseAt(I-V.start-_e))):V.phase==="alight"&&V.kind==="gateClose"?(J=1-pi(H),K=g.map(({path:ve})=>ve.poseAt(ve.total))):(K=ye,V.kind==="gateClose"&&(J=1-pi(H)),V.kind==="gateOpen"&&(J=pi(H)),V.kind==="travelUp"&&(q=H),V.kind==="hold"&&(q=1),V.kind==="travelDown"&&(q=1-H)),{time:I,duration:_,phase:Mn[X],phaseIndex:X,kind:V.kind,scaled:V.scaled,travel:q,gate:J,people:K,done:U>=_}}function L(U){let I=E(U);return i.sequenceTime=I.time,i.setPeopleVisible(!0),i.travel!==I.travel&&i.setTravel(I.travel),i.setGate(I.gate),I.people.forEach((V,H)=>i.setPerson(H,V)),I}function A(){i.sequenceTime=null,i.resetAccess()}let D={available:!0,reason:"",duration:_,segments:x,phases:M,stateAt:E,apply:L,release:A,segmentOf:S};return D.report=Tl(i,D),D.report.clear.passed||(D.available=!1,D.reason="Acceso obstruido: "+D.report.clear.detail),D}var ku=i=>{let e=(i.a.x+i.b.x)/2,t=(i.a.y+i.b.y)/2,n=(i.a.z+i.b.z)/2,r=0,s=0,a=0;for(let o=0;o<3;o++)r+=Math.abs(i.axes[o].x)*i.half[o],s+=Math.abs(i.axes[o].y)*i.half[o],a+=Math.abs(i.axes[o].z)*i.half[o];return[e-r,e+r,t-s,t+s,n-a,n+a]},Tf=(i,e)=>i[1]<e[0]||e[1]<i[0]||i[3]<e[2]||e[3]<i[2]||i[5]<e[4]||e[5]<i[4],fa=i=>Math.round(i*1e3),Sl=i=>({passed:!0,detail:i}),Dt=i=>({passed:!1,detail:i}),Ef=/^(Poste de baranda|Baranda |Barra abatible)/;function Tl(i,e){let t={travel:i.travel,time:i.sequenceTime??null,visible:i.peopleVisible},{travelMin:n}=i.metrics,r=i.access;try{let s=(()=>{let l=-1,c=null,h=[];for(let u=0;u<=400;u++){let p=e.stateAt(e.duration*u/400);if(p.phaseIndex<l)return Dt(`La fase \xAB${p.phase.label}\xBB aparece despu\xE9s de una posterior.`);p.phaseIndex!==l&&h.push(p.phase.id),l=p.phaseIndex;let f=p.phase.id==="raise"||p.phase.id==="lower";if(!f&&p.travel!==0)return Dt("La plataforma se mueve mientras las personas suben o bajan.");if(p.travel>0&&p.gate>0)return Dt("El portillo est\xE1 abierto con la plataforma elevada.");if(f&&p.gate>0)return Dt("El portillo no est\xE1 cerrado durante el izaje.");if(f&&p.people.some(g=>!g.onDeck))return Dt("Una persona no viaja sobre el piso.");if(c&&c.phaseIndex===p.phaseIndex){if(p.phase.id==="raise"&&p.travel<c.travel-1e-9)return Dt("La plataforma baja durante la fase de subida.");if(p.phase.id==="lower"&&p.travel>c.travel+1e-9)return Dt("La plataforma sube durante la fase de bajada.")}c=p}if(h.join()!==Mn.map(({id:u})=>u).join())return Dt("Falta alguna fase: "+h.join(" \u2192 "));for(let u of[e.stateAt(0),e.stateAt(e.duration)])if(u.people.some(p=>p.onDeck||p.y!==0||r.side*(p.x-r.stepOuter)<0))return Dt("La secuencia debe empezar y terminar con las personas en el suelo, fuera del elevador.");return e.stateAt(e.segmentOf("hold").start+.01).travel!==1?Dt("La plataforma no alcanza la altura m\xE1xima."):Sl(`${Mn.map(({short:u})=>u.toLowerCase()).join(" \u2192 ")}; portillo cerrado durante el izaje.`)})(),a=(()=>{let l=0,c=e.segmentOf("travelUp"),h=e.segmentOf("travelDown");for(let[d,u]of[[c,1],[h,-1]])for(let p of[0,.5,1]){let f=u>0?p:1-p;if(e.apply(d.start+f*d.seconds),Math.abs(i.travel-p)>1e-9)return Dt("El recorrido de la secuencia no coincide con el del modelo.");for(let g of i.people){let m=g.footY()-i.deckHeight;if(l=Math.max(l,Math.abs(m)),Math.abs(m)>.003)return Dt(`${g.group.name}: pies a ${fa(m)} mm del piso con el recorrido al ${p*100} %.`);let{x:v,z:x}=g.pose;if(Math.abs(v)>Math.abs(r.gateX)-.1||Math.abs(x)>i.platformHalfDepth-.1)return Dt(`${g.group.name} queda fuera del piso con el recorrido al ${p*100} %.`)}}for(let d of["walkOn","walkOff"]){let u=e.segmentOf(d);for(let p=0;p<=40;p++){e.apply(u.start+u.seconds*p/40);for(let f of i.people){if(f.pose.level==="pelda\xF1o")continue;let g=f.footY()-(f.pose.level==="deck"?i.deckHeight:0);if(l=Math.max(l,Math.abs(g)),Math.abs(g)>.006)return Dt(`${f.group.name}: pies a ${fa(g)} mm del apoyo al caminar.`)}}}for(let d of[0,e.duration]){e.apply(d);for(let u of i.people){let p=u.footY();if(l=Math.max(l,Math.abs(p)),Math.abs(p)>.003)return Dt(`${u.group.name}: pies a ${fa(p)} mm del suelo.`)}}return Sl(`Suelas a \u2264 ${Math.max(1,fa(l))} mm del apoyo: sobre el piso al 0, 50 y 100 % del recorrido (subida y bajada), al caminar y en el suelo al empezar y terminar.`)})(),o=(()=>{let l=[];for(let u of["walkOn","gateClose","gateOpen","walkOff"]){let p=e.segments.find(g=>g.kind===u),f=u.startsWith("walk")?90:6;for(let g=0;g<=f;g++)l.push(p.start+p.seconds*g/f)}let c=e.segments.at(-1);for(let u=0;u<=6;u++)l.push(c.start+c.seconds*u/6);let h=e.segmentOf("travelUp");for(let u of[0,.25,.5,.75,1])l.push(h.start+u*h.seconds);let d=0;for(let u of l){let p=e.apply(u),f=i.members.map(g=>({member:g,box:ku(g)}));for(let g of i.people)for(let m of g.volumes()){let v=ku(m);for(let{member:x,box:y}of f)if(!Tf(v,y)&&ds(m,x))return Dt(`${m.name} atraviesa \xAB${x.name}\xBB en la fase \xAB${p.phase.label}\xBB (t = ${u.toFixed(1)} s).`)}d=f.filter(({member:g})=>Ef.test(g.name)).length}return Sl(`${i.people.length} ${i.people.length>1?"figuras":"figura"} sin cruzar ${d} piezas de baranda y portillo ni el resto de perfiles en ${l.length} instantes.`)})();return{order:s,feet:a,clear:o}}finally{t.time!==null?e.apply(t.time):(e.release(),i.setTravel(t.travel),i.setPeopleVisible(t.visible))}}var El=i=>i&&[i.x,i.y,i.z].every(Number.isFinite),dr=i=>({passed:!0,detail:i}),Wt=i=>({passed:!1,detail:i}),bn=(i,e=2)=>i.toLocaleString("es-EC",{maximumFractionDigits:e}),Vt=2e-4;function wf(i){if(!i.length)return Wt("Faltan los perfiles estructurales.");let e=new Map;for(let t of i){let{a:n,b:r}=t;if(!El(n)||!El(r)||n.distanceTo(r)<Vt)return Wt(`Extremo o longitud inv\xE1lidos en ${t.name}.`);let s=r.clone().sub(n).normalize();s.toArray().find(d=>Math.abs(d)>1e-7)<0&&s.negate();let o=n.clone().cross(s),l=[...s.toArray(),...o.toArray()].map(d=>Math.round(d*1e6)).join("/"),c=s.dot(n),h=s.dot(r);e.has(l)||e.set(l,[]),e.get(l).push({min:Math.min(c,h),max:Math.max(c,h),name:t.name})}for(let t of e.values()){t.sort((n,r)=>n.min-r.min);for(let n=1;n<t.length;n++)if(t[n].min<t[n-1].max-Vt)return Wt(`Coincidencia longitudinal entre ${t[n-1].name} y ${t[n].name}.`)}return dr(`${i.length} miembros con longitud positiva y ejes sin duplicados.`)}function Hu(i,e){if(e.routes.length!==i.cableCount)return Wt("El n\xFAmero de tendidos difiere del configurado.");let t=i.reeving===1?2:3;for(let[n,r]of e.routes.entries())if(r.pulleys.length!==t||r.points.length<3||!r.points.every(El))return Wt(`Ruta incompleta en cable ${n+1}.`);return e.validateRopes()}var Af=[0,.5,1];function va(i,e,t){let n=i.travel;try{for(let r of Af){i.setTravel(r);let s=e(r);if(s)return Wt(`${s} (recorrido al ${r*100} %).`)}return dr(t())}finally{i.setTravel(n)}}function Rf(i,e){let{travelMin:t,travelMax:n,travelRatio:r}=e.metrics,s=n-t;if(!Number.isFinite(s)||s<=0)return Wt("Los topes de carrera no son v\xE1lidos.");let a,o;return va(e,l=>{if(Math.abs(e.deckHeight-(t+l*s))>Vt)return"El piso no alcanza la cota prevista";let c=e.validateGeometry();if(!c.passed)return c.detail.replace(/\.$/,"");let h=Hu(i,e);if(!h.passed)return h.detail.replace(/\.$/,"");l===0&&(a=e.routes.map(Oi),o=e.links.map(Oi));let d=l*s*i.reeving/r;for(let[u,p]of e.routes.entries())if(Math.abs(a[u]-Oi(p)-d)>.012)return`Longitud de cable incoherente en tendido ${u+1}`;for(let[u,p]of e.links.entries())if(Math.abs(o[u]-Oi(p))>1e-6)return`El cable de cascada ${u+1} cambia de longitud`;return null},()=>`${bn(s)} m de carrera de piso y ${bn(s/r)} m de izaje. Recorridos comprobados al 0, 50 y 100 %.`)}function wl(i){let e=i.members.filter(({name:n})=>n==="Montante de m\xE1stil"||n==="Montante de etapa telesc\xF3pica"),t=new Map;for(let{owner:n,a:r,b:s}of e){let a=t.get(n)||{foot:1/0,top:-1/0};a.foot=Math.min(a.foot,r.y,s.y),a.top=Math.max(a.top,r.y,s.y),t.set(n,a)}return[...t.values()]}function Cf(i,e){let t=e.metrics;return t.telescopic?e.links.length!==i.cableCount*(i.stageCount-1)?Wt("Faltan cables de cascada entre etapas."):va(e,n=>{let r=wl(e);if(r.length!==i.stageCount)return"El n\xFAmero de etapas difiere del configurado";let s=i.retractedHeight+n*(i.mastHeight-i.retractedHeight),a=Math.max(...r.map(l=>l.top))-t.mastBaseHeight;if(Math.abs(a-s)>Vt||Math.abs(e.towerHeight-s)>Vt)return`La torre mide ${bn(a,3)} m y se esperaban ${bn(s,3)} m`;for(let l=1;l<r.length;l++){let c=r[l-1].top-r[l].foot;if(c<t.requiredOverlapM-Vt)return`Solape de ${bn(c,3)} m entre las etapas ${l} y ${l+1}`;if(r[l].foot<r[l-1].foot-Vt||r[l].top<r[l-1].top-Vt)return`La etapa ${l+1} queda por debajo de la etapa ${l}`}if(e.deckHeight>Math.max(...r.map(l=>l.top))-.1)return"El piso rebasa la \xFAltima etapa";let o=e.validateLinks();return o.passed?null:o.detail.replace(/\.$/,"")},()=>`${i.stageCount} etapas: ${bn(i.retractedHeight,2)} m retra\xEDdo, ${bn(i.mastHeight,2)} m extendido y ${Math.round(t.overlapM*1e3)} mm de solape con todo extendido. ${e.links.length} cables de cascada de longitud fija.`):va(e,()=>{let n=Math.max(...wl(e).map(r=>r.top));return Math.abs(n-t.mastBaseHeight-i.mastHeight)>Vt||Math.abs(e.towerHeight-i.mastHeight)>Vt?"La torre fija cambia de altura":null},()=>`Torre fija de ${bn(i.mastHeight,1)} m en todo el recorrido.`)}function Pf(i,e,t){let n=e.metrics,r=[],s=va(e,l=>{let c=Fi(i,n,l),h=Math.max(...wl(e).map(d=>d.top))-n.mastBaseHeight;return Math.abs(c.towerHeightM-h)>Vt?"La altura de torre del c\xE1lculo difiere de la geometr\xEDa":Math.abs(c.deckHeightM-e.deckHeight)>Vt?"La cota de piso del c\xE1lculo difiere de la geometr\xEDa":Math.abs(c.slenderness-h/(2*c.supportLeverM))>1e-6?"La esbeltez no usa la altura actual":(r.push(c.stabilityRatio),null)},()=>`Altura, piso, esbeltez y vuelco coherentes al 0, 50 y 100 %. R = ${r.map(l=>Number.isFinite(l)?bn(l):"\u221E").join(" \u2192 ")}; cr\xEDtico con ${bn(t.towerHeightM,2)} m.`);if(!s.passed)return s;if(r[0]<r[1]-1e-9||r[1]<r[2]-1e-9)return Wt("El caso extendido no es el m\xE1s desfavorable para el vuelco.");let a=Fi(i,n,1);return!["towerHeightM","deckHeightM","slenderness","overturningKNm","windMomentKNm"].every(l=>Math.abs(a[l]-t[l])<1e-9)||Math.abs(t.towerHeightM-i.mastHeight)>1e-9?Wt("Los criterios no usan la altura m\xE1xima extendida."):Math.abs(t.strokeM-t.hoistStrokeM*n.travelRatio)>1e-9?Wt("La carrera de izaje no corresponde a la del piso."):s}function Al(i,e,t){let n=[];function r(s,a){try{let{passed:o,detail:l}=a();n.push({name:s,passed:!!o,detail:l})}catch(o){n.push({name:s,passed:!1,detail:o.message})}}if(r("Dimensiones compatibles",()=>(Ln(i),dr(`Base de ${i.baseWidth} \xD7 ${i.baseDepth} mm con holgura de plataforma.`))),r("Perfiles y longitudes",()=>wf(e.members)),r("Intersecciones estructurales",()=>e.validateGeometry()),r("Tendido y contacto con poleas",()=>Hu(i,e)),r("Carrera y reenv\xEDo de cable",()=>Rf(i,e)),r(i.mastMode==="telescopic"?"Etapas telesc\xF3picas y solapes":"Altura de la torre fija",()=>Cf(i,e)),r("C\xE1lculo coherente con la altura",()=>Pf(i,e,t)),i.mastMode==="telescopic"){e.sequence||(e.sequence=ga(e,{tripSeconds:t.tripSeconds}));let s,a=o=>()=>e.sequence.segments?(s||=Tl(e,e.sequence),s[o]):Wt(e.sequence.reason);r("Secuencia: fases en orden",a("order")),r("Secuencia: pies sobre el piso",a("feet")),r("Secuencia: personas sin interferencias",a("clear"))}return r("Balance de acero",()=>{let s=e.metrics.bom,a=s.length>0&&s.every(c=>Number.isInteger(c.quantity)&&c.quantity>0&&Number.isFinite(c.massKg)&&c.massKg>0),o=s.reduce((c,h)=>c+h.massKg,0),l=Math.abs(o-t.steelKg);return a&&l<.01?dr(`${s.length} partidas de acero, ${bn(o,1)} kg en total.`):Wt("Las masas de las partidas de acero no reproducen el total.")}),r("Carriles entre bridas",()=>{let s=e.metrics.drumHalfWidthM,a=e.routes.map(({anchor:c})=>c.x).sort((c,h)=>c-h),o=i.cableDiameter/1e3;return a.every((c,h)=>Math.abs(c)+o/2<=s+Vt&&(h===0||c-a[h-1]>=o-Vt))?dr(`${a.length} salidas de cable diferenciadas entre las bridas del tambor.`):Wt("Un punto de salida rebasa la brida o invade el tendido vecino.")}),r("Radios y tramos de entrada",()=>e.routes.every(({points:a,pulleys:o})=>o.every(({radius:l})=>Number.isFinite(l)&&l>i.cableDiameter/2e3)&&a[0].distanceTo(a[o[0].start])>Vt)?dr("Poleas de radio positivo y tramo libre entre tambor y primera gu\xEDa."):Wt("Falta un tramo de entrada o el cable rebasa el radio primitivo de una polea.")),{passed:n.every(s=>s.passed),results:n}}Pi();Pi();var z=(i=0,e=0,t=0)=>new R(i,e,t),k0=z(0,1,0),Qr=new Map,H0=new ei(1,1,1),G0=new ti(1,1,1,20),{steelDensity:Th}=Qe;function Vp(i){let e=(t,n,r,s)=>new $i({name:t,color:n,metalness:r,roughness:s});return{paint:e("Esmalte de la torre",i,.23,.44),stage:e("Esmalte de etapas m\xF3viles",new Be(i).multiplyScalar(.62),.23,.48),chassis:e("Acero grafito","#495660",.28,.51),rubber:e("Banda de rodadura","#242b2c",.08,.82),steel:e("Acero galvanizado","#a9b3b6",.5,.38),bright:e("Acero mecanizado","#d1d5d2",.51,.3),ochre:e("Poleas y herrajes","#e6ad40",.35,.44),rope:e("Cable de izaje resaltado","#edbd63",.31,.45),deck:e("Plataforma antideslizante","#69777d",.29,.55)}}function V0(i,e,t){let n=[i,e,t].join("/");if(Qr.has(n))return Qr.get(n);let r=[[-i/2,-e/2],[i/2,-e/2],[i/2,e/2],[-i/2,e/2]],s=r.map(([h,d])=>[h-Math.sign(h)*t,d-Math.sign(d)*t]),a=[],o=(h,d,u)=>[h[d][0],u,h[d][1]],l=(h,d,u,p)=>a.push(...h,...d,...u,...h,...u,...p);for(let h=0;h<4;h++){let d=(h+1)%4,u=o(r,h,-.5),p=o(r,d,-.5),f=o(r,d,.5),g=o(r,h,.5),m=o(s,h,-.5),v=o(s,d,-.5),x=o(s,d,.5),y=o(s,h,.5);l(u,g,f,p),l(m,v,x,y),l(g,y,x,f),l(u,p,v,m)}let c=new at;if(c.setAttribute("position",new Ie(a,3)),c.computeVertexNormals(),Qr.set(n,c),Qr.size>100){let[h,d]=Qr.entries().next().value;d.dispose(),Qr.delete(h)}return c}var oi=class{constructor(e,t,n,r=!1){this.group=e,this.bom=t,this.members=n,this.moving=r,this.batches=new Map,this.mass=0,this.offsetY=0,this.massHeightKgM=0,this.items=new Map,this.context=null}assembly(e,t){let n=this.context;this.context=e;try{return t()}finally{this.context=n}}register(e,t,n,r=0,s=null){let a=[e,s,Math.round(r*1e3)].join("|"),o=this.items.get(a)||{name:e,profile:s,lengthMm:r?Math.round(r*1e3):null,quantity:0,massKg:0};o.quantity++,o.massKg+=t,this.items.set(a,o);let l=this.bom.get(e)||{name:e,material:"Acero",quantity:0,lengthM:0,massKg:0};l.quantity++,l.lengthM+=r,l.massKg+=t,this.bom.set(e,l),this.mass+=t,this.massHeightKgM+=t*n}add(e,t,n,r,s,a){let o=this.batches.get(t);o||(o={positions:[],normals:[],indices:[],pieces:[]},this.batches.set(t,o));let l=o.indices.length,c=new Ne().compose(n,r,s),h=new He().getNormalMatrix(c),d=e.attributes.position,u=e.attributes.normal,p=z(),f=o.positions.length/3;for(let m=0;m<d.count;m++)p.fromBufferAttribute(d,m).applyMatrix4(c),o.positions.push(p.x,p.y,p.z),p.fromBufferAttribute(u,m).applyNormalMatrix(h),o.normals.push(p.x,p.y,p.z);let g=e.index;for(let m=0,v=g?.count??d.count;m<v;m++)o.indices.push(f+(g?g.getX(m):m));o.pieces.push({start:l,count:o.indices.length-l,info:a||this.context||{kind:"detalle"}})}box(e,t,n,r){let s=Th*t.x*t.y*t.z,a=[t.x,t.y,t.z].map(l=>Math.round(l*1e3)).sort((l,c)=>c-l),o="Chapa "+a.join(" \xD7 ")+" mm";this.add(H0,n,e,new ft,t,r&&{kind:"chapa",name:r,profile:o,lengthM:a[0]/1e3,massKg:s}),r&&this.register(r,s,e.y,0,o)}cylinder(e,t,n,r,s){let a=t.clone().sub(e),o=a.length(),l=new ft().setFromUnitVectors(k0,a.normalize()),c=Th*Math.PI*n*n*o,h="Redondo \xD8 "+Math.round(n*2e3)+" mm";this.add(G0,r,e.clone().lerp(t,.5),l,z(n,o,n),s&&{kind:"redondo",name:s,profile:h,lengthM:o,massKg:c}),s&&this.register(s,c,(e.y+t.y)/2,o,h)}beam(e,t,n,r,s,a,o,l){let c=n.clone().sub(t),h=c.length();if(h<1e-7)return;c.normalize();let d=(l||(Math.abs(c.x)<.1?z(1,0,0):z(0,0,1))).clone();d.addScaledVector(c,-d.dot(c)).normalize();let u=d.clone().cross(c),p=new ft().setFromRotationMatrix(new Ne().makeBasis(d,c,u)),f=t.clone().lerp(n,.5),g=Th*(r*s-(r-2*a)*(s-2*a))*h,m=x=>Number((x*1e3).toFixed(1)),v=`Tubo ${m(r)} \xD7 ${m(s)} \xD7 ${m(a)} mm`;this.add(V0(r,s,a),o,f,p,z(1,h,1),{kind:"perfil",name:e,profile:v,lengthM:h,massKg:g}),this.register(e,g,f.y,h,v),this.members.push({name:e,a:t.clone(),b:n.clone(),localA:t,localB:n,width:r,depth:s,section:a,category:this.moving?"plataforma":"bastidor",mass:g,moving:this.moving,owner:this,axes:[d,c,u],half:[r/2,h/2,s/2]})}finish(){for(let[e,t]of this.batches){let n=new at;n.setAttribute("position",new Ie(t.positions,3)),n.setAttribute("normal",new Ie(t.normals,3)),n.setIndex(t.indices),n.computeBoundingBox(),n.computeBoundingSphere();let r=new xt(n,e);r.name=this.group.name+" \xB7 "+e.name,r.castShadow=r.receiveShadow=!0,r.pieces=t.pieces,this.group.add(r)}this.batches.clear()}};var wt=[-1,1];function Wp(i,e,t,n){let{halfW:r,halfD:s,postX:a,postZ:o,tube:l,wall:c,start:h,top:d,wheelRadius:u}=t,p=h-.05;for(let y of wt)i.beam("Larguero de chasis",z(y*a,p,-s),z(y*a,p,s),l,.1,.004,t.telescopic?n.paint:n.chassis),i.beam("Testero de chasis",z(-a+l/2,p,y*o),z(a-l/2,p,y*o),l,.1,.004,n.paint),i.beam("Travesa\xF1o de bancada",z(-a+l/2,p,y*s*.34),z(a-l/2,p,y*s*.34),.065,.08,.003,n.chassis);let f=t.telescopic?1:Math.ceil(e.mastHeight/e.moduleLength);for(let y=0;y<f;y++){let _=h+y*e.moduleLength,M=t.telescopic?d:Math.min(d,_+e.moduleLength);for(let I of wt)for(let V of wt){let H=I*a,X=V*o;if(i.beam("Montante de m\xE1stil",z(H,_,X),z(H,M,X),l,l,c,n.paint),y>0){let q=X+V*(l/2+.003);i.box(z(H,_+.007,q),z(l*.85,.145,.006),n.chassis,"Placa de empalme");for(let J of[_-.043,_+.05])i.cylinder(z(H,J,q+V*.003),z(H,J,q+V*.011),.012,n.bright)}}let S=M-.038;for(let I of wt)i.beam("Larguero lateral",z(I*(r+.012),S,-o),z(I*(r+.012),S,o),.024,.064,.0025,n.paint,z(1,0,0)),i.beam("Travesa\xF1o de m\xF3dulo",z(-a+l/2,S,I*o),z(a-l/2,S,I*o),.048,.06,.003,n.paint,z(0,0,1));if(e.bracing==="none"||M-_<.24)continue;let E=y%2===0?1:-1,L=_+.13,A=M-.14,D=(_+M)/2,U=[[-E,L,E,A,.01]];e.bracing==="x"&&U.push([E,L,-E,A,.034]),e.bracing==="k"&&(U=[[-E,L,E,D-.029,.0145],[-E,A,E,D+.029,.0145]]);for(let I of t.telescopic?["left"]:["left","right","rear"]){let V=I==="rear",H=I==="left"?-1:1,X=V?a:o,q=V?z(0,0,1):z(1,0,0),J=(K,ye,ve)=>V?z(K*X,ye,-s-ve):z(H*(r+ve),ye,K*X);if(e.bracing==="k"){let K=V?z(l*.8,.15,.006):z(.006,.15,l*.8);i.box(J(E,D,.003),K,n.chassis,"Placa nodal de arriostramiento K")}for(let[K,ye,ve,_e,we]of U){let ae=J(K,ye,we),ue=J(ve,_e,we);i.beam("Diagonal de arriostramiento",ae,ue,.017,.036,.002,n.paint,q);for(let pe of[ae,ue]){let Pe=V?z(0,0,-1):z(H,0,0);i.cylinder(pe.clone().addScaledVector(Pe,-we),pe.clone().addScaledVector(Pe,.015),.014,n.bright)}}}}let g=.062,m=d+.032,v=Math.max(s,t.headZ+.024),x=t.telescopic?r+g/2:a;for(let y of wt)i.beam("Larguero de cabecera",z(y*x,m,-v),z(y*x,m,v),g,.064,.003,n.chassis),i.beam("Soporte de poleas",z(-x+g/2,m,y*t.headZ),z(x-g/2,m,y*t.headZ),.048,.064,.003,n.chassis,z(0,0,1));if(t.telescopic)for(let y of wt)for(let _ of wt)i.box(z(y*x,d-.015,_*o),z(g,.03,l),n.chassis,"Asiento exterior de cabecera");t.telescopic||j0(i,t,e.moduleLength,f,n),t.access&&W0(i,t,n);for(let y of wt)for(let _ of wt)X0(i,y*a,_*o,u,t.start-.1,n,t.telescopic),e.outriggers&&$0(i,y,_,t,e.outriggerLength/1e3,n)}function W0(i,e,t){let{stepY:n,stepInner:r,stepOuter:s,stepHalf:a}=e.access,o=.004,l=.03,c=n-o,h=Math.sign(s-r);i.box(z((r+s)/2,n-o/2,0),z(Math.abs(r-s),o,2*a),t.deck,"Pelda\xF1o de estribo de acceso");for(let d of wt){let u=d*(a-.06);i.beam("M\xE9nsula de estribo",z(s,c-l/2,u),z(r,c-l/2,u),l,l,.002,t.chassis,z(0,0,1)),i.beam("Soporte de estribo",z(r+h*l/2,e.start-.1,u),z(r+h*l/2,c-l,u),l,l,.002,t.chassis)}}function j0(i,e,t,n,r){let{halfW:s,start:a,top:o,postZ:l}=e,c=s+.15,h=l*.29,d=.3;for(let u of wt){let p=h+u*d/2;i.beam("Larguero de escalera",z(c,a+.11,p),z(c,o-.07,p),.027,.038,.002,r.steel);for(let f=0;f<=n;f++){let g=Math.min(a+.2+f*t,o-.17);i.box(z((s+c)/2,g,p),z(c-s,.025,.03),r.chassis,"Separador de escalera")}}for(let u=a+.28;u<o-.12;u+=.3)i.cylinder(z(c,u,h-d/2+.019),z(c,u,h+d/2-.019),.012,r.bright,"Pelda\xF1o de escalera")}function X0(i,e,t,n,r,s,a){i.assembly({kind:"equipo",name:"Rueda giratoria",profile:"Rueda \xD8 "+Math.round(n*2e3)+" mm",bomMatch:/^Ruedas giratorias/},()=>q0(i,e,t,n,r,s,a))}function q0(i,e,t,n,r,s,a){let o=Math.max(.033,n*.62),l=n;i.cylinder(z(e,r-.025,t),z(e,r,t),n*.66,s.steel);for(let c of wt){let h=e+c*(o/2+.009);i.box(z(h,(r-.025+l)/2,t),z(.012,r-.025-l,.042),s.steel)}a&&i.box(z(e,l+n*1.04,t+n*.72),z(o,.006,n*1.18),s.steel,"Pedal de rueda"),i.cylinder(z(e-o/2,l,t),z(e+o/2,l,t),n,s.rubber);for(let c of wt)i.cylinder(z(e+c*o/2,l,t),z(e+c*(o/2+.004),l,t),n*.61,s.bright),i.cylinder(z(e+c*(o/2+.014),l,t),z(e+c*(o/2+.022),l,t),n*.22,s.ochre)}function $0(i,e,t,n,r,s){let a=z(e,0,t).normalize(),o=(x,y)=>z(e*n.postX+a.x*x,y,t*n.postZ+a.z*x),l=n.tube/Math.SQRT2,c=n.start-.053,h=o(l,c),d=o(r*.6+l,c),u=o(r+l,c),p=z(t,0,-e).normalize();i.beam("Brazo estabilizador",h,d,.075,.068,.004,s.chassis,p),i.beam("Extensi\xF3n de estabilizador",d,u,.049,.046,.003,s.steel,p);let f=o(l+.026,n.start+.67),g=o(r*.92+l,c+.052);i.beam("Tornapunta de estabilizador",f,g,.03,.03,.002,s.chassis,p);for(let x of[f,g]){for(let y of wt){let _=x.clone().addScaledVector(p,y*.023),M=_.clone();x===f?M.addScaledVector(a,-.047):M.y=c+.022,i.cylinder(_,M,.014,s.steel,"Oreja de tornapunta")}i.cylinder(x.clone().addScaledVector(p,-.04),x.clone().addScaledVector(p,.04),.012,s.ochre)}let{x:m,z:v}=u;i.cylinder(z(m,.025,v),z(m,n.start+.055,v),.017,s.steel),i.cylinder(z(m,.01,v),z(m,.025,v),.082,s.chassis,"Disco de apoyo"),i.cylinder(z(m,0,v),z(m,.01,v),.079,s.rubber),i.cylinder(z(m,n.start-.17,v),z(m,n.start-.025,v),.032,s.ochre),i.cylinder(z(m-.066,n.start+.058,v),z(m+.066,n.start+.058,v),.008,s.chassis)}function jp(i,e,t,n){let r=e.pw/2,s=e.pd/2,a=e.guard,o=.032,l=.0025,c=e.telescopic?t.chassis:t.bright;for(let f of wt)i.beam("Borde de plataforma",z(f*(r-.025),-.045,-s),z(f*(r-.025),-.045,s),.05,.09,.003,t.chassis),i.beam("Testero de plataforma",z(-r+.05,-.045,f*(s-.025)),z(r-.05,-.045,f*(s-.025)),.05,.09,.003,t.chassis),i.box(z(f*(r-l/2),.052,0),z(l,.104,e.pd),t.ochre,"Rodapi\xE9 de acero"),i.box(z(0,.052,f*(s-l/2)),z(e.pw-2*l,.104,l),t.ochre,"Rodapi\xE9 de acero");let h=e.pw-.1,d=Math.max(2,Math.round(h/.039));for(let f=0;f<d;f++){let g=-r+.05+h*(f+.5)/d;i.box(z(g,-.0125,0),z(.005,.025,e.pd-.1),t.steel,"Pletina de rejilla")}for(let f=-s+.09;f<s-.06;f+=.1)i.cylinder(z(-r+.05,-.029,f),z(r-.05,-.029,f),.004,t.chassis,"Redondo de rejilla");let u=r-.036,p=s-.036;for(let f of wt)for(let g of wt)i.beam("Poste de baranda",z(f*u,0,g*p),z(f*u,a,g*p),o,o,.002,c),i.box(z(f*u,a+.003,g*p),z(o+.002,.006,o+.002),c);for(let f of wt)for(let g of[a*.52,a-o/2]){let m=g>a*.8,v=m?o:.026;if(f===e.accessSide&&n){let x=m?-1:1,y=n[m?0:1];y.hinge=z(f*u,g,x*(p-o/2-v/2)),y.turn=x,y.parts.beam("Barra abatible de portillo",z(f*u,g,-p+o/2),z(f*u,g,p-o/2),v,v,.002,c),y.parts.cylinder(y.hinge.clone().setX(f*u-v/2-.004),y.hinge.clone().setX(f*u+v/2+.004),.007,t.ochre)}else i.beam("Baranda longitudinal",z(f*u,g,-p+o/2),z(f*u,g,p-o/2),v,v,.002,c);i.beam("Baranda transversal",z(-u+o/2,g,f*p),z(u-o/2,g,f*p),v,v,.002,c)}for(let f of wt)for(let g of wt){let m=e.guideZ-e.guideTube/2,v=.03,x=-.105,y=-.135;i.beam("Soporte transversal de pat\xEDn",z(f*(r-.088),x,g*(s-.029)),z(f*(e.postX+.02),x,g*(s-.029)),.054,.03,.003,t.deck,z(0,0,1)),i.beam("Brazo de pat\xEDn",z(f*e.postX,y,g*(s-.05)),z(f*e.postX,y,g*(m-2*v)),.035,.03,.003,t.deck),i.cylinder(z(f*e.postX-.022,y,g*(m-v)),z(f*e.postX+.022,y,g*(m-v)),v,t.rubber)}}Pi();var Qs=12,rn=8,Qo=[-1,1];function Eh(i,e,t,n,r,s,a=!1){i.assembly({kind:"equipo",name:"Polea de cable",profile:"Garganta \xD8 "+Math.round(r*2e3)+" mm",bomMatch:/^Poleas (fijas|móviles)/},()=>Y0(i,e,t,n,r,s,a))}function Y0(i,e,t,n,r,s,a){i.cylinder(z(e-.013,t,n),z(e+.013,t,n),r-.005,s.chassis);for(let o of Qo){let l=e+o*.013,c=e+o*.024;i.cylinder(z(l,t,n),z(c,t,n),r+.012,s.ochre),i.cylinder(z(c,t,n),z(c+o*.009,t,n),r*.37,s.chassis);for(let h=0;h<5;h++){let d=h*2*Math.PI/5,u=t+Math.sin(d)*r*.65,p=n+Math.cos(d)*r*.65;i.cylinder(z(c,u,p),z(c+o*.001,u,p),r*.122,s.chassis)}a&&i.box(z(e+o*.036,t-.048,n),z(.014,.126,.045),s.steel,"Oreja de polea")}i.cylinder(z(e-.05,t,n),z(e+.05,t,n),.012,s.bright)}function Xp(i,e,t,n){i.assembly({kind:"equipo",name:"Motorreductor y winche",profile:`Tambor \xD8 ${e.drumDiameter} mm \xB7 ${e.motorPower} kW`,bomMatch:/^Motorreductor y winche/},()=>K0(i,e,t,n))}function K0(i,e,t,n){let r=e.drumDiameter/2e3,s=t.drumY,a=0,o=t.drumHalfWidthM,l=e.cableDiameter/1e3;i.cylinder(z(-o,s,a),z(o,s,a),r-l/2,n.chassis);let c=o*2,h=Math.floor(c/l);for(let g=0;g<h;g++){let m=-o+(g+.5)*c/h;i.cylinder(z(m-l*.27,s,a),z(m+l*.27,s,a),r-l*.25,n.steel)}for(let g of Qo){let m=g*o;i.cylinder(z(m,s,a),z(m+g*.013,s,a),r+.032,n.chassis),i.cylinder(z(m+g*.013,s,a),z(m+g*.047,s,a),r*.4,n.bright),i.box(z(m+g*.037,(s+t.start)/2,a),z(.032,s-t.start,.083),n.chassis,"Soporte de tambor")}let d=o-.01,u=.08*Math.cbrt(e.motorPower/2.2),p=t.start+u+.035,f=(g,m,v,x)=>i.cylinder(z(d,p,g),z(d,p,m),v,x);i.box(z(d,(s+p)/2,.103),z(.145,Math.abs(s-p)+.15,.145),n.chassis),f(.17,.365,u,n.deck);for(let g=.19;g<.365;g+=.019)f(g,g+.006,u+.01,n.chassis);f(.365,.383,u*.93,n.ochre),i.box(z(d,p+u+.025,.27),z(.08,.05,.101),n.chassis),i.box(z(d,t.start+.012,.267),z(.15,.024,.27),n.chassis,"Placa de motor")}function qp(i,e,t){let n=new at,r=i.length,s=new Ie(new Float32Array(r*rn*3),3).setUsage(Xo),a=new Ie(new Float32Array(r*rn*3),3).setUsage(Xo),o=[];for(let d=0;d<r-1;d++)for(let u=0;u<rn;u++){let p=d*rn+u,f=d*rn+(u+1)%rn;o.push(p,f,p+rn,f,f+rn,p+rn)}n.setAttribute("position",s),n.setAttribute("normal",a),n.setIndex(o);let l=new xt(n,t);l.frustumCulled=!1;let c=z();function h(){for(let d=0;d<r;d++){c.subVectors(i[Math.min(d+1,r-1)],i[Math.max(d-1,0)]).normalize();let u=i[d];for(let p=0;p<rn;p++){let f=p*Math.PI*2/rn,g=Math.cos(f),m=Math.sin(f),v=c.z*m,x=-c.y*m;s.setXYZ(d*rn+p,u.x+e*g,u.y+e*v,u.z+e*x),a.setXYZ(d*rn+p,g,v,x)}}s.needsUpdate=a.needsUpdate=!0,n.boundingBox=null,n.boundingSphere=null}return h(),{mesh:l,update:h}}function $p(i,e,t,n,r,s){let a=[],o=2*r.drumHalfWidthM/n.cableCount;for(let l=0;l<n.cableCount;l++){let S=function(q,J,K,ye,ve,_e=!1){let we=y.length;for(let ae=0;ae<=Qs;ae++){let ue=ye+(ve-ye)*ae/Qs;M(q+K*Math.sin(ue),J+K*Math.cos(ue))}_.push({center:z(h,q,c*J),radius:K,start:we,end:y.length-1,moving:_e})},c=l%2===0?-1:1,h=-r.drumHalfWidthM+(l+.5)*o,d=r.headRadius,u=r.guideRadius,p=r.drumY+n.drumDiameter/2e3+u,f=r.top+.064+Math.max(.106,d+.012),g=r.headZ+d,m=r.headZ-d,v=c*(g-u),x=c*r.headZ;Eh(i,h,p,v,u,s,!0),Eh(i,h,f,x,d,s,!0),i.box(z(h,p-.1,v),z(.097,.09,.075),s.chassis,"Soporte de gu\xEDa de cable"),i.box(z(h,(r.start+p-.145)/2,v),z(.052,p-.145-r.start,.052),s.chassis,"Peana de gu\xEDa");let y=[],_=[],M=(q,J)=>y.push(z(h,q,c*J));M(p-u,0),S(p,g-u,u,-Math.PI/2,0),S(f,r.headZ,d,0,Math.PI);let E=[],L=r.telescopic,A=L?r.start+r.layout.hoistMount-.13:0,D=A+.13,U=null;if(n.reeving===2){let q=r.movingRadius,J=L?m+q:m-q,K=y.length;L?S(D,J,q,Math.PI,2*Math.PI,!0):S(D,J,q,0,-Math.PI,!0);for(let ve=K;ve<y.length;ve++)E.push([ve,y[ve].y]);if(Eh(e,h,D,c*J,q,s,!0),L){let ve=m-.013,_e=J-ve;e.box(z(h,D-.1,c*(ve+_e/2)),z(.061,.024,_e+.04),s.chassis,"M\xE9nsula de polea m\xF3vil")}else e.box(z(h,A+.025,c*J),z(.102,.05,.081),s.chassis,"Anclaje de plataforma");let ye=L?J+q:J-q;U=z(h,L?f-d-.04:f-.1,c*ye),y.push(U.clone()),i.box(z(h+.047,U.y,c*(r.headZ+ye)/2),z(.03,.035,Math.abs(r.headZ-ye)+.034),s.chassis,"Brazo de punto muerto"),i.cylinder(z(h-.008,U.y,U.z),z(h+.06,U.y,U.z),.013,s.ochre)}else{M(D,m),E.push([y.length-1,D]);for(let q of Qo)e.box(z(h+q*.021,A+.063,c*m),z(.013,.126,L?.022:.04),s.steel,"Oreja de anclaje");e.cylinder(z(h-.037,D,c*m),z(h+.037,D,c*m),.014,s.ochre)}let I=qp(y,n.cableDiameter/2e3*2.2,s.rope);I.mesh.name="Cable "+(a.length+1),t.add(I.mesh);let V=z(h,r.drumY+n.drumDiameter/2e3,0),H=U?.clone()||z(h,D,c*m),X={points:y,pulleys:_,anchor:V,end:H,update(q){for(let[J,K]of E)y[J].y=K+q;n.reeving===2?_[2].center.y=D+q:H.y=D+q,I.update()}};a.push(X)}return a}function Yp(i,e,t,n,r){let s=n.layout,a=[],o=s.sheaveRadius,l=s.stages-1,c=2*n.drumHalfWidthM/t.cableCount;for(let h=1;h<=l;h++)for(let d=0;d<t.cableCount;d++){let u=d%2===0?-1:1,p=-n.drumHalfWidthM+(d+.5)*c+(h%2?.09:-.09),f=s.corridors[h],g=s.corridors[h+1],m=s.planes[h],v=i[h-1],x=i[h],y=i[h+1],_=s.tops[h-1]-.03,M=s.tops[h]+o+.012,S=h===l,E=S?-.1:s.feet[h+1]+.1,L=(X,q,J,K,ye)=>{X.box(z(p,q,u*J),z(.03,.05,.026-.004),r.steel,ye),X.box(z(p,q,u*(J+K)/2),z(.02,.02,Math.abs(J-K)),r.steel)};L(v,_,f,s.planes[h-1],"Oreja de cable de cascada"),L(y,E,g,S?n.pd/2-.02:s.planes[h+1],"Oreja de cable de cascada"),x.cylinder(z(p-.008,M,u*m),z(p+.008,M,u*m),o-.004,r.chassis);for(let X of Qo)x.cylinder(z(p+X*.008,M,u*m),z(p+X*.011,M,u*m),o+.004,r.ochre),x.box(z(p+X*.016,(s.tops[h]+M)/2,u*m),z(.006,M-s.tops[h]+.02,.028),r.steel,"Soporte de polea de cascada");x.cylinder(z(p-.022,M,u*m),z(p+.022,M,u*m),.006,r.bright);let A=[z(p,_,u*f)],D=A.length;for(let X=0;X<=Qs;X++){let q=Math.PI*X/Qs;A.push(z(p,M+o*Math.sin(q),u*(m+o*Math.cos(q))))}let U=A.map(X=>X.y);A.push(z(p,E,u*g));let I=qp(A,t.cableDiameter/2e3*2.2,r.rope);I.mesh.name=`Cable de cascada ${h}.${d+1}`,e.add(I.mesh);let V={center:z(p,M,u*m),radius:o,start:D,end:D+Qs,moving:!0},H={stage:h,points:A,pulleys:[V],anchor:A[0].clone(),end:A.at(-1).clone(),update(){A[0].y=_+v.offsetY;for(let X=D;X<=V.end;X++)A[X].y=U[X]+x.offsetY;A.at(-1).y=E+y.offsetY,V.center.y=M+x.offsetY,H.anchor.copy(A[0]),H.end.copy(A.at(-1)),I.update()}};a.push(H)}return a}function Ah(i,e="recorridos continuos"){for(let t of i){let n=t.points,r=1e-6;if(n[0].distanceTo(t.anchor)>r||n.at(-1).distanceTo(t.end)>r)return{passed:!1,detail:"Extremo fuera de su anclaje."};for(let{center:s,radius:a,start:o,end:l}of t.pulleys){for(let c=o;c<=l;c++)if(Math.abs(n[c].distanceTo(s)-a)>r)return{passed:!1,detail:"El arco se separa de la garganta."};for(let[c,h]of[[o,o-1],[l,l+1]]){let d=n[c].clone().sub(s).normalize(),u=n[h].clone().sub(n[c]).normalize();if(Math.abs(d.dot(u))>r)return{passed:!1,detail:"Entrada o salida sin tangencia."}}}}return{passed:!0,detail:i.length+" "+e+", con tangencia comprobada en cada polea."}}Pi();var Z0=new zr(1,14,10),J0=new ti(.8,1,1,12),Kp=z(0,1,0),Q0=.91,ev=new Br([[.15,.91],[.19,.94],[.2,1.13],[.225,1.33],[.19,1.4],[.085,1.45]].map(([i,e])=>new me(i,e)),16);function tv(i){let e=(t,n)=>new $i({name:t,color:n,roughness:.85});i.cloth=e("Ropa de trabajo","#3d5057"),i.highVis=e("Chaleco de obra","#d6a538"),i.skin=e("Maniqu\xED de escala","#ac9280"),i.helmet=e("Casco de obra","#e7e2cc")}function nv(i){let e=i.pw/2-.052;if(i.pw>=.92&&i.pd>=.76){let t=Math.min(i.pd*.22,i.pd/2-.25,.32);return[{x:-Math.min(i.pw*.215,e-.3),z:t,yaw:.4,scale:1},{x:Math.min(i.pw*.2,e-.28),z:-t,yaw:-.5,scale:.96}]}return[{x:0,z:0,yaw:.32,scale:.98}]}function iv(i,e,t){let n=e.scale,r=new Pt;r.name="Persona "+(i+1);let s={kind:"figura",name:"Figura de escala",note:"Referencia dimensional. Su peso forma parte de la carga \xFAtil introducida."},a=Q0*n,o=(g,m)=>{let v=new Pt;v.name=g,v.position.copy(m),r.add(v);let x=new oi(v,new Map,[]);x.context=s;let y=(_,M,S)=>z(_,M,S).multiplyScalar(n).sub(m);return{group:v,parts:x,ellipsoid:(_,M,S,E,L,A,D)=>x.add(Z0,D,y(_,M,S),new ft,z(E,L,A).multiplyScalar(n)),segment(_,M,S,E){let L=y(..._),A=y(...M),D=A.clone().sub(L),U=D.length(),I=new ft().setFromUnitVectors(Kp,D.normalize());x.add(J0,E,L.lerp(A,.5),I,z(S*n,U,S*n))}}},l=o("Persona "+(i+1),z()),c=[-1,1].map(g=>{let m=o("Persona "+(i+1),z(0,a,0)),v=g*.055;return m.ellipsoid(g*.09,.06,v+.043,.059,.059,.126,t.rubber),m.segment([g*.09,.118,v],[g*.09,.477,v+.015],.055,t.cloth),m.ellipsoid(g*.09,.48,v+.015,.062,.072,.065,t.cloth),m.segment([g*.09,.46,v+.015],[g*.08,.91,0],.083,t.cloth),m.parts.finish(),m.group});l.ellipsoid(0,.915,0,.167,.122,.123,t.cloth);for(let g of[-1,1])l.segment([g*.253,1.13,.022],[g*.153,1.356,0],.065,t.cloth),l.ellipsoid(g*.249,1.13,.023,.048,.052,.051,t.cloth),l.segment([g*.247,1.12,.024],[g*.246,.934,.085],.046,t.cloth),l.ellipsoid(g*.245,.9,.09,.037,.063,.034,t.rubber);l.parts.add(ev,t.highVis,z(),new ft,z(n,n,n*.64));for(let[g,m]of[[1.012,.195],[1.185,.209]])l.ellipsoid(0,g,0,m+.003,.025,(m+.003)*.65,t.helmet);l.ellipsoid(0,1.448,.005,.057,.072,.055,t.skin),l.ellipsoid(0,1.551,0,.09,.118,.09,t.skin),l.ellipsoid(0,1.645,-.008,.105,.082,.102,t.helmet),l.ellipsoid(0,1.613,.019,.118,.012,.13,t.helmet),l.parts.finish(),r.traverse(g=>{g!==r&&(g.assemblyRoot=r)});let h=(g,m)=>{let v=.06*n-a,x=(g*.055+.043)*n,y=Math.cos(m),_=Math.sin(m);return a+v*y-x*_-Math.hypot(.059*n*y,.126*n*_)},d=h(1,0),u={x:e.x,y:0,z:e.z,yaw:e.yaw,swing:0,onDeck:!0},p=new It,f={index:i,group:r,scale:n,home:e,pose:u,setPose(g){Object.assign(u,g);let m=u.swing||0;c[0].rotation.x=m,c[1].rotation.x=-m,r.position.set(u.x,u.y-(Math.min(h(-1,m),h(1,-m))-d),u.z),r.rotation.y=u.yaw,r.updateMatrixWorld(!0)},footY(){return r.updateMatrixWorld(!0),p.setFromObject(r,!0).min.y},volumes(){let g=z(Math.cos(u.yaw),0,-Math.sin(u.yaw)),m=z(Math.sin(u.yaw),0,Math.cos(u.yaw)),v=(x,y,_,M,S,E)=>{let L=u.x+g.x*y*n,A=u.z+g.z*y*n;return{name:`${r.name} (${x})`,a:z(L,u.y+_*n,A),b:z(L,u.y+M*n,A),axes:[g,Kp,m],half:[S*n,(M-_)*n/2,E*n]}};return[v("tronco",0,.45,1.73,.17,.12),v("brazo izquierdo",-.25,.84,1.4,.045,.05),v("brazo derecho",.25,.84,1.4,.045,.05)]}};return f.setPose(u),f}function Zp(i,e){return tv(e),nv(i).map((t,n)=>iv(n,t,e))}var Rh=[-1,1];function Jp(i,e,t,n,r){let{postX:s}=t,a=n.stageTube,o=n.planes[e],l=n.feet[e],c=n.tops[e],h=Math.min(t.wall,a/5),d=e===1?n.start+n.hoistMount-.05:null,u=Math.max(1,Math.round((c-l)/.8)-1);for(let p of Rh){for(let g of Rh){let m=g*s;i.beam("Montante de etapa telesc\xF3pica",z(m,l,p*o),z(m,c,p*o),a,a,h,r.stage);for(let v of[.07,.21]){let x=l+v,y=p*n.corridors[e];i.cylinder(z(m-a/2,x,y),z(m+a/2,x,y),.026/2-.001,r.rubber)}}let f=(g,m,v)=>i.beam(g,z(-s+a/2,m,p*o),z(s-a/2,m,p*o),Math.min(.03,a),v,.0025,r.stage,z(0,0,1));f("Travesa\xF1o superior de etapa",c-.02,.04),f("Travesa\xF1o inferior de etapa",l+.06,.04);for(let g=1;g<=u;g++){let m=l+g*(c-l)/(u+1);(d===null||Math.abs(m-d)>.09)&&f("Pelda\xF1o de etapa",m,.026)}d!==null&&f("Traviesa de izaje",d,.05)}for(let p of Rh)i.beam("Tirante inferior de etapa",z(p*s,l+.02,-o+a/2),z(p*s,l+.02,o-a/2),a*.8,.03,.0025,r.stage)}function Qp(i,e,t){let n=-e.accessSide,r=n*(e.pw/2-.036),s=e.pd*.23,a=e.guard;i.cylinder(z(r,a-.03,s),z(r,a-.21,s),.003,t.rubber),i.box(z(r,a-.26,s),z(.031,.1,.045),t.ochre);for(let[o,l]of[[a-.24,t.paint],[a-.277,t.chassis]])i.cylinder(z(r+n*.016,o,s),z(r+n*.021,o,s),.011,l)}function em(i){let e=new Pt;e.name="Elevador de m\xE1stil";let t=di(i),n=t.telescopic,r=new Pt,s=new Pt,a=new Pt;r.name="M\xE1stil y bancada",s.name="Carro m\xF3vil",a.name="Cables",e.add(r);let o=Vp(i.color),l=[],c=new Map,h=new oi(r,c,l),d=new oi(s,c,l,!0),u=[];for(let he=1;he<t.stages;he++){let le=new Pt;le.name="Etapa telesc\xF3pica "+he,e.add(le),u.push(new oi(le,c,l,!0))}e.add(s,a);let p=[0,1].map(()=>{let he=new Pt;return he.name="Portillo de acceso",s.add(he),{parts:new oi(he,c,l,!0),group:he,hinge:z(),turn:1}}),f=i.tubeSize/1e3,g=i.wallThickness/1e3,m=i.baseWidth/2e3,v=i.baseDepth/2e3,x=i.platformWidth/1e3,y=i.platformDepth/1e3,_=i.wheelDiameter/2e3,M=t.start,S=i.guardHeight/1e3,E=m-f/2,L=v-f/2,A=n?t.tops[0]:M+i.mastHeight,D=11*i.cableDiameter/1e3,U=10*i.cableDiameter/1e3,I=t.movingRadius,V=n?t.corridors[1]+D:y/2+.034-D,H=M+i.drumDiameter/2e3+.053,X=x*.36+.045,{travelMin:q,travelMax:J}=t,K=1,ye=K*(m+.031),ve=n?{side:K,stepY:q/2,stepInner:ye,stepOuter:ye+K*.24,stepHalf:.25,gateX:K*(x/2-.036)}:null,_e={telescopic:n,layout:t,access:ve,accessSide:K,guideRadius:U,movingRadius:I,drumHalfWidthM:X,guideZ:n?t.planes.at(-1):L,guideTube:n?t.stageTube:f,tube:f,wall:g,halfW:m,halfD:v,postX:E,postZ:L,pw:x,pd:y,guard:S,wheelRadius:_,start:M,top:A,headRadius:D,headZ:V,drumY:H};Wp(h,i,_e,o),Xp(h,i,_e,o),u.forEach((he,le)=>Jp(he,le+1,_e,t,o)),jp(d,_e,o,p),n&&Qp(d,_e,o);let we=Zp(_e,o),ae=new Pt;ae.name="Figuras de escala",ae.visible=!!i.showPeople;for(let he of we)ae.add(he.group);e.add(ae);let ue=p.map(he=>he.parts),pe=()=>d.mass+ue.reduce((he,le)=>he+le.mass,0),Pe=[h,...u,d,...ue],De=$p(h,n?u[0]:d,a,i,_e,o),w=n?Yp(Pe,a,i,_e,o):[];for(let he of Pe)he.finish();let T=i.outriggers?(i.outriggerLength/1e3+_e.tube/Math.SQRT2)/Math.SQRT2:0,G=u.map(he=>he.mass),O=G.reduce((he,le)=>he+le,0),b=Pe.reduce((he,le)=>he+le.massHeightKgM,0),P={bom:[...c.values()],steelKg:h.mass+O+pe(),staticMassHeightKgM:b,steelMassHeightKgM:b+pe()*J+G.reduce((he,le,Ae)=>he+le*(Ae+1)*t.stageTravel,0),platformSteelKg:pe(),movingKg:pe()+Qe.movingHardwareKg,telescopic:n,stageCount:t.stages,stageMassesKg:G,stagesKg:O,stageTravelM:t.stageTravel,overlapM:t.overlap,requiredOverlapM:t.requiredOverlap,retractedM:t.retracted,extendedM:t.extended,travelRatio:t.travelRatio,travelMin:q,travelMax:J,drumHalfWidthM:X,supportHalfWidth:E+T,supportHalfDepth:L+T,mastBaseHeight:M},B={mast:z(-E,M+i.mastHeight*.82,L),platform:z(),winch:z(x*.29,H,.08)},N=0,Q=0,j=t.extended,$=l.filter(he=>ue.includes(he.owner));for(let he of $)he.baseAxes=he.axes.map(le=>le.clone());let de=l.filter(he=>he.moving&&!ue.includes(he.owner)),be=0,F=new ft,ee=z(1,0,0);function se(){for(let he of p){F.setFromAxisAngle(ee,he.turn*be*Math.PI/2),he.group.quaternion.copy(F),he.group.position.copy(he.hinge).sub(he.hinge.clone().applyQuaternion(F));for(let le of $)if(le.owner===he.parts){for(let[Ae,Se]of[[le.a,le.localA],[le.b,le.localB]])Ae.copy(Se).sub(he.hinge).applyQuaternion(F).add(he.hinge),Ae.y+=Q;le.axes=le.baseAxes.map(Ae=>Ae.clone().applyQuaternion(F))}}}function W(he){be=Mt.clamp(he,0,1),se(),e.updateMatrixWorld(!0)}function ne(){for(let he of we)he.pose.onDeck&&he.setPose({y:Q})}function oe(he,le){let Ae=we[he];Ae&&Ae.setPose(le.onDeck?{...le,y:Q}:le)}function xe(){for(let he of we)he.setPose({...he.home,swing:0,onDeck:!0,y:Q});ae.visible=!!i.showPeople,W(0)}function re(he){let le=Mt.clamp(he,0,1);if(!Number.isFinite(le))return;N=le,Q=Mt.lerp(P.travelMin,P.travelMax,N),j=Mt.lerp(t.retracted,t.extended,N),u.forEach((Se,it)=>{Se.offsetY=Se.group.position.y=(it+1)*t.stageTravel*N}),d.offsetY=s.position.y=Q,se(),ne();for(let Se of de)Se.a.y=Se.localA.y+Se.owner.offsetY,Se.b.y=Se.localB.y+Se.owner.offsetY;let Ae=n?u[0].offsetY:Q;for(let Se of De)Se.update(Ae);for(let Se of w)Se.update();B.platform.set(x/2,Q+.12,y/2),n&&B.mast.set(-E,M+j-.25,t.planes.at(-1)),e.updateMatrixWorld(!0)}re(.64);function fe(){let he=l;for(let le=0;le<he.length;le++)for(let Ae=le+1;Ae<he.length;Ae++)if(ds(he[le],he[Ae]))return{passed:!1,detail:he[le].name+" interfiere con "+he[Ae].name+"."};return{passed:!0,detail:he.length+" perfiles de torre y plataforma sin penetraci\xF3n volum\xE9trica."}}function Re(){e.traverse(he=>he.geometry?.dispose());for(let he of Object.values(o))he.dispose()}return{group:e,metrics:P,members:l,people:we,access:ve,platformHalfDepth:y/2,sequenceTime:null,sequence:null,inventory:()=>[["Base fija y chasis",[h]],...u.map((he,le)=>[`Etapa telesc\xF3pica ${le+1}`,[he]]),["Plataforma y portillo",[d,...ue]]].map(([he,le])=>({label:he,items:le.flatMap(Ae=>[...Ae.items.values()])})),setGate:W,setPerson:oe,resetAccess:xe,setPeopleVisible(he){ae.visible=!!he},get peopleVisible(){return ae.visible},get gateOpen(){return be},routes:De,links:w,layout:t,anchors:B,setTravel:re,get travel(){return N},get deckHeight(){return Q},get towerHeight(){return j},validateLinks:()=>Ah(w,"cables de cascada de longitud fija"),validateGeometry:fe,validateRopes:()=>Ah(De),dispose:Re}}Pi();Pi();var tm=35,ea=Math.tan(Mt.degToRad(tm)/2),rv=Math.PI/2,ta=5,sv=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function nm(i){let e=i.clone().normalize();return{theta:Math.atan2(e.x,e.z),phi:Math.acos(Mt.clamp(e.y,-1,1))}}function im(i,{pick:e,onChange:t,onGesture:n,onClick:r,onDoubleClick:s,defaultPivot:a}){let o=new ii(-1,1,1,-1,.02,400),l=new Ot(tm,1,.05,400),c=matchMedia("(prefers-reduced-motion: reduce)"),h={target:new R,theta:.6,phi:.9,viewHeight:10},d="ortho",u=1,p=1,f=10,g=!1,m=null,v=null,x=!1,y={rotX:0,rotY:0,panX:0,panY:0,zoom:0},_=new R,M=new R,S=new R,E=new R,L=new Ne,A=new R,D=new R,U=new Ki,I=()=>d==="persp"?l:o,V=()=>Math.max(12,f*2.7),H=()=>d==="persp"?h.viewHeight/(2*ea):V(),X=()=>[.04,Math.max(40,f*8)];function q(F=h.theta,ee=h.phi){let se=Math.sin(ee);M.set(se*Math.sin(F),Math.cos(ee),se*Math.cos(F)),S.set(Math.cos(F),0,-Math.sin(F)),E.crossVectors(M,S)}function J(){q();let F=I(),ee=H(),se=Math.max(160,f*12);F.position.copy(h.target).addScaledVector(M,ee),F.quaternion.setFromRotationMatrix(L.makeBasis(S,E,M)),d==="persp"?(l.aspect=u/p,l.near=Math.max(.02,ee*.02),l.far=ee+se):(o.top=h.viewHeight/2,o.bottom=-o.top,o.right=h.viewHeight*u/p/2,o.left=-o.right,o.near=-ee,o.far=se),F.updateProjectionMatrix(),F.updateMatrixWorld(!0),t?.()}function K(F,ee,se){let W=e?.(F,ee);if(W)return se.copy(W.point);q(),U.setFromCamera(A.set(F/u*2-1,1-ee/p*2,0),I());let{origin:ne,direction:oe}=U.ray,xe=D.copy(h.target).sub(ne).dot(M)/oe.dot(M);return!Number.isFinite(xe)||d==="persp"&&xe<=0?se.copy(h.target):se.copy(ne).addScaledVector(oe,xe)}function ye(F,ee){let[se,W]=X(),ne=Mt.clamp(h.viewHeight/ee,se,W),oe=h.viewHeight/ne;Math.abs(oe-1)<1e-9||(h.target.sub(F).divideScalar(oe).add(F),h.viewHeight=ne)}function ve(F,ee){let se=v||a?.()||h.target;q(),D.copy(h.target).sub(se);let W=D.dot(S),ne=D.dot(E),oe=D.dot(M);h.theta-=F,h.phi=Mt.clamp(h.phi-ee,0,rv),q(),h.target.copy(se).addScaledVector(S,W).addScaledVector(E,ne).addScaledVector(M,oe)}let _e=0;function we(F,ee){q();let se=(d==="persp"?2*(_e||H())*ea:h.viewHeight)/p;h.target.addScaledVector(S,-F*se).addScaledVector(E,ee*se)}function ae(){m=null,y.rotX=y.rotY=y.panX=y.panY=y.zoom=0}function ue(F,{animate:ee=!0,duration:se=460}={}){ae();let W={target:F.target?F.target.clone():h.target.clone(),theta:F.theta??h.theta,phi:F.phi??h.phi,viewHeight:F.viewHeight??h.viewHeight};if(!ee||c.matches||se<=0){h.target.copy(W.target),Object.assign(h,{theta:W.theta,phi:W.phi,viewHeight:W.viewHeight}),J();return}let ne=Math.PI*2;W.theta=h.theta+((W.theta-h.theta)%ne+ne*1.5)%ne-Math.PI,m={from:{target:h.target.clone(),theta:h.theta,phi:h.phi,viewHeight:h.viewHeight},to:W,elapsed:0,duration:se/1e3}}function pe(F,ee,se,W=.95){q(ee,se);let ne=S.clone(),oe=E.clone(),xe=M.clone(),re=F.map(Se=>new R(Se.dot(ne),Se.dot(oe),Se.dot(xe))),fe=new It().setFromPoints(re),Re=fe.getCenter(new R),he=u/p,le=Math.max(fe.max.y-fe.min.y,(fe.max.x-fe.min.x)/he)/W;if(d==="persp"){let Se=1;for(let it=0;it<5;it++){Se=.01;for(let nt of re){let Yt=nt.z-Re.z;Se=Math.max(Se,Math.abs(nt.y-Re.y)/(ea*W)+Yt,Math.abs(nt.x-Re.x)/(ea*he*W)+Yt)}let _t=1/0,k=-1/0,ot=1/0,lt=-1/0;for(let nt of re){let Yt=Math.max(.001,Se-(nt.z-Re.z)),Rn=(nt.x-Re.x)/Yt,ci=(nt.y-Re.y)/Yt;_t=Math.min(_t,Rn),k=Math.max(k,Rn),ot=Math.min(ot,ci),lt=Math.max(lt,ci)}Re.x+=(_t+k)/2*Se,Re.y+=(ot+lt)/2*Se}le=2*Se*ea}return{target:new R().addScaledVector(ne,Re.x).addScaledVector(oe,Re.y).addScaledVector(xe,Re.z),theta:ee,phi:se,viewHeight:Math.max(le,.05)}}function Pe(F,ee){if(F!=="ortho"&&F!=="persp"||F===d)return!1;if(m){let{to:se}=m;h.target.copy(se.target),Object.assign(h,{theta:se.theta,phi:se.phi,viewHeight:se.viewHeight})}return ae(),F==="persp"&&ee&&(q(),h.target.addScaledVector(M,D.copy(ee).sub(h.target).dot(M))),d=F,J(),!0}function De(F){let ee=!1;if(m){m.elapsed+=F;let oe=Math.min(1,m.elapsed/m.duration),xe=sv(oe),{from:re,to:fe}=m;h.target.lerpVectors(re.target,fe.target,xe),h.theta=re.theta+(fe.theta-re.theta)*xe,h.phi=re.phi+(fe.phi-re.phi)*xe,h.viewHeight=re.viewHeight*Math.pow(fe.viewHeight/re.viewHeight,xe),oe>=1&&(m=null),ee=!0}let se=c.matches,W=se?1:1-Math.exp(-F*20),ne=se?1:1-Math.exp(-F*11);if(y.rotX||y.rotY){let oe=y.rotX*W,xe=y.rotY*W;y.rotX-=oe,y.rotY-=xe,Math.abs(y.rotX)+Math.abs(y.rotY)<.02&&(y.rotX=y.rotY=0);let re=2*Math.PI*.8/p;ve(oe*re,xe*re),ee=!0}if(y.panX||y.panY){let oe=y.panX*W,xe=y.panY*W;y.panX-=oe,y.panY-=xe,Math.abs(y.panX)+Math.abs(y.panY)<.02&&(y.panX=y.panY=0),we(oe,xe),ee=!0}if(y.zoom){let oe=y.zoom*ne;y.zoom-=oe,Math.abs(y.zoom)<5e-4&&(y.zoom=0),ye(_,Math.exp(oe)),ee=!0}return ee&&J(),ee}let w=new Map,T=null,G=null,O={x:-99,y:-99,time:0},b=F=>{let ee=i.getBoundingClientRect();return{x:F.clientX-ee.left,y:F.clientY-ee.top}},P=()=>{let F=[...w.values()],ee=F[0],se=F[1];return{x:(ee.x+se.x)/2,y:(ee.y+se.y)/2,spread:Math.hypot(ee.x-se.x,ee.y-se.y)}};function B(){T.started||(T.started=!0,m=null,n?.(T.kind))}function N(F){let ee=b(F),se=F.pointerType==="touch";if(se&&!g){T={kind:"tap",id:F.pointerId,x:ee.x,y:ee.y,time:F.timeStamp,travel:0};return}if(!se&&F.button>2)return;w.set(F.pointerId,ee);try{i.setPointerCapture(F.pointerId)}catch{}if(w.size===2){let ne=P();T={kind:"pinch",started:!1,...ne,travel:ta+1},K(ne.x,ne.y,_),q(),_e=D.copy(I().position).sub(_).dot(M),B();return}if(w.size>2)return;let W=!se&&(F.button!==0||F.shiftKey||F.ctrlKey||F.metaKey);T={kind:W?"pan":"rotate",id:F.pointerId,button:F.button,x:ee.x,y:ee.y,time:F.timeStamp,travel:0,started:!1},W&&(q(),_e=D.copy(I().position).sub(K(ee.x,ee.y,A.clone())).dot(M),F.preventDefault())}function Q(F){if(!T)return;let ee=b(F);if(T.kind==="tap"){F.pointerId===T.id&&(T.travel=Math.max(T.travel,Math.hypot(ee.x-T.x,ee.y-T.y)));return}if(!w.has(F.pointerId))return;let se=w.get(F.pointerId);if(w.set(F.pointerId,ee),T.kind==="pinch"){if(w.size<2)return;let oe=P();y.panX+=oe.x-T.x,y.panY+=oe.y-T.y,T.spread>4&&oe.spread>4&&(y.zoom+=Math.log(oe.spread/T.spread)),Object.assign(T,oe);return}let W=ee.x-se.x,ne=ee.y-se.y;T.travel=Math.max(T.travel,Math.hypot(ee.x-T.x,ee.y-T.y)),!(T.travel<=ta)&&(B(),T.kind==="rotate"?(y.rotX+=W,y.rotY+=ne,x||(x=!0,t?.())):(y.panX+=W,y.panY+=ne))}function j(F,ee){let se=G&&ee-G.time<380&&Math.hypot(F.x-G.x,F.y-G.y)<24;G=se?null:{...F,time:ee},se?s?.(F.x,F.y):r?.(F.x,F.y)}function $(F){if(!T)return;let ee=b(F);if(T.kind==="tap"){if(F.pointerId!==T.id)return;let W=F.type==="pointerup"&&T.travel<=ta&&F.timeStamp-T.time<600;T=null,W&&j(ee,F.timeStamp);return}if(!w.has(F.pointerId))return;w.delete(F.pointerId);try{i.releasePointerCapture(F.pointerId)}catch{}if(T.kind==="pinch"){if(w.size===1){let[W,ne]=[...w.entries()][0];T={kind:"rotate",id:W,button:0,x:ne.x,y:ne.y,time:0,travel:ta+1,started:!0}}else w.size||(T=null);return}let se=F.type==="pointerup"&&T.kind==="rotate"&&T.button===0&&T.travel<=ta&&F.timeStamp-T.time<600;T=null,x&&(x=!1,t?.()),se&&j(ee,F.timeStamp)}function de(F){F.preventDefault();let ee=b(F),se=F.deltaMode===1?16:F.deltaMode===2?p:1,W=Mt.clamp(F.deltaY*se,-240,240);if(!W)return;let ne=F.timeStamp;(Math.hypot(ee.x-O.x,ee.y-O.y)>3||ne-O.time>400||!y.zoom)&&K(ee.x,ee.y,_),O={...ee,time:ne},m=null,y.zoom=Mt.clamp(y.zoom-W*(F.ctrlKey?.008:.0019),-2.5,2.5),n?.("zoom")}let be=F=>F.preventDefault();return i.addEventListener("pointerdown",N),i.addEventListener("pointermove",Q),i.addEventListener("pointerup",$),i.addEventListener("pointercancel",$),i.addEventListener("wheel",de,{passive:!1}),i.addEventListener("contextmenu",be),{get camera(){return I()},get mode(){return d},get pivot(){return v},get orbiting(){return x},get busy(){return!!(m||y.rotX||y.rotY||y.panX||y.panY||y.zoom)},state:h,basis(F,ee){return q(F,ee),{right:S,up:E,dir:M}},setSize(F,ee){u=F,p=ee,J()},setSpan(F){f=F},setTouchOrbit(F){g=F,F||(w.clear(),T=null)},setPivot(F){v=F?F.clone():null,t?.()},setMode:Pe,moveTo:ue,frame:pe,update:De,apply:J,shiftY(F){h.target.y+=F,m&&(m.from.target.y+=F,m.to.target.y+=F),J()},zoomBy(F,ee=u/2,se=p/2){m=null,K(ee,se,_),y.zoom=Mt.clamp(y.zoom+Math.log(F),-2.5,2.5)},rotateBy(F,ee){m=null;let se=2*Math.PI*.8/p;y.rotX+=F/se,y.rotY+=ee/se},dispose(){i.removeEventListener("pointerdown",N),i.removeEventListener("pointermove",Q),i.removeEventListener("pointerup",$),i.removeEventListener("pointercancel",$),i.removeEventListener("wheel",de),i.removeEventListener("contextmenu",be)}}}var rm=nm(new R(.78,1.25,1.1)),sm={iso:rm,front:{theta:0,phi:Math.PI/2},side:{theta:Math.PI/2,phi:Math.PI/2},back:{theta:Math.PI,phi:Math.PI/2},left:{theta:-Math.PI/2,phi:Math.PI/2},top:{theta:0,phi:0},deck:rm},am={x:new R(1,0,0),y:new R(0,1,0),z:new R(0,0,1)};function av(){let i=new Qt({transparent:!0,depthWrite:!1,uniforms:{ink:{value:new Be("#889992")}},vertexShader:`
      varying vec2 ground;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        ground = world.xz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform vec3 ink;
      varying vec2 ground;
      float gridLine(vec2 coord) {
        vec2 width = max(fwidth(coord), vec2(0.00001));
        vec2 edge = abs(fract(coord + 0.5) - 0.5) / width;
        return 1.0 - smoothstep(0.0, 1.05, min(edge.x, edge.y));
      }
      void main() {
        float minor = gridLine(ground / 0.5);
        float major = gridLine(ground / 2.5);
        float fade = 1.0 - smoothstep(1.5, 14.0, length(ground));
        gl_FragColor = vec4(ink, (0.20 * minor + 0.11 * major) * fade);
        #include <colorspace_fragment>
      }`}),e=new xt(new ni(200,200),i);return e.rotation.x=-Math.PI/2,e.position.y=-.012,e.renderOrder=-1,e}function ov(){let t=new Uint8Array(8192);for(let r=0;r<32;r++)for(let s=0;s<64;s++){let a=(r*64+s)*4,o=s>7&&s<24||s>40&&s<51,l=r<13?126:o?249:192;t.set([l,l,l,255],a)}let n=new Rs(t,64,32);return n.mapping=Wr,n.colorSpace=Et,n.needsUpdate=!0,n}function lv(i){let e=[],t=new It;return i.updateWorldMatrix(!0,!0),i.traverseVisible(n=>{if(n.geometry&&(n.isInstancedMesh?(n.boundingBox||n.computeBoundingBox(),t.copy(n.boundingBox)):(n.geometry.boundingBox||n.geometry.computeBoundingBox(),t.copy(n.geometry.boundingBox)),!t.isEmpty()))for(let r of[t.min.x,t.max.x])for(let s of[t.min.y,t.max.y])for(let a of[t.min.z,t.max.z])e.push(new R(r,s,a).applyMatrix4(n.matrixWorld))}),e}function om(i,{onFrame:e,onViewChange:t,onSelect:n,onProjection:r}={}){let s=new wi,a=document.createElement("canvas");a.width=512,a.height=256;let o=a.getContext("2d"),l=o.createRadialGradient(250,100,5,250,100,320);l.addColorStop(0,"#465453"),l.addColorStop(.65,"#34413f"),l.addColorStop(1,"#2a3433"),o.fillStyle=l,o.fillRect(0,0,a.width,a.height),s.background=new Cs(a),s.background.colorSpace=Et,s.environment=ov(),s.environmentIntensity=.57;let c=new Zo({antialias:!0,powerPreference:"high-performance"});c.setPixelRatio(Math.min(Math.max(1.5,window.devicePixelRatio||1),2)),c.shadowMap.enabled=!0,c.shadowMap.type=Ro,c.outputColorSpace=Et,c.localClippingEnabled=!0;let h=c.domElement;h.tabIndex=0,h.setAttribute("aria-label","Modelo 3D del elevador. Arrastra para orbitar, usa la rueda para acercar hacia el cursor y haz clic en una pieza para ver sus datos."),i.append(h),h.style.touchAction="pan-y";let d=document.createElement("div");d.className="pivot-mark",d.hidden=!0,i.append(d),s.add(new js("#fffefa","#aca99c",1.65));let u=new kr("#fff9ed",2);u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.bias=-19e-5,u.shadow.normalBias=.012,s.add(u,u.target);let p=new kr("#e0edff",.75);p.position.set(9,7,-6),s.add(p);let f=av();s.add(f);let g=new xt(new ni(200,200),new Gs({color:"#101918",opacity:.3,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.y=-.008,g.receiveShadow=!0,s.add(g);let m,v=[],x=[],y=1,_=1,M=0,S=0,E=0,L=0,A=!0,D="iso",U=!0,I=new R,V=new It,H=new R,X=new Ki,q=new me,J=()=>{A=!0},K={enabled:!1,axis:"x",position:.5,flip:!1},ye=new cn(new R(-1,0,0),0),ve=[ye];function _e(){let W=am[K.axis],ne=V.min[K.axis],oe=V.max[K.axis],xe=Mt.lerp(ne-.01,oe+.01,K.position);ye.normal.copy(W).multiplyScalar(K.flip?1:-1),ye.constant=K.flip?-xe:xe;let re=K.enabled?ve:null;for(let fe of x)fe.material.clippingPlanes=re;for(let fe of we)fe.clippingPlanes=re;J()}let we=[new Ei({color:"#39a7ff",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),new Ei({color:"#7cc6ff",transparent:!0,opacity:.34,depthTest:!1,depthWrite:!1})],ae=null,ue=[];function pe(){for(let{mesh:W,owned:ne}of ue)s.remove(W),ne&&W.geometry.dispose();ue=[]}function Pe(W,ne){let oe=W.geometry.index,xe=W.geometry.attributes.position,re=new Map,fe=[],Re=[];for(let{start:le,count:Ae}of ne)for(let Se=le;Se<le+Ae;Se++){let it=oe.getX(Se),_t=re.get(it);_t===void 0&&(_t=fe.length/3,re.set(it,_t),fe.push(xe.getX(it),xe.getY(it),xe.getZ(it))),Re.push(_t)}let he=new at;return he.setAttribute("position",new Ie(fe,3)),he.setIndex(Re),he}function De(W,ne,oe){we.forEach((xe,re)=>{let fe=new xt(ne,xe);fe.matrixAutoUpdate=!1,fe.frustumCulled=!1,fe.renderOrder=re?12:11,fe.castShadow=fe.receiveShadow=!1,s.add(fe),ue.push({mesh:fe,source:W,owned:oe&&re===0})})}function w(){for(let{mesh:W,source:ne}of ue)W.matrix.copy(ne.matrixWorld),W.matrixWorld.copy(ne.matrixWorld)}function T(W){let ne=W.object,oe=ne.parent?.assemblyRoot||ne.parent,xe=oe?.name||"";if(!ne.pieces)return{key:ne,info:{kind:"cable",name:ne.name},assembly:xe,material:ne.material.name,sources:[[ne,null]]};let re=W.faceIndex*3,fe=ne.pieces.find(Ae=>re>=Ae.start&&re<Ae.start+Ae.count);if(!fe)return null;let Re=fe.info.kind==="equipo"||fe.info.kind==="figura",he=[],le=[];Re&&oe.traverse(Ae=>Ae.pieces&&le.push(Ae));for(let Ae of Re?le:[ne]){let Se=Ae.pieces?.filter(it=>Re?it.info===fe.info:it===fe);Se?.length&&he.push([Ae,Se])}return{key:Re?fe.info:fe,info:fe.info,assembly:xe,material:ne.material.name,sources:he}}function G(W,{silent:ne=!1}={}){let oe=W&&T(W);if(!oe){if(!ae)return;ae=null,pe(),J(),ne||n?.(null);return}if(ae?.key!==oe.key){pe(),ae=oe;for(let[xe,re]of oe.sources)re?De(xe,Pe(xe,re),!0):De(xe,xe.geometry,!1);w(),J(),n?.({...oe.info,assembly:oe.assembly,materialName:oe.material})}}function O(W,ne){if(!x.length)return null;q.set(W/y*2-1,1-ne/_*2),X.setFromCamera(q,b.camera);for(let oe of X.intersectObjects(x,!1))if(!(K.enabled&&ye.distanceToPoint(oe.point)<0))return oe;return null}let b=im(h,{pick:O,defaultPivot:()=>H,onChange:J,onGesture(){U=!1,D!=="custom"&&(D="custom",t?.(D))},onClick(W,ne){let oe=O(W,ne);G(oe),oe&&b.setPivot(oe.point)},onDoubleClick(W,ne){let oe=O(W,ne);if(!oe){se.fit();return}G(oe),b.setPivot(oe.point),U=!1,D!=="custom"&&(D="custom",t?.(D)),b.moveTo({target:oe.point,viewHeight:Math.min(b.state.viewHeight,Math.max(1.2,b.state.viewHeight*.55))})}});function P(){let W=lv(m);return W.push(...v),W}function B({animate:W=!1}={}){if(!m)return;let ne=P();if(!ne.length)return;let oe=sm[D]||b.state,xe=b.frame(ne,oe.theta,oe.phi,v.length?.9:.965);if(D==="deck"){let{right:re}=b.basis(oe.theta,oe.phi),fe=ne.map(Re=>Re.dot(re));xe.target.set(0,M,0),S=M,xe.viewHeight=Math.max(3,(Math.max(...fe)-Math.min(...fe))*_/y*1.15)}b.moveTo(xe,{animate:W}),U=!0}function N(W,{animate:ne=!0}={}){Object.hasOwn(sm,W)&&(D=W,B({animate:ne}),t?.(W))}function Q(W,{fit:ne=!0,envelope:oe=[]}={}){G(null),b.setPivot(null),m&&s.remove(m),m=W,v=oe.map(re=>new R(...re)),s.add(W),x=[],W.traverse(re=>{re.isMesh&&(re.castShadow=!0,re.receiveShadow=!0,x.push(re))}),V.setFromObject(W);for(let re of v)V.expandByPoint(re);V.getCenter(H);let xe=Math.max(2,V.min.distanceTo(V.max));b.setSpan(xe),u.target.position.copy(H),u.position.copy(H).addScaledVector(new R(-.48,1.65,.52),xe),Object.assign(u.shadow.camera,{left:-xe*.78,right:xe*.78,bottom:-xe*.78,top:xe*.78,near:.1,far:xe*3}),u.shadow.camera.updateProjectionMatrix(),_e(),ne&&B(),J()}function j(){y=Math.max(1,i.clientWidth),_=Math.max(1,i.clientHeight),c.setSize(y,_,!1),b.setSize(y,_),U&&m&&B()}function $(W){return Array.isArray(W)?I.fromArray(W):I.copy(W),I.project(b.camera),{x:(I.x+1)*y/2,y:(1-I.y)*_/2,visible:Math.abs(I.x)<=1&&Math.abs(I.y)<=1&&Math.abs(I.z)<=1}}let de="";function be(){let W=b.pivot,ne=W||b.orbiting?$(W||H):null,oe=ne?.visible?`${ne.x.toFixed(1)},${ne.y.toFixed(1)},${b.orbiting}`:"";oe!==de&&(de=oe,d.hidden=!oe,oe&&(d.style.transform=`translate(${ne.x.toFixed(1)}px,${ne.y.toFixed(1)}px)`,d.classList.toggle("is-active",b.orbiting)))}function F(W){E=requestAnimationFrame(F);let ne=Math.min(.1,Math.max(0,(W-(L||W))/1e3));L=W,b.update(ne);let oe=e?.(ne,A);(A||oe)&&(ue.length&&w(),be(),c.render(s,b.camera),A=!1)}let ee=new ResizeObserver(j);ee.observe(i);let se={setModel:Q,setView:N,fit(){D==="deck"?N("iso"):B({animate:!0})},setEnvelope(W=[],{refit:ne=!0}={}){v=W.map(oe=>new R(...oe)),ne&&U&&D!=="deck"&&B({animate:!0})},followPlatform(W){M=W,!(D!=="deck"||S===W)&&(b.shiftY(W-S),S=W)},setTouchOrbit(W){b.setTouchOrbit(W),h.style.touchAction=W?"none":"pan-y"},render:J,canvas:h,get camera(){return b.camera},get projection(){return b.mode},setProjection(W){let ne=O(y/2,_/2);b.setMode(W,ne?.point||b.pivot||H)&&(r?.(b.mode),J())},clearSelection(){G(null)},get selected(){return!!ae},setSection(W={}){if(!(W.axis&&!Object.hasOwn(am,W.axis))){if(W.position!==void 0){let ne=Number(W.position);if(!Number.isFinite(ne))return;W={...W,position:Mt.clamp(ne,0,1)}}Object.assign(K,W),K.enabled=!!K.enabled,K.flip=!!K.flip,_e()}},get section(){return{...K}},getState(){let{target:W,theta:ne,phi:oe,viewHeight:xe}=b.state,re=b.pivot;return{view:D,projection:b.mode,busy:b.busy,target:W.toArray(),theta:ne,phi:oe,viewHeight:xe,pivot:re?re.toArray():null,pivotScreen:re?$(re):null,selected:ae?ae.info.name||"Detalle":null,highlights:ue.length,section:{...K}}},orientation:()=>b.basis(),pickAt(W,ne){let oe=O(W,ne);return oe?{point:oe.point.toArray(),name:T(oe)?.info.name||null}:null},captureDetail(W,ne=.57){let re=ne*420/720/2,fe=new ii(-ne/2,ne/2,re,-re,.8,1.95),Re=W.clone().add(new R(0,-.044,0));fe.position.copy(Re).addScaledVector(new R(1,.58,-.55).normalize(),1.4),fe.lookAt(Re);let he=new dn(720,420,{colorSpace:Et,samples:4}),le=c.getRenderTarget(),Ae=c.localClippingEnabled;c.localClippingEnabled=!1;for(let{mesh:Se}of ue)Se.visible=!1;try{c.setRenderTarget(he),c.render(s,fe);let Se=new Uint8Array(720*420*4);c.readRenderTargetPixels(he,0,0,720,420,Se);let it=document.createElement("canvas");it.width=720,it.height=420;let _t=it.getContext("2d"),k=_t.createImageData(720,420),ot=720*4;for(let lt=0;lt<420;lt++)k.data.set(Se.subarray(lt*ot,(lt+1)*ot),(420-lt-1)*ot);return _t.putImageData(k,0,0),it.toDataURL("image/png")}finally{c.setRenderTarget(le),c.localClippingEnabled=Ae;for(let{mesh:Se}of ue)Se.visible=!0;he.dispose(),J()}},project:$,zoomBy(W){W>0&&Number.isFinite(W)&&(U=!1,b.zoomBy(W),J())},rotateBy(W,ne){U=!1,D!=="custom"&&(D="custom",t?.(D)),b.rotateBy(W,ne)},setGridVisible(W){f.visible=!!W,J()},dispose(){cancelAnimationFrame(E),ee.disconnect(),b.dispose(),pe();for(let W of we)W.dispose();for(let W of[f,g])W.geometry.dispose(),W.material.dispose();u.shadow.dispose(),s.background.dispose(),s.environment.dispose(),c.dispose(),d.remove(),h.remove()}};return j(),E=requestAnimationFrame(F),se}function sr(i,e){let t=URL.createObjectURL(i),n=document.createElement("a");n.href=t,n.download=e,document.body.append(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),2e3)}function gm(i){let e={format:"elevador-mastil",version:1,params:i};sr(new Blob([JSON.stringify(e,null,2)+`
`],{type:"application/json"}),"elevador-parametros.json")}async function vm(i){let e;try{e=JSON.parse(await i.text())}catch{throw new Error("El archivo debe contener JSON v\xE1lido.")}if(!e||typeof e!="object"||Array.isArray(e))throw new Error("El archivo debe contener un objeto de par\xE1metros.");if(!Object.hasOwn(e,"format")&&!Object.hasOwn(e,"params"))return e;if(e.format!=="elevador-mastil"||e.version!==1||!e.params||typeof e.params!="object"||Array.isArray(e.params))throw new Error("Formato o versi\xF3n de par\xE1metros incompatible.");return e.params}function Xh(i){return Number.isFinite(i)?Number(i.toFixed(3)).toString().replace(".",","):""}function ym(i){let e=[["Componente","Material","Cantidad","Longitud total (m)","Masa total (kg)"]];for(let n of i)e.push([n.name,n.material,Xh(n.quantity),Xh(n.lengthM),Xh(n.massKg)]);let t=e.map(n=>n.map(r=>`"${String(r??"").replaceAll('"','""')}"`).join(";")).join(`\r
`);sr(new Blob(["\uFEFF",t,`\r
`],{type:"text/csv;charset=utf-8"}),"elevador-materiales.csv")}async function xm(i){let e=i.clone(!0),t=new Map;e.traverse(n=>{n.geometry&&(t.has(n.geometry)||t.set(n.geometry,n.geometry.clone()),n.geometry=t.get(n.geometry))});try{let{GLTFExporter:n}=await Promise.resolve().then(()=>(fm(),mm)),r=await new n().parseAsync(e,{binary:!0,onlyVisible:!0});sr(new Blob([r],{type:"model/gltf-binary"}),"elevador-mastil.glb")}finally{for(let n of t.values())n.dispose()}}var ar=4,ts=10;var yv=[2,3,4,5],xv=Array.from({length:26},(i,e)=>(15+e)/10),_v=1.78;function Mv(i){let e=di(i);return e.tops[0]-.07-.62*e.travelMin}function bv(i){try{return Mv(Ln(i))>=_v}catch{return!1}}function _m(i,e,t=i.retractedHeight){if(!Number.isFinite(e)||e<ar||e>ts)throw new Error(`La altura de elevaci\xF3n debe estar entre ${ar} y ${ts} m.`);let n={...i,mastHeight:e};if(i.mastMode!=="telescopic")return Ln(n);let r=null;for(let s of yv){let a=xv.find(l=>bv({...n,stageCount:s,retractedHeight:l}));if(a===void 0)continue;let o={...n,stageCount:s,retractedHeight:a};if(a<=t+1e-9)return Ln(o);(!r||a<r.retractedHeight-1e-9)&&(r=o)}if(!r)throw new Error(`No hay una combinaci\xF3n de etapas v\xE1lida para ${e.toLocaleString("es-EC")} m con esta base y esta plataforma.`);return Ln(r)}var qt="PENDIENTE",Rm="Plano preliminar \u2014 no apto para fabricaci\xF3n sin revisi\xF3n de ingenier\xEDa",Zh="M\xE1stil Lab \u2014 Elevador de m\xE1stil",Mm={width:420,height:297},$t={left:20,top:10,right:410,bottom:287},Cm={x:230,y:237,width:180,height:50},bm=[10,20,25,40,50,75,100],ht="#1c211d",ns="#5d665f",tl="#a3341c",ra=(i,e=2)=>i.toLocaleString("es-EC",{minimumFractionDigits:e,maximumFractionDigits:e}),ze=i=>String(Math.round(i*1e3)),Hn=(i,e=String)=>i==null||typeof i=="number"&&!Number.isFinite(i)||i===""?qt:e(i),Jh={front:{u:i=>i[0],v:i=>i[1],depth:i=>i[2]},side:{u:i=>-i[2],v:i=>i[1],depth:i=>i[0]},plan:{u:i=>i[0],v:i=>-i[2],depth:i=>i[1]}};function qh(i){let e=[...i].sort((s,a)=>s[0]-a[0]||s[1]-a[1]),t=(s,a,o)=>(a[0]-s[0])*(o[1]-s[1])-(a[1]-s[1])*(o[0]-s[0]),n=[],r=[];for(let s of e){for(;n.length>=2&&t(n.at(-2),n.at(-1),s)<=1e-12;)n.pop();n.push(s)}for(let s of e.reverse()){for(;r.length>=2&&t(r.at(-2),r.at(-1),s)<=1e-12;)r.pop();r.push(s)}return n.slice(0,-1).concat(r.slice(0,-1))}var Yh=(i,e)=>{let t=[];for(let n of[i[0],e[0]])for(let r of[i[1],e[1]])for(let s of[i[2],e[2]])t.push([n,r,s]);return t};function Sm(i,e,t){i.setTravel(t);let n=i.members.map(_=>{let M=_.a.clone().lerp(_.b,.5),S=[];for(let E of[-1,1])for(let L of[-1,1])for(let A of[-1,1]){let D=M.clone().addScaledVector(_.axes[0],E*_.half[0]).addScaledVector(_.axes[1],L*_.half[1]).addScaledVector(_.axes[2],A*_.half[2]);S.push(D.toArray())}return{name:_.name,corners:S,center:M.toArray()}}),r=i.metrics,s=e.tubeSize/1e3,a=e.baseWidth/2e3,o=e.baseDepth/2e3,l=a-s/2,c=o-s/2,h=e.wheelDiameter/2e3,d=Math.max(.033,h*.62)/2,u=i.deckHeight,p=e.platformWidth/1e3,f=e.platformDepth/1e3,g=[],m=[];for(let _ of[-1,1])for(let M of[-1,1])if(g.push({name:"Rueda",axis:0,center:[_*l,h,M*c],radius:h,half:d}),e.outriggers){let S=(e.outriggerLength/1e3+s/Math.SQRT2)/Math.SQRT2,E=[_*(l+S),.0125,M*(c+S)];m.push(E),g.push({name:"Apoyo",axis:1,center:E,radius:.082,half:.0125})}let v=e.drumDiameter/2e3;g.push({name:"Tambor",axis:0,center:[0,r.mastBaseHeight+v+.053,0],radius:v,half:r.drumHalfWidthM});for(let _ of[...i.routes,...i.links])for(let M of _.pulleys)g.push({name:"Polea",axis:0,center:M.center.toArray(),radius:M.radius,half:.024});let x=[{name:"Piso",min:[-p/2+.05,u-.025,-f/2+.05],max:[p/2-.05,u,f/2-.05]},{name:"Rodapi\xE9",min:[-p/2,u,-f/2],max:[p/2,u+.104,f/2]}];if(i.access){let _=i.access;x.push({name:"Estribo",min:[_.stepOuter,_.stepY-.004,-_.stepHalf],max:[_.stepInner,_.stepY,_.stepHalf]})}let y=[...i.routes,...i.links].map(_=>_.points.map(M=>M.toArray()));return{solids:n,cylinders:g,boxes:x,ropes:y,pads:m,deck:u,tower:i.towerHeight}}function Pm(i,e,t,n){let r=Jh[t],s=h=>[n.x+r.u(h)*n.scale,n.y-r.v(h)*n.scale],a=[];for(let h of e.solids)a.push({depth:r.depth(h.center),points:qh(h.corners.map(s)),width:.18});for(let h of e.boxes){let d=h.min.map((u,p)=>(u+h.max[p])/2);a.push({depth:r.depth(d)-1e-4,points:qh(Yh(h.min,h.max).map(s)),width:.13})}let o={front:2,side:0,plan:1}[t];for(let h of e.cylinders)if(h.axis===o){let[d,u]=s(h.center);a.push({depth:r.depth(h.center),circle:[d,u,h.radius*n.scale],width:.18})}else{let d=[h.radius,h.radius,h.radius];d[h.axis]=h.half;let u=h.center.map((f,g)=>f-d[g]),p=h.center.map((f,g)=>f+d[g]);a.push({depth:r.depth(h.center),points:qh(Yh(u,p).map(s)),width:.18})}a.sort((h,d)=>h.depth-d.depth);let l={minX:1/0,maxX:-1/0,minY:1/0,maxY:-1/0},c=(h,d)=>{l.minX=Math.min(l.minX,h),l.maxX=Math.max(l.maxX,h),l.minY=Math.min(l.minY,d),l.maxY=Math.max(l.maxY,d)};for(let h of a)if(h.circle){let[d,u,p]=h.circle;i.push({type:"circle",cx:d,cy:u,r:p,fill:"#ffffff",width:h.width,color:ht}),c(d-p,u-p),c(d+p,u+p)}else{i.push({type:"poly",points:h.points,fill:"#ffffff",width:h.width,color:ht});for(let[d,u]of h.points)c(d,u)}if(t!=="plan")for(let h of e.ropes)i.push({type:"polyline",points:h.map(s),width:.1,color:ns,dash:[1.2,.6]});return{at:s,bounds:l}}var ia=2.5,Im=(i,e)=>i.length*e*.52;function kn(i,e,t,n,r,{from:s,color:a=ht}={}){let[o,l]=e<t?[e,t]:[t,e];if(s!==void 0)for(let h of[o,l])i.push({type:"line",x1:h,y1:s,x2:h,y2:n+Math.sign(n-s)*1.5,width:.09,color:ns});i.push({type:"line",x1:o,y1:n,x2:l,y2:n,width:.13,color:a});for(let h of[o,l])i.push({type:"line",x1:h-.9,y1:n+.9,x2:h+.9,y2:n-.9,width:.25,color:a});let c=Im(r,ia)<l-o-1;i.push({type:"text",x:c?(o+l)/2:l+1.5,y:n-1,text:r,size:ia,anchor:c?"middle":"start",color:a})}function mn(i,e,t,n,r,{from:s,color:a=ht,side:o=-1}={}){let[l,c]=e<t?[e,t]:[t,e];if(s!==void 0)for(let d of[l,c])i.push({type:"line",x1:s,y1:d,x2:n+Math.sign(n-s)*1.5,y2:d,width:.09,color:ns});i.push({type:"line",x1:n,y1:l,x2:n,y2:c,width:.13,color:a});for(let d of[l,c])i.push({type:"line",x1:n-.9,y1:d+.9,x2:n+.9,y2:d-.9,width:.25,color:a});let h=Im(r,ia)<c-l-1;i.push({type:"text",x:o<0?n-1:n+ia*.8+.8,y:h?(l+c)/2:l-1.5,text:r,size:ia,anchor:h?"middle":"start",rotate:-90,color:a})}function el(i,e,t,n,r,{size:s=2.4,rowHeight:a=4.6,header:o=!0}={}){let l=n.reduce((h,d)=>h+d,0);r.forEach((h,d)=>{let u=t+d*a,p=h.group!==void 0;(o&&d===0||p)&&i.push({type:"poly",points:[[e,u],[e+l,u],[e+l,u+a],[e,u+a]],fill:p?"#e9ece6":"#dfe3dc",width:0,color:ht}),i.push({type:"line",x1:e,y1:u+a,x2:e+l,y2:u+a,width:.07,color:ns});let f=e;(p?[h.group]:h).forEach((m,v)=>{let x=!p&&v>=((o&&d===0?r[1]?.numericFrom:h.numericFrom)??1/0),y=String(m);i.push({type:"text",x:x?f+n[v]-1.2:f+1.2,y:u+a-1.4,text:y,size:s,anchor:x?"end":"start",bold:o&&d===0||p,color:y.includes(qt)?tl:ht}),f+=n[v]})});let c=r.length*a;return i.push({type:"poly",points:[[e,t],[e+l,t],[e+l,t+c],[e,t+c]],fill:null,width:.18,color:ht}),t+c}function Sv(i,e,t){let{x:n,y:r,width:s,height:a}=Cm,o=(h,d,u,p,f=.18)=>i.push({type:"line",x1:h,y1:d,x2:u,y2:p,width:f,color:ht});i.push({type:"poly",points:[[n,r],[n+s,r],[n+s,r+a],[n,r+a]],fill:"#ffffff",width:.35,color:ht});let l=[r+11,r+21,r+31,r+41];for(let h of l)o(n,h,n+s,h);let c=(h,d,u,p,{size:f=3,bold:g=!1,color:m=ht}={})=>{i.push({type:"text",x:u+1.5,y:p+3,text:h,size:1.8,color:ns}),i.push({type:"text",x:u+1.5,y:p+8.3,text:d,size:f,bold:g,color:m})};o(n+s-22,r,n+s-22,r+11),c("PROYECTO",Zh,n,r,{size:3.6,bold:!0}),i.push({type:"circle",cx:n+s-11,cy:r+5.5,r:4.2,fill:null,width:.25,color:ht}),i.push({type:"text",x:n+s-11,y:r+6.7,text:e.initials,size:3.4,bold:!0,anchor:"middle",color:ht}),o(n+120,l[0],n+120,l[1]),c("L\xC1MINA",`${t.number} de ${t.count} \xB7 ${t.title}`,n,l[0],{bold:!0}),c("ESCALA",t.scaleLabel,n+120,l[0]),o(n+76,l[1],n+76,l[2]),o(n+120,l[1],n+120,l[2]),c("ALTURA ELEGIDA (EXTENDIDA DEL M\xC1STIL)",`${ra(e.heightM)} m`,n,l[1],{bold:!0}),c("FECHA",e.date,n+76,l[1]),c("REVISI\xD3N",e.revision,n+120,l[1]),o(n+76,l[2],n+76,l[3]),o(n+120,l[2],n+120,l[3]),c("AUTOR",e.author,n,l[2]),c("DIBUJ\xD3",e.initials,n+76,l[2]),c("COTAS","mm, salvo indicaci\xF3n",n+120,l[2]),i.push({type:"text",x:n+s/2,y:r+a-3,text:Rm,size:2.9,bold:!0,anchor:"middle",color:tl})}function Qh(i,e,t){let n=[],{left:r,top:s,right:a,bottom:o}=$t;return n.push({type:"poly",points:[[r,s],[a,s],[a,o],[r,o]],fill:null,width:.5,color:ht}),{id:i,title:e,scaleLabel:t,width:Mm.width,height:Mm.height,items:n}}var Tm=["Calidad del acero y certificados de material","Soldaduras: tipo, garganta y procedimiento","Tolerancias dimensionales y de montaje","Uniones, torniller\xEDa y pasadores","Bisagras y cierre del portillo; anclaje del estribo","Topes, enclavamientos y dispositivo antica\xEDda","Tratamiento superficial y espesores de pintura"];function Kh(i,e,t,n){i.push({type:"text",x:e,y:t,text:"NO DEFINIDO POR EL MODELO",size:2.8,bold:!0,color:ht}),Tm.forEach((a,o)=>{i.push({type:"text",x:e,y:t+5+o*4.3,text:`${qt} \xB7 ${a}`,size:2.3,color:tl})});let r=t+5+Tm.length*4.3+2,s=["Geometr\xEDa generada del modelo param\xE9trico de M\xE1stil Lab.","Longitudes de corte te\xF3ricas, sin sobremedidas ni preparaci\xF3n de bordes.","L\xEDnea de trazos fina: tendido de cables de izaje y de cascada."];return s.forEach((a,o)=>i.push({type:"text",x:e,y:r+o*4,text:a,size:2.2,color:ns})),r+s.length*4}var Lm=i=>bm.find(e=>1e3/e<=i)||bm.at(-1);function Em(i,e,t,n,r,s){let a=Jh[t],o=S=>{let E=1/0,L=-1/0,A=0,D=U=>{E=Math.min(E,a.u(U)),L=Math.max(L,a.u(U)),A=Math.max(A,a.v(U))};return S.solids.forEach(U=>U.corners.forEach(D)),S.pads.forEach(U=>{D([U[0]-.082,0,U[2]-.082]),D([U[0]+.082,0,U[2]+.082])}),{minU:E,maxU:L,maxV:A}},l=[o(n.extended),o(n.retracted)],c=24,h={left:$t.left+6,right:226,top:$t.top+16,ground:$t.bottom-24},d=l[0].maxU-l[0].minU+l[1].maxU-l[1].minU,u=Math.min((h.ground-h.top-8)/l[0].maxV,(h.right-h.left-4*c)/d),p=Lm(u),f=1e3/p,g=Qh(i,e,`1:${p}`),{items:m}=g;m.push({type:"line",x1:h.left,y1:h.ground,x2:h.right,y2:h.ground,width:.3,color:ht});let v=h.left+c,x=["extended","retracted"].map((S,E)=>{let L={x:v-l[E].minU*f,y:h.ground,scale:f},A=Pm(m,n[S],t,L),D=v,U=v+(l[E].maxU-l[E].minU)*f;return v=U+2*c,m.push({type:"text",x:(D+U)/2,y:h.ground+19,anchor:"middle",size:3,bold:!0,color:ht,text:S==="extended"?"EXTENDIDO":"RETRA\xCDDO"}),{...A,left:D,right:U,yOf:I=>h.ground-I*f,xOf:I=>L.x+I*f}}),[y,_]=x,M=r;return mn(m,y.yOf(0),y.yOf(M.baseM),y.left-7,ze(M.baseM),{from:y.left}),mn(m,y.yOf(M.baseM),y.yOf(M.baseM+M.extendedM),y.left-7,`H ext. ${ze(M.extendedM)}`,{from:y.left}),mn(m,y.yOf(0),y.yOf(M.baseM+M.extendedM),y.left-15,`Tope de torre ${ze(M.baseM+M.extendedM)}`,{from:y.left-7}),mn(m,y.yOf(0),y.yOf(M.deckMaxM),y.right+7,`Piso m\xE1x. ${ze(M.deckMaxM)}`,{from:y.right,side:1}),mn(m,y.yOf(M.deckMaxM),y.yOf(M.deckMaxM+M.guardM),y.right+7,`Baranda ${ze(M.guardM)}`,{from:y.right,side:1}),mn(m,y.yOf(M.overlapFootM),y.yOf(M.overlapTopM),y.right+15,`Solape ${ze(M.overlapM)}`,{from:y.right+7,side:1}),mn(m,_.yOf(M.baseM),_.yOf(M.baseM+M.retractedM),_.left-7,`H retr. ${ze(M.retractedM)}`,{from:_.left}),mn(m,_.yOf(0),_.yOf(M.deckMinM),_.right+7,`Piso m\xEDn. ${ze(M.deckMinM)}`,{from:_.right,side:1}),s(m,y,_,h),g}function Tv(i,e,t){let n=Jh.plan,r=1/0,s=-1/0,a=1/0,o=-1/0,l=A=>{r=Math.min(r,n.u(A)),s=Math.max(s,n.u(A)),a=Math.min(a,n.v(A)),o=Math.max(o,n.v(A))};i.solids.forEach(A=>A.corners.forEach(l)),i.boxes.forEach(A=>Yh(A.min,A.max).forEach(l)),i.pads.forEach(A=>{l([A[0]-.082,0,A[2]-.082]),l([A[0]+.082,0,A[2]+.082])});let c=26,h={left:$t.left+6,right:226,top:$t.top+14,bottom:$t.bottom-8},d=Math.min((h.right-h.left-2*c)/(s-r),(h.bottom-h.top-2*c)/(o-a)),u=Lm(d),p=1e3/u,f=Qh("planta","Planta",`1:${u}`),{items:g}=f,m={x:(h.left+h.right)/2-(r+s)/2*p,y:(h.top+h.bottom)/2+(a+o)/2*p,scale:p};Pm(g,i,"plan",m);let v=A=>m.x+A*p,x=A=>m.y+A*p,y=x(-o),_=x(-a),M=v(r),S=v(s),E=e;if(kn(g,v(-E.baseWidthM/2),v(E.baseWidthM/2),_+8,`Base ${ze(E.baseWidthM)}`,{from:_}),kn(g,v(-E.platformWidthM/2),v(E.platformWidthM/2),y-6,`Plataforma ${ze(E.platformWidthM)}`,{from:y}),mn(g,x(-E.baseDepthM/2),x(E.baseDepthM/2),S+8,`Base ${ze(E.baseDepthM)}`,{from:S,side:1}),mn(g,x(-E.platformDepthM/2),x(E.platformDepthM/2),M-8,`Plataforma ${ze(E.platformDepthM)}`,{from:M}),E.supportWidthM&&(kn(g,v(-E.supportWidthM/2),v(E.supportWidthM/2),_+16,`Apoyos (ejes) ${ze(E.supportWidthM)}`,{from:_+8}),mn(g,x(-E.supportDepthM/2),x(E.supportDepthM/2),S+16,`Apoyos (ejes) ${ze(E.supportDepthM)}`,{from:S+8,side:1})),E.stepReachM){let A=E.accessSide*E.baseWidthM/2,D=A+E.accessSide*E.stepReachM;kn(g,v(A),v(D),y-13,`Estribo ${ze(E.stepReachM)}`,{from:y-6}),g.push({type:"text",x:v((A+D)/2),y:x(.25)+4,text:"ACCESO",size:2.4,bold:!0,anchor:"middle",color:ht})}g.push({type:"text",x:(h.left+h.right)/2,y:h.top-4,anchor:"middle",size:3,bold:!0,color:ht,text:"PLANTA \xB7 TORRE RETRA\xCDDA"});let L=$t.top+14;return g.push({type:"text",x:236,y:L-3,text:"ETAPAS DEL M\xC1STIL",size:2.8,bold:!0,color:ht}),L=el(g,236,L,[26,44,24,24,24,26],[["Etapa","Montante","Longitud","Carrera","Solape","Plano Z"],...E.stages.map(A=>Object.assign([A.label,Hn(A.profile),Hn(A.lengthM,ze),A.travelM===null?"\u2014":ze(A.travelM),A.overlapM===null?"\u2014":ze(A.overlapM),Hn(A.planeM,D=>"\xB1"+ze(D))],{numericFrom:2}))]),Kh(g,236,L+10,168),f}function Ev(i,e,t){let n=[];for(let{label:l,items:c}of i.inventory())for(let h of c)n.push({group:l,name:h.name,profile:h.profile??null,lengthMm:h.lengthMm,lengthApplies:!/^Chapa/.test(h.profile||""),quantity:h.quantity,unitKg:h.massKg/h.quantity,totalKg:h.massKg,material:`Acero \xB7 calidad ${qt}`});let r=l=>[...new Set(l.map(c=>Math.round(c*2e3)))].sort((c,h)=>c-h).join(" / "),s=i.routes.flatMap(l=>l.pulleys.map(c=>c.radius)),a=e.reeving===2?s.filter(l=>Math.abs(l-i.layout.movingRadius)>1e-9):s,o=[[/^Cable/,`Cable de acero \xD8 ${e.cableDiameter} mm \xB7 construcci\xF3n ${qt}`],[/^Poleas fijas/,`Garganta \xD8 ${r(a)} mm`],[/^Poleas móviles/,`Garganta \xD8 ${Math.round(i.layout.movingRadius*2e3)} mm`],[/^Poleas de cascada/,i.links.length?`Garganta \xD8 ${r(i.links.flatMap(l=>l.pulleys.map(c=>c.radius)))} mm`:null],[/^Ruedas/,`Rueda \xD8 ${e.wheelDiameter} mm \xB7 modelo ${qt}`],[/^Motorreductor/,`Tambor \xD8 ${e.drumDiameter} mm \xB7 ${ra(e.motorPower,1)} kW \xB7 modelo ${qt}`]];for(let l of t.bom.filter(c=>c.material==="Equipo comercial"))n.push({group:"Equipos comerciales",name:l.name,profile:o.find(([c])=>c.test(l.name))?.[1]??null,lengthMm:Number.isFinite(l.lengthM)?Math.round(l.lengthM*1e3):null,lengthApplies:/^Cable/.test(l.name),quantity:l.quantity,unitKg:null,totalKg:null,material:"Equipo comercial"});return n}var wm=i=>Hn(i,e=>ra(e,2)),Dm=i=>i.lengthApplies?Hn(i.lengthMm):"\u2014",Am=(i,e,t)=>{let n=Math.floor(e/(t*.5));return i.length>n?i.slice(0,n-1)+"\u2026":i};function wv(i){let e=[60,59,16,11,20,20],t=2.2,n=4.3,r=["Pieza","Perfil","Long.","Cant.","Masa ud. kg","Masa total kg"],s=[],a=null;for(let d of i){if(d.group!==a){a=d.group;let u=i.filter(p=>p.group===a).reduce((p,f)=>p+(f.totalKg??NaN),0);s.push({group:`${a.toUpperCase()} \xB7 masa ${Number.isFinite(u)?ra(u,1)+" kg":qt}`})}s.push(Object.assign([Am(d.name,e[0]-2,t),Am(Hn(d.profile),e[1]-2,t),Dm(d),String(d.quantity),wm(d.unitKg),wm(d.totalKg)],{numericFrom:2}))}let o=$t.top+14,l=[{x:$t.left+6,capacity:Math.floor(($t.bottom-6-o)/n)-1},{x:220,capacity:Math.floor((Cm.y-6-o)/n)-1}],c=[],h=0;for(;h<s.length;){let d=Qh("despiece"+(c.length?"-"+(c.length+1):""),"Despiece por etapa"+(c.length?` (${c.length+1})`:""),"Sin escala");d.items.push({type:"text",x:$t.left+6,y:o-4,size:3,bold:!0,color:ht,text:"DESPIECE Y LISTA DE MATERIALES POR ETAPA \xB7 longitudes de corte te\xF3ricas en mm"});for(let u of l){let p=s.slice(h,h+u.capacity);if(!p.length)break;el(d.items,u.x,o,e,[r,...p],{size:t,rowHeight:n}),h+=p.length}c.push(d)}return c}function Nm(i,e){let t=(r,s)=>Number.isFinite(r)?Number(r.toFixed(s)).toString().replace(".",","):qt;return[["Conjunto","Pieza","Perfil","Material","Longitud de corte (mm)","Cantidad","Masa unitaria (kg)","Masa total (kg)"],...i.map(r=>[r.group,r.name,Hn(r.profile),r.material,Dm(r),r.quantity,t(r.unitKg,3),t(r.totalKg,3)]),[],["Proyecto",Zh],["Altura elegida (extendida del m\xE1stil, m)",t(e.heightM,3)],["Fecha",e.date],["Revisi\xF3n",e.revision],["Autor",`${e.author} (${e.initials})`],["Aviso",Rm]].map(r=>r.map(s=>`"${String(s??"").replaceAll('"','""')}"`).join(";")).join(`\r
`)+`\r
`}function Um(i,e,t,n){let r={travel:i.travel,gate:i.gateOpen,time:i.sequenceTime},s;try{i.setGate(0),s={extended:Sm(i,e,1),retracted:Sm(i,e,0)}}finally{i.setTravel(r.travel),i.setGate(r.gate),r.time!==null&&i.sequence?.apply&&i.sequence.apply(r.time)}let a=i.metrics,o=i.layout,l=a.telescopic,c=(x,y)=>i.inventory()[y]?.items.find(_=>_.name===x)?.profile??null,h=l?o.planes.map((x,y)=>({label:y===0?"Base fija":`Etapa ${y}`,profile:c(y===0?"Montante de m\xE1stil":"Montante de etapa telesc\xF3pica",y),lengthM:y===0?o.tops[0]-o.start:o.stageLength,travelM:y===0?null:o.stageTravel,overlapM:y===0?null:o.overlap,planeM:x})):[{label:"Torre fija",profile:c("Montante de m\xE1stil",0),lengthM:e.mastHeight,travelM:null,overlapM:null,planeM:e.baseDepth/2e3-e.tubeSize/2e3}],d=s.retracted.pads,u={baseM:a.mastBaseHeight,extendedM:a.extendedM,retractedM:a.retractedM,deckMaxM:a.travelMax,deckMinM:a.travelMin,guardM:e.guardHeight/1e3,overlapM:l?o.overlap:null,overlapFootM:l?o.feet[1]+o.stageTravel:0,overlapTopM:l?o.tops[0]:0,baseWidthM:e.baseWidth/1e3,baseDepthM:e.baseDepth/1e3,platformWidthM:e.platformWidth/1e3,platformDepthM:e.platformDepth/1e3,supportWidthM:d.length?2*Math.max(...d.map(x=>Math.abs(x[0]))):null,supportDepthM:d.length?2*Math.max(...d.map(x=>Math.abs(x[2]))):null,stepReachM:i.access?Math.abs(i.access.stepOuter)-e.baseWidth/2e3:null,accessSide:i.access?.side??0,stages:h},p=Ev(i,e,t),f=Em("alzado-frontal","Alzado frontal","front",s,u,(x,y,_,M)=>{kn(x,y.xOf(-u.baseWidthM/2),y.xOf(u.baseWidthM/2),M.ground+6,`Base ${ze(u.baseWidthM)}`,{from:M.ground}),u.supportWidthM&&kn(x,y.xOf(-u.supportWidthM/2),y.xOf(u.supportWidthM/2),M.ground+12,`Apoyos (ejes) ${ze(u.supportWidthM)}`,{from:M.ground+6});let S=y.yOf(u.deckMaxM+u.guardM);if(kn(x,y.xOf(-u.platformWidthM/2),y.xOf(u.platformWidthM/2),S-6,`Plataforma ${ze(u.platformWidthM)}`,{from:S}),u.stepReachM){let A=_.yOf(i.access.stepY);mn(x,_.yOf(0),A,_.left-15,`Estribo ${ze(i.access.stepY)}`,{from:_.left})}let E=$t.top+14;x.push({type:"text",x:236,y:E-3,text:"DATOS PRINCIPALES",size:2.8,bold:!0,color:ht});let L=[["Magnitud","Valor"],["Altura elegida \xB7 extendida del m\xE1stil (H ext.)",`${ze(u.extendedM)} mm`],["Tope de torre extendida sobre el suelo",`${ze(u.baseM+u.extendedM)} mm`],["Cota m\xE1xima del piso sobre el suelo",`${ze(u.deckMaxM)} mm`],["Cota m\xEDnima del piso sobre el suelo",`${ze(u.deckMinM)} mm`],["Carrera vertical del piso",`${ze(u.deckMaxM-u.deckMinM)} mm`],["Modo de m\xE1stil",l?"Telesc\xF3pico":"Torre fija"],...l?[["Etapas (con la base fija)",String(a.stageCount)],["Altura retra\xEDda (H retr.)",`${ze(u.retractedM)} mm`],["Carrera por etapa",`${ze(o.stageTravel)} mm`],["Solape con todo extendido / requerido",`${ze(o.overlap)} / ${ze(o.requiredOverlap)} mm`]]:[["Longitud de m\xF3dulo",`${ze(e.moduleLength)} mm`]],["Base (ancho \xD7 fondo)",`${ze(u.baseWidthM)} \xD7 ${ze(u.baseDepthM)} mm`],["Plataforma (ancho \xD7 fondo)",`${ze(u.platformWidthM)} \xD7 ${ze(u.platformDepthM)} mm`],["Carga \xFAtil del modelo",`${e.payload} kg`],["Cables de izaje",`${e.cableCount} \xD7 \xD8 ${e.cableDiameter} mm \xB7 aparejo ${e.reeving}:1`],["Masa de acero del modelo",`${ra(a.steelKg,1)} kg`],["Calidad del acero",qt]].map((A,D)=>D?Object.assign(A,{numericFrom:1}):A);E=el(x,236,E,[98,70],L),Kh(x,236,E+10,168)}),g=Em("alzado-lateral","Alzado lateral","side",s,u,(x,y,_,M)=>{kn(x,y.xOf(-u.baseDepthM/2),y.xOf(u.baseDepthM/2),M.ground+6,`Base ${ze(u.baseDepthM)}`,{from:M.ground}),u.supportDepthM&&kn(x,y.xOf(-u.supportDepthM/2),y.xOf(u.supportDepthM/2),M.ground+12,`Apoyos (ejes) ${ze(u.supportDepthM)}`,{from:M.ground+6});let S=y.yOf(u.deckMaxM+u.guardM);kn(x,y.xOf(-u.platformDepthM/2),y.xOf(u.platformDepthM/2),S-6,`Plataforma ${ze(u.platformDepthM)}`,{from:S});let E=$t.top+14;x.push({type:"text",x:236,y:E-3,text:"VISTA DESDE EL LADO DE ACCESO (+X)",size:2.8,bold:!0,color:ht});let L=["Portillo de dos barras abatibles: la superior gira sobre el poste","trasero y la intermedia sobre el delantero; abiertas quedan verticales.",`Bisagras y cierre del portillo: ${qt}.`,i.access?`Estribo exterior a ${ze(i.access.stepY)} mm del suelo; anclaje al chasis: ${qt}.`:`Acceso a la plataforma en torre fija: ${qt}.`,"La cara de acceso de la etapa base no lleva diagonales."];L.forEach((A,D)=>x.push({type:"text",x:236,y:E+3+D*4.3,text:A,size:2.3,color:A.includes(qt)?tl:ht})),E+=3+L.length*4.3+6,x.push({type:"text",x:236,y:E-3,text:"ETAPAS DEL M\xC1STIL",size:2.8,bold:!0,color:ht}),E=el(x,236,E,[26,44,24,24,24,26],[["Etapa","Montante","Longitud","Carrera","Solape","Plano Z"],...u.stages.map(A=>Object.assign([A.label,Hn(A.profile),Hn(A.lengthM,ze),A.travelM===null?"\u2014":ze(A.travelM),A.overlapM===null?"\u2014":ze(A.overlapM),Hn(A.planeM,D=>"\xB1"+ze(D))],{numericFrom:2}))]),Kh(x,236,E+10,168)}),m=Tv(s.retracted,u,e),v=[f,g,m,...wv(p)];return v.forEach((x,y)=>{x.number=y+1,x.count=v.length,Sv(x.items,n,x)}),{sheets:v,rows:p,facts:u,meta:n}}var $h=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),an=i=>Number(i.toFixed(2));function eu(i,{standalone:e=!0}={}){let t=[];for(let r of i.items){let s=r.width?`stroke="${r.color}" stroke-width="${r.width}"`:'stroke="none"',a=r.dash?` stroke-dasharray="${r.dash.join(" ")}"`:"";if(r.type==="line")t.push(`<line x1="${an(r.x1)}" y1="${an(r.y1)}" x2="${an(r.x2)}" y2="${an(r.y2)}" ${s}${a}/>`);else if(r.type==="poly"||r.type==="polyline"){let o=r.points.map(([c,h])=>`${an(c)},${an(h)}`).join(" "),l=r.type==="poly"?"polygon":"polyline";t.push(`<${l} points="${o}" fill="${r.fill||"none"}" ${s}${a}/>`)}else if(r.type==="circle")t.push(`<circle cx="${an(r.cx)}" cy="${an(r.cy)}" r="${an(r.r)}" fill="${r.fill||"none"}" ${s}/>`);else if(r.type==="text"){let o={start:"start",middle:"middle",end:"end"}[r.anchor||"start"],l=r.rotate?` transform="rotate(${r.rotate} ${an(r.x)} ${an(r.y)})"`:"";t.push(`<text x="${an(r.x)}" y="${an(r.y)}" font-size="${r.size}" text-anchor="${o}" fill="${r.color||ht}"${r.bold?' font-weight="700"':""}${l}>${$h(r.text)}</text>`)}}let n=`${Zh} \xB7 L\xE1mina ${i.number} de ${i.count} \xB7 ${i.title}`;return`${e?`<?xml version="1.0" encoding="UTF-8"?>
`:""}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i.width} ${i.height}"${e?` width="${i.width}mm" height="${i.height}mm"`:""} font-family="Helvetica, Arial, sans-serif" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="${$h(n)}">
<title>${$h(n)}</title>
<rect width="${i.width}" height="${i.height}" fill="#ffffff"/>
${t.join(`
`)}
</svg>
`}var li=2.834645669291339,Av=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584],Rv={"\u2014":151,"\u2013":150,"\u2026":133,"\u20AC":128,"\u201C":147,"\u201D":148,"\u2018":145,"\u2019":146,"\u2022":149},Cv="AAAAAAACEEEEIIIIDNOOOOOxOUUUUYTsaaaaaaaceeeeiiiidnooooo/ouuuuyty";function Pv(i){let e=i.codePointAt(0);return e>=32&&e<=126||e>=160&&e<=255?e:Rv[i]??null}function Om(i,e){let t;return i>=32&&i<=126?t=Av[i-32]:i===151||i===133?t=1e3:i>=192?t=Om(Cv.charCodeAt(i-192),!1):i===171||i===187?t=556:i===183||i===160?t=278:i===177||i===215?t=584:i===176?t=400:t=556,e?t*1.06:t}function Fm(i){let e=[];for(let t of String(i))e.push(Pv(t)??63);return e}var kt=i=>Number(i.toFixed(3)).toString();function nl(i,e){let t=parseInt(i.slice(1),16);return`${kt((t>>16)/255)} ${kt((t>>8&255)/255)} ${kt((t&255)/255)} ${e}`}function Iv(i){let e=i.height,t=a=>kt(a*li),n=a=>kt((e-a)*li),r=["1 j 1 J"],s=a=>`${nl(a.color||"#000000","RG")} ${kt(a.width*li)} w ${a.dash?`[${a.dash.map(o=>kt(o*li)).join(" ")}] 0 d`:"[] 0 d"}`;for(let a of i.items)if(a.type==="line")r.push(`${s(a)} ${t(a.x1)} ${n(a.y1)} m ${t(a.x2)} ${n(a.y2)} l S`);else if(a.type==="poly"||a.type==="polyline"){let o=a.points.map(([d,u],p)=>`${t(d)} ${n(u)} ${p?"l":"m"}`).join(" "),l=a.type==="poly",c=l&&a.fill,h=c&&a.width?"b":c?"f":l?"s":"S";r.push(`${c?nl(a.fill,"rg")+" ":""}${a.width?s(a)+" ":""}${o} ${l&&!a.width?"h ":""}${h}`)}else if(a.type==="circle"){let o=.5523*a.r,{cx:l,cy:c,r:h}=a,d=[`${t(l+h)} ${n(c)} m`,`${t(l+h)} ${n(c-o)} ${t(l+o)} ${n(c-h)} ${t(l)} ${n(c-h)} c`,`${t(l-o)} ${n(c-h)} ${t(l-h)} ${n(c-o)} ${t(l-h)} ${n(c)} c`,`${t(l-h)} ${n(c+o)} ${t(l-o)} ${n(c+h)} ${t(l)} ${n(c+h)} c`,`${t(l+o)} ${n(c+h)} ${t(l+h)} ${n(c+o)} ${t(l+h)} ${n(c)} c`].join(" ");r.push(`${a.fill?nl(a.fill,"rg")+" ":""}${s(a)} ${d} ${a.fill?"b":"s"}`)}else if(a.type==="text"){let o=Fm(a.text),l=a.size*li,c=o.reduce((v,x)=>v+Om(x,a.bold),0)/1e3*l,h=a.anchor==="middle"?-c/2:a.anchor==="end"?-c:0,d=-(a.rotate||0)*Math.PI/180,u=Math.cos(d),p=Math.sin(d),f=a.x*li+h*u,g=(e-a.y)*li+h*p,m=o.map(v=>v===40||v===41||v===92?"\\"+String.fromCharCode(v):v>126?"\\"+v.toString(8):String.fromCharCode(v)).join("");r.push(`BT ${nl(a.color||"#000000","rg")} /${a.bold?"F2":"F1"} ${kt(l)} Tf ${kt(u)} ${kt(p)} ${kt(-p)} ${kt(u)} ${kt(f)} ${kt(g)} Tm (${m}) Tj ET`)}return r.join(`
`)}function Bm(i,{title:e="Planos",author:t=""}={}){let n=[],r=m=>n.push(m)&&n.length,s=m=>"("+Fm(m).map(v=>v===40||v===41||v===92?"\\"+String.fromCharCode(v):v>126?"\\"+v.toString(8):String.fromCharCode(v)).join("")+")",a=r(""),o=r(""),l=r("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),c=r("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),h=[];for(let m of i){let v=Iv(m),x=r(`<< /Length ${v.length} >>
stream
${v}
endstream`);h.push(r(`<< /Type /Page /Parent ${o} 0 R /MediaBox [0 0 ${kt(m.width*li)} ${kt(m.height*li)}] /Resources << /Font << /F1 ${l} 0 R /F2 ${c} 0 R >> >> /Contents ${x} 0 R >>`))}n[a-1]=`<< /Type /Catalog /Pages ${o} 0 R >>`,n[o-1]=`<< /Type /Pages /Kids [${h.map(m=>m+" 0 R").join(" ")}] /Count ${h.length} >>`;let d=r(`<< /Title ${s(e)} /Author ${s(t)} /Creator ${s("M\xE1stil Lab")} >>`),u=`%PDF-1.4
`,p=[];n.forEach((m,v)=>{p.push(u.length),u+=`${v+1} 0 obj
${m}
endobj
`});let f=u.length;u+=`xref
0 ${n.length+1}
0000000000 65535 f 
`;for(let m of p)u+=String(m).padStart(10,"0")+` 00000 n 
`;u+=`trailer
<< /Size ${n.length+1} /Root ${a} 0 R /Info ${d} 0 R >>
startxref
${f}
%%EOF
`;let g=new Uint8Array(u.length);for(let m=0;m<u.length;m++)g[m]=u.charCodeAt(m);return g}var Lv={plans:'<path d="M3.5 4.5h17v15h-17zM3.5 15h17M14 15v4.5M7 8h6v4H7z"/>',people:'<circle cx="8" cy="6" r="2.4"/><circle cx="16.5" cy="7" r="2.1"/><path d="M3.5 20v-5.5a4.5 4.5 0 0 1 9 0V20m1.5-6.8a3.8 3.8 0 0 1 6.5 2.6V20"/>',book:'<path d="M3 4.5c3-1 6-.5 9 1.5 3-2 6-2.5 9-1.5v14c-3-1-6-.5-9 1.5-3-2-6-2.5-9-1.5zM12 6v14"/>',cube:'<path d="m12 2.8 8.5 4.9v9.2L12 21.8l-8.5-4.9V7.7zM3.5 7.7 12 13l8.5-5.3M12 13v8.8"/>',sliders:'<path d="M3 7h7m5 0h6M3 17h11m5 0h2"/><circle cx="12.5" cy="7" r="2.5"/><circle cx="16.5" cy="17" r="2.5"/>',rotate:'<path d="M4 9a8 8 0 1 1 .6 7M4 4v5h5"/>',down:'<path d="m6.5 9 5.5 5.5L17.5 9"/>',right:'<path d="m9 6 6 6-6 6"/>',upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/>',download:'<path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',mast:'<path d="M7 21V3m10 18V3M7 4l10 7-10 8m10-15L7 11l10 8M5 21h14"/>',frame:'<path d="m3 8 10-5 8 4-10 5-8-4Zm0 0v8l8 5 10-6V7m-10 5v9"/>',base:'<path d="m3.5 14 8.5-4 8.5 4-8.5 4zM5 15v4m14-4v4M12 8V3m-3 3 3-3 3 3"/>',platform:'<path d="M3 13h18v4H3zM4 13V5h16v8M12 5v8M6 17v3m12-3v3"/>',ropes:'<circle cx="12" cy="8" r="4.5"/><circle cx="12" cy="8" r="1"/><path d="M4.5 20V8a7.5 7.5 0 0 1 15 0v12"/>',drive:'<path d="m13.5 2-9 12H11l-.5 8 9-12H13z"/>',finish:'<path d="M12 3c-1.5 3-7 7.8-7 12a7 7 0 0 0 14 0c0-4.2-5.5-9-7-12Z"/>',layers:'<path d="m3 7 9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4"/>',fit:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/><path d="M9 12h6m-3-3v6"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',minimize:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',play:'<path d="m8 4 12 8-12 8z" fill="currentColor" stroke="none"/>',pause:'<path d="M7 5h3v14H7zm7 0h3v14h-3z" fill="currentColor" stroke="none"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18m6-18v18M3 9h18m-18 6h18"/>',chart:'<path d="M4 3v17h17M8 15v-4m5 4V7m5 8v-6"/>',tension:'<path d="m5 19 14-14M5 14v5h5m4-14h5v5"/>',shield:'<path d="m12 3 8 3v6c0 4-4.5 7.5-8 9-3.5-1.5-8-5-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',speed:'<path d="M3.5 17a9 9 0 1 1 17 0H16m-8 0H3.5M12 13l4-4"/><circle cx="12" cy="14" r="1.5"/>',weight:'<path d="M6 9h12l3 11H3z"/><circle cx="12" cy="6" r="3"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/>',arrow:'<path d="M4 12h15m-5-5 5 5-5 5"/>',check:'<path d="m4.5 12 5 5 10-11"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M3.5 6h.5m-.5 6h.5m-.5 6h.5"/>',document:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6"/>',orbit:'<ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-32 12 12)"/><circle cx="12" cy="12" r="2.3"/>',pointer:'<path d="M12 2a6 6 0 0 0-6 6v8a6 6 0 0 0 12 0V8a6 6 0 0 0-6-6Zm0 0v7"/>',tag:'<path d="M3 5h9l9 9-7 7-11-10z"/><circle cx="8" cy="9" r="1"/>',ruler:'<path d="m3 16 13-13 5 5L8 21zM7 12l3 3m1-7 3 3m1-7 3 3"/>',perspective:'<path d="M3 6.5 12 3l9 3.5v11L12 21l-9-3.5zM12 3v18M3 6.5l9 3 9-3"/>',ortho:'<rect x="3.5" y="7.5" width="12" height="12" rx="1"/><path d="M8.5 7.5v-4h12v12h-5M3.5 7.5l5-4m7 4 5-4m-5 16 5-4"/>',section:'<path d="M4 20 20 4"/><path d="M4 13V5h8M20 11v8h-8" /><path d="m7 20 13-13" stroke-dasharray="2 2.5"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9.3a2.7 2.7 0 1 1 3.9 2.4c-.8.5-1.3 1-1.3 2m0 2.8v.2"/>',home:'<path d="m3.5 11 8.5-7 8.5 7M6 9.5V20h12V9.5"/>',flip:'<path d="M12 3v18M8 7 4 12l4 5zM16 7l4 5-4 5z"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'},Ht=(i,e=18)=>`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Lv[i]||""}</svg>`;function zm(i=document){i.querySelectorAll("[data-icon]").forEach(e=>{e.innerHTML=Ht(e.dataset.icon,e.dataset.size||18)})}var Y=i=>document.getElementById(i),Me=(i,e=0)=>i.toLocaleString("es-EC",{minimumFractionDigits:e,maximumFractionDigits:e}),Dv=[["#ce4934","Rojo \xF3xido"],["#76818b","Gris acero"],["#35699f","Azul industrial"]],tu=(i,e)=>`<option value="${i}">${e}</option>`,nu=i=>{let e=100*(i.valueAsNumber-Number(i.min))/(Number(i.max)-Number(i.min));i.style.setProperty("--progress",e+"%")};function Nv(i){let{key:e,label:t,type:n,unit:r,min:s,max:a,step:o,options:l}=i,c="param-"+e,h=`<label class="field-label" for="${c}">${t}</label>`,d=`id="${c}" data-param="${e}"`;if(n==="select"){let p=l.map(f=>tu(f.value,f.label)).join("");return`<div class="inline-field">
      ${h}
      <div class="select-wrap"><select ${d}>${p}</select>${Ht("down",12)}</div>
    </div>`}if(n==="boolean")return`<div class="inline-field">${h}<input ${d} type="checkbox"></div>`;if(n==="color"){let p=Dv.map(([f,g])=>`
      <button type="button" class="swatch" data-color="${f}" title="${g}"
        aria-label="${g}" style="background:${f}"></button>`).join("");return`<div class="color-field">${h}
      <div class="swatches">${p}<input ${d} type="color" title="Color personalizado"></div>
    </div>`}let u=`<div class="num">
    <input ${d} type="number" min="${s}" max="${a}" step="${o}" aria-label="${r?t+" en "+r:t}">
    <span>${r}</span>
  </div>`;return`<div class="inline-field">${h}${u}</div>`}function Hm(i){Y("preset").innerHTML=Object.entries(Xt).map(([t,n])=>tu(t,n.label)).join("")+tu("custom","Personalizado"),Y("preset").querySelector("[value=custom]").disabled=!0,Y("fields").innerHTML=ua.map(({id:t,label:n,fields:r})=>`<details class="param-group">
        <summary>
          ${Ht({stability:"base",criteria:"chart"}[t]||t,16)}<span>${n}</span>${t==="finish"?'<i id="color-dot"></i>':""}
          <span class="chev">${Ht("down",13)}</span>
        </summary>
        <div class="group-fields">${r.filter(({key:s})=>s!=="mastHeight").map(Nv).join("")}</div>
      </details>`).join("");let e=Y("fields");e.addEventListener("input",t=>{let n=t.target;n.dataset.slider?(nu(n),i(n.dataset.slider,n.value)):n.type==="number"&&n.value!==""&&n.validity.valid&&i(n.dataset.param,n.value,!0)}),e.addEventListener("change",t=>{let n=t.target;n.dataset.param&&i(n.dataset.param,n.type==="checkbox"?n.checked:n.value)}),e.addEventListener("click",t=>{let n=t.target.closest("[data-color]");n&&i("color",n.dataset.color)})}function iu(i,e){Y("preset").value=e,Y("fields").querySelectorAll("[data-param]").forEach(n=>{let r=i[n.dataset.param];n.type==="checkbox"?n.checked=r:n.value!==String(r)&&(n.value=r)}),Y("fields").querySelectorAll("[data-slider]").forEach(n=>{n.value=i[n.dataset.slider],nu(n)}),Y("fields").querySelectorAll("[data-color]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.color===i.color))),Y("param-outriggerLength").disabled=!i.outriggers;let t=i.mastMode==="telescopic";Y("param-moduleLength").disabled=t;for(let n of["stageCount","retractedHeight","stageOverlap"])Y("param-"+n).disabled=!t;Y("color-dot").style.background=i.color}function Gm(i,e){let t={ok:"En referencia",amber:"Aviso",red:"Fuera de referencia"},n={cable:["shield","FS con un cable flojo",Me(e.slackSafetyFactor,1),"\xD7"],power:["drive","Potencia de dise\xF1o",Me(e.requiredKW,2),`/ ${Me(e.installedKW,1)} kW`],stability:["base","Relaci\xF3n de vuelco",Me(e.stabilityRatio,2),"\xD7"],pulley:["ropes","Poleas \xB7 D/d m\xEDnimo",Me(e.pulleyRatio,1),""]},r=Object.entries(n).map(([u,[p,f,g,m]])=>{let{status:v,detail:x}=e.criteria[u];return`<article class="metric" data-criterion="${u}" data-state="${v}">
      <div class="metric-label"><span class="metric-icon">${Ht(p,16)}</span>${f}</div>
      <div class="metric-reading">
        <div class="metric-value">${g}<span>${m}</span></div>
        <span class="state-label">${t[v]}</span>
      </div>
      <p>${x}</p>
    </article>`}),s=["drum","fleet","slenderness"].map(u=>{let{label:p,status:f,detail:g}=e.criteria[u];return`<article class="metric-secondary" data-criterion="${u}" data-state="${f}">
      <div><b>${p}</b><span class="state-label">${t[f]}</span></div>
      <p>${u==="drum"?Me(e.drumTurns,1)+" vueltas \xB7 ":""}${g}</p></article>`});Y("metrics").innerHTML=r.join("")+`<div class="secondary-criteria">${s.join("")}</div>`;let a=Object.values(e.criteria).filter(u=>u.status!=="ok");Y("design-status").dataset.state=e.designStatus,Y("design-status").textContent=a.length?`${a.length} por revisar`:"En referencia";let o=a.map(({label:u})=>u);Y("criteria-summary").textContent=new Intl.ListFormat("es",{type:"conjunction"}).format(o);let l=[["Tensi\xF3n nominal por cable",Me(e.tensionKN,2)+" kN"],["Tensi\xF3n con un cable flojo",Me(e.slackTensionKN,2)+" kN"],["Velocidad del piso",Me(e.speedMMin,2)+" m/min"],["Masa de acero",Me(e.steelKg,1)+" kg"]];Y("operating-results").innerHTML=l.map(([u,p])=>`<div><span>${u}</span><strong>${p}</strong></div>`).join("");let c=e.telescopic?["Altura actual","Extendido \xB7 cr\xEDtico"]:["Piso actual","Piso arriba \xB7 cr\xEDtico"];Y("height-results").innerHTML=`<h3>${e.telescopic?"M\xE1stil telesc\xF3pico":"Torre fija"} \xB7 c\xE1lculo seg\xFAn la altura</h3>
    <table aria-label="C\xE1lculo con la altura actual y con la altura m\xE1xima">
      <thead><tr><th>Magnitud</th><th>${c[0]}</th><th>${c[1]}</th></tr></thead>
      <tbody>${Vm.map(([u,p])=>`<tr><th scope="row">${p}</th><td data-current="${u}"></td><td data-critical="${u}"></td></tr>`).join("")}</tbody>
    </table>
    <p>${e.telescopic?`${e.stageCount} etapas \xB7 ${Me(e.retractedHeightM,2)} m retra\xEDdo \xB7 carrera por etapa ${Me(e.stageTravelM,2)} m \xB7 solape ${Me(e.overlapM*1e3)} mm. `:""}Los criterios usan la columna cr\xEDtica. La tensi\xF3n de cable y la masa no dependen de la altura.</p>`,ru(i,e,e.current);let h=u=>Number.isFinite(u)?Me(u,2):"\u2014",d=e.bom.map(u=>`<tr>
    <td>${u.name}<small>${u.material}</small></td><td>${u.quantity}</td>
    <td>${h(u.lengthM)}</td><td>${h(u.massKg)}</td>
  </tr>`).join("");Y("bom-content").innerHTML=`
    <div class="bom-title"><h3>Lista de materiales</h3><span>${e.bom.length} partidas</span></div>
    <div class="table-scroll"><table aria-label="Lista de materiales">
      <thead><tr><th>Componente</th><th>Cant.</th><th>Long. (m)</th><th>Masa (kg)</th></tr></thead>
      <tbody>${d}</tbody>
    </table></div>
    <p class="small-note">Longitudes y masas totales por partida. Los equipos comerciales requieren
      selecci\xF3n por cat\xE1logo. Tendido de cable sin reserva de tambor ni terminales.</p>`}var Vm=[["towerHeightM","Altura de torre H","m"],["deckHeightM","Cota del piso","m"],["slenderness","Esbeltez H/(2 b)",""],["windMomentKNm","Momento por viento","kN\xB7m"],["overturningKNm","Momento volcante","kN\xB7m"],["stabilityRatio","Relaci\xF3n de vuelco R","\xD7"]];function ru(i,e,t){let n=Y("height-results"),r=(s,a)=>{for(let[o,,l]of Vm){let c=n.querySelector(`[data-${s}="${o}"]`),h=Number.isFinite(a[o])?Me(a[o],2)+(l?" "+l:""):"\u221E";c&&c.textContent!==h&&(c.textContent=h)}};r("current",t),r("critical",e.critical)}function su(i,e,t){let n=Y("height-range"),r=Y("height-number");n.value=i.mastHeight,nu(n),(document.activeElement!==r||Number(r.value)!==i.mastHeight)&&(r.value=i.mastHeight);for(let a of document.querySelectorAll("[data-height]"))a.setAttribute("aria-pressed",String(Number(a.dataset.height)===i.mastHeight));Y("height-restore").disabled=t.current;let s=e.telescopic?`<b>${e.stageCount} etapas</b> \xB7 retra\xEDda <b>${Me(e.retractedHeightM,2)} m</b> \xB7 solape ${Me(e.overlapM*1e3)} mm`:`<b>Torre fija</b> \xB7 ${e.moduleCount} m\xF3dulos`;Y("height-note").innerHTML=`${s} \xB7 piso m\xE1x. <b>${Me(e.maxDeckHeightM,2)} m</b> sobre el suelo \xB7 base: ${t.label} (${Me(t.heightM,2)} m)`}var Wm=(i,e)=>Fi(i,e.metrics,e.travel);function il(i,e){Y("dialog-title").textContent=i,Y("dialog-body").innerHTML=e,Y("dialog").open||Y("dialog").showModal(),Y("dialog").scrollTop=0,Y("close-dialog").focus({preventScroll:!0})}function jm(i,e){let n=[...i.telescopic?[["Etapas del m\xE1stil",Me(i.stageCount)],["Altura retra\xEDda / extendida",Me(i.retractedHeightM,2)+" / "+Me(i.extendedHeightM,2)+" m"],["Carrera por etapa",Me(i.stageTravelM,3)+" m"],["Solape con todo extendido",Me(i.overlapM*1e3)+" mm"],["Altura actual de torre",Me(i.current.towerHeightM,2)+" m"],["Masa de las etapas m\xF3viles",Me(i.stagesKg,1)+" kg"],["Carga equivalente en el izaje",Me(i.equivalentKg,0)+" kg"],["Tensi\xF3n en cable de izaje",Me(i.hoistTensionKN,3)+" kN"],["Tensi\xF3n en cable de cascada",Me(i.cascadeTensionKN,3)+" kN"]]:[],["Tensi\xF3n nominal por cable",Me(i.tensionKN,3)+" kN"],["Con un cable flojo",Me(i.slackTensionKN,3)+" kN"],["Rotura estimada del cable",Me(i.breakingKN,2)+" kN"],["Rotura con terminal",Me(i.effectiveBreakingKN,2)+" kN"],["FS nominal con terminal",Me(i.safetyFactor,2)],["FS con un cable flojo",Me(i.slackSafetyFactor,2)],["Menor D/d de polea",Me(i.pulleyRatio,2)],["Masa m\xF3vil sin carga",Me(i.movingKg,1)+" kg"],["Carga \xFAtil",Me(e.payload)+" kg"],["Velocidad del piso",Me(i.speedMMin,2)+" m/min"],["Velocidad del cable de izaje",Me(i.hoistSpeedMMin*e.reeving,2)+" m/min"],["Carrera vertical del piso",Me(i.strokeM,3)+" m"],["Cota m\xE1xima del piso",Me(i.maxDeckHeightM,2)+" m"],["Tiempo de trayecto a \xD71",Me(i.tripSeconds,1)+" s"],["Potencia en r\xE9gimen",Me(i.runningKW,2)+" kW"],["Potencia de dise\xF1o",Me(i.requiredKW,2)+" kW"],["Potencia instalada",Me(e.motorPower,1)+" kW"],["Reserva sobre potencia instalada",Me(i.powerReservePct,1)+" %"],["R\xE9gimen del tambor",Me(i.drumRpm,1)+" rpm"],["Par en el tambor",Me(i.drumTorqueNm,1)+" N\xB7m"],["Vueltas de trabajo por cable",Me(i.drumTurns,2)],["Ancho ocupado / disponible por cable",Me(i.occupiedWidthMm,1)+" / "+Me(i.availableWidthMm,1)+" mm"],["\xC1ngulo m\xE1ximo de desv\xEDo",Me(i.fleetAngleDeg,2)+"\xB0"],["Brazo de apoyo m\xEDnimo",Me(i.supportLeverM,3)+" m"],["Momento por viento \xB7 actual",Me(i.current.windMomentKNm,2)+" kN\xB7m"],["Momento volcante \xB7 actual",Me(i.current.overturningKNm,2)+" kN\xB7m"],["Relaci\xF3n de vuelco \xB7 actual",(Number.isFinite(i.current.stabilityRatio)?Me(i.current.stabilityRatio,2):"\u221E")+" \xD7"],["Esbeltez \xB7 actual",Me(i.current.slenderness,2)],["Momento por viento",Me(i.windMomentKNm,2)+" kN\xB7m"],["Momento por excentricidad",Me(i.eccentricMomentKNm,2)+" kN\xB7m"],["Momento por inclinaci\xF3n",Me(i.slopeMomentKNm,2)+" kN\xB7m"],["Momento por fuerza manual",Me(i.manualMomentKNm,2)+" kN\xB7m"],["Momento estabilizante",Me(i.stabilizingKNm,2)+" kN\xB7m"],["Momento volcante",Me(i.overturningKNm,2)+" kN\xB7m"],["Relaci\xF3n estabilizante / volcante",Me(i.stabilityRatio,2)+" \xD7"],["Esbeltez altura / base efectiva",Me(i.slenderness,2)]].map(([s,a])=>`
    <div class="data-point"><small>${s}</small><b>${a}</b></div>`).join(""),r=Uu(e).map(({title:s,formula:a,assumption:o,source:l})=>`
    <article class="formula">
      <b>${s}</b><code>${a}</code><p>${o}</p>
      ${l?`<a href="${l}" target="_blank" rel="noopener">Referencia t\xE9cnica \u2197</a>`:""}
    </article>`).join("");il("Estimaciones preliminares",`<section class="dialog-section"><h3>Izaje y estabilidad</h3><p class="small-note">Vuelco, viento y esbeltez sin la etiqueta \xABactual\xBB corresponden a la altura m\xE1xima extendida, que es el caso cr\xEDtico.</p><div class="details-grid">${n}</div></section>
    <section class="dialog-section"><h3>F\xF3rmulas y supuestos</h3>${r}
      <p>Este estudio conceptual requiere validaci\xF3n profesional antes de fabricar, instalar o elevar personas.</p>
    </section>`)}function Xm(i){let e=i.results.filter(n=>n.passed).length,t=i.results.map(n=>`
    <div class="qa-item" data-ok="${n.passed}">
      ${Ht(n.passed?"shield":"info")}<div><b>${n.name}</b><small>${n.detail}</small></div>
    </div>`).join("");il("Integridad del modelo",`<p class="small-note">${e} de ${i.results.length} controles de geometr\xEDa, recorrido e inventario correctos.</p>${t}`)}function qm(){il("Gu\xEDa de uso",`<section class="guide-project">
      <p class="eyebrow"><i></i> ESTUDIO DE ELEVACI\xD3N</p>
      <p>Dise\xF1ador param\xE9trico de andamio elevador m\xF3vil.</p>
      <small>Ingenier\xEDa param\xE9trica \xB7 Luis Viera (LV) \xB7 Ing. mec\xE1nico \xB7 Ecuador</small>
    </section>`+[["sliders","Configura el elevador","Pulsa \xABPar\xE1metros\xBB, selecciona un preset y abre un grupo. El modelo, los resultados y los materiales se actualizan al editar una medida."],["orbit","Inspecciona el modelo","Arrastra para orbitar y usa la rueda para acercarte hacia el cursor. El bot\xF3n derecho o central desplaza la vista. Haz clic en una pieza para ver su perfil, longitud y masa; el giro pasa a hacerse alrededor de ese punto. En pantalla t\xE1ctil, desliza para recorrer la p\xE1gina. Activa \xABGirar modelo\xBB para orbitar con un dedo y desplazar o ampliar con dos, y \xABTerminar giro\xBB para volver al desplazamiento."],["fit","Recupera una vista","Elige una vista en el selector o en el cubo de vistas, o usa \xABSeguir plataforma\xBB para inspeccionar el carro durante el ascenso. \xABAjustar a la vista\xBB muestra la torre completa. La barra inferior alterna perspectiva y ortogr\xE1fica, abre el plano de secci\xF3n y controla las etiquetas y la rejilla. El bot\xF3n de ayuda re\xFAne los atajos de teclado."],["play","Mueve la plataforma","Abre \xABSimulaci\xF3n\xBB para pausar o reproducir el izaje a \xD71, \xD75 o \xD710. El multiplicador solo afecta a la reproducci\xF3n. Arrastra el control de recorrido para inspeccionar una posici\xF3n. En modo telesc\xF3pico la torre arranca retra\xEDda y sus etapas salen a la vez que sube el piso. La cota del piso se mide desde el suelo."],["mast","Elige la altura de elevaci\xF3n","Abre \xABAltura\xBB en la franja inferior del visor para fijar la altura extendida del m\xE1stil (tope de la torre sobre su base) con cualquier valor entre 4 y 10 m: deslizador, campo num\xE9rico o los botones 4, 8 y 10 m. La torre se dimensiona sola: el menor n\xFAmero de etapas que se recoge dentro de la altura retra\xEDda del dise\xF1o base y, para ese n\xFAmero, la menor altura retra\xEDda que respeta el solape. Modelo, simulaci\xF3n, c\xE1lculo y planos cambian a la vez. \xABRestaurar base\xBB vuelve al preset."],["people","Reproduce la secuencia con personas","En \xABSimulaci\xF3n\xBB, \xABReproducir secuencia\xBB muestra dos figuras que suben por el estribo y el portillo, la plataforma que se eleva y baja con ellas, y el descenso. Puedes pausar, continuar y reiniciar; el indicador marca la fase. El izaje usa el multiplicador \xD71, \xD75 o \xD710; las personas caminan a velocidad real. Mover el control de recorrido o el bot\xF3n de izaje termina la secuencia."],["plans","Descarga los planos","La pesta\xF1a \xABPlanos\xBB genera, para la altura elegida, alzado frontal, alzado lateral, planta y el despiece por etapa. Descarga cada l\xE1mina en SVG, todas en un PDF A3 y la lista de materiales en CSV. Son planos preliminares: lo que el modelo no define aparece como \xABPENDIENTE\xBB."],["chart","Consulta el c\xE1lculo","Abre \xABCriterios de dise\xF1o\xBB para ver las tarjetas que comparan los resultados con los criterios orientativos de Par\xE1metros. \xABVer c\xE1lculo\xBB muestra las magnitudes y sus supuestos. \xABIntegridad del modelo\xBB comprueba la geometr\xEDa y el recorrido."],["download","Guarda tu dise\xF1o","El JSON conserva los par\xE1metros para retomarlos con Importar. El CSV contiene la lista de materiales y el GLB conserva el modelo en la posici\xF3n actual."]].map(([e,t,n])=>`<div class="guide-item">${Ht(e)}<div><b>${t}</b><p>${n}</p></div></div>`).join(""))}var km;function fn(i){Y("toast").textContent=i,Y("toast").hidden=!1,clearTimeout(km),km=setTimeout(()=>{Y("toast").hidden=!0},4200)}function au(){let i=t=>t.split(" ").map(n=>`<kbd>${n}</kbd>`).join(" "),e=(t,n)=>`<section class="dialog-section"><h3>${t}</h3><table class="shortcuts" aria-label="${t}"><tbody>${n.map(([r,s])=>`<tr><th scope="row">${r}</th><td>${s}</td></tr>`).join("")}</tbody></table></section>`;il("Navegaci\xF3n y atajos",e("Rat\xF3n",[["Arrastrar con el bot\xF3n izquierdo","Orbitar alrededor del pivote"],["Clic en una pieza","Seleccionarla, ver sus datos y fijar el pivote de giro"],["Doble clic en una pieza","Centrar la vista en ese punto y acercar"],["Doble clic en el fondo","Ajustar el modelo a la vista"],["Rueda","Zoom suave hacia la posici\xF3n del cursor"],["Bot\xF3n derecho o central \xB7 "+i("May\xFAs")+" + arrastrar","Desplazar la vista"]])+e("Pantalla t\xE1ctil",[["Deslizar","Recorre la p\xE1gina; el visor no retiene el desplazamiento"],["Tocar una pieza","Seleccionarla y fijar el pivote"],["\xABGirar modelo\xBB + un dedo","Orbitar"],["\xABGirar modelo\xBB + dos dedos","Desplazar y pellizcar para ampliar hacia el punto medio"]])+e("Teclado",[[i("F"),"Ajustar a la vista"],[i("1 2 3 4"),"Vistas isom\xE9trica, frente, lateral y planta"],[i("O")+" / "+i("P"),"C\xE1mara ortogr\xE1fica / perspectiva"],[i("S"),"Activar o quitar el plano de secci\xF3n"],[i("+")+" / "+i("\u2212"),"Acercar / alejar"],[i("\u2190 \u2191 \u2193 \u2192"),"Girar la vista (con el visor enfocado)"],[i("Espacio"),"Reproducir o pausar el izaje"],[i("Esc"),"Deseleccionar la pieza y cerrar paneles"],[i("?"),"Abrir esta ayuda"]]))}function $m(i,e){let t=document.createElement("div");t.className="sheave-detail is-folded",t.innerHTML=`
    <article class="sheave-card" aria-label="Detalle de la polea de cabeza">
      <div class="sheave-caption"><span>Polea de cabeza</span><button type="button" class="sheave-hide" title="Ocultar detalle" aria-label="Ocultar detalle">${Ht("minus",13)}</button></div>
      <button type="button" class="sheave-preview" aria-label="Ampliar detalle de la polea" title="Ampliar detalle de la polea">
        <img alt="Polea de cabeza y cable de izaje" width="720" height="420">
        <span class="sheave-expand">${Ht("full",12)}</span>
      </button>
    </article>
    <button type="button" class="sheave-toggle" aria-label="Ver detalle de la polea">${Ht("plus",12)} Detalle de polea</button>`,e.append(t);let n=document.createElement("dialog");n.className="sheave-dialog",n.setAttribute("aria-label","Inspecci\xF3n de la polea de cabeza"),n.innerHTML=`
    <header class="dialog-head"><h2>Polea de cabeza</h2><button type="button" class="icon-btn" aria-label="Cerrar inspecci\xF3n">${Ht("x")}</button></header>
    <img alt="Detalle ampliado de la polea y su soporte" width="720" height="420">
    <p class="sheave-spec"></p>`,document.body.append(n);let r=t.querySelector("img"),s=n.querySelector("img"),a=t.querySelector(".sheave-preview"),o=t.querySelector(".sheave-toggle"),l=matchMedia("(max-width: 760px)"),c,h=!1,d;function u(){window.clearTimeout(d),!(!c||!h)&&(r.src=s.src=i.captureDetail(c),h=!1)}function p(){(n.open||!l.matches&&!t.classList.contains("is-folded"))&&u()}l.addEventListener("change",p);let f=()=>{u(),n.showModal()};return a.addEventListener("click",f),t.querySelector(".sheave-hide").addEventListener("click",()=>{t.classList.add("is-folded"),o.focus({preventScroll:!0})}),o.addEventListener("click",()=>{if(l.matches){f();return}t.classList.remove("is-folded"),u(),a.focus({preventScroll:!0})}),n.querySelector("button").addEventListener("click",()=>n.close()),n.addEventListener("click",g=>{g.target===n&&n.close()}),{update(g,m){let v=g.routes.at(-1).pulleys[1];c=v.center,h=!0,window.clearTimeout(d),r.hasAttribute("src")?d=window.setTimeout(p,100):p(),n.querySelector(".sheave-spec").textContent=`Garganta \xD8 ${Math.round(2e3*v.radius)} mm  \xB7  Cable \xD8 ${m.cableDiameter} mm  \xB7  Aparejo ${m.reeving}:1`},dispose(){window.clearTimeout(d),l.removeEventListener("change",p),n.close(),n.remove(),t.remove()}}}var rl=(i,e,t)=>Math.max(e,Math.min(i,t)),Ym=Y("canvas-host"),Uv=["mast","deck"].map(i=>({id:i,box:Y("call-"+i),path:Y("leader-"+i),dot:Y("dot-"+i)})),Ov="http://www.w3.org/2000/svg";function is(i,e,t){let n=document.createElementNS(Ov,i);for(let[r,s]of Object.entries(e))n.setAttribute(r,s);return t.append(n),n}var Fv=["X","Y","Z"].map((i,e)=>{let t=["#ae5740","#677c56","#546f82"][e],n=Y("axis-paths"),r=is("line",{x1:25,y1:24,stroke:t},n),s=is("text",{fill:t,"text-anchor":"middle","dominant-baseline":"central"},n);return s.textContent=i,{line:r,text:s}}),sl=is("g",{class:"dimension"},Y("leaders")),Bv=is("path",{},sl),zv=is("path",{class:"projection-line"},sl),ou=is("text",{"text-anchor":"middle"},sl),Gn=(i,e,t)=>{let n=String(t);i.getAttribute(e)!==n&&i.setAttribute(e,n)};function Km(i,e,t,n,r,s,a){let{box:o,path:l,dot:c}=Uv[t],h=i.project(e),d=h.visible&&!(Y("view-name").textContent==="Planta"&&t===0);if(o.hidden=!d,l.style.display=c.style.display=d?"":"none",!d)return;let u=h.x<n/2?-1:1,p=s?t===0?57:46:rl(n*.105,68,135),f=o.offsetWidth,g=o.offsetHeight,m=Math.round(rl(h.x+u*p-(u<0?f:0),s?5:15,n-f-(s?34:54))),v=Math.round(rl(h.y+(t===0?-1:1)*(s?15:27)-g/2,s?30:47,r-g-(s?28:32)));a&&m<a.x+a.w+6&&m+f+6>a.x&&v<a.y+a.h+6&&v+g+6>a.y&&(v=Math.min(a.y+a.h+8,r-g-(s?28:32))),o.style.transform=`translate(${m}px,${v}px)`;let x=u>0?m:m+f,y=v+g/2;return Gn(l,"d",`M${h.x.toFixed(1)},${h.y.toFixed(1)} L${(x-u*(s?7:13)).toFixed(1)},${y} H${x}`),Gn(c,"cx",h.x.toFixed(1)),Gn(c,"cy",h.y.toFixed(1)),{x:m,y:v,w:f,h:g}}function lu(i,e,t){let n=Ym.clientWidth,r=Ym.clientHeight;if(!n||!r)return;let s=i.project([0,0,0]),a=[[1,0,0],[0,1,0],[0,0,1]].map(S=>{let E=i.project(S);return[E.x-s.x,E.y-s.y]}),o=Math.max(...a.map(([S,E])=>Math.hypot(S,E)),.1);if(a.forEach(([S,E],L)=>{let{line:A,text:D}=Fv[L];Gn(A,"x2",(25+14*S/o).toFixed(1)),Gn(A,"y2",(24+14*E/o).toFixed(1)),Gn(D,"x",(25+21*S/o).toFixed(1)),Gn(D,"y",(24+21*E/o).toFixed(1))}),Y("annotations").hidden)return;let l=Km(i,e.anchors.mast,0,n,r,n<550);Km(i,e.anchors.platform,1,n,r,n<550,l);let c=e.metrics.mastBaseHeight,h=-(t.baseWidth-t.tubeSize)/2e3,d=(t.baseDepth-t.tubeSize)/2e3,u=t.mastMode==="telescopic",p=e.towerHeight,f=i.project([h,c+p,d]),g=i.project([h,c,d]),m=n>670&&f.visible&&g.visible&&g.y-f.y>r*.4;if(sl.style.display=m?"":"none",!m)return;let v=Math.round(f.x-rl(n*.19,125,202)),x=Math.round(f.y),y=Math.round(g.y);Gn(Bv,"d",`M${v},${x} V${y} M${v-4},${x} h8 M${v-4},${y} h8`);let _=[];for(let S=t.moduleLength;!u&&S<p;S+=t.moduleLength){let E=y+(x-y)*S/t.mastHeight;_.push(`M${v-2},${E.toFixed(1)}h4`)}Gn(zv,"d",`M${v+3},${x}H${Math.round(f.x)-8} M${v+3},${y}H${Math.round(g.x)-8} ${_.join(" ")}`),Gn(ou,"transform",`translate(${v-7} ${(y+x)/2}) rotate(-90)`);let M="H "+Me(p,1)+" m";ou.textContent!==M&&(ou.textContent=M)}var kv=[["front","Frente","translateZ(var(--half))"],["back","Posterior","rotateY(180deg) translateZ(var(--half))"],["side","Lateral","rotateY(90deg) translateZ(var(--half))"],["left","Izquierda","rotateY(-90deg) translateZ(var(--half))"],["top","Planta","rotateX(90deg) translateZ(var(--half))"],["bottom","Base","rotateX(-90deg) translateZ(var(--half))"]];function Zm(i,e){let t=document.createElement("div");t.className="cube";for(let[r,s,a]of kv){let o=document.createElement(r==="bottom"?"span":"button");o.className="cube-face",o.style.transform=a,o.textContent=s,r!=="bottom"?(o.type="button",o.tabIndex=-1,o.dataset.cube=r,o.setAttribute("aria-label","Vista "+s.toLowerCase())):o.setAttribute("aria-hidden","true"),t.append(o)}i.prepend(t),i.addEventListener("click",r=>{let s=r.target.closest("[data-cube]")?.dataset.cube;s&&e(s)});let n="";return{update({right:r,up:s,dir:a}){let o=[r.x,-s.x,a.x,0,-r.y,s.y,-a.y,0,r.z,-s.z,a.z,0,0,0,0,1].map(l=>l.toFixed(4)).join(",");o!==n&&(n=o,t.style.transform=`matrix3d(${o})`)}}}var Hv={iso:"Isom\xE9trica",front:"Frente",side:"Lateral",top:"Planta",back:"Posterior",left:"Izquierda",deck:"Plataforma",custom:"Libre"},Jm={1:"iso",2:"front",3:"side",4:"top"},tt,Ue,Gt,as,We,nf,rf,os="revj",vn="revj",hu=1,Li=!matchMedia("(prefers-reduced-motion: reduce)").matches,al,or=Y("view-panel"),Gv=Y("config").parentElement,vu="model",yu=!0,uu=Number(Y("playback-rate").value),du="",pu=[["export","export-menu"],["views","view-menu"]],Vv=(i,e,t)=>Math.max(e,Math.min(i,t)),ul=ur.retractedHeight,je={state:"idle",time:0,stamp:""},xu=[],gn=null,mu=!0,ss=0;function Di(){let i=Math.round(Ue.travel*1e3),e=Me(Ue.deckHeight,2)+" m";du!==i+e&&(du=i+e,Y("travel").value=i,Y("travel").style.setProperty("--progress",i/10+"%"),Y("travel-height").textContent=e,Y("travel").setAttribute("aria-valuetext",e),Gt.current=Wm(tt,Ue),ru(tt,Gt,Gt.current),Y("call-mast-val").textContent=Gt.telescopic?Me(Ue.towerHeight,1)+" de "+Me(tt.mastHeight,1)+" m \xB7 "+Gt.stageCount+" etapas":Me(tt.mastHeight,1)+" m \xB7 "+Gt.moduleCount+" m\xF3dulos")}function cs(i){Li=i,Y("play").innerHTML=Ht(Li?"pause":"play",16),Y("play").title=Li?"Pausar simulaci\xF3n":"Reproducir simulaci\xF3n",Y("play").setAttribute("aria-label",Y("play").title),Y("play-state").textContent=Li?"En movimiento":"En pausa"}function Wv(i,e){if(!Ue||!yu)return!1;let t=je.state==="playing"&&!document.hidden;if(t){let r=Ue.sequence.stateAt(je.time).scaled?uu:1;je.time=Math.min(Ue.sequence.duration,je.time+i*r);let s=Ue.sequence.apply(je.time);_u(s.phase.id),s.done&&(je.state="done"),Di(),hs(s)}let n=t||Li&&!document.hidden;if(n&&!t){let r=Ue.metrics.travelMax-Ue.metrics.travelMin,s=Ue.travel+hu*i*uu*Gt.speedMMin/(60*r);(s>=1||s<=0)&&(hu=s>=1?-1:1),Ue.setTravel(Vv(s,0,1)),Di()}return e&&rf.update(We.orientation()),(n||e)&&(We.followPlatform(Ue.deckHeight+tt.guardHeight/2e3),lu(We,Ue,tt)),n}function sa(i,{fit:e=!1,id:t="custom",keepTravel:n=!0}={}){let r=Ln(i),s=em(r),a,o;try{n&&Ue&&s.setTravel(Ue.travel),a=Ou(r,s),s.sequence=ga(s,{tripSeconds:a.tripSeconds}),o=Al(r,s,a)}catch(p){throw s.dispose(),p}let l=Ue,c=r.mastMode==="telescopic",h=Math.max(s.metrics.mastBaseHeight+r.mastHeight,s.metrics.travelMax+r.guardHeight/1e3+(r.showPeople?.75:0)),d=c?[[-r.baseWidth/2e3,h,-r.baseDepth/2e3],[-r.baseWidth/2e3,h,r.baseDepth/2e3],[r.baseWidth/2e3,h,-r.baseDepth/2e3],[r.baseWidth/2e3,h,r.baseDepth/2e3]]:[];xu=d,cl="",je.state="idle",je.time=0,We.setModel(s.group,{fit:e||!l,envelope:d}),Ue=s,tt=r,Gt=a,as=o,os=t,Xt[t]&&(vn=t),l?.dispose(),iu(tt,os),Gm(tt,Gt),Y("mat-name").textContent=t==="revj"?"REV J":t==="custom"?"PERSONALIZADO":Xt[t].label.toLocaleUpperCase("es"),Y("call-mast-title").textContent=c?"M\xE1stil telesc\xF3pico":"M\xE1stil modular",du="",Y("call-deck-val").textContent=Me(tt.platformWidth)+" \xD7 "+Me(tt.platformDepth)+" mm",of(),Di(),nf?.update(Ue,tt);let u=Xt[vn];su(tt,Gt,{current:os===vn,label:u.label,heightM:u.params.mastHeight}),je.stamp="",hs(null),mu=!0,vu==="plans"&&Mu()}var sf=i=>Object.entries(Xt).find(([,e])=>Object.keys(i).every(t=>e.params[t]===i[t]))?.[0]||"custom";function ol(i,e=!1){let t=Number(i);if(!Number.isFinite(t)||t<ar||t>ts){e||(fn(`La altura de elevaci\xF3n debe estar entre ${ar} y ${ts} m.`),su(tt,Gt,{current:os===vn,label:Xt[vn].label,heightM:Xt[vn].params.mastHeight}));return}if(t!==tt.mastHeight)try{let n=_m(tt,t,ul);sa(n,{fit:!0,id:sf(n)})}catch(n){e||fn(n.message)}}var Qm=()=>{let i=Ue.access.stepOuter+Ue.access.side*2.2;return[[i,0,-.9],[i,0,.9],[i,1.8,-.9],[i,1.8,.9]]},cl="";function _u(i){let e=i==="raise"||i==="lower",t=Ue.group.uuid+(e?"riding":"ground");cl!==t&&(cl=t,We.setEnvelope(e?[...xu,...Qm()]:Qm()))}function hs(i){let e=Ue.sequence,t=je.state!=="idle",n={idle:"Reproducir secuencia",playing:"Pausar secuencia",done:"Repetir secuencia"}[je.state]||(je.time>0?"Continuar secuencia":"Reproducir secuencia"),r;if(!e.available)r=e.reason;else if(!t)r="Lista para reproducir";else if(je.state==="done")r="Secuencia completada \xB7 personas en el suelo";else{i||=e.stateAt(je.time);let o=i.phase.id==="raise"||i.phase.id==="lower";r=`${je.state==="paused"?"En pausa \xB7 ":""}Fase ${i.phaseIndex+1} de ${Mn.length} \xB7 ${i.phase.label}`+(o?` \xB7 piso a ${Me(Ue.deckHeight,2)} m`:"")}let s=t?je.state==="done"?Mn.length:(i||e.stateAt(je.time)).phaseIndex:-1,a=[je.state,n,r,s].join("|");a!==je.stamp&&(je.stamp=a,Y("sequence").dataset.available=String(e.available),Y("sequence").dataset.state=je.state,Y("sequence").dataset.phase=s>=0&&s<Mn.length?Mn[s].id:"",Y("seq-play").disabled=!e.available,Y("seq-play-text").textContent=n,Y("seq-play").setAttribute("aria-label",je.state==="playing"?"Pausar secuencia":n+": subir personas \u2192 elevar \u2192 bajar \u2192 descender personas"),Y("seq-reset").disabled=!t,Y("seq-status").textContent=r,[...Y("seq-phases").children].forEach((o,l)=>{o.dataset.state=l<s?"done":l===s?"current":"pending",l===s?o.setAttribute("aria-current","step"):o.removeAttribute("aria-current")}))}function af(){if(!Ue.sequence.available){fn(Ue.sequence.reason);return}if(je.state==="playing"){je.state="paused",hs();return}cs(!1),(je.state==="idle"||je.state==="done")&&(je.time=0),je.state="playing";let i=Ue.sequence.apply(je.time);_u(i.phase.id),hs(i),Di(),We.render()}function jv(){je.state!=="idle"&&(Ue.sequence.apply(0),fu(),Di(),lu(We,Ue,tt),We.render())}function fu(){je.state!=="idle"&&(je.state="idle",je.time=0,Ue.sequence.release(),cl="",We.setEnvelope(xu),hs(null),We.render())}var cu=()=>"H"+tt.mastHeight.toFixed(2)+"m";function Xv(){let i=vn==="revj"?"Rev J":Xt[vn].label;return{heightM:tt.mastHeight,date:new Date().toLocaleDateString("es-EC",{day:"2-digit",month:"2-digit",year:"numeric"}),revision:os===vn?i:i+" \xB7 variante",author:"Luis Viera",initials:"LV"}}function Mu(){(mu||!gn)&&(gn=Um(Ue,tt,Gt,Xv()),mu=!1,ss=Math.min(ss,gn.sheets.length-1),Di()),Y("plans-sheets").replaceChildren(...gn.sheets.map((e,t)=>{let n=document.createElement("button");return n.type="button",n.setAttribute("role","radio"),n.setAttribute("aria-checked",String(t===ss)),n.dataset.sheet=t,n.textContent=`${e.number} \xB7 ${e.title}`,n}));let i=gn.sheets[ss];Y("plans-sheet").innerHTML=eu(i,{standalone:!1}),Y("plans-sheet").dataset.height=tt.mastHeight,Y("plans-note").innerHTML=`Altura elegida <b style="color:inherit">${Me(tt.mastHeight,2)} m</b> (extendida del m\xE1stil) \xB7 l\xE1mina ${i.number} de ${i.count} \xB7 A3 apaisado \xB7 escala ${i.scaleLabel}. <b>Plano preliminar \u2014 no apto para fabricaci\xF3n sin revisi\xF3n de ingenier\xEDa.</b> Lo que el modelo no define se rotula \xABPENDIENTE\xBB.`}function qv(){Y("plans-sheets").onclick=i=>{let e=i.target.closest("[data-sheet]")?.dataset.sheet;e!==void 0&&(ss=Number(e),Mu())},Y("plans-svg").onclick=()=>{let i=gn.sheets[ss];sr(new Blob([eu(i)],{type:"image/svg+xml"}),`mastil-lab-lamina-${i.number}-${i.id}-${cu()}.svg`)},Y("plans-pdf").onclick=()=>{let i=Bm(gn.sheets,{title:`M\xE1stil Lab \u2014 Elevador de m\xE1stil \xB7 ${Me(tt.mastHeight,2)} m`,author:"Luis Viera"});sr(new Blob([i],{type:"application/pdf"}),`mastil-lab-planos-${cu()}.pdf`)},Y("plans-csv").onclick=()=>{sr(new Blob(["\uFEFF",Nm(gn.rows,gn.meta)],{type:"text/csv;charset=utf-8"}),`mastil-lab-despiece-${cu()}.csv`)}}function of(){Y("qa-status").dataset.passed=as.passed;let i=as.results.filter(e=>e.passed).length;Y("qa-line").textContent=i+"/"+as.results.length+" controles de integridad"}function $v(i,e,t=!1){if(String(tt[i])!==String(e))try{sa({...tt,[i]:e},{fit:["mastHeight","mastMode","stageCount","retractedHeight"].includes(i)}),i==="retractedHeight"&&(ul=tt.retractedHeight)}catch(n){t||(fn(n.message),iu(tt,os))}}function gu(i){Xt[i]&&(ul=Xt[i].params.retractedHeight,sa(Xt[i].params,{fit:!0,id:i,keepTravel:!1}),We.setView("iso"),hu=1)}function ls(){for(let[i,e]of pu)Y(e).hidden=!0,Y(i).setAttribute("aria-expanded","false")}function bu(){let i=or.matches(".expanded, :fullscreen"),e=i?or:Gv;Y("config").parentElement!==e&&e.prepend(Y("config")),document.querySelector(".site-nav").inert=i;let t=Y("fullscreen");t.title=i?"Salir de la vista ampliada":"Ampliar visor",t.setAttribute("aria-label",t.title),t.innerHTML=Ht(i?"minimize":"full",17)}function hl(i){or.classList.toggle("expanded",i),bu()}function ll(i,e){Y("config").hidden=!i;for(let t of[Y("open-config"),Y("view-config")])t.setAttribute("aria-expanded",String(i));if(i)al=e,Y("close-config").focus();else{let t=or.matches(".expanded, :fullscreen")?Y("view-config"):Y("open-config");(al?.checkVisibility()&&!al.closest("[inert]")?al:t).focus()}}var Ii=["model","bom","plans"];function ef(i){vu=i;let e=i==="model";yu=e;for(let t of Ii)Y("tab-"+t).setAttribute("aria-selected",String(t===i)),Y(t+"-content").hidden=t!==i;Y("views").disabled=!e,Y("toggle-simulation").hidden=!e,Y("simulation-controls").hidden=!e||Y("toggle-simulation").getAttribute("aria-expanded")!=="true",ls(),e&&We.render(),i==="plans"&&Mu()}function Yv(){Hm($v),Y("preset").addEventListener("change",i=>gu(i.target.value)),Y("reset").onclick=()=>{gu(vn),fn("Preset restablecido.")},Y("guide").onclick=qm,Y("details").onclick=()=>jm(Gt,tt),Y("qa-status").onclick=()=>Xm(window.runQA()),Y("close-dialog").onclick=()=>Y("dialog").close(),Y("dialog").onclick=i=>{if(i.target!==Y("dialog"))return;let e=Y("dialog").getBoundingClientRect();i.clientX>=e.left&&i.clientX<=e.right&&i.clientY>=e.top&&i.clientY<=e.bottom||Y("dialog").close()};for(let i of[Y("open-config"),Y("view-config")])i.onclick=()=>ll(Y("config").hidden,i);Y("edit-criteria").onclick=i=>{ll(!0,i.currentTarget);let e=Y("param-minCableFS");e.closest("details").open=!0,e.focus()},Y("close-config").onclick=()=>ll(!1);for(let i of document.querySelectorAll(".control-strip button")){let e=Y(i.getAttribute("aria-controls"));i.onclick=()=>{e.hidden=!e.hidden,i.setAttribute("aria-expanded",String(!e.hidden))}}}function Kv(){for(let i of Ii)Y("tab-"+i).onclick=()=>ef(i),Y("tab-"+i).onkeydown=e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();let t=Ii.indexOf(vu),n=e.key==="Home"?0:e.key==="End"?Ii.length-1:(t+(e.key==="ArrowRight"?1:Ii.length-1))%Ii.length;ef(Ii[n]),Y("tab-"+Ii[n]).focus()};for(let[i,e]of pu)Y(i).onclick=()=>{let t=Y(e).hidden;ls(),Y(e).hidden=!t,Y(i).setAttribute("aria-expanded",String(t))};document.addEventListener("click",i=>{i.target.closest(".menu-wrap")||ls()}),document.addEventListener("keydown",i=>{document.querySelector("dialog[open]")||i.key==="Escape"&&(!Y("config").hidden&&Y("config").contains(i.target)?ll(!1):pu.some(([,e])=>!Y(e).hidden)?ls():We.selected?We.clearSelection():or.classList.contains("expanded")&&hl(!1))})}function Zv(){Y("view-menu").onclick=e=>{let t=e.target.closest("[data-view]")?.dataset.view;t&&(We.setView(t),ls(),Y("views").focus())},document.addEventListener("fullscreenchange",bu),Y("fullscreen").onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}if(or.classList.contains("expanded")){hl(!1);return}try{await or.requestFullscreen()}catch{hl(!0)}},document.querySelector(".canvas-tools").onclick=e=>{let t=e.target.closest("[data-tool]");if(!t)return;let n=t.dataset.tool;if(n==="plus"||n==="minus")We.zoomBy(n==="plus"?1.35:1/1.35);else if(n==="fit")We.fit();else if(n==="projection")We.setProjection(We.projection==="persp"?"ortho":"persp");else if(n==="section")rs(!We.section.enabled);else if(n==="help")au();else{let r=t.getAttribute("aria-pressed")!=="true";t.setAttribute("aria-pressed",String(r)),n==="grid"&&We.setGridVisible(r),n==="tag"&&(Y("annotations").hidden=!r,We.render())}},Y("pick-close").onclick=()=>We.clearSelection(),Y("section-panel").onclick=e=>{let t=e.target.closest("[data-axis]")?.dataset.axis;t&&rs(!0,{axis:t})},Y("section-position").oninput=e=>rs(!0,{position:Number(e.target.value)/100}),Y("section-flip").onclick=()=>rs(!0,{flip:!We.section.flip}),Y("section-close").onclick=()=>{rs(!1),document.querySelector('[data-tool="section"]').focus({preventScroll:!0})},Y("section-position").style.setProperty("--progress","50%"),document.addEventListener("keydown",ey),Y("play").onclick=()=>{fu(),cs(!Li)},Y("seq-phases").innerHTML=Mn.map(({id:e,short:t},n)=>`<li data-phase="${e}" data-state="pending"><b>${n+1}</b>${t}</li>`).join(""),Y("seq-play").onclick=af,Y("seq-reset").onclick=jv;let i=null;Y("height-range").oninput=e=>{Y("height-number").value=e.target.value,e.target.style.setProperty("--progress",(e.target.value-ar)/(ts-ar)*100+"%"),i===null&&requestAnimationFrame(()=>{let t=i;i=null,ol(t)}),i=e.target.value},Y("height-number").oninput=e=>{e.target.value!==""&&e.target.validity.valid&&ol(e.target.value,!0)},Y("height-number").onchange=e=>ol(e.target.value),document.querySelector(".height-quick").onclick=e=>{let t=e.target.closest("[data-height]")?.dataset.height;t&&ol(t)},Y("height-restore").onclick=()=>{gu(vn),fn("Dise\xF1o base restaurado: "+Xt[vn].label+".")},Y("playback-rate").onchange=e=>{uu=Number(e.target.value)},Y("touch-orbit").onclick=e=>{let t=e.currentTarget,n=t.getAttribute("aria-pressed")==="false";t.setAttribute("aria-pressed",String(n)),t.querySelector("span:last-child").textContent=n?"Terminar giro":"Girar modelo",We.setTouchOrbit(n)},Y("travel").oninput=e=>{fu(),cs(!1),Ue.setTravel(Number(e.target.value)/1e3),Di(),We.render()}}function rs(i,e={}){We.setSection({...e,enabled:i});let t=We.section;Y("section-panel").hidden=!t.enabled,document.querySelector('[data-tool="section"]').setAttribute("aria-pressed",String(t.enabled));for(let r of Y("section-panel").querySelectorAll("[data-axis]"))r.setAttribute("aria-checked",String(r.dataset.axis===t.axis));Y("section-flip").setAttribute("aria-pressed",String(t.flip));let n=Math.round(t.position*100);Y("section-position").value=n,Y("section-position").style.setProperty("--progress",n+"%")}function Jv(i){let e=document.querySelector('[data-tool="projection"]'),t=i==="persp";e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",t?"C\xE1mara en perspectiva activa. Cambiar a ortogr\xE1fica":"C\xE1mara ortogr\xE1fica activa. Cambiar a perspectiva")}var tf={perfil:"Perfil tubular",chapa:"Chapa o pletina",redondo:"Redondo macizo",equipo:"Equipo comercial",cable:"Cable de acero",figura:"Referencia de escala",detalle:"Detalle del modelo"};function Qv(i){if(Y("pick-card").hidden=!i,!i)return;let e=i.kind==="cable",t=e&&i.name.startsWith("Cable de cascada"),n=e?t?/^Cable de cascada/:/^Cable de izaje/:i.bomMatch,r=Gt.bom.find(l=>n?n.test(l.name):l.name===i.name),s=[["Tipo",tf[i.kind]||tf.detalle]],a=e?`\xD8 ${Me(tt.cableDiameter)} mm nominal`:i.profile;if(a&&s.push([i.kind==="equipo"||e?"Dimensi\xF3n":"Perfil",a]),i.lengthM&&s.push(["Longitud",Me(i.lengthM*1e3)+" mm"]),i.massKg&&s.push(["Masa",Me(i.massKg,2)+" kg"]),s.push(["Acabado",i.materialName]),r){let l=[r.quantity+" ud."];r.lengthM&&l.push(Me(r.lengthM,2)+" m"),r.massKg&&l.push(Me(r.massKg,1)+" kg"),s.push(["En materiales",l.join(" \xB7 ")])}Y("pick-group").textContent=i.assembly,Y("pick-name").textContent=e&&!t?i.name.replace("Cable","Cable de izaje"):i.name||"Pieza de detalle",Y("pick-data").replaceChildren(...s.flatMap(([l,c])=>{let h=document.createElement("dt"),d=document.createElement("dd");return h.textContent=l,d.textContent=c,d.dataset.key=l,[h,d]}));let o=i.note||(r?"":"Sin partida propia en la lista de materiales.");Y("pick-note").hidden=!o,Y("pick-note").textContent=o}function ey(i){if(i.defaultPrevented||i.ctrlKey||i.metaKey||i.altKey||!yu||document.querySelector("dialog[open]")||Y("config").contains(i.target))return;let e=i.target;if(e.closest?.('input, select, textarea, [contenteditable="true"]'))return;let t=!!e.closest?.('button, summary, a, [role="tab"]'),n=i.key.length===1?i.key.toLowerCase():i.key,r=Math.PI/12,s={ArrowLeft:[-r,0],ArrowRight:[r,0],ArrowUp:[0,-r],ArrowDown:[0,r]};if(n==="f")We.fit();else if(Jm[n])We.setView(Jm[n]);else if(n==="o")We.setProjection("ortho");else if(n==="p")We.setProjection("persp");else if(n==="s")rs(!We.section.enabled);else if(n==="+"||n==="=")We.zoomBy(1.35);else if(n==="-")We.zoomBy(1/1.35);else if(n==="?"||n==="h")au();else if(n===" "&&!t)je.state==="playing"||je.state==="paused"?af():cs(!Li);else if(s[n]&&e===We.canvas)We.rotateBy(...s[n]);else return;i.preventDefault()}function ty(){Y("import").onclick=()=>Y("import-file").click(),Y("import-file").onchange=async i=>{let e=i.target.files[0];if(e){try{let t=Ln(await vm(e));ul=t.retractedHeight,sa(t,{fit:!0,id:sf(t)}),fn("Par\xE1metros importados.")}catch(t){fn(t.message)}i.target.value=""}},Y("export-menu").onclick=async i=>{let e=i.target.closest("[data-export]")?.dataset.export;if(e){ls();try{e==="json"&&gm(tt),e==="csv"&&ym(Gt.bom),e==="glb"&&(fn("Preparando el modelo GLB\u2026"),await xm(Ue.group),fn("Modelo GLB exportado."))}catch(t){fn("Error al exportar. "+t.message)}}}}zm();try{We=om(Y("canvas-host"),{onFrame:Wv,onViewChange:i=>{Y("view-name").textContent=Hv[i]},onSelect:Qv,onProjection:Jv}),rf=Zm(Y("view-cube"),i=>We.setView(i)),window.mastilViewer=We,window.mastilLab={sequence:()=>({state:je.state,time:je.time,duration:Ue.sequence.duration??0,available:Ue.sequence.available,travel:Ue.travel,deckHeight:Ue.deckHeight,gate:Ue.gateOpen,peopleVisible:Ue.peopleVisible,phase:je.state==="idle"?null:Ue.sequence.stateAt(je.time).phase.id,phases:Ue.sequence.phases?.map(({id:i,start:e,end:t})=>({id:i,start:e,end:t}))??[],segments:Ue.sequence.segments?.map(({kind:i,start:e,end:t})=>({kind:i,start:e,end:t}))??[],people:Ue.people.map(i=>({...i.pose,footY:i.footY()}))}),seekSequence(i){if(!Ue.sequence.available)return!1;je.state="paused",je.time=Math.max(0,Math.min(Ue.sequence.duration,i)),cs(!1);let e=Ue.sequence.apply(je.time);return _u(e.phase.id),hs(e),Di(),We.render(),!0},params:()=>({...tt}),plans:()=>gn&&{sheets:gn.sheets.map(({id:i,title:e,number:t,scaleLabel:n})=>({id:i,title:e,number:t,scaleLabel:n})),rows:gn.rows.length}},nf=$m(We,document.querySelector(".stage")),Yv(),Kv(),Zv(),ty(),qv(),sa(ur,{id:"revj",fit:!0}),cs(Li),window.runQA=()=>(as=Al(tt,Ue,Gt),of(),We.render(),as),bu()}catch(i){hl(!1),Y("startup").hidden=!1,Y("startup").textContent="No se pudo iniciar el visor 3D. Comprueba que WebGL 2 est\xE9 disponible. "+i.message,console.error(i)}})();
