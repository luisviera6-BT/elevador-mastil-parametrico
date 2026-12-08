/* Generado con npm run build:file para file://. Fuentes editables en src/. */
(()=>{var Op=Object.defineProperty;var Lo=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Bp=(i,e)=>{for(var t in e)Op(i,t,{get:e[t],enumerable:!0})};function Li(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Rt[255&i]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]+"-"+Rt[255&e]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[63&t|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[255&n]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function pl(i,e){return(i%e+e)%e}function Vr(i,e,t){return(1-t)*i+t*e}function Qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}function hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){let i=Yr("canvas");return i.style.display="block",i}function ar(i){i in Ch||(Ch[i]=!0,console.warn(i))}function qu(i,e,t){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}function Kp(){let i={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===et&&(r.r=Dn(r.r),r.g=Dn(r.g),r.b=Dn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===et&&(r.r=tr(r.r),r.g=tr(r.g),r.b=tr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Xr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Si]:{primaries:e,whitePoint:n,transfer:Xr,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:et,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}function Dn(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function tr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}function Bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?or.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ko(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){yi.fromArray(i,s);let o=r.x*Math.abs(yi.x)+r.y*Math.abs(yi.y)+r.z*Math.abs(yi.z),c=e.dot(yi),l=t.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function Qo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}function om(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,r[c]=24,r[256|c]=24):(n[c]=31744,n[256|c]=64512,r[c]=13,r[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Js(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,qs),i.getVertexPosition(c,Ys),i.getVertexPosition(l,$s);let h=(function(u,p,d,f,v,m,g,x){let y;if(y=p.side===1?f.intersectTriangle(g,m,v,!0,x):f.intersectTriangle(v,m,g,p.side===0,x),y===null)return null;Zs.copy(x),Zs.applyMatrix4(u.matrixWorld);let _=d.ray.origin.distanceTo(Zs);return _<d.near||_>d.far?null:{distance:_,point:Zs.clone(),object:u}})(i,e,t,n,qs,Ys,$s,Gh);if(h){let u=new w;Ln.getBarycoord(Gh,qs,Ys,$s,u),r&&(h.uv=Ln.getInterpolatedAttribute(r,o,c,l,u,new de)),s&&(h.uv1=Ln.getInterpolatedAttribute(s,o,c,l,u,new de)),a&&(h.normal=Ln.getInterpolatedAttribute(a,o,c,l,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new w,materialIndex:0};Ln.getNormal(qs,Ys,$s,p.normal),h.face=p,h.barycoord=u}return h}function Di(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Nt(i){let e={};for(let t=0;t<i.length;t++){let n=Di(i[t]);for(let r in n)e[r]=n[r]}return e}function uc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}function dc(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let p=(a-s)/l-(o-s)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;p*=h,d*=h,r(a,o,p,d)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}function jh(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function Wr(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function jr(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}function mm(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Xh(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(h,u,p,d){let f=[];for(let v=0,m=u.length;v<m;v++){let g=Xh(h,u[v]*d,v<m-1?u[v+1]*d:h.length,d,!1);g===g.next&&(g.steiner=!0),f.push(bm(g))}f.sort(xm);for(let v=0;v<f.length;v++)p=_m(f[v],p);return p})(i,e,s,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let p=t;p<r;p+=t){let d=i[p],f=i[p+1];d<o&&(o=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return hs(s,a,t,o,c,l,0),a}function Xh(i,e,t,n,r){let s;if(r===(function(a,o,c,l){let h=0;for(let u=o,p=c-l;u<c;u+=l)h+=(a[p]-a[u])*(a[u+1]+a[p+1]),p=u;return h})(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=qh(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=qh(a/n|0,i[a],i[a+1],s);return s&&dr(s,s.next)&&(ds(s),s=s.next),s}function Ei(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!dr(n,n.next)&&ct(n.prev,n,n.next)!==0)n=n.next;else{if(ds(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function hs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(c,l,h,u){let p=c;do p.z===0&&(p.z=fl(p.x,p.y,l,h,u)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==c);p.prevZ.nextZ=null,p.prevZ=null,(function(d){let f,v=1;do{let m,g=d;d=null;let x=null;for(f=0;g;){f++;let y=g,_=0;for(let T=0;T<v&&(_++,y=y.nextZ,y);T++);let b=v;for(;_>0||b>0&&y;)_!==0&&(b===0||!y||g.z<=y.z)?(m=g,g=g.nextZ,_--):(m=y,y=y.nextZ,b--),x?x.nextZ=m:d=m,m.prevZ=x,x=m;g=y}x.nextZ=null,v*=2}while(f>1)})(p)})(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?gm(i,n,r,s):fm(i))e.push(c.i,i.i,l.i),ds(i),i=l.next,o=l.next;else if((i=l)===o){a?a===1?hs(i=vm(Ei(i),e),e,t,n,r,s,2):a===2&&ym(i,e,t,n,r,s):hs(Ei(i),e,t,n,r,s,1);break}}}function fm(i){let e=i.prev,t=i,n=i.next;if(ct(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(r,s,a),u=Math.min(o,c,l),p=Math.max(r,s,a),d=Math.max(o,c,l),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=p&&f.y>=u&&f.y<=d&&Gr(r,o,s,c,a,l,f.x,f.y)&&ct(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function gm(i,e,t,n){let r=i.prev,s=i,a=i.next;if(ct(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,u=s.y,p=a.y,d=Math.min(o,c,l),f=Math.min(h,u,p),v=Math.max(o,c,l),m=Math.max(h,u,p),g=fl(d,f,e,t,n),x=fl(v,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&Gr(o,h,c,u,l,p,y.x,y.y)&&ct(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=v&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Gr(o,h,c,u,l,p,_.x,_.y)&&ct(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=v&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&Gr(o,h,c,u,l,p,y.x,y.y)&&ct(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Gr(o,h,c,u,l,p,_.x,_.y)&&ct(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function vm(i,e){let t=i;do{let n=t.prev,r=t.next.next;!dr(n,r)&&Zu(n,t,t.next,r)&&us(n,r)&&us(r,n)&&(e.push(n.i,t.i,r.i),ds(t),ds(t.next),t=i=r),t=t.next}while(t!==i);return Ei(t)}function ym(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sm(a,o)){let c=Ju(a,o);return a=Ei(a,a.next),c=Ei(c,c.next),hs(a,e,t,n,r,s,0),void hs(c,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function xm(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function _m(i,e){let t=(function(r,s){let a=s,o=r.x,c=r.y,l,h=-1/0;if(dr(r,a))return a;do{if(dr(r,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let v=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(v<=o&&v>h&&(h=v,l=a.x<a.next.x?a:a.next,v===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,p=l.x,d=l.y,f=1/0;a=l;do{if(o>=a.x&&a.x>=p&&o!==a.x&&Ku(c<d?o:h,c,p,d,c<d?h:o,c,a.x,a.y)){let v=Math.abs(c-a.y)/(o-a.x);us(a,r)&&(v<f||v===f&&(a.x>l.x||a.x===l.x&&Mm(l,a)))&&(l=a,f=v)}a=a.next}while(a!==u);return l})(i,e);if(!t)return e;let n=Ju(t,i);return Ei(n,n.next),Ei(t,t.next)}function Mm(i,e){return ct(i.prev,i,e.prev)<0&&ct(e.next,i,i.next)<0}function fl(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function bm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ku(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Gr(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Ku(i,e,t,n,r,s,a,o)}function Sm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&Zu(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(us(i,e)&&us(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(ct(i.prev,i,e.prev)||ct(i,e.prev,e))||dr(i,e)&&ct(i.prev,i,i.next)>0&&ct(e.prev,e,e.next)>0)}function ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function dr(i,e){return i.x===e.x&&i.y===e.y}function Zu(i,e,t,n){let r=sa(ct(i,e,t)),s=sa(ct(i,e,n)),a=sa(ct(t,n,i)),o=sa(ct(t,n,e));return r!==s&&a!==o||!(r!==0||!ra(i,t,e))||!(s!==0||!ra(i,n,e))||!(a!==0||!ra(t,i,n))||!(o!==0||!ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sa(i){return i>0?1:i<0?-1:0}function us(i,e){return ct(i.prev,i,i.next)<0?ct(i,e,i.next)>=0&&ct(i,i.prev,e)>=0:ct(i,e,i.prev)<0||ct(i,i.next,e)<0}function Ju(i,e){let t=gl(i.i,i.x,i.y),n=gl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function qh(i,e,t,n){let r=gl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $h(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Kh(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}function aa(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function Em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eu(i,e){return i.distance-e.distance}function _l(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)_l(s[a],e,t,!0)}}function mc(i,e,t,n){let r=(function(s){switch(s){case bn:case Al:return{byteLength:1,components:1};case Mr:case Rl:case br:return{byteLength:2,components:1};case io:case ro:return{byteLength:2,components:4};case Pi:case no:case Sn:return{byteLength:4,components:1};case Cl:case Il:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return i*e;case Pl:case so:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case qt:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}var tu,Ml,nu,bl,Xa,Mn,gr,Xt,rn,ci,vs,Sl,Tl,El,iu,vr,ru,su,au,ou,lu,cu,hu,uu,du,pu,mu,fu,gu,vu,yu,xu,_u,Mu,bu,qa,Ya,$a,ys,Ka,Za,Ja,Qa,Su,Tu,Eu,Hn,wu,Au,Ru,Cu,Iu,Pu,Lu,wl,yr,Ci,xr,eo,xs,nr,ni,ir,en,to,Ii,tn,_r,Gn,bn,Al,Rl,Mr,no,Pi,Sn,br,io,ro,Sr,Cl,Il,Du,Nu,qt,_s,Ms,Pl,so,Uu,Ll,Dl,ao,oo,lo,co,Nl,Ul,Fl,Ol,Bl,zl,kl,Hl,Gl,Vl,Wl,jl,Xl,ql,Yl,$l,Kl,Zl,Jl,Ql,ec,tc,nc,ic,rc,sc,ac,oc,bi,rr,oa,cl,hl,ul,Fu,Ou,Bu,Vn,yt,Si,Xr,et,Mi,zu,ku,Hu,lc,Gu,Vu,Wu,ju,dl,ho,cc,Nn,qr,Un,Rt,Ah,er,sr,_t,de,xt,w,Fo,Rh,Oe,Oo,Ch,Ih,Ph,Ze,Gi,or,Zp,ii,Jp,zo,Pt,st,la,nn,$r,ca,Dt,An,cn,Os,Vi,Wi,ji,Yn,$n,vi,Br,Bs,zs,yi,Qp,zr,Ho,dn,Rn,Go,ks,Kn,Vo,Hs,Wo,ri,Le,Xi,hn,em,tm,Zn,Gs,kt,Lh,Dh,pn,lr,nm,Nh,qi,Cn,Vs,kr,im,rm,Uh,Fh,Oh,Bh,sm,Yi,jo,Lt,un,In,Xo,Pn,$i,Ki,zh,qo,Yo,$o,Ko,Zo,Jo,Ln,Yu,Jn,Ws,Ue,Ct,am,Fn,si,d0,vt,js,lm,dt,Kr,Zr,Ce,cm,Jt,el,Zi,Ht,Hr,wt,tt,kh,xi,Xs,Hh,qs,Ys,$s,tl,Ks,Gh,Zs,pt,On,$u,Wt,cr,Qn,Vh,Wh,It,Ji,ha,Jr,ua,Gt,hm,hr,ai,p0,m0,f0,g0,v0,y0,x0,_0,M0,b0,S0,T0,E0,w0,A0,R0,C0,I0,P0,L0,D0,N0,U0,F0,Qr,O0,B0,z0,k0,H0,G0,V0,W0,nl,um,dm,Qt,_i,pm,Qs,oi,yn,xn,da,ml,j0,X0,q0,Y0,$0,K0,Z0,J0,Q0,ev,tv,nv,iv,rv,sv,av,ov,lv,cv,hv,uv,dv,pv,mv,Ti,es,ts,ns,pa,ma,Bn,fa,li,ga,ea,ta,il,na,va,jt,ur,ya,ia,rl,sl,al,xa,is,_a,rs,Ma,ss,as,os,ba,Sa,ls,cs,vl,_n,Ta,Tm,Ea,pr,wa,zn,Aa,Ra,mr,Ca,Ia,Pa,La,Da,fv,ps,wi,Na,Ua,Ai,Fa,Oa,Ba,Vt,ei,za,ka,Ha,ms,ti,Ga,Va,Qu,Wa,fs,gs,ol,Zh,Jh,yl,gv,vv,yv,kn,xl,fr,xv,_v,Mv,ja,bv,Sv,Tv,Ev,wv,Av,Rv,Cv,Iv,pc,wm,ll,Am,Rm,Cm,Qe,Pv,Qh,Ri,Lv,Dv,Nv,Uv,Fv,Ov,Bv,zv,kv,Hv,Gv,Vv,Wv,jv,Xv,qv,Yv,$v,Kv,Zv,Jv,Qv,fc=Lo(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */tu=0,Ml=1,nu=2,bl=1,Xa=2,Mn=3,gr=0,Xt=1,rn=2,ci=0,vs=1,Sl=2,Tl=3,El=4,iu=5,vr=100,ru=101,su=102,au=103,ou=104,lu=200,cu=201,hu=202,uu=203,du=204,pu=205,mu=206,fu=207,gu=208,vu=209,yu=210,xu=211,_u=212,Mu=213,bu=214,qa=0,Ya=1,$a=2,ys=3,Ka=4,Za=5,Ja=6,Qa=7,Su=0,Tu=1,Eu=2,Hn=0,wu=1,Au=2,Ru=3,Cu=4,Iu=5,Pu=6,Lu=7,wl=300,yr=301,Ci=302,xr=303,eo=304,xs=306,nr=1e3,ni=1001,ir=1002,en=1003,to=1004,Ii=1005,tn=1006,_r=1007,Gn=1008,bn=1009,Al=1010,Rl=1011,Mr=1012,no=1013,Pi=1014,Sn=1015,br=1016,io=1017,ro=1018,Sr=1020,Cl=35902,Il=35899,Du=1021,Nu=1022,qt=1023,_s=1026,Ms=1027,Pl=1028,so=1029,Uu=1030,Ll=1031,Dl=1033,ao=33776,oo=33777,lo=33778,co=33779,Nl=35840,Ul=35841,Fl=35842,Ol=35843,Bl=36196,zl=37492,kl=37496,Hl=37808,Gl=37809,Vl=37810,Wl=37811,jl=37812,Xl=37813,ql=37814,Yl=37815,$l=37816,Kl=37817,Zl=37818,Jl=37819,Ql=37820,ec=37821,tc=36492,nc=36494,ic=36495,rc=36283,sc=36284,ac=36285,oc=36286,bi=2300,rr=2301,oa=2302,cl=2400,hl=2401,ul=2402,Fu=3201,Ou=0,Bu=1,Vn="",yt="srgb",Si="srgb-linear",Xr="linear",et="srgb",Mi=7680,zu=512,ku=513,Hu=514,lc=515,Gu=516,Vu=517,Wu=518,ju=519,dl=35044,ho=35048,cc="300 es",Nn=2e3,qr=2001,Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ah=1234567,er=Math.PI/180,sr=180/Math.PI;_t={DEG2RAD:er,RAD2DEG:sr,generateUUID:Li,clamp:We,euclideanModulo:pl,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:Vr,damp:function(i,e,t,n){return Vr(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(pl(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Ah=i);let e=Ah+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*er},radToDeg:function(i){return i*sr},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),p=a((e-n)/2),d=s((n-e)/2),f=a((n-e)/2);switch(r){case"XYX":i.set(o*h,c*u,c*p,o*l);break;case"YZY":i.set(c*p,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*p,o*h,o*l);break;case"XZX":i.set(o*h,c*f,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*f,o*l);break;case"ZYZ":i.set(c*f,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Ft,denormalize:Qi},de=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],p=s[a+0],d=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=p,e[t+1]=d,e[t+2]=f,void(e[t+3]=v);if(u!==v||c!==p||l!==d||h!==f){let m=1-o,g=c*p+l*d+h*f+u*v,x=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let b=Math.sqrt(y),T=Math.atan2(b,g*x);m=Math.sin(m*T)/b,o=Math.sin(o*T)/b}let _=o*x;if(c=c*m+p*_,l=l*m+d*_,h=h*m+f*_,u=u*m+v*_,m===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[a],p=s[a+1],d=s[a+2],f=s[a+3];return e[t]=o*f+h*u+c*d-l*p,e[t+1]=c*f+h*p+l*u-o*d,e[t+2]=l*f+h*d+o*p-c*u,e[t+3]=h*f-o*u-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),u=o(s/2),p=c(n/2),d=c(r/2),f=c(s/2);switch(a){case"XYZ":this._x=p*h*u+l*d*f,this._y=l*d*u-p*h*f,this._z=l*h*f+p*d*u,this._w=l*h*u-p*d*f;break;case"YXZ":this._x=p*h*u+l*d*f,this._y=l*d*u-p*h*f,this._z=l*h*f-p*d*u,this._w=l*h*u+p*d*f;break;case"ZXY":this._x=p*h*u-l*d*f,this._y=l*d*u+p*h*f,this._z=l*h*f+p*d*u,this._w=l*h*u-p*d*f;break;case"ZYX":this._x=p*h*u-l*d*f,this._y=l*d*u+p*h*f,this._z=l*h*f-p*d*u,this._w=l*h*u+p*d*f;break;case"YZX":this._x=p*h*u+l*d*f,this._y=l*d*u+p*h*f,this._z=l*h*f-p*d*u,this._w=l*h*u-p*d*f;break;case"XZY":this._x=p*h*u-l*d*f,this._y=l*d*u-p*h*f,this._z=l*h*f+p*d*u,this._w=l*h*u+p*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fo.copy(this).projectOnVector(e),this.sub(Fo)}reflect(e){return this.sub(Fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fo=new w,Rh=new xt,Oe=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],d=n[5],f=n[8],v=r[0],m=r[3],g=r[6],x=r[1],y=r[4],_=r[7],b=r[2],T=r[5],C=r[8];return s[0]=a*v+o*x+c*b,s[3]=a*m+o*y+c*T,s[6]=a*g+o*_+c*C,s[1]=l*v+h*x+u*b,s[4]=l*m+h*y+u*T,s[7]=l*g+h*_+u*C,s[2]=p*v+d*x+f*b,s[5]=p*m+d*y+f*T,s[8]=p*g+d*_+f*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,p=o*c-h*s,d=l*s-a*c,f=t*u+n*p+r*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=u*v,e[1]=(r*l-h*n)*v,e[2]=(o*n-r*a)*v,e[3]=p*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Oo.makeScale(e,t)),this}rotate(e){return this.premultiply(Oo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oo=new Oe;Ch={};Ih=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ze=Kp();or=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gi===void 0&&(Gi=Yr("canvas")),Gi.width=e.width,Gi.height=e.height;let r=Gi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Dn(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Dn(t[n]/255)):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zp=0,ii=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Bo(r[a].image)):s.push(Bo(r[a]))}else s=Bo(r);n.url=s}return t||(e.images[this.uuid]=n),n}};Jp=0,zo=new w,Pt=class i extends Un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,c=1009,l=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Li(),this.name="",this.source=new ii(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zo).x}get height(){return this.source.getSize(zo).y}get depth(){return this.source.getSize(zo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null,Pt.DEFAULT_MAPPING=wl,Pt.DEFAULT_ANISOTROPY=1;st=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],d=c[5],f=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,b=(g+1)/2,T=(h+p)/4,C=(u+v)/4,U=(f+m)/4;return y>_&&y>b?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=T/n,s=C/n):_>b?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=U/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=C/s,r=U/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-v)/x,this.z=(p-h)/x,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},la=class extends Un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Pt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ii(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends la{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$r=class extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ca=class extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cn):cn.fromBufferAttribute(s,a),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Os.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(e.matrixWorld),this.union(Os)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),Bs.subVectors(this.max,Br),Vi.subVectors(e.a,Br),Wi.subVectors(e.b,Br),ji.subVectors(e.c,Br),Yn.subVectors(Wi,Vi),$n.subVectors(ji,Wi),vi.subVectors(Vi,ji);let t=[0,-Yn.z,Yn.y,0,-$n.z,$n.y,0,-vi.z,vi.y,Yn.z,0,-Yn.x,$n.z,0,-$n.x,vi.z,0,-vi.x,-Yn.y,Yn.x,0,-$n.y,$n.x,0,-vi.y,vi.x,0];return!!ko(t,Vi,Wi,ji,Bs)&&(t=[1,0,0,0,1,0,0,0,1],!!ko(t,Vi,Wi,ji,Bs)&&(zs.crossVectors(Yn,$n),t=[zs.x,zs.y,zs.z],ko(t,Vi,Wi,ji,Bs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(cn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},An=[new w,new w,new w,new w,new w,new w,new w,new w],cn=new w,Os=new Dt,Vi=new w,Wi=new w,ji=new w,Yn=new w,$n=new w,vi=new w,Br=new w,Bs=new w,zs=new w,yi=new w;Qp=new Dt,zr=new w,Ho=new w,dn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(zr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Ho)),this.expandByPoint(zr.copy(e.center).sub(Ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rn=new w,Go=new w,ks=new w,Kn=new w,Vo=new w,Hs=new w,Wo=new w,ri=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Go.copy(e).add(t).multiplyScalar(.5),ks.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Go);let s=.5*e.distanceTo(t),a=-this.direction.dot(ks),o=Kn.dot(this.direction),c=-Kn.dot(ks),l=Kn.lengthSq(),h=Math.abs(1-a*a),u,p,d,f;if(h>0)if(u=a*c-o,p=a*o-c,f=s*h,u>=0)if(p>=-f)if(p<=f){let v=1/h;u*=v,p*=v,d=u*(u+a*p+2*o)+p*(a*u+p+2*c)+l}else p=s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;else p=-s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;else p<=-f?(u=Math.max(0,-(-a*s+o)),p=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+p*(p+2*c)+l):p<=f?(u=0,p=Math.min(Math.max(-s,-c),s),d=p*(p+2*c)+l):(u=Math.max(0,-(a*s+o)),p=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+p*(p+2*c)+l);else p=a>0?-s:s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Go).addScaledVector(ks,p),d}intersectSphere(e,t){Rn.subVectors(e.center,this.origin);let n=Rn.dot(this.direction),r=Rn.dot(Rn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||o>r?null:((o>n||n!=n)&&(n=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,n,r,s){Vo.subVectors(t,e),Hs.subVectors(n,e),Wo.crossVectors(Vo,Hs);let a,o=this.direction.dot(Wo);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Kn.subVectors(this.origin,e);let c=a*this.direction.dot(Hs.crossVectors(Kn,Hs));if(c<0)return null;let l=a*this.direction.dot(Vo.cross(Kn));if(l<0||c+l>o)return null;let h=-a*Kn.dot(Wo);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class i{constructor(e,t,n,r,s,a,o,c,l,h,u,p,d,f,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,u,p,d,f,v,m)}set(e,t,n,r,s,a,o,c,l,h,u,p,d,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=p,g[3]=d,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Xi.setFromMatrixColumn(e,0).length(),s=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=a*h,d=a*u,f=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+f*l,t[5]=p-v*l,t[9]=-o*c,t[2]=v-p*l,t[6]=f+d*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*h,d=c*u,f=l*h,v=l*u;t[0]=p+v*o,t[4]=f*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-f,t[6]=v+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*h,d=c*u,f=l*h,v=l*u;t[0]=p-v*o,t[4]=-a*u,t[8]=f+d*o,t[1]=d+f*o,t[5]=a*h,t[9]=v-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*h,d=a*u,f=o*h,v=o*u;t[0]=c*h,t[4]=f*l-d,t[8]=p*l+v,t[1]=c*u,t[5]=v*l+p,t[9]=d*l-f,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,d=a*l,f=o*c,v=o*l;t[0]=c*h,t[4]=v-p*u,t[8]=f*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+f,t[10]=p-v*u}else if(e.order==="XZY"){let p=a*c,d=a*l,f=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+v,t[5]=a*h,t[9]=d*u-f,t[2]=f*u-d,t[6]=o*h,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(em,e,tm)}lookAt(e,t,n){let r=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Zn.crossVectors(n,kt),Zn.lengthSq()===0&&(Math.abs(n.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Zn.crossVectors(n,kt)),Zn.normalize(),Gs.crossVectors(kt,Zn),r[0]=Zn.x,r[4]=Gs.x,r[8]=kt.x,r[1]=Zn.y,r[5]=Gs.y,r[9]=kt.y,r[2]=Zn.z,r[6]=Gs.z,r[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],d=n[13],f=n[2],v=n[6],m=n[10],g=n[14],x=n[3],y=n[7],_=n[11],b=n[15],T=r[0],C=r[4],U=r[8],L=r[12],B=r[1],V=r[5],D=r[9],Y=r[13],H=r[2],j=r[6],q=r[10],K=r[14],Z=r[3],fe=r[7],xe=r[11],Me=r[15];return s[0]=a*T+o*B+c*H+l*Z,s[4]=a*C+o*V+c*j+l*fe,s[8]=a*U+o*D+c*q+l*xe,s[12]=a*L+o*Y+c*K+l*Me,s[1]=h*T+u*B+p*H+d*Z,s[5]=h*C+u*V+p*j+d*fe,s[9]=h*U+u*D+p*q+d*xe,s[13]=h*L+u*Y+p*K+d*Me,s[2]=f*T+v*B+m*H+g*Z,s[6]=f*C+v*V+m*j+g*fe,s[10]=f*U+v*D+m*q+g*xe,s[14]=f*L+v*Y+m*K+g*Me,s[3]=x*T+y*B+_*H+b*Z,s[7]=x*C+y*V+_*j+b*fe,s[11]=x*U+y*D+_*q+b*xe,s[15]=x*L+y*Y+_*K+b*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],d=e[14];return e[3]*(+s*c*u-r*l*u-s*o*p+n*l*p+r*o*d-n*c*d)+e[7]*(+t*c*d-t*l*p+s*a*p-r*a*d+r*l*h-s*c*h)+e[11]*(+t*l*u-t*o*d-s*a*u+n*a*d+s*o*h-n*l*h)+e[15]*(-r*o*h-t*c*u+t*o*p+r*a*u-n*a*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],d=e[11],f=e[12],v=e[13],m=e[14],g=e[15],x=u*m*l-v*p*l+v*c*d-o*m*d-u*c*g+o*p*g,y=f*p*l-h*m*l-f*c*d+a*m*d+h*c*g-a*p*g,_=h*v*l-f*u*l+f*o*d-a*v*d-h*o*g+a*u*g,b=f*u*c-h*v*c-f*o*p+a*v*p+h*o*m-a*u*m,T=t*x+n*y+r*_+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=x*C,e[1]=(v*p*s-u*m*s-v*r*d+n*m*d+u*r*g-n*p*g)*C,e[2]=(o*m*s-v*c*s+v*r*l-n*m*l-o*r*g+n*c*g)*C,e[3]=(u*c*s-o*p*s-u*r*l+n*p*l+o*r*d-n*c*d)*C,e[4]=y*C,e[5]=(h*m*s-f*p*s+f*r*d-t*m*d-h*r*g+t*p*g)*C,e[6]=(f*c*s-a*m*s-f*r*l+t*m*l+a*r*g-t*c*g)*C,e[7]=(a*p*s-h*c*s+h*r*l-t*p*l-a*r*d+t*c*d)*C,e[8]=_*C,e[9]=(f*u*s-h*v*s-f*n*d+t*v*d+h*n*g-t*u*g)*C,e[10]=(a*v*s-f*o*s+f*n*l-t*v*l-a*n*g+t*o*g)*C,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*d-t*o*d)*C,e[12]=b*C,e[13]=(h*v*r-f*u*r+f*n*p-t*v*p-h*n*m+t*u*m)*C,e[14]=(f*o*r-a*v*r-f*n*c+t*v*c+a*n*m-t*o*m)*C,e[15]=(a*u*r-h*o*r+h*n*c-t*u*c-a*n*p+t*o*p)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,p=s*l,d=s*h,f=s*u,v=a*h,m=a*u,g=o*u,x=c*l,y=c*h,_=c*u,b=n.x,T=n.y,C=n.z;return r[0]=(1-(v+g))*b,r[1]=(d+_)*b,r[2]=(f-y)*b,r[3]=0,r[4]=(d-_)*T,r[5]=(1-(p+g))*T,r[6]=(m+x)*T,r[7]=0,r[8]=(f+y)*C,r[9]=(m-x)*C,r[10]=(1-(p+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Xi.set(r[0],r[1],r[2]).length(),a=Xi.set(r[4],r[5],r[6]).length(),o=Xi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],hn.copy(this);let c=1/s,l=1/a,h=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=l,hn.elements[5]*=l,hn.elements[6]*=l,hn.elements[8]*=h,hn.elements[9]*=h,hn.elements[10]*=h,t.setFromRotationMatrix(hn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),p=(t+e)/(t-e),d=(n+r)/(n-r),f,v;if(c)f=s/(a-s),v=a*s/(a-s);else if(o===Nn)f=-(a+s)/(a-s),v=-2*a*s/(a-s);else{if(o!==qr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),v=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-r),p=-(t+e)/(t-e),d=-(n+r)/(n-r),f,v;if(c)f=1/(a-s),v=a/(a-s);else if(o===Nn)f=-2/(a-s),v=-(a+s)/(a-s);else{if(o!==qr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(a-s),v=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xi=new w,hn=new Le,em=new w(0,0,0),tm=new w(1,1,1),Zn=new w,Gs=new w,kt=new w,Lh=new Le,Dh=new xt,pn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";lr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},nm=0,Nh=new w,qi=new xt,Cn=new Le,Vs=new w,kr=new w,im=new w,rm=new xt,Uh=new w(1,0,0),Fh=new w(0,1,0),Oh=new w(0,0,1),Bh={type:"added"},sm={type:"removed"},Yi={type:"childadded",child:null},jo={type:"childremoved",child:null},Lt=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new pn,n=new xt,r=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new Oe}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(Uh,e)}rotateY(e){return this.rotateOnAxis(Fh,e)}rotateZ(e){return this.rotateOnAxis(Oh,e)}translateOnAxis(e,t){return Nh.copy(e).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uh,e)}translateY(e){return this.translateOnAxis(Fh,e)}translateZ(e){return this.translateOnAxis(Oh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vs.copy(e):Vs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(kr,Vs,this.up):Cn.lookAt(Vs,kr,this.up),this.quaternion.setFromRotationMatrix(Cn),r&&(Cn.extractRotation(r.matrixWorld),qi.setFromRotationMatrix(Cn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bh),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sm),jo.child=e,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bh),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),d=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Lt.DEFAULT_UP=new w(0,1,0),Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;un=new w,In=new w,Xo=new w,Pn=new w,$i=new w,Ki=new w,zh=new w,qo=new w,Yo=new w,$o=new w,Ko=new st,Zo=new st,Jo=new st,Ln=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),un.subVectors(e,t),r.cross(un);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){un.subVectors(r,t),In.subVectors(n,t),Xo.subVectors(e,t);let a=un.dot(un),o=un.dot(In),c=un.dot(Xo),l=In.dot(In),h=In.dot(Xo),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(l*c-o*h)*p,f=(a*h-o*c)*p;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Pn)!==null&&Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Pn.x),c.addScaledVector(a,Pn.y),c.addScaledVector(o,Pn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ko.setScalar(0),Zo.setScalar(0),Jo.setScalar(0),Ko.fromBufferAttribute(e,t),Zo.fromBufferAttribute(e,n),Jo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ko,s.x),a.addScaledVector(Zo,s.y),a.addScaledVector(Jo,s.z),a}static isFrontFacing(e,t,n,r){return un.subVectors(n,t),In.subVectors(e,t),un.cross(In).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),In.subVectors(this.a,this.b),.5*un.cross(In).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;$i.subVectors(r,n),Ki.subVectors(s,n),qo.subVectors(e,n);let c=$i.dot(qo),l=Ki.dot(qo);if(c<=0&&l<=0)return t.copy(n);Yo.subVectors(e,r);let h=$i.dot(Yo),u=Ki.dot(Yo);if(h>=0&&u<=h)return t.copy(r);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector($i,a);$o.subVectors(e,s);let d=$i.dot($o),f=Ki.dot($o);if(f>=0&&d<=f)return t.copy(s);let v=d*l-c*f;if(v<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(Ki,o);let m=h*f-d*u;if(m<=0&&u-h>=0&&d-f>=0)return zh.subVectors(s,r),o=(u-h)/(u-h+(d-f)),t.copy(r).addScaledVector(zh,o);let g=1/(m+v+p);return a=v*g,o=p*g,t.copy(n).addScaledVector($i,a).addScaledVector(Ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ze.workingColorSpace){if(e=pl(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Qo(a,s,e+1/3),this.g=Qo(a,s,e),this.b=Qo(a,s,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Ze.workingToColorSpace(Ct.copy(this),e),65536*Math.round(We(255*Ct.r,0,255))+256*Math.round(We(255*Ct.g,0,255))+Math.round(We(255*Ct.b,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ct.copy(this),t);let n=Ct.r,r=Ct.g,s=Ct.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=yt){Ze.workingToColorSpace(Ct.copy(this),e);let t=Ct.r,n=Ct.g,r=Ct.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Ws);let n=Vr(Jn.h,Ws.h,t),r=Vr(Jn.s,Ws.s,t),s=Vr(Jn.l,Ws.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ct=new Ue;Ue.NAMES=Yu;am=0,Fn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},si=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},d0=om();vt=new w,js=new de,lm=0,dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dl,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)js.fromBufferAttribute(this,t),js.applyMatrix3(e),this.setXY(t,js.x,js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),r=Ft(r,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dl&&(e.usage=this.usage),e}},Kr=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Zr=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ce=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},cm=0,Jt=new Le,el=new Lt,Zi=new w,Ht=new Dt,Hr=new Dt,wt=new w,tt=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hc(e)?Zr:Kr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Oe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return el.lookAt(e),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Ht.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(Ht.min,Hr.min),Ht.expandByPoint(wt),wt.addVectors(Ht.max,Hr.max),Ht.expandByPoint(wt)):(Ht.expandByPoint(Hr.min),Ht.expandByPoint(Hr.max))}Ht.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(wt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)wt.fromBufferAttribute(o,l),c&&(Zi.fromBufferAttribute(e,l),wt.add(Zi)),r=Math.max(r,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new w,c[U]=new w;let l=new w,h=new w,u=new w,p=new de,d=new de,f=new de,v=new w,m=new w;function g(U,L,B){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,B),p.fromBufferAttribute(s,U),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,B),h.sub(l),u.sub(l),d.sub(p),f.sub(p);let V=1/(d.x*f.y-f.x*d.y);isFinite(V)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(u,-d.y).multiplyScalar(V),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-f.x).multiplyScalar(V),o[U].add(v),o[L].add(v),o[B].add(v),c[U].add(m),c[L].add(m),c[B].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let U=0,L=x.length;U<L;++U){let B=x[U],V=B.start;for(let D=V,Y=V+B.count;D<Y;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new w,_=new w,b=new w,T=new w;function C(U){b.fromBufferAttribute(r,U),T.copy(b);let L=o[U];y.copy(L),y.sub(b.multiplyScalar(b.dot(L))).normalize(),_.crossVectors(T,L);let B=_.dot(c[U])<0?-1:1;a.setXYZW(U,y.x,y.y,y.z,B)}for(let U=0,L=x.length;U<L;++U){let B=x[U],V=B.start;for(let D=V,Y=V+B.count;D<Y;D+=3)C(e.getX(D+0)),C(e.getX(D+1)),C(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let r=new w,s=new w,a=new w,o=new w,c=new w,l=new w,h=new w,u=new w;if(e)for(let p=0,d=e.count;p<d;p+=3){let f=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,f),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,p=new l.constructor(c.length*h),d=0,f=0;for(let v=0,m=c.length;v<m;v++){d=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let g=0;g<h;g++)p[f++]=l[d++]}return new dt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let p=e(l[h],n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kh=new Le,xi=new ri,Xs=new dn,Hh=new w,qs=new w,Ys=new w,$s=new w,tl=new w,Ks=new w,Gh=new w,Zs=new w,pt=class extends Lt{constructor(e=new tt,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ks.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(tl.fromBufferAttribute(u,e),a?Ks.addScaledVector(tl,h):Ks.addScaledVector(tl.sub(t),h))}t.add(Ks)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(s),xi.copy(e.ray).recast(e.near),Xs.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Xs,Hh)===null||xi.origin.distanceToSquared(Hh)>(e.far-e.near)**2))return;kh.copy(s).invert(),xi.copy(e.ray).applyMatrix4(kh),n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,xi)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=p.length;f<v;f++){let m=p[f],g=a[m.materialIndex];for(let x=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));x<y;x+=3)r=Js(this,g,e,n,l,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);f<v;f+=3)r=Js(this,a,e,n,l,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(c!==void 0)if(Array.isArray(a))for(let f=0,v=p.length;f<v;f++){let m=p[f],g=a[m.materialIndex];for(let x=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));x<y;x+=3)r=Js(this,g,e,n,l,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);f<v;f+=3)r=Js(this,a,e,n,l,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};On=class i extends tt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],p=0,d=0;function f(v,m,g,x,y,_,b,T,C,U,L){let B=_/C,V=b/U,D=_/2,Y=b/2,H=T/2,j=C+1,q=U+1,K=0,Z=0,fe=new w;for(let xe=0;xe<q;xe++){let Me=xe*V-Y;for(let Te=0;Te<j;Te++){let oe=Te*B-D;fe[v]=oe*x,fe[m]=Me*y,fe[g]=H,l.push(fe.x,fe.y,fe.z),fe[v]=0,fe[m]=0,fe[g]=T>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(Te/C),u.push(1-xe/U),K+=1}}for(let xe=0;xe<U;xe++)for(let Me=0;Me<C;Me++){let Te=p+Me+j*xe,oe=p+Me+j*(xe+1),ce=p+(Me+1)+j*(xe+1),he=p+(Me+1)+j*xe;c.push(Te,oe,he),c.push(oe,ce,he),Z+=6}o.addGroup(d,Z,L),d+=Z,p+=K}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,r,a,2),f("x","z","y",1,-1,e,n,-t,r,a,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};$u={clone:Di,merge:Nt},Wt=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Di(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},cr=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qn=new w,Vh=new de,Wh=new de,It=class extends cr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*sr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*er*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*sr*Math.atan(Math.tan(.5*er*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,Wh),t.subVectors(Wh,Vh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*er*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ji=-90,ha=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new It(Ji,1,e,t);r.layers=this.layers,this.add(r);let s=new It(Ji,1,e,t);s.layers=this.layers,this.add(s);let a=new It(Ji,1,e,t);a.layers=this.layers,this.add(a);let o=new It(Ji,1,e,t);o.layers=this.layers,this.add(o);let c=new It(Ji,1,e,t);c.layers=this.layers,this.add(c);let l=new It(Ji,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==qr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Jr=class extends Pt{constructor(e=[],t=301,n,r,s,a,o,c,l,h){super(e,t,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ua=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Jr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new On(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new pt(r,s),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=tn),new ha(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Gt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,f=.005;l.inputState.pinching&&p>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ai=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},p0=new w,m0=new w,f0=new w,g0=new w,v0=new de,y0=new de,x0=new Le,_0=new w,M0=new w,b0=new w,S0=new de,T0=new de,E0=new de,w0=new w,A0=new w,R0=new w,C0=new st,I0=new st,P0=new w,L0=new Le,D0=new w,N0=new dn,U0=new Le,F0=new ri,Qr=class extends Pt{constructor(e=null,t=1,n=1,r,s,a,o,c,l=1003,h=1003,u,p){super(null,a,o,c,l,h,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},O0=new Le,B0=new Le,z0=new Le,k0=new Le,H0=new Dt,G0=new Le,V0=new pt,W0=new dn,nl=new w,um=new w,dm=new Oe,Qt=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=nl.subVectors(n,t).cross(um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dm.getNormalMatrix(e),r=this.coplanarPoint(nl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new dn,pm=new de(.5,.5),Qs=new w,oi=class{constructor(e=new Qt,t=new Qt,n=new Qt,r=new Qt,s=new Qt,a=new Qt){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],p=s[6],d=s[7],f=s[8],v=s[9],m=s[10],g=s[11],x=s[12],y=s[13],_=s[14],b=s[15];if(r[0].setComponents(l-a,d-h,g-f,b-x).normalize(),r[1].setComponents(l+a,d+h,g+f,b+x).normalize(),r[2].setComponents(l+o,d+u,g+v,b+y).normalize(),r[3].setComponents(l-o,d-u,g-v,b-y).normalize(),n)r[4].setComponents(c,p,m,_).normalize(),r[5].setComponents(l-c,d-p,g-m,b-_).normalize();else if(r[4].setComponents(l-c,d-p,g-m,b-_).normalize(),t===Nn)r[5].setComponents(l+c,d+p,g+m,b+_).normalize();else{if(t!==qr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(c,p,m,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);let t=pm.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Qs.x=r.normal.x>0?e.max.x:e.min.x,Qs.y=r.normal.y>0?e.max.y:e.min.y,Qs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yn=new Le,xn=new oi,da=class i{constructor(){this.coordinateSystem=Nn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(yn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),xn.setFromProjectionMatrix(yn,r.coordinateSystem,r.reversedDepth),xn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(yn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),xn.setFromProjectionMatrix(yn,r.coordinateSystem,r.reversedDepth),xn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(yn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),xn.setFromProjectionMatrix(yn,r.coordinateSystem,r.reversedDepth),xn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(yn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),xn.setFromProjectionMatrix(yn,r.coordinateSystem,r.reversedDepth),xn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(yn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),xn.setFromProjectionMatrix(yn,r.coordinateSystem,r.reversedDepth),xn.containsPoint(e))return!0}return!1}clone(){return new i}},ml=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},j0=new Le,X0=new Ue(1,1,1),q0=new oi,Y0=new da,$0=new Dt,K0=new dn,Z0=new w,J0=new w,Q0=new w,ev=new ml,tv=new pt,nv=new w,iv=new w,rv=new Le,sv=new ri,av=new dn,ov=new w,lv=new w,cv=new w,hv=new w,uv=new Le,dv=new ri,pv=new dn,mv=new w,Ti=class extends Pt{constructor(e,t,n,r,s,a,o,c,l,h,u,p){super(null,a,o,c,l,h,r,s,u,p),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},es=class extends Pt{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ts=class extends Pt{constructor(e,t,n=1014,r,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==_s&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ii(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ns=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pa=class i extends tt{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,p=t,d=2*u+p,f=2*n+s,v=r+1,m=new w,g=new w;for(let x=0;x<=f;x++){let y=0,_=0,b=0,T=0;if(x<=n){let L=x/n,B=L*Math.PI/2;_=-h-e*Math.cos(B),b=e*Math.sin(B),T=-e*Math.cos(B),y=L*u}else if(x<=n+s){let L=(x-n)/s;_=L*t-h,b=e,T=0,y=u+L*p}else{let L=(x-n-s)/n,B=L*Math.PI/2;_=h+e*Math.sin(B),b=e*Math.cos(B),T=e*Math.sin(B),y=u+p+L*u}let C=Math.max(0,Math.min(1,y/d)),U=0;x===0?U=.5/r:x===f&&(U=-.5/r);for(let L=0;L<=r;L++){let B=L/r,V=B*Math.PI*2,D=Math.sin(V),Y=Math.cos(V);g.x=-b*Y,g.y=_,g.z=b*D,o.push(g.x,g.y,g.z),m.set(-b*Y,T,b*D),m.normalize(),c.push(m.x,m.y,m.z),l.push(B+U,C)}if(x>0){let L=(x-1)*v;for(let B=0;B<r;B++){let V=L+B,D=L+B+1,Y=x*v+B,H=x*v+B+1;a.push(V,D,Y),a.push(D,H,Y)}}}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ma=class i extends tt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new w,h=new de;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=n+u/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bn=class i extends tt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],p=[],d=[],f=0,v=[],m=n/2,g=0;function x(y){let _=f,b=new de,T=new w,C=0,U=y===!0?e:t,L=y===!0?1:-1;for(let V=1;V<=r;V++)u.push(0,m*L,0),p.push(0,L,0),d.push(.5,.5),f++;let B=f;for(let V=0;V<=r;V++){let D=V/r*c+o,Y=Math.cos(D),H=Math.sin(D);T.x=U*H,T.y=m*L,T.z=U*Y,u.push(T.x,T.y,T.z),p.push(0,L,0),b.x=.5*Y+.5,b.y=.5*H*L+.5,d.push(b.x,b.y),f++}for(let V=0;V<r;V++){let D=_+V,Y=B+V;y===!0?h.push(Y,Y+1,D):h.push(Y+1,Y,D),C+=3}l.addGroup(g,C,y===!0?1:2),g+=C}(function(){let y=new w,_=new w,b=0,T=(t-e)/n;for(let C=0;C<=s;C++){let U=[],L=C/s,B=L*(t-e)+e;for(let V=0;V<=r;V++){let D=V/r,Y=D*c+o,H=Math.sin(Y),j=Math.cos(Y);_.x=B*H,_.y=-L*n+m,_.z=B*j,u.push(_.x,_.y,_.z),y.set(H,T,j).normalize(),p.push(y.x,y.y,y.z),d.push(D,1-L),U.push(f++)}v.push(U)}for(let C=0;C<r;C++)for(let U=0;U<s;U++){let L=v[U][C],B=v[U+1][C],V=v[U+1][C+1],D=v[U][C+1];(e>0||U!==0)&&(h.push(L,B,D),b+=3),(t>0||U!==s-1)&&(h.push(B,V,D),b+=3)}l.addGroup(g,b,0),g+=b})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(p,3)),this.setAttribute("uv",new Ce(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fa=class i extends Bn{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},li=class i extends tt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(d,f,v,m){let g=m+1,x=[];for(let y=0;y<=g;y++){x[y]=[];let _=d.clone().lerp(v,y/g),b=f.clone().lerp(v,y/g),T=g-y;for(let C=0;C<=T;C++)x[y][C]=C===0&&y===g?_:_.clone().lerp(b,C/T)}for(let y=0;y<g;y++)for(let _=0;_<2*(g-y)-1;_++){let b=Math.floor(_/2);_%2==0?(c(x[y][b+1]),c(x[y+1][b]),c(x[y][b])):(c(x[y][b+1]),c(x[y+1][b+1]),c(x[y+1][b]))}}function c(d){s.push(d.x,d.y,d.z)}function l(d,f){let v=3*d;f.x=e[v+0],f.y=e[v+1],f.z=e[v+2]}function h(d,f,v,m){m<0&&d.x===1&&(a[f]=d.x-1),v.x===0&&v.z===0&&(a[f]=m/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}function p(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let f=new w,v=new w,m=new w;for(let g=0;g<t.length;g+=3)l(t[g+0],f),l(t[g+1],v),l(t[g+2],m),o(f,v,m,d)})(r),(function(d){let f=new w;for(let v=0;v<s.length;v+=3)f.x=s[v+0],f.y=s[v+1],f.z=s[v+2],f.normalize().multiplyScalar(d),s[v+0]=f.x,s[v+1]=f.y,s[v+2]=f.z})(n),(function(){let d=new w;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let v=u(d)/2/Math.PI+.5,m=p(d)/Math.PI+.5;a.push(v,1-m)}(function(){let f=new w,v=new w,m=new w,g=new w,x=new de,y=new de,_=new de;for(let b=0,T=0;b<s.length;b+=9,T+=6){f.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),m.set(s[b+6],s[b+7],s[b+8]),x.set(a[T+0],a[T+1]),y.set(a[T+2],a[T+3]),_.set(a[T+4],a[T+5]),g.copy(f).add(v).add(m).divideScalar(3);let C=u(g);h(x,T+0,f,C),h(y,T+2,v,C),h(_,T+4,m,C)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],m=a[f+2],g=a[f+4],x=Math.max(v,m,g),y=Math.min(v,m,g);x>.9&&y<.1&&(v<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),g<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(s.slice(),3)),this.setAttribute("uv",new Ce(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ga=class i extends li{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ea=new w,ta=new w,il=new w,na=new Ln,va=class extends tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(er*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),p={},d=[];for(let f=0;f<c;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:v,b:m,c:g}=na;if(v.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),na.getNormal(il),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let y=(x+1)%3,_=u[x],b=u[y],T=na[h[x]],C=na[h[y]],U=`${_}_${b}`,L=`${b}_${_}`;L in p&&p[L]?(il.dot(p[L].normal)<=s&&(d.push(T.x,T.y,T.z),d.push(C.x,C.y,C.z)),p[L]=null):U in p||(p[U]={index0:l[x],index1:l[y],normal:il.clone()})}}for(let f in p)if(p[f]){let{index0:v,index1:m}=p[f];ea.fromBufferAttribute(o,v),ta.fromBufferAttribute(o,m),d.push(ea.x,ea.y,ea.z),d.push(ta.x,ta.y,ta.z)}this.setAttribute("position",new Ce(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=n[r]-a,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new de:new w);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,r=[],s=[],a=[],o=new w,c=new Le;for(let d=0;d<=e;d++){let f=d/e;r[d]=this.getTangentAt(f,new w)}s[0]=new w,a[0]=new w;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(We(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,f))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(We(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(r[f],d*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ur=class extends jt{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new de){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*u+this.aX,l=p*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ya=class extends ur{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};ia=new w,rl=new dc,sl=new dc,al=new dc,xa=class extends jt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new w){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=r[(l-1)%s]:(ia.subVectors(r[0],r[1]).add(r[0]),o=ia);let u=r[l%s],p=r[(l+1)%s];if(this.closed||l+2<s?c=r[(l+2)%s]:(ia.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=ia),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(c),d);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),rl.initNonuniformCatmullRom(o.x,u.x,p.x,c.x,f,v,m),sl.initNonuniformCatmullRom(o.y,u.y,p.y,c.y,f,v,m),al.initNonuniformCatmullRom(o.z,u.z,p.z,c.z,f,v,m)}else this.curveType==="catmullrom"&&(rl.initCatmullRom(o.x,u.x,p.x,c.x,this.tension),sl.initCatmullRom(o.y,u.y,p.y,c.y,this.tension),al.initCatmullRom(o.z,u.z,p.z,c.z,this.tension));return n.set(rl.calc(h),sl.calc(h),al.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};is=class extends jt{constructor(e=new de,t=new de,n=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new de){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(jr(e,r.x,s.x,a.x,o.x),jr(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends jt{constructor(e=new w,t=new w,n=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new w){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(jr(e,r.x,s.x,a.x,o.x),jr(e,r.y,s.y,a.y,o.y),jr(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rs=class extends jt{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends jt{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ss=class extends jt{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Wr(e,r.x,s.x,a.x),Wr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},as=class extends jt{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Wr(e,r.x,s.x,a.x),Wr(e,r.y,s.y,a.y),Wr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},os=class extends jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(jh(o,c.x,l.x,h.x,u.x),jh(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new de().fromArray(r))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:ya,CatmullRomCurve3:xa,CubicBezierCurve:is,CubicBezierCurve3:_a,EllipseCurve:ur,LineCurve:rs,LineCurve3:Ma,QuadraticBezierCurve:ss,QuadraticBezierCurve3:as,SplineCurve:os}),Sa=class extends jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ba[r.type]().fromJSON(r))}return this}},ls=class extends Sa{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rs(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ss(this.currentPoint.clone(),new de(e,t),new de(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new is(this.currentPoint.clone(),new de(e,t),new de(n,r),new de(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new os(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new ur(e,t,n,r,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cs=class extends ls{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ls().fromJSON(r))}return this}};vl=class{static triangulate(e,t,n=2){return mm(e,t,n)}},_n=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Yh(e),$h(n,e);let a=e.length;t.forEach(Yh);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,$h(n,t[c]);let o=vl.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};Ta=class i extends tt{constructor(e=new cs([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Tm,y,_,b,T,C,U=!1;g&&(y=g.getSpacedPoints(h),U=!0,p=!1,_=g.computeFrenetFrames(h,!1),b=new w,T=new w,C=new w),p||(m=0,d=0,f=0,v=0);let L=o.extractPoints(l),B=L.shape,V=L.holes;if(!_n.isClockWise(B)){B=B.reverse();for(let N=0,M=V.length;N<M;N++){let R=V[N];_n.isClockWise(R)&&(V[N]=R.reverse())}}function D(N){let M=10000000000000001e-36,R=N[0];for(let P=1;P<=N.length;P++){let I=P%N.length,J=N[I],G=J.x-R.x,X=J.y-R.y,ue=G*G+X*X,_e=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(R.x),Math.abs(R.y));ue<=M*_e*_e?(N.splice(I,1),P--):R=J}}D(B),V.forEach(D);let Y=V.length,H=B;for(let N=0;N<Y;N++){let M=V[N];B=B.concat(M)}function j(N,M,R){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(M,R)}let q=B.length;function K(N,M,R){let P,I,J,G=N.x-M.x,X=N.y-M.y,ue=R.x-N.x,_e=R.y-N.y,F=G*G+X*X,Q=G*_e-X*ue;if(Math.abs(Q)>Number.EPSILON){let se=Math.sqrt(F),W=Math.sqrt(ue*ue+_e*_e),ie=M.x-X/se,ae=M.y+G/se,ge=((R.x-_e/W-ie)*_e-(R.y+ue/W-ae)*ue)/(G*_e-X*ue);P=ie+G*ge-N.x,I=ae+X*ge-N.y;let re=P*P+I*I;if(re<=2)return new de(P,I);J=Math.sqrt(re/2)}else{let se=!1;G>Number.EPSILON?ue>Number.EPSILON&&(se=!0):G<-Number.EPSILON?ue<-Number.EPSILON&&(se=!0):Math.sign(X)===Math.sign(_e)&&(se=!0),se?(P=-X,I=G,J=Math.sqrt(F)):(P=G,I=X,J=Math.sqrt(F/2))}return new de(P/J,I/J)}let Z=[];for(let N=0,M=H.length,R=M-1,P=N+1;N<M;N++,R++,P++)R===M&&(R=0),P===M&&(P=0),Z[N]=K(H[N],H[R],H[P]);let fe=[],xe,Me,Te=Z.concat();for(let N=0,M=Y;N<M;N++){let R=V[N];xe=[];for(let P=0,I=R.length,J=I-1,G=P+1;P<I;P++,J++,G++)J===I&&(J=0),G===I&&(G=0),xe[P]=K(R[P],R[J],R[G]);fe.push(xe),Te=Te.concat(xe)}if(m===0)Me=_n.triangulateShape(H,V);else{let N=[],M=[];for(let R=0;R<m;R++){let P=R/m,I=d*Math.cos(P*Math.PI/2),J=f*Math.sin(P*Math.PI/2)+v;for(let G=0,X=H.length;G<X;G++){let ue=j(H[G],Z[G],J);we(ue.x,ue.y,-I),P===0&&N.push(ue)}for(let G=0,X=Y;G<X;G++){let ue=V[G];xe=fe[G];let _e=[];for(let F=0,Q=ue.length;F<Q;F++){let se=j(ue[F],xe[F],J);we(se.x,se.y,-I),P===0&&_e.push(se)}P===0&&M.push(_e)}}Me=_n.triangulateShape(N,M)}let oe=Me.length,ce=f+v;for(let N=0;N<q;N++){let M=p?j(B[N],Te[N],ce):B[N];U?(T.copy(_.normals[0]).multiplyScalar(M.x),b.copy(_.binormals[0]).multiplyScalar(M.y),C.copy(y[0]).add(T).add(b),we(C.x,C.y,C.z)):we(M.x,M.y,0)}for(let N=1;N<=h;N++)for(let M=0;M<q;M++){let R=p?j(B[M],Te[M],ce):B[M];U?(T.copy(_.normals[N]).multiplyScalar(R.x),b.copy(_.binormals[N]).multiplyScalar(R.y),C.copy(y[N]).add(T).add(b),we(C.x,C.y,C.z)):we(R.x,R.y,u/h*N)}for(let N=m-1;N>=0;N--){let M=N/m,R=d*Math.cos(M*Math.PI/2),P=f*Math.sin(M*Math.PI/2)+v;for(let I=0,J=H.length;I<J;I++){let G=j(H[I],Z[I],P);we(G.x,G.y,u+R)}for(let I=0,J=V.length;I<J;I++){let G=V[I];xe=fe[I];for(let X=0,ue=G.length;X<ue;X++){let _e=j(G[X],xe[X],P);U?we(_e.x,_e.y+y[h-1].y,y[h-1].x+R):we(_e.x,_e.y,u+R)}}}function he(N,M){let R=N.length;for(;--R>=0;){let P=R,I=R-1;I<0&&(I=N.length-1);for(let J=0,G=h+2*m;J<G;J++){let X=q*J,ue=q*(J+1);E(M+P+X,M+I+X,M+I+ue,M+P+ue)}}}function we(N,M,R){c.push(N),c.push(M),c.push(R)}function Pe(N,M,R){S(N),S(M),S(R);let P=r.length/3,I=x.generateTopUV(n,r,P-3,P-2,P-1);z(I[0]),z(I[1]),z(I[2])}function E(N,M,R,P){S(N),S(M),S(P),S(M),S(R),S(P);let I=r.length/3,J=x.generateSideWallUV(n,r,I-6,I-3,I-2,I-1);z(J[0]),z(J[1]),z(J[3]),z(J[1]),z(J[2]),z(J[3])}function S(N){r.push(c[3*N+0]),r.push(c[3*N+1]),r.push(c[3*N+2])}function z(N){s.push(N.x),s.push(N.y)}(function(){let N=r.length/3;if(p){let M=0,R=q*M;for(let P=0;P<oe;P++){let I=Me[P];Pe(I[2]+R,I[1]+R,I[0]+R)}M=h+2*m,R=q*M;for(let P=0;P<oe;P++){let I=Me[P];Pe(I[0]+R,I[1]+R,I[2]+R)}}else{for(let M=0;M<oe;M++){let R=Me[M];Pe(R[2],R[1],R[0])}for(let M=0;M<oe;M++){let R=Me[M];Pe(R[0]+q*h,R[1]+q*h,R[2]+q*h)}}n.addGroup(N,r.length/3-N,0)})(),(function(){let N=r.length/3,M=0;he(H,M),M+=H.length;for(let R=0,P=V.length;R<P;R++){let I=V[R];he(I,M),M+=I.length}n.addGroup(N,r.length/3-N,1)})()}this.setAttribute("position",new Ce(r,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ba[r.type]().fromJSON(r)),new i(n,e.options)}},Tm={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*r],h=e[3*r+1];return[new de(s,a),new de(o,c),new de(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],u=e[3*n+2],p=e[3*r],d=e[3*r+1],f=e[3*r+2],v=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new de(a,1-c),new de(l,1-u),new de(p,1-f),new de(v,1-g)]:[new de(o,1-c),new de(h,1-u),new de(d,1-f),new de(m,1-g)]}},Ea=class i extends li{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},pr=class i extends tt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=We(r,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new w,p=new de,d=new w,f=new w,v=new w,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=1*g,d.y=-m,d.z=0*g,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=1*g,d.y=-m,d.z=0*g,f.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(f)}for(let x=0;x<=t;x++){let y=n+x*h*r,_=Math.sin(y),b=Math.cos(y);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*b,a.push(u.x,u.y,u.z),p.x=x/t,p.y=T/(e.length-1),o.push(p.x,p.y);let C=c[3*T+0]*_,U=c[3*T+1],L=c[3*T+0]*b;l.push(C,U,L)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,b=_,T=_+e.length,C=_+e.length+1,U=_+1;s.push(b,T,U),s.push(C,U,T)}this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},wa=class i extends li{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zn=class i extends tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,u=e/o,p=t/c,d=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*p-a;for(let y=0;y<l;y++){let _=y*u-s;f.push(_,-x,0),v.push(0,0,1),m.push(y/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let y=x+l*g,_=x+l*(g+1),b=x+1+l*(g+1),T=x+1+l*g;d.push(y,_,T),d.push(_,b,T)}this.setIndex(d),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Aa=class i extends tt{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=e,p=(t-e)/(r=Math.max(1,r)),d=new w,f=new de;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){let g=s+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,h.push(f.x,f.y)}u+=p}for(let v=0;v<r;v++){let m=v*(n+1);for(let g=0;g<n;g++){let x=g+m,y=x,_=x+n+1,b=x+n+2,T=x+1;o.push(y,_,T),o.push(_,b,T)}}this.setIndex(o),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ra=class i extends tt{constructor(e=new cs([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=r.length/3,p=h.extractPoints(t),d=p.shape,f=p.holes;_n.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=f.length;m<g;m++){let x=f[m];_n.isClockWise(x)===!0&&(f[m]=x.reverse())}let v=_n.triangulateShape(d,f);for(let m=0,g=f.length;m<g;m++){let x=f[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],y=x[0]+u,_=x[1]+u,b=x[2]+u;n.push(y,_,b),c+=3}}this.setIndex(n),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},mr=class i extends tt{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new w,p=new w,d=[],f=[],v=[],m=[];for(let g=0;g<=n;g++){let x=[],y=g/n,_=0;g===0&&a===0?_=.5/t:g===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let T=b/t;u.x=-e*Math.cos(r+T*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(r+T*s)*Math.sin(a+y*o),f.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(T+_,1-y),x.push(l++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let y=h[g][x+1],_=h[g][x],b=h[g+1][x],T=h[g+1][x+1];(g!==0||a>0)&&d.push(y,_,T),(g!==n-1||c<Math.PI)&&d.push(_,b,T)}this.setIndex(d),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ca=class i extends li{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ia=class i extends tt{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new w,u=new w,p=new w;for(let d=0;d<=n;d++)for(let f=0;f<=r;f++){let v=f/r*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(f/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let f=1;f<=r;f++){let v=(r+1)*d+f-1,m=(r+1)*(d-1)+f-1,g=(r+1)*(d-1)+f,x=(r+1)*d+f;a.push(v,m,x),a.push(m,g,x)}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Pa=class i extends tt{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],l=[],h=[],u=new w,p=new w,d=new w,f=new w,v=new w,m=new w,g=new w;for(let y=0;y<=n;++y){let _=y/n*s*Math.PI*2;x(_,s,a,e,d),x(_+.01,s,a,e,f),m.subVectors(f,d),g.addVectors(f,d),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let b=0;b<=r;++b){let T=b/r*Math.PI*2,C=-t*Math.cos(T),U=t*Math.sin(T);u.x=d.x+(C*g.x+U*v.x),u.y=d.y+(C*g.y+U*v.y),u.z=d.z+(C*g.z+U*v.z),c.push(u.x,u.y,u.z),p.subVectors(u,d).normalize(),l.push(p.x,p.y,p.z),h.push(y/n),h.push(b/r)}}for(let y=1;y<=n;y++)for(let _=1;_<=r;_++){let b=(r+1)*(y-1)+(_-1),T=(r+1)*y+(_-1),C=(r+1)*y+_,U=(r+1)*(y-1)+_;o.push(b,T,U),o.push(T,C,U)}function x(y,_,b,T,C){let U=Math.cos(y),L=Math.sin(y),B=b/_*y,V=Math.cos(B);C.x=T*(2+V)*.5*U,C.y=T*(2+V)*L*.5,C.z=T*Math.sin(B)*.5}this.setIndex(o),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},La=class i extends tt{constructor(e=new as(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new w,c=new w,l=new de,h=new w,u=[],p=[],d=[],f=[];function v(m){h=e.getPointAt(m/t,h);let g=a.normals[m],x=a.binormals[m];for(let y=0;y<=r;y++){let _=y/r*Math.PI*2,b=Math.sin(_),T=-Math.cos(_);c.x=T*g.x+b*x.x,c.y=T*g.y+b*x.y,c.z=T*g.z+b*x.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=r;g++)l.x=m/t,l.y=g/r,d.push(l.x,l.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=r;g++){let x=(r+1)*(m-1)+(g-1),y=(r+1)*m+(g-1),_=(r+1)*m+g,b=(r+1)*(m-1)+g;f.push(x,y,b),f.push(y,_,b)}})()})(),this.setIndex(f),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(p,3)),this.setAttribute("uv",new Ce(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Da=class extends tt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new w,s=new w;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],p=u.start;for(let d=p,f=p+u.count;d<f;d+=3)for(let v=0;v<3;v++){let m=o.getX(d+v),g=o.getX(d+(v+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,g),Kh(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Kh(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};fv=Object.freeze({__proto__:null,BoxGeometry:On,CapsuleGeometry:pa,CircleGeometry:ma,ConeGeometry:fa,CylinderGeometry:Bn,DodecahedronGeometry:ga,EdgesGeometry:va,ExtrudeGeometry:Ta,IcosahedronGeometry:Ea,LatheGeometry:pr,OctahedronGeometry:wa,PlaneGeometry:zn,PolyhedronGeometry:li,RingGeometry:Aa,ShapeGeometry:Ra,SphereGeometry:mr,TetrahedronGeometry:Ca,TorusGeometry:Ia,TorusKnotGeometry:Pa,TubeGeometry:La,WireframeGeometry:Da}),ps=class extends Fn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},wi=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Na=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ua=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ai=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fa=class extends Ai{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cl,endingEnd:cl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case hl:s=e,o=2*t-n;break;case ul:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case hl:a=e,c=2*n-t;break;case ul:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,f=(n-t)/(r-t),v=f*f,m=v*f,g=-p*m+2*p*v-p*f,x=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*f+1,y=(-1-d)*m+(1.5+d)*v+.5*f,_=d*m-d*v;for(let b=0;b!==o;++b)s[b]=g*a[h+b]+x*a[l+b]+y*a[c+b]+_*a[u+b];return s}},Oa=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),u=1-h;for(let p=0;p!==o;++p)s[p]=a[l+p]*u+a[c+p]*h;return s}},Ba=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bi:t=this.InterpolantFactoryMethodDiscrete;break;case rr:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bi;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Em(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===oa,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*n,u=h-n,p=h+n;for(let d=0;d!==n;++d){let f=t[h+d];if(f!==t[u+d]||f!==t[p+d]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Vt.prototype.ValueTypeName="",Vt.prototype.TimeBufferType=Float32Array,Vt.prototype.ValueBufferType=Float32Array,Vt.prototype.DefaultInterpolation=rr;ei=class extends Vt{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="bool",ei.prototype.ValueBufferType=Array,ei.prototype.DefaultInterpolation=bi,ei.prototype.InterpolantFactoryMethodLinear=void 0,ei.prototype.InterpolantFactoryMethodSmooth=void 0;za=class extends Vt{constructor(e,t,n,r){super(e,t,n,r)}};za.prototype.ValueTypeName="color";ka=class extends Vt{constructor(e,t,n,r){super(e,t,n,r)}};ka.prototype.ValueTypeName="number";Ha=class extends Ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)xt.slerpFlat(s,0,a,l-o,a,l,c);return s}},ms=class extends Vt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}};ms.prototype.ValueTypeName="quaternion",ms.prototype.InterpolantFactoryMethodSmooth=void 0;ti=class extends Vt{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="string",ti.prototype.ValueBufferType=Array,ti.prototype.DefaultInterpolation=bi,ti.prototype.InterpolantFactoryMethodLinear=void 0,ti.prototype.InterpolantFactoryMethodSmooth=void 0;Ga=class extends Vt{constructor(e,t,n,r){super(e,t,n,r)}};Ga.prototype.ValueTypeName="vector";Va=class{constructor(e,t,n){let r=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let d=l[u],f=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qu=new Va,Wa=class{constructor(e){this.manager=e!==void 0?e:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";fs=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},gs=class extends fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ol=new Le,Zh=new w,Jh=new w,yl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oi,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ol,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gv=new Le,vv=new w,yv=new w,kn=class extends cr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xl=class extends yl{constructor(){super(new kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},xv=new Le,_v=new Le,Mv=new Le,ja=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},bv=new w,Sv=new xt,Tv=new w,Ev=new w,wv=new w,Av=new w,Rv=new xt,Cv=new w,Iv=new w,pc="\\[\\]\\.:\\/",wm=new RegExp("["+pc+"]","g"),ll="[^"+pc+"]",Am="[^"+pc.replace("\\.","")+"]",Rm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ll)+/(WCOD+)?/.source.replace("WCOD",Am)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ll)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ll)+"$"),Cm=["material","materials","bones","map"],Qe=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){let t=Rm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Cm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=class{constructor(i,e,t){let n=t||Qe.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray],Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Pv=new Float32Array(1),Qh=new Le,Ri=class{constructor(e,t,n=0,r=1/0){this.ray=new ri(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qh),this}intersectObject(e,t=!0,n=[]){return _l(e,this,n,t),n.sort(eu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)_l(e[r],this,n,t);return n.sort(eu),n}};Lv=new de,Dv=new w,Nv=new w,Uv=new w,Fv=new w,Ov=new w,Bv=new w,zv=new w,kv=new w,Hv=new w,Gv=new Le,Vv=new Le,Wv=new w,jv=new Ue,Xv=new Ue,qv=new w,Yv=new w,$v=new w,Kv=new w,Zv=new cr,Jv=new Dt,Qv=new w;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Sd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Im(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(i.bindBuffer(o,s),l.length===0)i.bufferSubData(o,0,c);else{l.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<l.length;u++){let p=l[h],d=l[u];d.start<=p.start+p.count+1?p.count=Math.max(p.count,d.start+d.count-p.start):(++h,l[h]=d)}l.length=h+1;for(let u=0,p=l.length;u<p;u++){let d=l[u];i.bufferSubData(o,d.start*c.BYTES_PER_ELEMENT,c,d.start,d.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}function Lm(i,e,t,n,r,s,a){let o=new Ue(0),c,l,h=s===!0?0:1,u=null,p=0,d=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(uo,uc(i)),n.buffers.color.setClear(uo.r,uo.g,uo.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,x=f(m);x===null?v(o,h):x&&x.isColor&&(v(x,1),g=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(m,g){let x=f(g);x&&(x.isCubeTexture||x.mapping===xs)?(l===void 0&&(l=new pt(new On(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Di(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,_,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),Ni.copy(g.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(Ni)),l.material.toneMapped=Ze.getTransfer(x.colorSpace)!==et,u===x&&p===x.version&&d===i.toneMapping||(l.material.needsUpdate=!0,u=x,p=x.version,d=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new pt(new zn(2,2),new Wt({name:"BackgroundMaterial",uniforms:Di(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(x.colorSpace)!==et,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&p===x.version&&d===i.toneMapping||(c.material.needsUpdate=!0,u=x,p=x.version,d=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Dm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=l(null),s=r,a=!1;function o(g){return i.bindVertexArray(g)}function c(g){return i.deleteVertexArray(g)}function l(g){let x=[],y=[],_=[];for(let b=0;b<t;b++)x[b]=0,y[b]=0,_[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,attributeDivisors:_,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let x=0,y=g.length;x<y;x++)g[x]=0}function u(g){p(g,0)}function p(g,x){let y=s.newAttributes,_=s.enabledAttributes,b=s.attributeDivisors;y[g]=1,_[g]===0&&(i.enableVertexAttribArray(g),_[g]=1),b[g]!==x&&(i.vertexAttribDivisor(g,x),b[g]=x)}function d(){let g=s.newAttributes,x=s.enabledAttributes;for(let y=0,_=x.length;y<_;y++)x[y]!==g[y]&&(i.disableVertexAttribArray(y),x[y]=0)}function f(g,x,y,_,b,T,C){C===!0?i.vertexAttribIPointer(g,x,y,b,T):i.vertexAttribPointer(g,x,y,_,b,T)}function v(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,x,y,_,b){let T=!1,C=(function(U,L,B){let V=B.wireframe===!0,D=n[U.id];D===void 0&&(D={},n[U.id]=D);let Y=D[L.id];Y===void 0&&(Y={},D[L.id]=Y);let H=Y[V];return H===void 0&&(H=l(i.createVertexArray()),Y[V]=H),H})(_,y,x);s!==C&&(s=C,o(s.object)),T=(function(U,L,B,V){let D=s.attributes,Y=L.attributes,H=0,j=B.getAttributes();for(let q in j)if(j[q].location>=0){let K=D[q],Z=Y[q];if(Z===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),K===void 0||K.attribute!==Z||Z&&K.data!==Z.data)return!0;H++}return s.attributesNum!==H||s.index!==V})(g,_,y,b),T&&(function(U,L,B,V){let D={},Y=L.attributes,H=0,j=B.getAttributes();for(let q in j)if(j[q].location>=0){let K=Y[q];K===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(K=U.instanceColor));let Z={};Z.attribute=K,K&&K.data&&(Z.data=K.data),D[q]=Z,H++}s.attributes=D,s.attributesNum=H,s.index=V})(g,_,y,b),b!==null&&e.update(b,i.ELEMENT_ARRAY_BUFFER),(T||a)&&(a=!1,(function(U,L,B,V){h();let D=V.attributes,Y=B.getAttributes(),H=L.defaultAttributeValues;for(let j in Y){let q=Y[j];if(q.location>=0){let K=D[j];if(K===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){let Z=K.normalized,fe=K.itemSize,xe=e.get(K);if(xe===void 0)continue;let Me=xe.buffer,Te=xe.type,oe=xe.bytesPerElement,ce=Te===i.INT||Te===i.UNSIGNED_INT||K.gpuType===no;if(K.isInterleavedBufferAttribute){let he=K.data,we=he.stride,Pe=K.offset;if(he.isInstancedInterleavedBuffer){for(let E=0;E<q.locationSize;E++)p(q.location+E,he.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let E=0;E<q.locationSize;E++)u(q.location+E);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let E=0;E<q.locationSize;E++)f(q.location+E,fe/q.locationSize,Te,Z,we*oe,(Pe+fe/q.locationSize*E)*oe,ce)}else{if(K.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)p(q.location+he,K.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let he=0;he<q.locationSize;he++)u(q.location+he);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let he=0;he<q.locationSize;he++)f(q.location+he,fe/q.locationSize,Te,Z,fe*oe,fe/q.locationSize*he*oe,ce)}}else if(H!==void 0){let Z=H[j];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(q.location,Z);break;case 3:i.vertexAttrib3fv(q.location,Z);break;case 4:i.vertexAttrib4fv(q.location,Z);break;default:i.vertexAttrib1fv(q.location,Z)}}}}d()})(g,x,y,_),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let x=n[g];for(let y in x){let _=x[y];for(let b in _)c(_[b].object),delete _[b];delete x[y]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let x=n[g.id];for(let y in x){let _=x[y];for(let b in _)c(_[b].object),delete _[b];delete x[y]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let x in n){let y=n[x];if(y[g.id]===void 0)continue;let _=y[g.id];for(let b in _)c(_[b].object),delete _[b];delete y[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:d}}function Nm(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)r(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,n,1)}}}function Um(i,e,t,n){let r;function s(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(p){return p===qt||n.convert(p)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(p){let d=p===br&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==bn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&p!==Sn&&!d)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function Fm(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Qt,o=new Oe,c={value:null,needsUpdate:!1};function l(h,u,p,d){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=c.value,d!==!0||v===null){let m=p+4*f,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,y=p;x!==f;++x,y+=4)a.copy(h[x]).applyMatrix4(g,o),a.normal.toArray(v,y),v[y+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||r;return r=u,n=h.length,p},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,p){let d=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=i.get(h);if(!r||d===null||d.length===0||s&&!v)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=s?0:n,x=4*g,y=m.clippingState||null;c.value=y,y=l(d,u,x,p);for(let _=0;_!==x;++_)y[_]=t[_];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function Om(i){let e=new WeakMap;function t(r,s){return s===xr?r.mapping=yr:s===eo&&(r.mapping=Ci),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===xr||s===eo){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new ua(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}function id(i,e,t){let n=new nn(i,e,t);return n.texture.mapping=xs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function rd(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function sd(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function zm(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===xr||s===eo,o=s===yr||s===Ci;if(a||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new fo(i)),c=a?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let p=0,d=6;for(let f=0;f<d;f++)u[f]!==void 0&&p++;return p===d})(h)?(t===null&&(t=new fo(i)),c=a?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",n),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function km(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ar("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Hm(i,e,t,n){let r={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete r[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,p=0;if(h!==null){let v=h.array;p=h.version;for(let m=0,g=v.length;m<g;m+=3){let x=v[m+0],y=v[m+1],_=v[m+2];l.push(x,y,y,_,_,x)}}else{if(u===void 0)return;{let v=u.array;p=u.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let x=m+0,y=m+1,_=m+2;l.push(x,y,y,_,_,x)}}}let d=new(hc(l)?Zr:Kr)(l,1);d.version=p;let f=s.get(c);f&&e.remove(f),s.set(c,d)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",a),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Gm(i,e,t){let n,r,s;function a(o,c,l){l!==0&&(i.drawElementsInstanced(n,c,r,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,c){i.drawElements(n,c,r,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<o.length;p++)a(o[p]/s,c[p],h[p]);else{u.multiDrawElementsInstancedWEBGL(n,c,0,r,o,0,h,0,l);let p=0;for(let d=0;d<l;d++)p+=c[d]*h[d];t.update(p,n,1)}}}function Vm(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Wm(i,e,t){let n=new WeakMap,r=new st;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let U=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],x=0;p===!0&&(x=1),d===!0&&(x=2),f===!0&&(x=3);let y=a.attributes.position.count*x,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*_*4*h),T=new $r(b,y,_,h);T.type=Sn,T.needsUpdate=!0;let C=4*x;for(let L=0;L<h;L++){let B=v[L],V=m[L],D=g[L],Y=y*_*4*L;for(let H=0;H<B.count;H++){let j=H*C;p===!0&&(r.fromBufferAttribute(B,H),b[Y+j+0]=r.x,b[Y+j+1]=r.y,b[Y+j+2]=r.z,b[Y+j+3]=0),d===!0&&(r.fromBufferAttribute(V,H),b[Y+j+4]=r.x,b[Y+j+5]=r.y,b[Y+j+6]=r.z,b[Y+j+7]=0),f===!0&&(r.fromBufferAttribute(D,H),b[Y+j+8]=r.x,b[Y+j+9]=r.y,b[Y+j+10]=r.z,b[Y+j+11]=D.itemSize===4?r.w:1)}}u={count:h,texture:T,size:new de(y,_)},n.set(a,u),a.addEventListener("dispose",U)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let p=0;for(let f=0;f<c.length;f++)p+=c[f];let d=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",d),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function jm(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}function wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=od[r];if(s===void 0&&(s=new Float32Array(r),od[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vo(i,e){let t=ld[e];t===void 0&&(t=new Int32Array(e),ld[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),bt(t,n)}}function Zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),bt(t,n)}}function Jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,n))return;cd.set(n),i.uniformMatrix4fv(this.addr,!1,cd),bt(t,n)}}function Qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ef(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function tf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function nf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function rf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function af(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function of(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function lf(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(ad.compareFunction=lc,s=ad):s=Td,t.setTexture2D(e||s,r)}function cf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||wd,r)}function hf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ad,r)}function uf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ed,r)}function df(i,e){i.uniform1fv(this.addr,e)}function pf(i,e){let t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function mf(i,e){let t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function ff(i,e){let t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function gf(i,e){let t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vf(i,e){let t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yf(i,e){let t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xf(i,e){i.uniform1iv(this.addr,e)}function _f(i,e){i.uniform2iv(this.addr,e)}function Mf(i,e){i.uniform3iv(this.addr,e)}function bf(i,e){i.uniform4iv(this.addr,e)}function Sf(i,e){i.uniform1uiv(this.addr,e)}function Tf(i,e){i.uniform2uiv(this.addr,e)}function Ef(i,e){i.uniform3uiv(this.addr,e)}function wf(i,e){i.uniform4uiv(this.addr,e)}function Af(i,e,t){let n=this.cache,r=e.length,s=vo(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),bt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Td,s[a])}function Rf(i,e,t){let n=this.cache,r=e.length,s=vo(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),bt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||wd,s[a])}function Cf(i,e,t){let n=this.cache,r=e.length,s=vo(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),bt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ad,s[a])}function If(i,e,t){let n=this.cache,r=e.length,s=vo(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),bt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ed,s[a])}function dd(i,e){i.seq.push(e),i.map[e.id]=e}function Pf(i,e,t){let n=i.name,r=n.length;for(Mc.lastIndex=0;;){let s=Mc.exec(n),a=Mc.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===r){dd(t,l===void 0?new bc(o,i,e):new Sc(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Tc(o),dd(t,h)),t=h}}}function pd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function fd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),p=Math.min(c+6,l.length);for(let d=u;d<p;d++){let f=d+1;h.push(`${f===c?">":" "} ${f}: ${l[d]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function Df(i,e){let t=(function(n){Ze._getMatrix(md,Ze.workingColorSpace,n);let r=`mat3( ${md.elements.map(s=>s.toFixed(4))} )`;switch(Ze.getTransfer(n)){case Xr:return[r,"LinearTransferOETF"];case et:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Nf(i,e){let t;switch(e){case wu:t="Linear";break;case Au:t="Reinhard";break;case Ru:t="Cineon";break;case Cu:t="ACESFilmic";break;case Pu:t="AgX";break;case Lu:t="Neutral";break;case Iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Uf(){return Ze.getLuminanceCoefficients(mo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${mo.x.toFixed(4)}, ${mo.y.toFixed(4)}, ${mo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ss(i){return i!==""}function gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ec(i){return i.replace(Ff,Bf)}function Bf(i,e){let t=ke[e];if(t===void 0){let n=Of.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Ec(t)}function yd(i){return i.replace(zf,kf)}function kf(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Hf(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(V){let D="SHADOWMAP_TYPE_BASIC";return V.shadowMapType===bl?D="SHADOWMAP_TYPE_PCF":V.shadowMapType===Xa?D="SHADOWMAP_TYPE_PCF_SOFT":V.shadowMapType===Mn&&(D="SHADOWMAP_TYPE_VSM"),D})(t),l=(function(V){let D="ENVMAP_TYPE_CUBE";if(V.envMap)switch(V.envMapMode){case yr:case Ci:D="ENVMAP_TYPE_CUBE";break;case xs:D="ENVMAP_TYPE_CUBE_UV"}return D})(t),h=(function(V){let D="ENVMAP_MODE_REFLECTION";return V.envMap&&V.envMapMode===Ci&&(D="ENVMAP_MODE_REFRACTION"),D})(t),u=(function(V){let D="ENVMAP_BLENDING_NONE";if(V.envMap)switch(V.combine){case Su:D="ENVMAP_BLENDING_MULTIPLY";break;case Tu:D="ENVMAP_BLENDING_MIX";break;case Eu:D="ENVMAP_BLENDING_ADD"}return D})(t),p=(function(V){let D=V.envMapCubeUVHeight;if(D===null)return null;let Y=Math.log2(D)-2,H=1/D;return{texelWidth:1/(3*Math.max(Math.pow(2,Y),112)),texelHeight:H,maxMip:Y}})(t),d=(function(V){return[V.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",V.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)})(t),f=(function(V){let D=[];for(let Y in V){let H=V[Y];H!==!1&&D.push("#define "+Y+" "+H)}return D.join(`
`)})(s),v=r.createProgram(),m,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ss).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ss).join(`
`),g.length>0&&(g+=`
`)):(m=[xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),g=[xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Hn?Nf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Df("linearToOutputTexel",t.outputColorSpace),Uf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ss).join(`
`)),a=Ec(a),a=gd(a,t),a=vd(a,t),o=Ec(o),o=gd(o,t),o=vd(o,t),a=yd(a),o=yd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+m+a,_=x+g+o,b=pd(r,r.VERTEX_SHADER,y),T=pd(r,r.FRAGMENT_SHADER,_);function C(V){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(v)||"",Y=r.getShaderInfoLog(b)||"",H=r.getShaderInfoLog(T)||"",j=D.trim(),q=Y.trim(),K=H.trim(),Z=!0,fe=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,b,T);else{let xe=fd(r,b,"vertex"),Me=fd(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+j+`
`+xe+`
`+Me)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):q!==""&&K!==""||(fe=!1);fe&&(V.diagnostics={runnable:Z,programLog:j,vertexShader:{log:q,prefix:m},fragmentShader:{log:K,prefix:g}})}r.deleteShader(b),r.deleteShader(T),U=new Er(r,v),L=(function(D,Y){let H={},j=D.getProgramParameter(Y,D.ACTIVE_ATTRIBUTES);for(let q=0;q<j;q++){let K=D.getActiveAttrib(Y,q),Z=K.name,fe=1;K.type===D.FLOAT_MAT2&&(fe=2),K.type===D.FLOAT_MAT3&&(fe=3),K.type===D.FLOAT_MAT4&&(fe=4),H[Z]={type:K.type,location:D.getAttribLocation(Y,Z),locationSize:fe}}return H})(r,v)}let U,L;r.attachShader(v,b),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return U===void 0&&C(this),U},this.getAttributes=function(){return L===void 0&&C(this),L};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(v,37297)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lf++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=T,this}function Vf(i,e,t,n,r,s,a){let o=new lr,c=new wc,l=new Set,h=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,x,y,_){let b=y.fog,T=_.geometry,C=m.isMeshStandardMaterial?y.environment:null,U=(m.isMeshStandardMaterial?t:e).get(m.envMap||C),L=U&&U.mapping===xs?U.image.height:null,B=f[m.type];m.precision!==null&&(d=r.getMaxPrecision(m.precision),d!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",d,"instead."));let V=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,D=V!==void 0?V.length:0,Y,H,j,q,K=0;if(T.morphAttributes.position!==void 0&&(K=1),T.morphAttributes.normal!==void 0&&(K=2),T.morphAttributes.color!==void 0&&(K=3),B){let it=Tn[B];Y=it.vertexShader,H=it.fragmentShader}else Y=m.vertexShader,H=m.fragmentShader,c.update(m),j=c.getVertexShaderID(m),q=c.getFragmentShaderID(m);let Z=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),xe=_.isInstancedMesh===!0,Me=_.isBatchedMesh===!0,Te=!!m.map,oe=!!m.matcap,ce=!!U,he=!!m.aoMap,we=!!m.lightMap,Pe=!!m.bumpMap,E=!!m.normalMap,S=!!m.displacementMap,z=!!m.emissiveMap,N=!!m.metalnessMap,M=!!m.roughnessMap,R=m.anisotropy>0,P=m.clearcoat>0,I=m.dispersion>0,J=m.iridescence>0,G=m.sheen>0,X=m.transmission>0,ue=R&&!!m.anisotropyMap,_e=P&&!!m.clearcoatMap,F=P&&!!m.clearcoatNormalMap,Q=P&&!!m.clearcoatRoughnessMap,se=J&&!!m.iridescenceMap,W=J&&!!m.iridescenceThicknessMap,ie=G&&!!m.sheenColorMap,ae=G&&!!m.sheenRoughnessMap,ge=!!m.specularMap,re=!!m.specularColorMap,me=!!m.specularIntensityMap,Ae=X&&!!m.transmissionMap,Ke=X&&!!m.thicknessMap,be=!!m.gradientMap,He=!!m.alphaMap,Re=m.alphaTest>0,rt=!!m.alphaHash,mt=!!m.extensions,O=Hn;m.toneMapped&&(Z!==null&&Z.isXRRenderTarget!==!0||(O=i.toneMapping));let nt={shaderID:B,shaderType:m.type,shaderName:m.name,vertexShader:Y,fragmentShader:H,defines:m.defines,customVertexShaderID:j,customFragmentShaderID:q,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:d,batching:Me,batchingColor:Me&&_._colorsTexture!==null,instancing:xe,instancingColor:xe&&_.instanceColor!==null,instancingMorph:xe&&_.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Si,alphaToCoverage:!!m.alphaToCoverage,map:Te,matcap:oe,envMap:ce,envMapMode:ce&&U.mapping,envMapCubeUVHeight:L,aoMap:he,lightMap:we,bumpMap:Pe,normalMap:E,displacementMap:p&&S,emissiveMap:z,normalMapObjectSpace:E&&m.normalMapType===Bu,normalMapTangentSpace:E&&m.normalMapType===Ou,metalnessMap:N,roughnessMap:M,anisotropy:R,anisotropyMap:ue,clearcoat:P,clearcoatMap:_e,clearcoatNormalMap:F,clearcoatRoughnessMap:Q,dispersion:I,iridescence:J,iridescenceMap:se,iridescenceThicknessMap:W,sheen:G,sheenColorMap:ie,sheenRoughnessMap:ae,specularMap:ge,specularColorMap:re,specularIntensityMap:me,transmission:X,transmissionMap:Ae,thicknessMap:Ke,gradientMap:be,opaque:m.transparent===!1&&m.blending===vs&&m.alphaToCoverage===!1,alphaMap:He,alphaTest:Re,alphaHash:rt,combine:m.combine,mapUv:Te&&v(m.map.channel),aoMapUv:he&&v(m.aoMap.channel),lightMapUv:we&&v(m.lightMap.channel),bumpMapUv:Pe&&v(m.bumpMap.channel),normalMapUv:E&&v(m.normalMap.channel),displacementMapUv:S&&v(m.displacementMap.channel),emissiveMapUv:z&&v(m.emissiveMap.channel),metalnessMapUv:N&&v(m.metalnessMap.channel),roughnessMapUv:M&&v(m.roughnessMap.channel),anisotropyMapUv:ue&&v(m.anisotropyMap.channel),clearcoatMapUv:_e&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:F&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:W&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ae&&v(m.sheenRoughnessMap.channel),specularMapUv:ge&&v(m.specularMap.channel),specularColorMapUv:re&&v(m.specularColorMap.channel),specularIntensityMapUv:me&&v(m.specularIntensityMap.channel),transmissionMapUv:Ae&&v(m.transmissionMap.channel),thicknessMapUv:Ke&&v(m.thicknessMap.channel),alphaMapUv:He&&v(m.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(E||R),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!T.attributes.uv&&(Te||He),fog:!!b,useFog:m.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:_.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:K,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:O,decodeVideoTexture:Te&&m.map.isVideoTexture===!0&&Ze.getTransfer(m.map.colorSpace)===et,decodeVideoTextureEmissive:z&&m.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(m.emissiveMap.colorSpace)===et,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===rn,flipSided:m.side===Xt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:mt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&m.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)g.push(x),g.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)})(g,m),(function(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,m),g.push(i.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],x;if(g){let y=Tn[g];x=$u.clone(y.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,g){let x;for(let y=0,_=h.length;y<_;y++){let b=h[y];if(b.cacheKey===g){x=b,++x.usedTimes;break}}return x===void 0&&(x=new Hf(i,g,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes===0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:h,dispose:function(){c.dispose()}}}function Wf(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _d(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Md(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,c,l,h,u){let p=i[e];return p===void 0?(p={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},i[e]=p):(p.id=a.id,p.object=a,p.geometry=o,p.material=c,p.groupOrder=l,p.renderOrder=a.renderOrder,p.z=h,p.group=u),e++,p}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,c,l,h,u){let p=s(a,o,c,l,h,u);c.transmission>0?n.push(p):c.transparent===!0?r.push(p):t.push(p)},unshift:function(a,o,c,l,h,u){let p=s(a,o,c,l,h,u);c.transmission>0?n.unshift(p):c.transparent===!0?r.unshift(p):t.unshift(p)},finish:function(){for(let a=e,o=i.length;a<o;a++){let c=i[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||jf),n.length>1&&n.sort(o||_d),r.length>1&&r.sort(o||_d)}}}function Xf(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Md,i.set(e,[r])):t>=n.length?(r=new Md,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function qf(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Ue};break;case"SpotLight":t={position:new w,direction:new w,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new w,halfWidth:new w,halfHeight:new w}}return i[e.id]=t,t}}}function $f(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kf(i){let e=new qf,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new w);let r=new w,s=new Le,a=new Le;return{setup:function(o){let c=0,l=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,p=0,d=0,f=0,v=0,m=0,g=0,x=0,y=0,_=0,b=0;o.sort($f);for(let C=0,U=o.length;C<U;C++){let L=o[C],B=L.color,V=L.intensity,D=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=B.r*V,l+=B.g*V,h+=B.b*V;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],V);b++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,q=t.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.directionalShadow[u]=q,n.directionalShadowMap[u]=Y,n.directionalShadowMatrix[u]=L.shadow.matrix,m++}n.directional[u]=H,u++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(B).multiplyScalar(V),H.distance=D,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[d]=H;let j=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,j.updateMatrices(L),L.castShadow&&_++),n.spotLightMatrix[d]=j.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.spotShadow[d]=q,n.spotShadowMap[d]=Y,x++}d++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(B).multiplyScalar(V),H.halfWidth.set(.5*L.width,0,0),H.halfHeight.set(0,.5*L.height,0),n.rectArea[f]=H,f++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let j=L.shadow,q=t.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=L.shadow.matrix,g++}n.point[p]=H,p++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(V),H.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[v]=H,v++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let T=n.hash;T.directionalLength===u&&T.pointLength===p&&T.spotLength===d&&T.rectAreaLength===f&&T.hemiLength===v&&T.numDirectionalShadows===m&&T.numPointShadows===g&&T.numSpotShadows===x&&T.numSpotMaps===y&&T.numLightProbes===b||(n.directional.length=u,n.spot.length=d,n.rectArea.length=f,n.point.length=p,n.hemi.length=v,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=x+y-_,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=b,T.directionalLength=u,T.pointLength=p,T.spotLength=d,T.rectAreaLength=f,T.hemiLength=v,T.numDirectionalShadows=m,T.numPointShadows=g,T.numSpotShadows=x,T.numSpotMaps=y,T.numLightProbes=b,n.version=Yf++)},setupView:function(o,c){let l=0,h=0,u=0,p=0,d=0,f=c.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let x=n.directional[l];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),l++}else if(g.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),a.identity(),s.copy(g.matrixWorld),s.premultiply(f),a.extractRotation(s),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(g.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let x=n.hemi[d];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(f),d++}}},state:n}}function bd(i){let e=new Kf(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Zf(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new bd(i),e.set(t,[s])):n>=r.length?(s=new bd(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}function Jf(i,e,t){let n=new oi,r=new de,s=new de,a=new st,o=new Na({depthPacking:Fu}),c=new Ua,l={},h=t.maxTextureSize,u={[gr]:Xt,[Xt]:gr,[rn]:rn},p=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:`void main() {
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
}`}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let f=new tt;f.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pt(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bl;let g=this.type;function x(T,C){let U=e.update(v);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new nn(r.x,r.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,U,p,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,U,d,v,null)}function y(T,C,U,L){let B=null,V=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(V!==void 0)B=V;else if(B=U.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=B.uuid,Y=C.uuid,H=l[D];H===void 0&&(H={},l[D]=H);let j=H[Y];j===void 0&&(j=B.clone(),H[Y]=j,C.addEventListener("dispose",b)),B=j}return B.visible=C.visible,B.wireframe=C.wireframe,B.side=L===Mn?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:u[C.side],B.alphaMap=C.alphaMap,B.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,B.map=C.map,B.clipShadows=C.clipShadows,B.clippingPlanes=C.clippingPlanes,B.clipIntersection=C.clipIntersection,B.displacementMap=C.displacementMap,B.displacementScale=C.displacementScale,B.displacementBias=C.displacementBias,B.wireframeLinewidth=C.wireframeLinewidth,B.linewidth=C.linewidth,U.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(i.properties.get(B).light=U),B}function _(T,C,U,L,B){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===Mn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let D=e.update(T),Y=T.material;if(Array.isArray(Y)){let H=D.groups;for(let j=0,q=H.length;j<q;j++){let K=H[j],Z=Y[K.materialIndex];if(Z&&Z.visible){let fe=y(T,Z,L,B);T.onBeforeShadow(i,T,C,U,D,fe,K),i.renderBufferDirect(U,null,D,fe,T,K),T.onAfterShadow(i,T,C,U,D,fe,K)}}}else if(Y.visible){let H=y(T,Y,L,B);T.onBeforeShadow(i,T,C,U,D,H,null),i.renderBufferDirect(U,null,D,H,T,null),T.onAfterShadow(i,T,C,U,D,H,null)}}let V=T.children;for(let D=0,Y=V.length;D<Y;D++)_(V[D],C,U,L,B)}function b(T){T.target.removeEventListener("dispose",b);for(let C in l){let U=l[C],L=T.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}this.render=function(T,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let L=i.getRenderTarget(),B=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ci),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let Y=g!==Mn&&this.type===Mn,H=g===Mn&&this.type!==Mn;for(let j=0,q=T.length;j<q;j++){let K=T[j],Z=K.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let fe=Z.getFrameExtents();if(r.multiply(fe),s.copy(Z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/fe.x),r.x=s.x*fe.x,Z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/fe.y),r.y=s.y*fe.y,Z.mapSize.y=s.y)),Z.map===null||Y===!0||H===!0){let Me=this.type!==Mn?{minFilter:en,magFilter:en}:{};Z.map!==null&&Z.map.dispose(),Z.map=new nn(r.x,r.y,Me),Z.map.texture.name=K.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let xe=Z.getViewportCount();for(let Me=0;Me<xe;Me++){let Te=Z.getViewport(Me);a.set(s.x*Te.x,s.y*Te.y,s.x*Te.z,s.y*Te.w),D.viewport(a),Z.updateMatrices(K,Me),n=Z.getFrustum(),_(C,U,Z.camera,K,this.type)}Z.isPointLightShadow!==!0&&this.type===Mn&&x(Z,U),Z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,B,V)}}function eg(i,e){let t=new function(){let M=!1,R=new st,P=null,I=new st(0,0,0,0);return{setMask:function(J){P===J||M||(i.colorMask(J,J,J,J),P=J)},setLocked:function(J){M=J},setClear:function(J,G,X,ue,_e){_e===!0&&(J*=ue,G*=ue,X*=ue),R.set(J,G,X,ue),I.equals(R)===!1&&(i.clearColor(J,G,X,ue),I.copy(R))},reset:function(){M=!1,P=null,I.set(-1,0,0,0)}}},n=new function(){let M=!1,R=!1,P=null,I=null,J=null;return{setReversed:function(G){if(R!==G){let X=e.get("EXT_clip_control");G?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),R=G;let ue=J;J=null,this.setClear(ue)}},getReversed:function(){return R},setTest:function(G){G?ce(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(G){P===G||M||(i.depthMask(G),P=G)},setFunc:function(G){if(R&&(G=Qf[G]),I!==G){switch(G){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}I=G}},setLocked:function(G){M=G},setClear:function(G){J!==G&&(R&&(G=1-G),i.clearDepth(G),J=G)},reset:function(){M=!1,P=null,I=null,J=null,R=!1}}},r=new function(){let M=!1,R=null,P=null,I=null,J=null,G=null,X=null,ue=null,_e=null;return{setTest:function(F){M||(F?ce(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(F){R===F||M||(i.stencilMask(F),R=F)},setFunc:function(F,Q,se){P===F&&I===Q&&J===se||(i.stencilFunc(F,Q,se),P=F,I=Q,J=se)},setOp:function(F,Q,se){G===F&&X===Q&&ue===se||(i.stencilOp(F,Q,se),G=F,X=Q,ue=se)},setLocked:function(F){M=F},setClear:function(F){_e!==F&&(i.clearStencil(F),_e=F)},reset:function(){M=!1,R=null,P=null,I=null,J=null,G=null,X=null,ue=null,_e=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,p=!1,d=null,f=null,v=null,m=null,g=null,x=null,y=null,_=new Ue(0,0,0),b=0,T=!1,C=null,U=null,L=null,B=null,V=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,H=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=H>=1):j.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=H>=2);let q=null,K={},Z=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),xe=new st().fromArray(Z),Me=new st().fromArray(fe);function Te(M,R,P,I){let J=new Uint8Array(4),G=i.createTexture();i.bindTexture(M,G),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let X=0;X<P;X++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(R,0,i.RGBA,1,1,I,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(R+X,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return G}let oe={};function ce(M){o[M]!==!0&&(i.enable(M),o[M]=!0)}function he(M){o[M]!==!1&&(i.disable(M),o[M]=!1)}oe[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ce(i.DEPTH_TEST),n.setFunc(ys),S(!1),z(Ml),ce(i.CULL_FACE),E(ci);let we={[vr]:i.FUNC_ADD,[ru]:i.FUNC_SUBTRACT,[su]:i.FUNC_REVERSE_SUBTRACT};we[au]=i.MIN,we[ou]=i.MAX;let Pe={[lu]:i.ZERO,[cu]:i.ONE,[hu]:i.SRC_COLOR,[du]:i.SRC_ALPHA,[yu]:i.SRC_ALPHA_SATURATE,[gu]:i.DST_COLOR,[mu]:i.DST_ALPHA,[uu]:i.ONE_MINUS_SRC_COLOR,[pu]:i.ONE_MINUS_SRC_ALPHA,[vu]:i.ONE_MINUS_DST_COLOR,[fu]:i.ONE_MINUS_DST_ALPHA,[xu]:i.CONSTANT_COLOR,[_u]:i.ONE_MINUS_CONSTANT_COLOR,[Mu]:i.CONSTANT_ALPHA,[bu]:i.ONE_MINUS_CONSTANT_ALPHA};function E(M,R,P,I,J,G,X,ue,_e,F){if(M!==ci){if(p===!1&&(ce(i.BLEND),p=!0),M===iu)J=J||R,G=G||P,X=X||I,R===f&&J===g||(i.blendEquationSeparate(we[R],we[J]),f=R,g=J),P===v&&I===m&&G===x&&X===y||(i.blendFuncSeparate(Pe[P],Pe[I],Pe[G],Pe[X]),v=P,m=I,x=G,y=X),ue.equals(_)!==!1&&_e===b||(i.blendColor(ue.r,ue.g,ue.b,_e),_.copy(ue),b=_e),d=M,T=!1;else if(M!==d||F!==T){if(f===vr&&g===vr||(i.blendEquation(i.FUNC_ADD),f=vr,g=vr),F)switch(M){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFunc(i.ONE,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}v=null,m=null,x=null,y=null,_.set(0,0,0),b=0,d=M,T=F}}else p===!0&&(he(i.BLEND),p=!1)}function S(M){C!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),C=M)}function z(M){M!==tu?(ce(i.CULL_FACE),M!==U&&(M===Ml?i.cullFace(i.BACK):M===nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),U=M}function N(M,R,P){M?(ce(i.POLYGON_OFFSET_FILL),B===R&&V===P||(i.polygonOffset(R,P),B=R,V=P)):he(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:ce,disable:he,bindFramebuffer:function(M,R){return c[M]!==R&&(i.bindFramebuffer(M,R),c[M]=R,M===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=R),M===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=R),!0)},drawBuffers:function(M,R){let P=h,I=!1;if(M){P=l.get(R),P===void 0&&(P=[],l.set(R,P));let J=M.textures;if(P.length!==J.length||P[0]!==i.COLOR_ATTACHMENT0){for(let G=0,X=J.length;G<X;G++)P[G]=i.COLOR_ATTACHMENT0+G;P.length=J.length,I=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,I=!0);I&&i.drawBuffers(P)},useProgram:function(M){return u!==M&&(i.useProgram(M),u=M,!0)},setBlending:E,setMaterial:function(M,R){M.side===rn?he(i.CULL_FACE):ce(i.CULL_FACE);let P=M.side===Xt;R&&(P=!P),S(P),M.blending===vs&&M.transparent===!1?E(ci):E(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),t.setMask(M.colorWrite);let I=M.stencilWrite;r.setTest(I),I&&(r.setMask(M.stencilWriteMask),r.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),r.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),N(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:S,setCullFace:z,setLineWidth:function(M){M!==L&&(Y&&i.lineWidth(M),L=M)},setPolygonOffset:N,setScissorTest:function(M){M?ce(i.SCISSOR_TEST):he(i.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=i.TEXTURE0+D-1),q!==M&&(i.activeTexture(M),q=M)},bindTexture:function(M,R,P){P===void 0&&(P=q===null?i.TEXTURE0+D-1:q);let I=K[P];I===void 0&&(I={type:void 0,texture:void 0},K[P]=I),I.type===M&&I.texture===R||(q!==P&&(i.activeTexture(P),q=P),i.bindTexture(M,R||oe[M]),I.type=M,I.texture=R)},unbindTexture:function(){let M=K[q];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,R){let P=a.get(R);P===void 0&&(P=new WeakMap,a.set(R,P));let I=P.get(M);I===void 0&&(I=i.getUniformBlockIndex(R,M.name),P.set(M,I))},uniformBlockBinding:function(M,R){let P=a.get(R).get(M);s.get(R)!==P&&(i.uniformBlockBinding(R,P,M.__bindingPointIndex),s.set(R,P))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){xe.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),xe.copy(M))},viewport:function(M){Me.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),Me.copy(M))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},q=null,K={},c={},l=new WeakMap,h=[],u=null,p=!1,d=null,f=null,v=null,m=null,g=null,x=null,y=null,_=new Ue(0,0,0),b=0,T=!1,C=null,U=null,L=null,B=null,V=null,xe.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function tg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,S){return d?new OffscreenCanvas(E,S):Yr("canvas")}function v(E,S,z){let N=1,M=Pe(E);if((M.width>z||M.height>z)&&(N=z/Math.max(M.width,M.height)),N<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let R=Math.floor(N*M.width),P=Math.floor(N*M.height);u===void 0&&(u=f(R,P));let I=S?f(R,P):u;return I.width=R,I.height=P,I.getContext("2d").drawImage(E,0,0,R,P),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+R+"x"+P+")."),I}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),E}return E}function m(E){return E.generateMipmaps}function g(E){i.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,S,z,N,M=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let R=S;if(S===i.RED&&(z===i.FLOAT&&(R=i.R32F),z===i.HALF_FLOAT&&(R=i.R16F),z===i.UNSIGNED_BYTE&&(R=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(R=i.R8UI),z===i.UNSIGNED_SHORT&&(R=i.R16UI),z===i.UNSIGNED_INT&&(R=i.R32UI),z===i.BYTE&&(R=i.R8I),z===i.SHORT&&(R=i.R16I),z===i.INT&&(R=i.R32I)),S===i.RG&&(z===i.FLOAT&&(R=i.RG32F),z===i.HALF_FLOAT&&(R=i.RG16F),z===i.UNSIGNED_BYTE&&(R=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(R=i.RG8UI),z===i.UNSIGNED_SHORT&&(R=i.RG16UI),z===i.UNSIGNED_INT&&(R=i.RG32UI),z===i.BYTE&&(R=i.RG8I),z===i.SHORT&&(R=i.RG16I),z===i.INT&&(R=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(R=i.RGB8UI),z===i.UNSIGNED_SHORT&&(R=i.RGB16UI),z===i.UNSIGNED_INT&&(R=i.RGB32UI),z===i.BYTE&&(R=i.RGB8I),z===i.SHORT&&(R=i.RGB16I),z===i.INT&&(R=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(R=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(R=i.RGBA16UI),z===i.UNSIGNED_INT&&(R=i.RGBA32UI),z===i.BYTE&&(R=i.RGBA8I),z===i.SHORT&&(R=i.RGBA16I),z===i.INT&&(R=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(R=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(R=i.R11F_G11F_B10F)),S===i.RGBA){let P=M?Xr:Ze.getTransfer(N);z===i.FLOAT&&(R=i.RGBA32F),z===i.HALF_FLOAT&&(R=i.RGBA16F),z===i.UNSIGNED_BYTE&&(R=P===et?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(R=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(R=i.RGB5_A1)}return R!==i.R16F&&R!==i.R32F&&R!==i.RG16F&&R!==i.RG32F&&R!==i.RGBA16F&&R!==i.RGBA32F||e.get("EXT_color_buffer_float"),R}function _(E,S){let z;return E?S===null||S===Pi||S===Sr?z=i.DEPTH24_STENCIL8:S===Sn?z=i.DEPTH32F_STENCIL8:S===Mr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Pi||S===Sr?z=i.DEPTH_COMPONENT24:S===Sn?z=i.DEPTH_COMPONENT32F:S===Mr&&(z=i.DEPTH_COMPONENT16),z}function b(E,S){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==en&&E.minFilter!==tn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function T(E){let S=E.target;S.removeEventListener("dispose",T),(function(z){let N=n.get(z);if(N.__webglInit===void 0)return;let M=z.source,R=p.get(M);if(R){let P=R[N.__cacheKey];P.usedTimes--,P.usedTimes===0&&U(z),Object.keys(R).length===0&&p.delete(M)}n.remove(z)})(S),S.isVideoTexture&&h.delete(S)}function C(E){let S=E.target;S.removeEventListener("dispose",C),(function(z){let N=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(N.__webglFramebuffer[R]))for(let P=0;P<N.__webglFramebuffer[R].length;P++)i.deleteFramebuffer(N.__webglFramebuffer[R][P]);else i.deleteFramebuffer(N.__webglFramebuffer[R]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[R])}else{if(Array.isArray(N.__webglFramebuffer))for(let R=0;R<N.__webglFramebuffer.length;R++)i.deleteFramebuffer(N.__webglFramebuffer[R]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let R=0;R<N.__webglColorRenderbuffer.length;R++)N.__webglColorRenderbuffer[R]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[R]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let M=z.textures;for(let R=0,P=M.length;R<P;R++){let I=n.get(M[R]);I.__webglTexture&&(i.deleteTexture(I.__webglTexture),a.memory.textures--),n.remove(M[R])}n.remove(z)})(S)}function U(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let z=E.source;delete p.get(z)[S.__cacheKey],a.memory.textures--}let L=0;function B(E,S){let z=n.get(E);if(E.isVideoTexture&&(function(N){let M=a.render.frame;h.get(N)!==M&&(h.set(N,M),N.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let N=E.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void K(z,E,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}let V={[nr]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[ir]:i.MIRRORED_REPEAT},D={[en]:i.NEAREST,[to]:i.NEAREST_MIPMAP_NEAREST,[Ii]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[_r]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Y={[zu]:i.NEVER,[ju]:i.ALWAYS,[ku]:i.LESS,[lc]:i.LEQUAL,[Hu]:i.EQUAL,[Wu]:i.GEQUAL,[Gu]:i.GREATER,[Vu]:i.NOTEQUAL};function H(E,S){if(S.type!==Sn||e.has("OES_texture_float_linear")!==!1||S.magFilter!==tn&&S.magFilter!==_r&&S.magFilter!==Ii&&S.magFilter!==Gn&&S.minFilter!==tn&&S.minFilter!==_r&&S.minFilter!==Ii&&S.minFilter!==Gn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,V[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,V[S.wrapT]),E!==i.TEXTURE_3D&&E!==i.TEXTURE_2D_ARRAY||i.texParameteri(E,i.TEXTURE_WRAP_R,V[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,D[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,D[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Y[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==Ii&&S.minFilter!==Gn||S.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function j(E,S){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",T));let N=S.source,M=p.get(N);M===void 0&&(M={},p.set(N,M));let R=(function(P){let I=[];return I.push(P.wrapS),I.push(P.wrapT),I.push(P.wrapR||0),I.push(P.magFilter),I.push(P.minFilter),I.push(P.anisotropy),I.push(P.internalFormat),I.push(P.format),I.push(P.type),I.push(P.generateMipmaps),I.push(P.premultiplyAlpha),I.push(P.flipY),I.push(P.unpackAlignment),I.push(P.colorSpace),I.join()})(S);if(R!==E.__cacheKey){M[R]===void 0&&(M[R]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),M[R].usedTimes++;let P=M[E.__cacheKey];P!==void 0&&(M[E.__cacheKey].usedTimes--,P.usedTimes===0&&U(S)),E.__cacheKey=R,E.__webglTexture=M[R].texture}return z}function q(E,S,z){return Math.floor(Math.floor(E/z)/S)}function K(E,S,z){let N=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(N=i.TEXTURE_3D);let M=j(E,S),R=S.source;t.bindTexture(N,E.__webglTexture,i.TEXTURE0+z);let P=n.get(R);if(R.version!==P.__version||M===!0){t.activeTexture(i.TEXTURE0+z);let I=Ze.getPrimaries(Ze.workingColorSpace),J=S.colorSpace===Vn?null:Ze.getPrimaries(S.colorSpace),G=S.colorSpace===Vn||I===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let X=v(S.image,!1,r.maxTextureSize);X=we(S,X);let ue=s.convert(S.format,S.colorSpace),_e=s.convert(S.type),F,Q=y(S.internalFormat,ue,_e,S.colorSpace,S.isVideoTexture);H(N,S);let se=S.mipmaps,W=S.isVideoTexture!==!0,ie=P.__version===void 0||M===!0,ae=R.dataReady,ge=b(S,X);if(S.isDepthTexture)Q=_(S.format===Ms,S.type),ie&&(W?t.texStorage2D(i.TEXTURE_2D,1,Q,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,Q,X.width,X.height,0,ue,_e,null));else if(S.isDataTexture)if(se.length>0){W&&ie&&t.texStorage2D(i.TEXTURE_2D,ge,Q,se[0].width,se[0].height);for(let re=0,me=se.length;re<me;re++)F=se[re],W?ae&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,F.width,F.height,ue,_e,F.data):t.texImage2D(i.TEXTURE_2D,re,Q,F.width,F.height,0,ue,_e,F.data);S.generateMipmaps=!1}else W?(ie&&t.texStorage2D(i.TEXTURE_2D,ge,Q,X.width,X.height),ae&&(function(re,me,Ae,Ke){let be=re.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,Ae,Ke,me.data);else{be.sort((O,nt)=>O.start-nt.start);let He=0;for(let O=1;O<be.length;O++){let nt=be[He],it=be[O],Je=nt.start+nt.count,zt=q(it.start,me.width,4),mn=q(nt.start,me.width,4);it.start<=Je+1&&zt===mn&&q(it.start+it.count-1,me.width,4)===zt?nt.count=Math.max(nt.count,it.start+it.count-nt.start):(++He,be[He]=it)}be.length=He+1;let Re=i.getParameter(i.UNPACK_ROW_LENGTH),rt=i.getParameter(i.UNPACK_SKIP_PIXELS),mt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,me.width);for(let O=0,nt=be.length;O<nt;O++){let it=be[O],Je=Math.floor(it.start/4),zt=Math.ceil(it.count/4),mn=Je%me.width,Wn=Math.floor(Je/me.width),Is=zt;i.pixelStorei(i.UNPACK_SKIP_PIXELS,mn),i.pixelStorei(i.UNPACK_SKIP_ROWS,Wn),t.texSubImage2D(i.TEXTURE_2D,0,mn,Wn,Is,1,Ae,Ke,me.data)}re.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}})(S,X,ue,_e)):t.texImage2D(i.TEXTURE_2D,0,Q,X.width,X.height,0,ue,_e,X.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){W&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Q,se[0].width,se[0].height,X.depth);for(let re=0,me=se.length;re<me;re++)if(F=se[re],S.format!==qt)if(ue!==null)if(W){if(ae)if(S.layerUpdates.size>0){let Ae=mc(F.width,F.height,S.format,S.type);for(let Ke of S.layerUpdates){let be=F.data.subarray(Ke*Ae/F.data.BYTES_PER_ELEMENT,(Ke+1)*Ae/F.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Ke,F.width,F.height,1,ue,be)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,F.width,F.height,X.depth,ue,F.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Q,F.width,F.height,X.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,F.width,F.height,X.depth,ue,_e,F.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Q,F.width,F.height,X.depth,0,ue,_e,F.data)}else{W&&ie&&t.texStorage2D(i.TEXTURE_2D,ge,Q,se[0].width,se[0].height);for(let re=0,me=se.length;re<me;re++)F=se[re],S.format!==qt?ue!==null?W?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,F.width,F.height,ue,F.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Q,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?ae&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,F.width,F.height,ue,_e,F.data):t.texImage2D(i.TEXTURE_2D,re,Q,F.width,F.height,0,ue,_e,F.data)}else if(S.isDataArrayTexture)if(W){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Q,X.width,X.height,X.depth),ae)if(S.layerUpdates.size>0){let re=mc(X.width,X.height,S.format,S.type);for(let me of S.layerUpdates){let Ae=X.data.subarray(me*re/X.data.BYTES_PER_ELEMENT,(me+1)*re/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,X.width,X.height,1,ue,_e,Ae)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ue,_e,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,X.width,X.height,X.depth,0,ue,_e,X.data);else if(S.isData3DTexture)W?(ie&&t.texStorage3D(i.TEXTURE_3D,ge,Q,X.width,X.height,X.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ue,_e,X.data)):t.texImage3D(i.TEXTURE_3D,0,Q,X.width,X.height,X.depth,0,ue,_e,X.data);else if(S.isFramebufferTexture){if(ie)if(W)t.texStorage2D(i.TEXTURE_2D,ge,Q,X.width,X.height);else{let re=X.width,me=X.height;for(let Ae=0;Ae<ge;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Q,re,me,0,ue,_e,null),re>>=1,me>>=1}}else if(se.length>0){if(W&&ie){let re=Pe(se[0]);t.texStorage2D(i.TEXTURE_2D,ge,Q,re.width,re.height)}for(let re=0,me=se.length;re<me;re++)F=se[re],W?ae&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ue,_e,F):t.texImage2D(i.TEXTURE_2D,re,Q,ue,_e,F);S.generateMipmaps=!1}else if(W){if(ie){let re=Pe(X);t.texStorage2D(i.TEXTURE_2D,ge,Q,re.width,re.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,_e,X)}else t.texImage2D(i.TEXTURE_2D,0,Q,ue,_e,X);m(S)&&g(N),P.__version=R.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Z(E,S,z,N,M,R){let P=s.convert(z.format,z.colorSpace),I=s.convert(z.type),J=y(z.internalFormat,P,I,z.colorSpace),G=n.get(S),X=n.get(z);if(X.__renderTarget=S,!G.__hasExternalTextures){let ue=Math.max(1,S.width>>R),_e=Math.max(1,S.height>>R);M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?t.texImage3D(M,R,J,ue,_e,S.depth,0,P,I,null):t.texImage2D(M,R,J,ue,_e,0,P,I,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),he(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,M,X.__webglTexture,0,ce(S)):(M===i.TEXTURE_2D||M>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,M,X.__webglTexture,R),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(E,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let N=S.depthTexture,M=N&&N.isDepthTexture?N.type:null,R=_(S.stencilBuffer,M),P=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=ce(S);he(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I,R,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,I,R,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,R,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,E)}else{let N=S.textures;for(let M=0;M<N.length;M++){let R=N[M],P=s.convert(R.format,R.colorSpace),I=s.convert(R.type),J=y(R.internalFormat,P,I,R.colorSpace),G=ce(S);z&&he(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,G,J,S.width,S.height):he(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!S.depthTexture||!S.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(S.depthTexture);z.__renderTarget=S,z.__webglTexture&&S.depthTexture.image.width===S.width&&S.depthTexture.image.height===S.height||(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let N=z.__webglTexture,M=ce(S);if(S.depthTexture.format===_s)he(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,N,0,M):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,N,0);else{if(S.depthTexture.format!==Ms)throw new Error("Unknown depthTexture format");he(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,N,0,M):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,N,0)}}function Me(E){let S=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let N=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),N){let M=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,N.removeEventListener("dispose",M)};N.addEventListener("dispose",M),S.__depthDisposeCallback=M}S.__boundDepthTexture=N}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let N=E.texture.mipmaps;N&&N.length>0?xe(S.__webglFramebuffer[0],E):xe(S.__webglFramebuffer,E)}else if(z){S.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[N]),S.__webglDepthbuffer[N]===void 0)S.__webglDepthbuffer[N]=i.createRenderbuffer(),fe(S.__webglDepthbuffer[N],E,!1);else{let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=S.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,R)}}else{let N=E.texture.mipmaps;if(N&&N.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),fe(S.__webglDepthbuffer,E,!1);else{let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,R)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}let Te=[],oe=[];function ce(E){return Math.min(r.maxSamples,E.samples)}function he(E){let S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function we(E,S){let z=E.colorSpace,N=E.format,M=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Si&&z!==Vn&&(Ze.getTransfer(z)===et?N===qt&&M===bn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Pe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=function(){let E=L;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),L+=1,E},this.resetTextureUnits=function(){L=0},this.setTexture2D=B,this.setTexture2DArray=function(E,S){let z=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version?K(z,E,S):t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)},this.setTexture3D=function(E,S){let z=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version?K(z,E,S):t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)},this.setTextureCube=function(E,S){let z=n.get(E);E.version>0&&z.__version!==E.version?(function(N,M,R){if(M.image.length!==6)return;let P=j(N,M),I=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+R);let J=n.get(I);if(I.version!==J.__version||P===!0){t.activeTexture(i.TEXTURE0+R);let G=Ze.getPrimaries(Ze.workingColorSpace),X=M.colorSpace===Vn?null:Ze.getPrimaries(M.colorSpace),ue=M.colorSpace===Vn||G===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let _e=M.isCompressedTexture||M.image[0].isCompressedTexture,F=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let be=0;be<6;be++)Q[be]=_e||F?F?M.image[be].image:M.image[be]:v(M.image[be],!0,r.maxCubemapSize),Q[be]=we(M,Q[be]);let se=Q[0],W=s.convert(M.format,M.colorSpace),ie=s.convert(M.type),ae=y(M.internalFormat,W,ie,M.colorSpace),ge=M.isVideoTexture!==!0,re=J.__version===void 0||P===!0,me=I.dataReady,Ae,Ke=b(M,se);if(H(i.TEXTURE_CUBE_MAP,M),_e){ge&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,ae,se.width,se.height);for(let be=0;be<6;be++){Ae=Q[be].mipmaps;for(let He=0;He<Ae.length;He++){let Re=Ae[He];M.format!==qt?W!==null?ge?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He,0,0,Re.width,Re.height,W,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He,ae,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He,0,0,Re.width,Re.height,W,ie,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He,ae,Re.width,Re.height,0,W,ie,Re.data)}}}else{if(Ae=M.mipmaps,ge&&re){Ae.length>0&&Ke++;let be=Pe(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,ae,be.width,be.height)}for(let be=0;be<6;be++)if(F){ge?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Q[be].width,Q[be].height,W,ie,Q[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ae,Q[be].width,Q[be].height,0,W,ie,Q[be].data);for(let He=0;He<Ae.length;He++){let Re=Ae[He].image[be].image;ge?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He+1,0,0,Re.width,Re.height,W,ie,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He+1,ae,Re.width,Re.height,0,W,ie,Re.data)}}else{ge?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,W,ie,Q[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ae,W,ie,Q[be]);for(let He=0;He<Ae.length;He++){let Re=Ae[He];ge?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He+1,0,0,W,ie,Re.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He+1,ae,W,ie,Re.image[be])}}}m(M)&&g(i.TEXTURE_CUBE_MAP),J.__version=I.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version})(z,E,S):t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)},this.rebindTextures=function(E,S,z){let N=n.get(E);S!==void 0&&Z(N.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Me(E)},this.setupRenderTarget=function(E){let S=E.texture,z=n.get(E),N=n.get(S);E.addEventListener("dispose",C);let M=E.textures,R=E.isWebGLCubeRenderTarget===!0,P=M.length>1;if(P||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=S.version,a.memory.textures++),R){z.__webglFramebuffer=[];for(let I=0;I<6;I++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[I]=[];for(let J=0;J<S.mipmaps.length;J++)z.__webglFramebuffer[I][J]=i.createFramebuffer()}else z.__webglFramebuffer[I]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let I=0;I<S.mipmaps.length;I++)z.__webglFramebuffer[I]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(P)for(let I=0,J=M.length;I<J;I++){let G=n.get(M[I]);G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&he(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let I=0;I<M.length;I++){let J=M[I];z.__webglColorRenderbuffer[I]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[I]);let G=s.convert(J.format,J.colorSpace),X=s.convert(J.type),ue=y(J.internalFormat,G,X,J.colorSpace,E.isXRRenderTarget===!0),_e=ce(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,ue,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,z.__webglColorRenderbuffer[I])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(R){t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),H(i.TEXTURE_CUBE_MAP,S);for(let I=0;I<6;I++)if(S.mipmaps&&S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)Z(z.__webglFramebuffer[I][J],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,J);else Z(z.__webglFramebuffer[I],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(S)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(P){for(let I=0,J=M.length;I<J;I++){let G=M[I],X=n.get(G),ue=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,X.__webglTexture),H(ue,G),Z(z.__webglFramebuffer,E,G,i.COLOR_ATTACHMENT0+I,ue,0),m(G)&&g(ue)}t.unbindTexture()}else{let I=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,N.__webglTexture),H(I,S),S.mipmaps&&S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)Z(z.__webglFramebuffer[J],E,S,i.COLOR_ATTACHMENT0,I,J);else Z(z.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,I,0);m(S)&&g(I),t.unbindTexture()}E.depthBuffer&&Me(E)},this.updateRenderTargetMipmap=function(E){let S=E.textures;for(let z=0,N=S.length;z<N;z++){let M=S[z];if(m(M)){let R=x(E),P=n.get(M).__webglTexture;t.bindTexture(R,P),g(R),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(he(E)===!1){let S=E.textures,z=E.width,N=E.height,M=i.COLOR_BUFFER_BIT,R=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=n.get(E),I=S.length>1;if(I)for(let G=0;G<S.length;G++)t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,P.__webglMultisampledFramebuffer);let J=E.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,P.__webglFramebuffer);for(let G=0;G<S.length;G++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(M|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(M|=i.STENCIL_BUFFER_BIT)),I){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,P.__webglColorRenderbuffer[G]);let X=n.get(S[G]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,z,N,0,0,z,N,M,i.NEAREST),c===!0&&(Te.length=0,oe.length=0,Te.push(i.COLOR_ATTACHMENT0+G),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Te.push(R),oe.push(R),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),I)for(let G=0;G<S.length;G++){t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,P.__webglColorRenderbuffer[G]);let X=n.get(S[G]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,P.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=he}function ng(i,e){return{convert:function(t,n=Vn){let r,s=Ze.getTransfer(n);if(t===bn)return i.UNSIGNED_BYTE;if(t===io)return i.UNSIGNED_SHORT_4_4_4_4;if(t===ro)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Il)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Al)return i.BYTE;if(t===Rl)return i.SHORT;if(t===Mr)return i.UNSIGNED_SHORT;if(t===no)return i.INT;if(t===Pi)return i.UNSIGNED_INT;if(t===Sn)return i.FLOAT;if(t===br)return i.HALF_FLOAT;if(t===Du)return i.ALPHA;if(t===Nu)return i.RGB;if(t===qt)return i.RGBA;if(t===_s)return i.DEPTH_COMPONENT;if(t===Ms)return i.DEPTH_STENCIL;if(t===Pl)return i.RED;if(t===so)return i.RED_INTEGER;if(t===Uu)return i.RG;if(t===Ll)return i.RG_INTEGER;if(t===Dl)return i.RGBA_INTEGER;if(t===ao||t===oo||t===lo||t===co)if(s===et){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Nl||t===Ul||t===Fl||t===Ol){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Bl||t===zl||t===kl){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Bl||t===zl)return s===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===kl)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Hl||t===Gl||t===Vl||t===Wl||t===jl||t===Xl||t===ql||t===Yl||t===$l||t===Kl||t===Zl||t===Jl||t===Ql||t===ec){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Hl)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Gl)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Vl)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Wl)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===jl)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Xl)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===ql)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Yl)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===$l)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Kl)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Zl)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Jl)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ql)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===ec)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===tc||t===nc||t===ic){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===tc)return s===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===rc||t===sc||t===ac||t===oc){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(t===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Sr?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}function rg(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===Xt&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===Xt&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(r.envMap.value=o,Ui.copy(c),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),r.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(Ui)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,uc(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Xt&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,s,c)):s.isMeshMatcapMaterial?(n(r,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(l,h,u,p){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*p,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function sg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,p,d,f){let v=u.value,m=p+"_"+d;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=f[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return f[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function l(u){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=48,p.storage=48):u.isMatrix4?(p.boundary=64,p.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),p}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=a.indexOf(p.__bindingPointIndex);a.splice(d,1),i.deleteBuffer(r[p.id]),delete r[p.id],delete s[p.id]}return{bind:function(u,p){let d=p.program;n.uniformBlockBinding(u,d)},update:function(u,p){let d=r[u.id];d===void 0&&((function(m){let g=m.uniforms,x=0,y=16;for(let b=0,T=g.length;b<T;b++){let C=Array.isArray(g[b])?g[b]:[g[b]];for(let U=0,L=C.length;U<L;U++){let B=C[U],V=Array.isArray(B.value)?B.value:[B.value];for(let D=0,Y=V.length;D<Y;D++){let H=l(V[D]),j=x%y,q=j%H.boundary,K=j+q;x+=q,K!==0&&y-K<H.storage&&(x+=y-K),B.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=H.storage}}}let _=x%y;_>0&&(x+=y-_),m.__size=x,m.__cache={}})(u),d=(function(m){let g=(function(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let x=i.createBuffer(),y=m.__size,_=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,x),x})(u),r[u.id]=d,u.addEventListener("dispose",h));let f=p.program;n.updateUBOMapping(u,f);let v=e.render.frame;s[u.id]!==v&&((function(m){let g=r[m.id],x=m.uniforms,y=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let _=0,b=x.length;_<b;_++){let T=Array.isArray(x[_])?x[_]:[x[_]];for(let C=0,U=T.length;C<U;C++){let L=T[C];if(c(L,_,C,y)===!0){let B=L.__offset,V=Array.isArray(L.value)?L.value:[L.value],D=0;for(let Y=0;Y<V.length;Y++){let H=V[Y],j=l(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,B+D,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,D),D+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var ke,ye,Tn,uo,Ni,Pm,ed,bs,gc,td,vc,yc,xc,_c,Fi,Tr,nd,Bm,fo,Td,ad,Ed,wd,Ad,od,ld,cd,hd,ud,bc,Sc,Tc,Mc,Er,Lf,md,mo,Ff,Of,zf,Gf,wc,Ac,Yf,Qf,Rc,Cc,Ui,ig,go,hi=Lo(()=>{fc();fc();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */ke={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ye={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Tn={basic:{uniforms:Nt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Nt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Nt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Nt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Nt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Nt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Nt([ye.points,ye.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Nt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Nt([ye.common,ye.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Nt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Nt([ye.sprite,ye.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Nt([ye.common,ye.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Nt([ye.lights,ye.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Tn.physical={uniforms:Nt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};uo={r:0,b:0,g:0},Ni=new pn,Pm=new Le;ed=[.125,.215,.35,.446,.526,.582],bs=20,gc=new kn,td=new Ue,vc=null,yc=0,xc=0,_c=!1,Fi=(1+Math.sqrt(5))/2,Tr=1/Fi,nd=[new w(-Fi,Tr,0),new w(Fi,Tr,0),new w(-Tr,0,Fi),new w(Tr,0,Fi),new w(0,Fi,-Tr),new w(0,Fi,Tr),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],Bm=new w,fo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Bm}=s;vc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vc,yc,xc),this._renderer.xr.enabled=_c,e.scissorTest=!1,po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===Ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:br,format:qt,colorSpace:Si,depthBuffer:!1},r=id(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+ed.length;for(let p=0;p<u;p++){let d=Math.pow(2,h);c.push(d);let f=1/d;p>a-4?f=ed[p-a+4-1]:p===0&&(f=0),l.push(f);let v=1/(d-2),m=-v,g=1+v,x=[m,m,g,m,g,g,m,m,g,g,m,g],y=6,_=6,b=3,T=2,C=1,U=new Float32Array(b*_*y),L=new Float32Array(T*_*y),B=new Float32Array(C*_*y);for(let D=0;D<y;D++){let Y=D%3*2/3-1,H=D>2?0:-1,j=[Y,H,0,Y+2/3,H,0,Y+2/3,H+1,0,Y,H,0,Y+2/3,H+1,0,Y,H+1,0];U.set(j,b*_*D),L.set(x,T*_*D);let q=[D,D,D,D,D,D];B.set(q,C*_*D)}let V=new tt;V.setAttribute("position",new dt(U,b)),V.setAttribute("uv",new dt(L,T)),V.setAttribute("faceIndex",new dt(B,C)),o.push(V),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(bs),h=new w(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,gc)}_sceneToCubeUV(e,t,n,r,s){let a=new It(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(td),l.toneMapping=Hn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let p=new si({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),d=new pt(new On,p),f=!1,v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,f=!0):(p.color.copy(td),f=!0);for(let m=0;m<6;m++){let g=m%3;g===0?(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[m],s.y,s.z)):g===1?(a.up.set(0,0,o[m]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[m],s.z)):(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[m]));let x=this._cubeSize;po(r,g*x,m>2?x:0,x,x),l.setRenderTarget(r),f&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===yr||e.mapping===Ci;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new pt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;po(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,gc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=nd[(r-s-1)%nd.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new pt(this._lodPlanes[r],l),u=l.uniforms,p=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,f=s/d,v=isFinite(s)?1+Math.floor(3*f):bs;v>bs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let _=0;_<bs;++_){let b=_/f,T=Math.exp(-b*b/2);m.push(T),_===0?g+=T:_<v&&(g+=2*T)}for(let _=0;_<m.length;_++)m[_]=m[_]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=d,u.mipInt.value=x-n;let y=this._sizeLods[r];po(t,3*y*(r>x-4?r-x+4:0),4*(this._cubeSize-y),3*y,2*y),c.setRenderTarget(t),c.render(h,gc)}};Td=new Pt,ad=new ts(1,1),Ed=new $r,wd=new ca,Ad=new Jr,od=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return $m;case 35674:return Km;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return ef;case 35668:case 35672:return tf;case 35669:case 35673:return nf;case 5125:return rf;case 36294:return sf;case 36295:return af;case 36296:return of;case 35678:case 36198:case 36298:case 36306:case 35682:return lf;case 35679:case 36299:case 36307:return cf;case 35680:case 36300:case 36308:case 36293:return hf;case 36289:case 36303:case 36311:case 36292:return uf}})(t.type)}},Sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return df;case 35664:return pf;case 35665:return mf;case 35666:return ff;case 35674:return gf;case 35675:return vf;case 35676:return yf;case 5124:case 35670:return xf;case 35667:case 35671:return _f;case 35668:case 35672:return Mf;case 35669:case 35673:return bf;case 5125:return Sf;case 36294:return Tf;case 36295:return Ef;case 36296:return wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Af;case 35679:case 36299:case 36307:return Rf;case 35680:case 36300:case 36308:case 36293:return Cf;case 36289:case 36303:case 36311:case 36292:return If}})(t.type)}},Tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;Er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);Pf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};Lf=0,md=new Oe;mo=new w;Ff=/^[ \t]*#include +<([\w\d./]+)>/gm;Of=new Map;zf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Gf=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ac(e),t.set(e,n)),n}},Ac=class{constructor(e){this.id=Gf++,this.code=e,this.usedTimes=0}};Yf=0;Qf={[qa]:Ya,[$a]:Ja,[Ka]:Qa,[ys]:Za,[Ya]:qa,[Ja]:$a,[Qa]:Ka,[Za]:ys};Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ns(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cc=class extends Un{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,p=null,d=null,f=null,v=typeof XRWebGLBinding<"u",m=new Rc,g={},x=t.getContextAttributes(),y=null,_=null,b=[],T=[],C=new de,U=null,L=new It;L.viewport=new st;let B=new It;B.viewport=new st;let V=[L,B],D=new ja,Y=null,H=null;function j(oe){let ce=T.indexOf(oe.inputSource);if(ce===-1)return;let he=b[ce];he!==void 0&&(he.update(oe.inputSource,oe.frame,l||a),he.dispatchEvent({type:oe.type,data:oe.inputSource}))}function q(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",K);for(let oe=0;oe<b.length;oe++){let ce=T[oe];ce!==null&&(T[oe]=null,b[oe].disconnect(ce))}Y=null,H=null,m.reset();for(let oe in g)delete g[oe];e.setRenderTarget(y),d=null,p=null,u=null,r=null,_=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}function K(oe){for(let ce=0;ce<oe.removed.length;ce++){let he=oe.removed[ce],we=T.indexOf(he);we>=0&&(T[we]=null,b[we].disconnect(he))}for(let ce=0;ce<oe.added.length;ce++){let he=oe.added[ce],we=T.indexOf(he);if(we===-1){for(let E=0;E<b.length;E++){if(E>=T.length){T.push(he),we=E;break}if(T[E]===null){T[E]=he,we=E;break}}if(we===-1)break}let Pe=b[we];Pe&&Pe.connect(he)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ce=b[oe];return ce===void 0&&(ce=new hr,b[oe]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(oe){let ce=b[oe];return ce===void 0&&(ce=new hr,b[oe]=ce),ce.getGripSpace()},this.getHand=function(oe){let ce=b[oe];return ce===void 0&&(ce=new hr,b[oe]=ce),ce.getHandSpace()},this.setFramebufferScaleFactor=function(oe){s=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(oe){if(r=oe,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",q),r.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,he=null,we=null;x.depth&&(we=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=x.stencil?Ms:_s,he=x.stencil?Sr:Pi);let Pe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(Pe),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new nn(p.textureWidth,p.textureHeight,{format:qt,type:bn,depthTexture:new ts(p.textureWidth,p.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ce={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new nn(d.framebufferWidth,d.framebufferHeight,{format:qt,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Te.setContext(r),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let Z=new w,fe=new w;function xe(oe,ce){ce===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ce.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(r===null)return;let ce=oe.near,he=oe.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(he=m.depthFar)),D.near=B.near=L.near=ce,D.far=B.far=L.far=he,Y===D.near&&H===D.far||(r.updateRenderState({depthNear:D.near,depthFar:D.far}),Y=D.near,H=D.far),D.layers.mask=6|oe.layers.mask,L.layers.mask=3&D.layers.mask,B.layers.mask=5&D.layers.mask;let we=oe.parent,Pe=D.cameras;xe(D,we);for(let E=0;E<Pe.length;E++)xe(Pe[E],we);Pe.length===2?(function(E,S,z){Z.setFromMatrixPosition(S.matrixWorld),fe.setFromMatrixPosition(z.matrixWorld);let N=Z.distanceTo(fe),M=S.projectionMatrix.elements,R=z.projectionMatrix.elements,P=M[14]/(M[10]-1),I=M[14]/(M[10]+1),J=(M[9]+1)/M[5],G=(M[9]-1)/M[5],X=(M[8]-1)/M[0],ue=(R[8]+1)/R[0],_e=P*X,F=P*ue,Q=N/(-X+ue),se=Q*-X;if(S.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(se),E.translateZ(Q),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),M[10]===-1)E.projectionMatrix.copy(S.projectionMatrix),E.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let W=P+Q,ie=I+Q,ae=_e-se,ge=F+(N-se),re=J*I/ie*W,me=G*I/ie*W;E.projectionMatrix.makePerspective(ae,ge,re,me,W,ie),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(D,L,B):D.projectionMatrix.copy(L.projectionMatrix),(function(E,S,z){z===null?E.matrix.copy(S.matrixWorld):(E.matrix.copy(z.matrixWorld),E.matrix.invert(),E.matrix.multiply(S.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(S.projectionMatrix),E.projectionMatrixInverse.copy(S.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*sr*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(oe,D,we)},this.getCamera=function(){return D},this.getFoveation=function(){if(p!==null||d!==null)return c},this.setFoveation=function(oe){c=oe,p!==null&&(p.fixedFoveation=oe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(oe){return g[oe]};let Me=null,Te=new Sd;Te.setAnimationLoop(function(oe,ce){if(h=ce.getViewerPose(l||a),f=ce,h!==null){let he=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let we=!1;he.length!==D.cameras.length&&(D.cameras.length=0,we=!0);for(let E=0;E<he.length;E++){let S=he[E],z=null;if(d!==null)z=d.getViewport(S);else{let M=u.getViewSubImage(p,S);z=M.viewport,E===0&&(e.setRenderTargetTextures(_,M.colorTexture,M.depthStencilTexture),e.setRenderTarget(_))}let N=V[E];N===void 0&&(N=new It,N.layers.enable(E),N.viewport=new st,V[E]=N),N.matrix.fromArray(S.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(S.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(z.x,z.y,z.width,z.height),E===0&&(D.matrix.copy(N.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),we===!0&&D.cameras.push(N)}let Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let E=u.getDepthInformation(he[0]);E&&E.isValid&&E.texture&&m.init(E,r.renderState)}if(Pe&&Pe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let E=0;E<he.length;E++){let S=he[E].camera;if(S){let z=g[S];z||(z=new ns,g[S]=z);let N=u.getCameraImage(S);z.sourceTexture=N}}}}for(let he=0;he<b.length;he++){let we=T[he],Pe=b[he];we!==null&&Pe!==void 0&&Pe.update(we,ce,l||a)}Me&&Me(oe,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),f=null}),this.setAnimationLoop=function(oe){Me=oe},this.dispose=function(){}}},Ui=new pn,ig=new Le;go=class{constructor(e={}){let{canvas:t=Xu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let f=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=yt;let T=0,C=0,U=null,L=-1,B=null,V=new st,D=new st,Y=null,H=new Ue(0),j=0,q=t.width,K=t.height,Z=1,fe=null,xe=null,Me=new st(0,0,q,K),Te=new st(0,0,q,K),oe=!1,ce=new oi,he=!1,we=!1,Pe=new Le,E=new w,S=new st,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function M(){return U===null?Z:1}let R,P,I,J,G,X,ue,_e,F,Q,se,W,ie,ae,ge,re,me,Ae,Ke,be,He,Re,rt,mt,O=n;function nt(A,$){return t.getContext(A,$)}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",zt,!1),t.addEventListener("webglcontextrestored",mn,!1),t.addEventListener("webglcontextcreationerror",Wn,!1),O===null){let $="webgl2";if(O=nt($,A),O===null)throw nt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function it(){R=new km(O),R.init(),Re=new ng(O,R),P=new Um(O,R,e,Re),I=new eg(O,R),P.reversedDepthBuffer&&p&&I.buffers.depth.setReversed(!0),J=new Vm(O),G=new Wf,X=new tg(O,R,I,G,P,Re,J),ue=new Om(_),_e=new zm(_),F=new Im(O),rt=new Dm(O,F),Q=new Hm(O,F,J,rt),se=new jm(O,Q,F,J),Ke=new Wm(O,P,X),re=new Fm(G),W=new Vf(_,ue,_e,R,P,rt,re),ie=new rg(_,G),ae=new Xf,ge=new Zf(R),Ae=new Lm(_,ue,_e,I,se,d,c),me=new Jf(_,se,P),mt=new sg(O,J,P,I),be=new Nm(O,R,J),He=new Gm(O,R,J),J.programs=W.programs,_.capabilities=P,_.extensions=R,_.properties=G,_.renderLists=ae,_.shadowMap=me,_.state=I,_.info=J}it();let Je=new Cc(_,O);function zt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function mn(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=J.autoReset,$=me.enabled,ne=me.autoUpdate,le=me.needsUpdate,te=me.type;it(),J.autoReset=A,me.enabled=$,me.autoUpdate=ne,me.needsUpdate=le,me.type=te}function Wn(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Is(A){let $=A.target;$.removeEventListener("dispose",Is),(function(ne){(function(le){let te=G.get(le).programs;te!==void 0&&(te.forEach(function(pe){W.releaseProgram(pe)}),le.isShaderMaterial&&W.releaseShaderCache(le))})(ne),G.remove(ne)})($)}function To(A,$,ne){A.transparent===!0&&A.side===rn&&A.forceSinglePass===!1?(A.side=Xt,A.needsUpdate=!0,Ls(A,$,ne),A.side=gr,A.needsUpdate=!0,Ls(A,$,ne),A.side=rn):Ls(A,$,ne)}this.xr=Je,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=R.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=R.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(q,K,!1))},this.getSize=function(A){return A.set(q,K)},this.setSize=function(A,$,ne=!0){Je.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(q=A,K=$,t.width=Math.floor(A*Z),t.height=Math.floor($*Z),ne===!0&&(t.style.width=A+"px",t.style.height=$+"px"),this.setViewport(0,0,A,$))},this.getDrawingBufferSize=function(A){return A.set(q*Z,K*Z).floor()},this.setDrawingBufferSize=function(A,$,ne){q=A,K=$,Z=ne,t.width=Math.floor(A*ne),t.height=Math.floor($*ne),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(Me)},this.setViewport=function(A,$,ne,le){A.isVector4?Me.set(A.x,A.y,A.z,A.w):Me.set(A,$,ne,le),I.viewport(V.copy(Me).multiplyScalar(Z).round())},this.getScissor=function(A){return A.copy(Te)},this.setScissor=function(A,$,ne,le){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,$,ne,le),I.scissor(D.copy(Te).multiplyScalar(Z).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(A){I.setScissorTest(oe=A)},this.setOpaqueSort=function(A){fe=A},this.setTransparentSort=function(A){xe=A},this.getClearColor=function(A){return A.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,ne=!0){let le=0;if(A){let te=!1;if(U!==null){let pe=U.texture.format;te=pe===Dl||pe===Ll||pe===so}if(te){let pe=U.texture.type,Se=pe===bn||pe===Pi||pe===Mr||pe===Sr||pe===io||pe===ro,Ee=Ae.getClearColor(),Ie=Ae.getClearAlpha(),De=Ee.r,Fe=Ee.g,Ne=Ee.b;Se?(f[0]=De,f[1]=Fe,f[2]=Ne,f[3]=Ie,O.clearBufferuiv(O.COLOR,0,f)):(v[0]=De,v[1]=Fe,v[2]=Ne,v[3]=Ie,O.clearBufferiv(O.COLOR,0,v))}else le|=O.COLOR_BUFFER_BIT}$&&(le|=O.DEPTH_BUFFER_BIT),ne&&(le|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",zt,!1),t.removeEventListener("webglcontextrestored",mn,!1),t.removeEventListener("webglcontextcreationerror",Wn,!1),Ae.dispose(),ae.dispose(),ge.dispose(),G.dispose(),ue.dispose(),_e.dispose(),se.dispose(),rt.dispose(),mt.dispose(),W.dispose(),Je.dispose(),Je.removeEventListener("sessionstart",dh),Je.removeEventListener("sessionend",ph),pi.stop()},this.renderBufferDirect=function(A,$,ne,le,te,pe){$===null&&($=z);let Se=te.isMesh&&te.matrixWorld.determinant()<0,Ee=(function(Xe,lt,At,Ve,Be){lt.isScene!==!0&&(lt=z),X.resetTextureUnits();let sn=lt.fog,Ao=Ve.isMeshStandardMaterial?lt.environment:null,Ds=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Si,jn=(Ve.isMeshStandardMaterial?_e:ue).get(Ve.envMap||Ao),fn=Ve.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,Oi=!!At.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),wn=!!At.morphAttributes.position,Ro=!!At.morphAttributes.normal,Bi=!!At.morphAttributes.color,xh=Hn;Ve.toneMapped&&(U!==null&&U.isXRRenderTarget!==!0||(xh=_.toneMapping));let _h=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,Np=_h!==void 0?_h.length:0,qe=G.get(Ve),Up=g.state.lights;if(he===!0&&(we===!0||Xe!==B)){let Zt=Xe===B&&Ve.id===L;re.setState(Ve,Xe,Zt)}let an=!1;Ve.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Up.state.version||qe.outputColorSpace!==Ds||Be.isBatchedMesh&&qe.batching===!1?an=!0:Be.isBatchedMesh||qe.batching!==!0?Be.isBatchedMesh&&qe.batchingColor===!0&&Be.colorTexture===null||Be.isBatchedMesh&&qe.batchingColor===!1&&Be.colorTexture!==null||Be.isInstancedMesh&&qe.instancing===!1?an=!0:Be.isInstancedMesh||qe.instancing!==!0?Be.isSkinnedMesh&&qe.skinning===!1?an=!0:Be.isSkinnedMesh||qe.skinning!==!0?Be.isInstancedMesh&&qe.instancingColor===!0&&Be.instanceColor===null||Be.isInstancedMesh&&qe.instancingColor===!1&&Be.instanceColor!==null||Be.isInstancedMesh&&qe.instancingMorph===!0&&Be.morphTexture===null||Be.isInstancedMesh&&qe.instancingMorph===!1&&Be.morphTexture!==null||qe.envMap!==jn||Ve.fog===!0&&qe.fog!==sn?an=!0:qe.numClippingPlanes===void 0||qe.numClippingPlanes===re.numPlanes&&qe.numIntersection===re.numIntersection?(qe.vertexAlphas!==fn||qe.vertexTangents!==Oi||qe.morphTargets!==wn||qe.morphNormals!==Ro||qe.morphColors!==Bi||qe.toneMapping!==xh||qe.morphTargetsCount!==Np)&&(an=!0):an=!0:an=!0:an=!0:an=!0:(an=!0,qe.__version=Ve.version);let mi=qe.currentProgram;an===!0&&(mi=Ls(Ve,lt,Be));let Mh=!1,Ur=!1,Co=!1,gt=mi.getUniforms(),Xn=qe.uniforms;if(I.useProgram(mi.program)&&(Mh=!0,Ur=!0,Co=!0),Ve.id!==L&&(L=Ve.id,Ur=!0),Mh||B!==Xe){I.buffers.depth.getReversed()&&Xe.reversedDepth!==!0&&(Xe._reversedDepth=!0,Xe.updateProjectionMatrix()),gt.setValue(O,"projectionMatrix",Xe.projectionMatrix),gt.setValue(O,"viewMatrix",Xe.matrixWorldInverse);let Zt=gt.map.cameraPosition;Zt!==void 0&&Zt.setValue(O,E.setFromMatrixPosition(Xe.matrixWorld)),P.logarithmicDepthBuffer&&gt.setValue(O,"logDepthBufFC",2/(Math.log(Xe.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&gt.setValue(O,"isOrthographic",Xe.isOrthographicCamera===!0),B!==Xe&&(B=Xe,Ur=!0,Co=!0)}if(Be.isSkinnedMesh){gt.setOptional(O,Be,"bindMatrix"),gt.setOptional(O,Be,"bindMatrixInverse");let Zt=Be.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),gt.setValue(O,"boneTexture",Zt.boneTexture,X))}Be.isBatchedMesh&&(gt.setOptional(O,Be,"batchingTexture"),gt.setValue(O,"batchingTexture",Be._matricesTexture,X),gt.setOptional(O,Be,"batchingIdTexture"),gt.setValue(O,"batchingIdTexture",Be._indirectTexture,X),gt.setOptional(O,Be,"batchingColorTexture"),Be._colorsTexture!==null&&gt.setValue(O,"batchingColorTexture",Be._colorsTexture,X));let Io=At.morphAttributes;Io.position===void 0&&Io.normal===void 0&&Io.color===void 0||Ke.update(Be,At,mi),(Ur||qe.receiveShadow!==Be.receiveShadow)&&(qe.receiveShadow=Be.receiveShadow,gt.setValue(O,"receiveShadow",Be.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(Xn.envMap.value=jn,Xn.flipEnvMap.value=jn.isCubeTexture&&jn.isRenderTargetTexture===!1?-1:1),Ve.isMeshStandardMaterial&&Ve.envMap===null&&lt.environment!==null&&(Xn.envMapIntensity.value=lt.environmentIntensity),Ur&&(gt.setValue(O,"toneMappingExposure",_.toneMappingExposure),qe.needsLights&&(on=Co,(gn=Xn).ambientLightColor.needsUpdate=on,gn.lightProbe.needsUpdate=on,gn.directionalLights.needsUpdate=on,gn.directionalLightShadows.needsUpdate=on,gn.pointLights.needsUpdate=on,gn.pointLightShadows.needsUpdate=on,gn.spotLights.needsUpdate=on,gn.spotLightShadows.needsUpdate=on,gn.rectAreaLights.needsUpdate=on,gn.hemisphereLights.needsUpdate=on),sn&&Ve.fog===!0&&ie.refreshFogUniforms(Xn,sn),ie.refreshMaterialUniforms(Xn,Ve,Z,K,g.state.transmissionRenderTarget[Xe.id]),Er.upload(O,vh(qe),Xn,X));var gn,on;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(Er.upload(O,vh(qe),Xn,X),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&gt.setValue(O,"center",Be.center),gt.setValue(O,"modelViewMatrix",Be.modelViewMatrix),gt.setValue(O,"normalMatrix",Be.normalMatrix),gt.setValue(O,"modelMatrix",Be.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let Zt=Ve.uniformsGroups;for(let Po=0,Fp=Zt.length;Po<Fp;Po++){let bh=Zt[Po];mt.update(bh,mi),mt.bind(bh,mi)}}return mi})(A,$,ne,le,te);I.setMaterial(le,Se);let Ie=ne.index,De=1;if(le.wireframe===!0){if(Ie=Q.getWireframeAttribute(ne),Ie===void 0)return;De=2}let Fe=ne.drawRange,Ne=ne.attributes.position,Ge=Fe.start*De,at=(Fe.start+Fe.count)*De;pe!==null&&(Ge=Math.max(Ge,pe.start*De),at=Math.min(at,(pe.start+pe.count)*De)),Ie!==null?(Ge=Math.max(Ge,0),at=Math.min(at,Ie.count)):Ne!=null&&(Ge=Math.max(Ge,0),at=Math.min(at,Ne.count));let ht=at-Ge;if(ht<0||ht===1/0)return;let ft;rt.setup(te,le,Ee,ne,Ie);let ot=be;if(Ie!==null&&(ft=F.get(Ie),ot=He,ot.setIndex(ft)),te.isMesh)le.wireframe===!0?(I.setLineWidth(le.wireframeLinewidth*M()),ot.setMode(O.LINES)):ot.setMode(O.TRIANGLES);else if(te.isLine){let Xe=le.linewidth;Xe===void 0&&(Xe=1),I.setLineWidth(Xe*M()),te.isLineSegments?ot.setMode(O.LINES):te.isLineLoop?ot.setMode(O.LINE_LOOP):ot.setMode(O.LINE_STRIP)}else te.isPoints?ot.setMode(O.POINTS):te.isSprite&&ot.setMode(O.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(R.get("WEBGL_multi_draw"))ot.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Xe=te._multiDrawStarts,lt=te._multiDrawCounts,At=te._multiDrawCount,Ve=Ie?F.get(Ie).bytesPerElement:1,Be=G.get(le).currentProgram.getUniforms();for(let sn=0;sn<At;sn++)Be.setValue(O,"_gl_DrawID",sn),ot.render(Xe[sn]/Ve,lt[sn])}else if(te.isInstancedMesh)ot.renderInstances(Ge,ht,te.count);else if(ne.isInstancedBufferGeometry){let Xe=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,lt=Math.min(ne.instanceCount,Xe);ot.renderInstances(Ge,ht,lt)}else ot.render(Ge,ht)},this.compile=function(A,$,ne=null){ne===null&&(ne=A),g=ge.get(ne),g.init($),y.push(g),ne.traverseVisible(function(te){te.isLight&&te.layers.test($.layers)&&(g.pushLight(te),te.castShadow&&g.pushShadow(te))}),A!==ne&&A.traverseVisible(function(te){te.isLight&&te.layers.test($.layers)&&(g.pushLight(te),te.castShadow&&g.pushShadow(te))}),g.setupLights();let le=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let pe=te.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let Ee=pe[Se];To(Ee,ne,te),le.add(Ee)}else To(pe,ne,te),le.add(pe)}),g=y.pop(),le},this.compileAsync=function(A,$,ne=null){let le=this.compile(A,$,ne);return new Promise(te=>{function pe(){le.forEach(function(Se){G.get(Se).currentProgram.isReady()&&le.delete(Se)}),le.size!==0?setTimeout(pe,10):te(A)}R.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Eo=null;function dh(){pi.stop()}function ph(){pi.start()}let pi=new Sd;function wo(A,$,ne,le){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ce.intersectsSprite(A)){le&&S.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pe);let pe=se.update(A),Se=A.material;Se.visible&&m.push(A,pe,Se,ne,S.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ce.intersectsObject(A))){let pe=se.update(A),Se=A.material;if(le&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),S.copy(A.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),S.copy(pe.boundingSphere.center)),S.applyMatrix4(A.matrixWorld).applyMatrix4(Pe)),Array.isArray(Se)){let Ee=pe.groups;for(let Ie=0,De=Ee.length;Ie<De;Ie++){let Fe=Ee[Ie],Ne=Se[Fe.materialIndex];Ne&&Ne.visible&&m.push(A,pe,Ne,ne,S.z,Fe)}}else Se.visible&&m.push(A,pe,Se,ne,S.z,null)}}let te=A.children;for(let pe=0,Se=te.length;pe<Se;pe++)wo(te[pe],$,ne,le)}function mh(A,$,ne,le){let te=A.opaque,pe=A.transmissive,Se=A.transparent;g.setupLightsView(ne),he===!0&&re.setGlobalState(_.clippingPlanes,ne),le&&I.viewport(V.copy(le)),te.length>0&&Ps(te,$,ne),pe.length>0&&Ps(pe,$,ne),Se.length>0&&Ps(Se,$,ne),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function fh(A,$,ne,le){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[le.id]===void 0&&(g.state.transmissionRenderTarget[le.id]=new nn(1,1,{generateMipmaps:!0,type:R.has("EXT_color_buffer_half_float")||R.has("EXT_color_buffer_float")?br:bn,minFilter:Gn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let te=g.state.transmissionRenderTarget[le.id],pe=le.viewport||V;te.setSize(pe.z*_.transmissionResolutionScale,pe.w*_.transmissionResolutionScale);let Se=_.getRenderTarget(),Ee=_.getActiveCubeFace(),Ie=_.getActiveMipmapLevel();_.setRenderTarget(te),_.getClearColor(H),j=_.getClearAlpha(),j<1&&_.setClearColor(16777215,.5),_.clear(),N&&Ae.render(ne);let De=_.toneMapping;_.toneMapping=Hn;let Fe=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),g.setupLightsView(le),he===!0&&re.setGlobalState(_.clippingPlanes,le),Ps(A,ne,le),X.updateMultisampleRenderTarget(te),X.updateRenderTargetMipmap(te),R.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ge=0,at=$.length;Ge<at;Ge++){let ht=$[Ge],ft=ht.object,ot=ht.geometry,Xe=ht.material,lt=ht.group;if(Xe.side===rn&&ft.layers.test(le.layers)){let At=Xe.side;Xe.side=Xt,Xe.needsUpdate=!0,gh(ft,ne,le,ot,Xe,lt),Xe.side=At,Xe.needsUpdate=!0,Ne=!0}}Ne===!0&&(X.updateMultisampleRenderTarget(te),X.updateRenderTargetMipmap(te))}_.setRenderTarget(Se,Ee,Ie),_.setClearColor(H,j),Fe!==void 0&&(le.viewport=Fe),_.toneMapping=De}function Ps(A,$,ne){let le=$.isScene===!0?$.overrideMaterial:null;for(let te=0,pe=A.length;te<pe;te++){let Se=A[te],Ee=Se.object,Ie=Se.geometry,De=Se.group,Fe=Se.material;Fe.allowOverride===!0&&le!==null&&(Fe=le),Ee.layers.test(ne.layers)&&gh(Ee,$,ne,Ie,Fe,De)}}function gh(A,$,ne,le,te,pe){A.onBeforeRender(_,$,ne,le,te,pe),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(_,$,ne,le,A,pe),te.transparent===!0&&te.side===rn&&te.forceSinglePass===!1?(te.side=Xt,te.needsUpdate=!0,_.renderBufferDirect(ne,$,le,te,A,pe),te.side=gr,te.needsUpdate=!0,_.renderBufferDirect(ne,$,le,te,A,pe),te.side=rn):_.renderBufferDirect(ne,$,le,te,A,pe),A.onAfterRender(_,$,ne,le,te,pe)}function Ls(A,$,ne){$.isScene!==!0&&($=z);let le=G.get(A),te=g.state.lights,pe=g.state.shadowsArray,Se=te.state.version,Ee=W.getParameters(A,te.state,pe,$,ne),Ie=W.getProgramCacheKey(Ee),De=le.programs;le.environment=A.isMeshStandardMaterial?$.environment:null,le.fog=$.fog,le.envMap=(A.isMeshStandardMaterial?_e:ue).get(A.envMap||le.environment),le.envMapRotation=le.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",Is),De=new Map,le.programs=De);let Fe=De.get(Ie);if(Fe!==void 0){if(le.currentProgram===Fe&&le.lightsStateVersion===Se)return yh(A,Ee),Fe}else Ee.uniforms=W.getUniforms(A),A.onBeforeCompile(Ee,_),Fe=W.acquireProgram(Ee,Ie),De.set(Ie,Fe),le.uniforms=Ee.uniforms;let Ne=le.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Ne.clippingPlanes=re.uniform),yh(A,Ee),le.needsLights=(function(Ge){return Ge.isMeshLambertMaterial||Ge.isMeshToonMaterial||Ge.isMeshPhongMaterial||Ge.isMeshStandardMaterial||Ge.isShadowMaterial||Ge.isShaderMaterial&&Ge.lights===!0})(A),le.lightsStateVersion=Se,le.needsLights&&(Ne.ambientLightColor.value=te.state.ambient,Ne.lightProbe.value=te.state.probe,Ne.directionalLights.value=te.state.directional,Ne.directionalLightShadows.value=te.state.directionalShadow,Ne.spotLights.value=te.state.spot,Ne.spotLightShadows.value=te.state.spotShadow,Ne.rectAreaLights.value=te.state.rectArea,Ne.ltc_1.value=te.state.rectAreaLTC1,Ne.ltc_2.value=te.state.rectAreaLTC2,Ne.pointLights.value=te.state.point,Ne.pointLightShadows.value=te.state.pointShadow,Ne.hemisphereLights.value=te.state.hemi,Ne.directionalShadowMap.value=te.state.directionalShadowMap,Ne.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ne.spotShadowMap.value=te.state.spotShadowMap,Ne.spotLightMatrix.value=te.state.spotLightMatrix,Ne.spotLightMap.value=te.state.spotLightMap,Ne.pointShadowMap.value=te.state.pointShadowMap,Ne.pointShadowMatrix.value=te.state.pointShadowMatrix),le.currentProgram=Fe,le.uniformsList=null,Fe}function vh(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=Er.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function yh(A,$){let ne=G.get(A);ne.outputColorSpace=$.outputColorSpace,ne.batching=$.batching,ne.batchingColor=$.batchingColor,ne.instancing=$.instancing,ne.instancingColor=$.instancingColor,ne.instancingMorph=$.instancingMorph,ne.skinning=$.skinning,ne.morphTargets=$.morphTargets,ne.morphNormals=$.morphNormals,ne.morphColors=$.morphColors,ne.morphTargetsCount=$.morphTargetsCount,ne.numClippingPlanes=$.numClippingPlanes,ne.numIntersection=$.numClipIntersection,ne.vertexAlphas=$.vertexAlphas,ne.vertexTangents=$.vertexTangents,ne.toneMapping=$.toneMapping}pi.setAnimationLoop(function(A){Eo&&Eo(A)}),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(A){Eo=A,Je.setAnimationLoop(A),A===null?pi.stop():pi.start()},Je.addEventListener("sessionstart",dh),Je.addEventListener("sessionend",ph),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(Je.cameraAutoUpdate===!0&&Je.updateCamera($),$=Je.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,$,U),g=ge.get(A,y.length),g.init($),y.push(g),Pe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ce.setFromProjectionMatrix(Pe,Nn,$.reversedDepth),we=this.localClippingEnabled,he=re.init(this.clippingPlanes,we),m=ae.get(A,x.length),m.init(),x.push(m),Je.enabled===!0&&Je.isPresenting===!0){let pe=_.xr.getDepthSensingMesh();pe!==null&&wo(pe,$,-1/0,_.sortObjects)}wo(A,$,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(fe,xe),N=Je.enabled===!1||Je.isPresenting===!1||Je.hasDepthSensing()===!1,N&&Ae.addToRenderList(m,A),this.info.render.frame++,he===!0&&re.beginShadows();let ne=g.state.shadowsArray;me.render(ne,A,$),he===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=m.opaque,te=m.transmissive;if(g.setupLights(),$.isArrayCamera){let pe=$.cameras;if(te.length>0)for(let Se=0,Ee=pe.length;Se<Ee;Se++)fh(le,te,A,pe[Se]);N&&Ae.render(A);for(let Se=0,Ee=pe.length;Se<Ee;Se++){let Ie=pe[Se];mh(m,A,Ie,Ie.viewport)}}else te.length>0&&fh(le,te,A,$),N&&Ae.render(A),mh(m,A,$);U!==null&&C===0&&(X.updateMultisampleRenderTarget(U),X.updateRenderTargetMipmap(U)),A.isScene===!0&&A.onAfterRender(_,A,$),rt.resetDefaultState(),L=-1,B=null,y.pop(),y.length>0?(g=y[y.length-1],he===!0&&re.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(A,$,ne){let le=G.get(A);le.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),G.get(A.texture).__webglTexture=$,G.get(A.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ne,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){let ne=G.get(A);ne.__webglFramebuffer=$,ne.__useDefaultFramebuffer=$===void 0};let Pp=O.createFramebuffer();this.setRenderTarget=function(A,$=0,ne=0){U=A,T=$,C=ne;let le=!0,te=null,pe=!1,Se=!1;if(A){let Ee=G.get(A);if(Ee.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(O.FRAMEBUFFER,null),le=!1;else if(Ee.__webglFramebuffer===void 0)X.setupRenderTarget(A);else if(Ee.__hasExternalTextures)X.rebindTextures(A,G.get(A.texture).__webglTexture,G.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Fe=A.depthTexture;if(Ee.__boundDepthTexture!==Fe){if(Fe!==null&&G.has(Fe)&&(A.width!==Fe.image.width||A.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(A)}}let Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Se=!0);let De=G.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(te=Array.isArray(De[$])?De[$][ne]:De[$],pe=!0):te=A.samples>0&&X.useMultisampledRTT(A)===!1?G.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?De[ne]:De,V.copy(A.viewport),D.copy(A.scissor),Y=A.scissorTest}else V.copy(Me).multiplyScalar(Z).floor(),D.copy(Te).multiplyScalar(Z).floor(),Y=oe;if(ne!==0&&(te=Pp),I.bindFramebuffer(O.FRAMEBUFFER,te)&&le&&I.drawBuffers(A,te),I.viewport(V),I.scissor(D),I.setScissorTest(Y),pe){let Ee=G.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee.__webglTexture,ne)}else if(Se){let Ee=$;for(let Ie=0;Ie<A.textures.length;Ie++){let De=G.get(A.textures[Ie]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ie,De.__webglTexture,ne,Ee)}}else if(A!==null&&ne!==0){let Ee=G.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ee.__webglTexture,ne)}L=-1},this.readRenderTargetPixels=function(A,$,ne,le,te,pe,Se,Ee=0){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Ie=Ie[Se]),Ie){I.bindFramebuffer(O.FRAMEBUFFER,Ie);try{let De=A.textures[Ee],Fe=De.format,Ne=De.type;if(!P.textureFormatReadable(Fe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(Ne))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");$>=0&&$<=A.width-le&&ne>=0&&ne<=A.height-te&&(A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ee),O.readPixels($,ne,le,te,Re.convert(Fe),Re.convert(Ne),pe))}finally{let De=U!==null?G.get(U).__webglFramebuffer:null;I.bindFramebuffer(O.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,$,ne,le,te,pe,Se,Ee=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Ie=Ie[Se]),Ie){if($>=0&&$<=A.width-le&&ne>=0&&ne<=A.height-te){I.bindFramebuffer(O.FRAMEBUFFER,Ie);let De=A.textures[Ee],Fe=De.format,Ne=De.type;if(!P.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ge),O.bufferData(O.PIXEL_PACK_BUFFER,pe.byteLength,O.STREAM_READ),A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ee),O.readPixels($,ne,le,te,Re.convert(Fe),Re.convert(Ne),0);let at=U!==null?G.get(U).__webglFramebuffer:null;I.bindFramebuffer(O.FRAMEBUFFER,at);let ht=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await qu(O,ht,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ge),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pe),O.deleteBuffer(Ge),O.deleteSync(ht),pe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,$=null,ne=0){let le=Math.pow(2,-ne),te=Math.floor(A.image.width*le),pe=Math.floor(A.image.height*le),Se=$!==null?$.x:0,Ee=$!==null?$.y:0;X.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,ne,0,0,Se,Ee,te,pe),I.unbindTexture()};let Lp=O.createFramebuffer(),Dp=O.createFramebuffer();this.copyTextureToTexture=function(A,$,ne=null,le=null,te=0,pe=null){let Se,Ee,Ie,De,Fe,Ne,Ge,at,ht;pe===null&&(te!==0?(ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=te,te=0):pe=0);let ft=A.isCompressedTexture?A.mipmaps[pe]:A.image;if(ne!==null)Se=ne.max.x-ne.min.x,Ee=ne.max.y-ne.min.y,Ie=ne.isBox3?ne.max.z-ne.min.z:1,De=ne.min.x,Fe=ne.min.y,Ne=ne.isBox3?ne.min.z:0;else{let fn=Math.pow(2,-te);Se=Math.floor(ft.width*fn),Ee=Math.floor(ft.height*fn),Ie=A.isDataArrayTexture?ft.depth:A.isData3DTexture?Math.floor(ft.depth*fn):1,De=0,Fe=0,Ne=0}le!==null?(Ge=le.x,at=le.y,ht=le.z):(Ge=0,at=0,ht=0);let ot=Re.convert($.format),Xe=Re.convert($.type),lt;$.isData3DTexture?(X.setTexture3D($,0),lt=O.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(X.setTexture2DArray($,0),lt=O.TEXTURE_2D_ARRAY):(X.setTexture2D($,0),lt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,$.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,$.unpackAlignment);let At=O.getParameter(O.UNPACK_ROW_LENGTH),Ve=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Be=O.getParameter(O.UNPACK_SKIP_PIXELS),sn=O.getParameter(O.UNPACK_SKIP_ROWS),Ao=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ft.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,De),O.pixelStorei(O.UNPACK_SKIP_ROWS,Fe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ne);let Ds=A.isDataArrayTexture||A.isData3DTexture,jn=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let fn=G.get(A),Oi=G.get($),wn=G.get(fn.__renderTarget),Ro=G.get(Oi.__renderTarget);I.bindFramebuffer(O.READ_FRAMEBUFFER,wn.__webglFramebuffer),I.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ro.__webglFramebuffer);for(let Bi=0;Bi<Ie;Bi++)Ds&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,G.get(A).__webglTexture,te,Ne+Bi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,G.get($).__webglTexture,pe,ht+Bi)),O.blitFramebuffer(De,Fe,Se,Ee,Ge,at,Se,Ee,O.DEPTH_BUFFER_BIT,O.NEAREST);I.bindFramebuffer(O.READ_FRAMEBUFFER,null),I.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||G.has(A)){let fn=G.get(A),Oi=G.get($);I.bindFramebuffer(O.READ_FRAMEBUFFER,Lp),I.bindFramebuffer(O.DRAW_FRAMEBUFFER,Dp);for(let wn=0;wn<Ie;wn++)Ds?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fn.__webglTexture,te,Ne+wn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fn.__webglTexture,te),jn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oi.__webglTexture,pe,ht+wn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Oi.__webglTexture,pe),te!==0?O.blitFramebuffer(De,Fe,Se,Ee,Ge,at,Se,Ee,O.COLOR_BUFFER_BIT,O.NEAREST):jn?O.copyTexSubImage3D(lt,pe,Ge,at,ht+wn,De,Fe,Se,Ee):O.copyTexSubImage2D(lt,pe,Ge,at,De,Fe,Se,Ee);I.bindFramebuffer(O.READ_FRAMEBUFFER,null),I.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else jn?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(lt,pe,Ge,at,ht,Se,Ee,Ie,ot,Xe,ft.data):$.isCompressedArrayTexture?O.compressedTexSubImage3D(lt,pe,Ge,at,ht,Se,Ee,Ie,ot,ft.data):O.texSubImage3D(lt,pe,Ge,at,ht,Se,Ee,Ie,ot,Xe,ft):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pe,Ge,at,Se,Ee,ot,Xe,ft.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pe,Ge,at,ft.width,ft.height,ot,ft.data):O.texSubImage2D(O.TEXTURE_2D,pe,Ge,at,Se,Ee,ot,Xe,ft);O.pixelStorei(O.UNPACK_ROW_LENGTH,At),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ve),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),O.pixelStorei(O.UNPACK_SKIP_ROWS,sn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ao),pe===0&&$.generateMipmaps&&O.generateMipmap(lt),I.unbindTexture()},this.initRenderTarget=function(A){G.get(A).__webglFramebuffer===void 0&&X.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?X.setTextureCube(A,0):A.isData3DTexture?X.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?X.setTexture2DArray(A,0):X.setTexture2D(A,0),I.unbindTexture()},this.resetState=function(){T=0,C=0,U=null,I.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}});var ep={};Bp(ep,{GLTFExporter:()=>Ir});function As(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function Cg(i){return new TextEncoder().encode(i).buffer}function Ig(i){return As(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Pg(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let r=e;r<e+t;r++)for(let s=0;s<i.itemSize;s++){let a;i.itemSize>4?a=i.array[r*i.itemSize+s]:(s===0?a=i.getX(r):s===1?a=i.getY(r):s===2?a=i.getZ(r):s===3&&(a=i.getW(r)),i.normalized===!0&&(a=_t.normalize(a,i.array))),n.min[s]=Math.min(n.min[s],a),n.max[s]=Math.max(n.max[s],a)}return n}function Qd(i){return Math.ceil(i/4)*4}function Bc(i,e=0){let t=Qd(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let r=i.byteLength;r<t;r++)n[r]=e;return n.buffer}return i}function Jd(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Lg(i,e){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}else return new Promise(t=>i.toBlob(t,e))}var Yd,Ir,je,Oc,$t,$d,Tg,Kd,Eg,wg,Zd,Ag,Rg,zc,kc,Hc,Gc,Vc,Wc,jc,Xc,qc,Yc,$c,Kc,Zc,Jc,Qc,tp=Lo(()=>{hi();Yd={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Ir=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new kc(e)}),this.register(function(e){return new Hc(e)}),this.register(function(e){return new jc(e)}),this.register(function(e){return new Xc(e)}),this.register(function(e){return new qc(e)}),this.register(function(e){return new Yc(e)}),this.register(function(e){return new Gc(e)}),this.register(function(e){return new Vc(e)}),this.register(function(e){return new Wc(e)}),this.register(function(e){return new $c(e)}),this.register(function(e){return new Kc(e)}),this.register(function(e){return new Zc(e)}),this.register(function(e){return new Jc(e)}),this.register(function(e){return new Qc(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,r){let s=new zc,a=[];for(let o=0,c=this.pluginCallbacks.length;o<c;o++)a.push(this.pluginCallbacks[o](s));s.setPlugins(a),s.setTextureUtils(this.textureUtils),s.writeAsync(e,t,r).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,r,s,t)})}},je={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Oc="KHR_mesh_quantization",$t={};$t[en]=je.NEAREST;$t[to]=je.NEAREST_MIPMAP_NEAREST;$t[Ii]=je.NEAREST_MIPMAP_LINEAR;$t[tn]=je.LINEAR;$t[_r]=je.LINEAR_MIPMAP_NEAREST;$t[Gn]=je.LINEAR_MIPMAP_LINEAR;$t[ni]=je.CLAMP_TO_EDGE;$t[nr]=je.REPEAT;$t[ir]=je.MIRRORED_REPEAT;$d={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Tg=new Ue,Kd=12,Eg=1179937895,wg=2,Zd=8,Ag=1313821514,Rg=5130562;zc=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let r=this,s=r.buffers,a=r.json;n=r.options;let o=r.extensionsUsed,c=r.extensionsRequired,l=new Blob(s,{type:"application/octet-stream"}),h=Object.keys(o),u=Object.keys(c);if(h.length>0&&(a.extensionsUsed=h),u.length>0&&(a.extensionsRequired=u),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=l.size),n.binary===!0){let p=new FileReader;p.readAsArrayBuffer(l),p.onloadend=function(){let d=Bc(p.result),f=new DataView(new ArrayBuffer(Zd));f.setUint32(0,d.byteLength,!0),f.setUint32(4,Rg,!0);let v=Bc(Cg(JSON.stringify(a)),32),m=new DataView(new ArrayBuffer(Zd));m.setUint32(0,v.byteLength,!0),m.setUint32(4,Ag,!0);let g=new ArrayBuffer(Kd),x=new DataView(g);x.setUint32(0,Eg,!0),x.setUint32(4,wg,!0);let y=Kd+m.byteLength+v.byteLength+f.byteLength+d.byteLength;x.setUint32(8,y,!0);let _=new Blob([g,m,v,f,d],{type:"application/octet-stream"}),b=new FileReader;b.readAsArrayBuffer(_),b.onloadend=function(){t(b.result)}}}else if(a.buffers&&a.buffers.length>0){let p=new FileReader;p.readAsDataURL(l),p.onloadend=function(){let d=p.result;a.buffers[0].uri=d,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,r=this.extensionsUsed;try{let s=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&s.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let a in s.gltfExtensions)t.extensions[a]=s.gltfExtensions[a],r[a]=!0;delete s.gltfExtensions}Object.keys(s).length>0&&(t.extras=s)}catch(s){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+s.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let r=new Map;r.set(!0,this.uid++),r.set(!1,this.uid++),this.uids.set(e,r)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new w;for(let r=0,s=e.count;r<s;r++)if(Math.abs(n.fromBufferAttribute(e,r).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),r=new w;for(let s=0,a=n.count;s<a;s++)r.fromBufferAttribute(n,s),r.x===0&&r.y===0&&r.z===0?r.setX(1):r.normalize(),n.setXYZ(s,r.x,r.y,r.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,r={};(t.offset.x!==0||t.offset.y!==0)&&(r.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(r.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(r.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=r,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(d){return d.colorSpace===yt?function(v){return v<.04045?v*.0773993808:Math.pow(v*.9478672986+.0521327014,2.4)}:function(v){return v}}e instanceof Ti&&(e=await this.decompressTextureAsync(e)),t instanceof Ti&&(t=await this.decompressTextureAsync(t));let r=e?e.image:null,s=t?t.image:null,a=Math.max(r?r.width:0,s?s.width:0),o=Math.max(r?r.height:0,s?s.height:0),c=Jd();c.width=a,c.height=o;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,a,o);let h=l.getImageData(0,0,a,o);if(r){l.drawImage(r,0,0,a,o);let d=n(e),f=l.getImageData(0,0,a,o).data;for(let v=2;v<f.length;v+=4)h.data[v]=d(f[v]/256)*256}if(s){l.drawImage(s,0,0,a,o);let d=n(t),f=l.getImageData(0,0,a,o).data;for(let v=1;v<f.length;v+=4)h.data[v]=d(f[v]/256)*256}l.putImageData(h,0,0);let p=(e||t).clone();return p.source=new ii(c),p.colorSpace=Vn,p.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),p}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,r,s){let a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(t){case je.BYTE:case je.UNSIGNED_BYTE:o=1;break;case je.SHORT:case je.UNSIGNED_SHORT:o=2;break;default:o=4}let c=e.itemSize*o;s===je.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=Qd(r*c),h=new DataView(new ArrayBuffer(l)),u=0;for(let f=n;f<n+r;f++){for(let v=0;v<e.itemSize;v++){let m;e.itemSize>4?m=e.array[f*e.itemSize+v]:(v===0?m=e.getX(f):v===1?m=e.getY(f):v===2?m=e.getZ(f):v===3&&(m=e.getW(f)),e.normalized===!0&&(m=_t.normalize(m,e.array))),t===je.FLOAT?h.setFloat32(u,m,!0):t===je.INT?h.setInt32(u,m,!0):t===je.UNSIGNED_INT?h.setUint32(u,m,!0):t===je.SHORT?h.setInt16(u,m,!0):t===je.UNSIGNED_SHORT?h.setUint16(u,m,!0):t===je.BYTE?h.setInt8(u,m):t===je.UNSIGNED_BYTE&&h.setUint8(u,m),u+=o}u%c!==0&&(u+=c-u%c)}let p={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:l};return s!==void 0&&(p.target=s),s===je.ARRAY_BUFFER&&(p.byteStride=c),this.byteOffset+=l,a.bufferViews.push(p),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(r){let s=new FileReader;s.readAsArrayBuffer(e),s.onloadend=function(){let a=Bc(s.result),o={buffer:t.processBuffer(a),byteOffset:t.byteOffset,byteLength:a.byteLength};t.byteOffset+=a.byteLength,r(n.bufferViews.push(o)-1)}})}processAccessor(e,t,n,r){let s=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=je.FLOAT;else if(e.array.constructor===Int32Array)o=je.INT;else if(e.array.constructor===Uint32Array)o=je.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=je.SHORT;else if(e.array.constructor===Uint16Array)o=je.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=je.BYTE;else if(e.array.constructor===Uint8Array)o=je.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(r===void 0||r===1/0)&&(r=e.count),r===0)return null;let c=Pg(e,n,r),l;t!==void 0&&(l=e===t.index?je.ELEMENT_ARRAY_BUFFER:je.ARRAY_BUFFER);let h=this.processBufferView(e,o,n,r,l),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:o,count:r,max:c.max,min:c.min,type:a[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),s.accessors||(s.accessors=[]),s.accessors.push(u)-1}processImage(e,t,n,r="image/png"){if(e!==null){let s=this,a=s.cache,o=s.json,c=s.options,l=s.pending;a.images.has(e)||a.images.set(e,{});let h=a.images.get(e),u=r+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];o.images||(o.images=[]);let p={mimeType:r},d=Jd();d.width=Math.min(e.width,c.maxTextureSize),d.height=Math.min(e.height,c.maxTextureSize);let f=d.getContext("2d",{willReadFrequently:!0});if(n===!0&&(f.translate(0,d.height),f.scale(1,-1)),e.data!==void 0){t!==qt&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let m=new Uint8ClampedArray(e.height*e.width*4);for(let g=0;g<m.length;g+=4)m[g+0]=e.data[g+0],m[g+1]=e.data[g+1],m[g+2]=e.data[g+2],m[g+3]=e.data[g+3];f.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)f.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(Lg(d,r).then(m=>s.processBufferViewImage(m)).then(m=>{p.bufferView=m})):p.uri=or.getDataURL(d,r);let v=o.images.push(p)-1;return h[u]=v,v}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:$t[e.magFilter],minFilter:$t[e.minFilter],wrapS:$t[e.wrapS],wrapT:$t[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,r=this.cache,s=this.json;if(r.textures.has(e))return r.textures.get(e);s.textures||(s.textures=[]),e instanceof Ti&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let a=e.userData.mimeType;a==="image/webp"&&(a="image/png");let o={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,a)};e.name&&(o.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,o)});let c=s.textures.push(o)-1;return r.textures.set(e,c),c}async processMaterialAsync(e){let t=this.cache,n=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let r={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let s=e.color.toArray().concat([e.opacity]);if(As(s,[1,1,1,1])||(r.pbrMetallicRoughness.baseColorFactor=s),e.isMeshStandardMaterial?(r.pbrMetallicRoughness.metallicFactor=e.metalness,r.pbrMetallicRoughness.roughnessFactor=e.roughness):(r.pbrMetallicRoughness.metallicFactor=0,r.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let o=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(o),texCoord:o.channel};this.applyTextureTransform(c,o),r.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){let o={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(o,e.map),r.pbrMetallicRoughness.baseColorTexture=o}if(e.emissive){let o=e.emissive;if(Math.max(o.r,o.g,o.b)>0&&(r.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let l={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(l,e.emissiveMap),r.emissiveTexture=l}}if(e.normalMap){let o={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(o.scale=e.normalScale.x),this.applyTextureTransform(o,e.normalMap),r.normalTexture=o}if(e.aoMap){let o={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(o.strength=e.aoMapIntensity),this.applyTextureTransform(o,e.aoMap),r.occlusionTexture=o}e.transparent?r.alphaMode="BLEND":e.alphaTest>0&&(r.alphaMode="MASK",r.alphaCutoff=e.alphaTest),e.side===rn&&(r.doubleSided=!0),e.name!==""&&(r.name=e.name),this.serializeUserData(e,r),await this._invokeAllAsync(async function(o){o.writeMaterialAsync&&await o.writeMaterialAsync(e,r)});let a=n.materials.push(r)-1;return t.materials.set(e,a),a}async processMeshAsync(e){let t=this.cache,n=this.json,r=[e.geometry.uuid];if(Array.isArray(e.material))for(let _=0,b=e.material.length;_<b;_++)r.push(e.material[_].uuid);else r.push(e.material.uuid);let s=r.join(":");if(t.meshes.has(s))return t.meshes.get(s);let a=e.geometry,o;e.isLineSegments?o=je.LINES:e.isLineLoop?o=je.LINE_LOOP:e.isLine?o=je.LINE_STRIP:e.isPoints?o=je.POINTS:o=e.material.wireframe?je.LINES:je.TRIANGLES;let c={},l={},h=[],u=[],p={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=a.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let f=null;for(let _ in a.attributes){if(_.slice(0,5)==="morph")continue;let b=a.attributes[_];if(_=p[_]||_.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(_)||(_="_"+_),t.attributes.has(this.getUID(b))){l[_]=t.attributes.get(this.getUID(b));continue}f=null;let C=b.array;_==="JOINTS_0"&&!(C instanceof Uint16Array)&&!(C instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),f=new dt(new Uint16Array(C),b.itemSize,b.normalized)):(C instanceof Uint32Array||C instanceof Int32Array)&&!_.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${_}" converted to type FLOAT.`),f=Ir.Utils.toFloat32BufferAttribute(b));let U=this.processAccessor(f||b,a);U!==null&&(_.startsWith("_")||this.detectMeshQuantization(_,b),l[_]=U,t.attributes.set(this.getUID(b),U))}if(d!==void 0&&a.setAttribute("normal",d),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let _=[],b=[],T={};if(e.morphTargetDictionary!==void 0)for(let C in e.morphTargetDictionary)T[e.morphTargetDictionary[C]]=C;for(let C=0;C<e.morphTargetInfluences.length;++C){let U={},L=!1;for(let B in a.morphAttributes){if(B!=="position"&&B!=="normal"){L||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),L=!0);continue}let V=a.morphAttributes[B][C],D=B.toUpperCase(),Y=a.attributes[B];if(t.attributes.has(this.getUID(V,!0))){U[D]=t.attributes.get(this.getUID(V,!0));continue}let H=V.clone();if(!a.morphTargetsRelative)for(let j=0,q=V.count;j<q;j++)for(let K=0;K<V.itemSize;K++)K===0&&H.setX(j,V.getX(j)-Y.getX(j)),K===1&&H.setY(j,V.getY(j)-Y.getY(j)),K===2&&H.setZ(j,V.getZ(j)-Y.getZ(j)),K===3&&H.setW(j,V.getW(j)-Y.getW(j));U[D]=this.processAccessor(H,a),t.attributes.set(this.getUID(Y,!0),U[D])}u.push(U),_.push(e.morphTargetInfluences[C]),e.morphTargetDictionary!==void 0&&b.push(T[C])}c.weights=_,b.length>0&&(c.extras={},c.extras.targetNames=b)}let v=Array.isArray(e.material);if(v&&a.groups.length===0)return null;let m=!1;if(v&&a.index===null){let _=[];for(let b=0,T=a.attributes.position.count;b<T;b++)_[b]=b;a.setIndex(_),m=!0}let g=v?e.material:[e.material],x=v?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let _=0,b=x.length;_<b;_++){let T={mode:o,attributes:l};if(this.serializeUserData(a,T),u.length>0&&(T.targets=u),a.index!==null){let U=this.getUID(a.index);(x[_].start!==void 0||x[_].count!==void 0)&&(U+=":"+x[_].start+":"+x[_].count),t.attributes.has(U)?T.indices=t.attributes.get(U):(T.indices=this.processAccessor(a.index,a,x[_].start,x[_].count),t.attributes.set(U,T.indices)),T.indices===null&&delete T.indices}let C=await this.processMaterialAsync(g[x[_].materialIndex]);C!==null&&(T.material=C),h.push(T)}m===!0&&a.setIndex(null),c.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(_){_.writeMesh&&_.writeMesh(e,c)});let y=n.meshes.push(c)-1;return t.meshes.set(s,y),y}detectMeshQuantization(e,t){if(this.extensionsUsed[Oc])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let r=e.split("_",1)[0];Yd[r]&&Yd[r].includes(n)&&(this.extensionsUsed[Oc]=!0,this.extensionsRequired[Oc]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,r={type:n?"orthographic":"perspective"};return n?r.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:r.perspective={aspectRatio:e.aspect,yfov:_t.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(r.name=e.type),t.cameras.push(r)-1}processAnimation(e,t){let n=this.json,r=this.nodeMap;n.animations||(n.animations=[]),e=Ir.Utils.mergeMorphTargetTracks(e.clone(),t);let s=e.tracks,a=[],o=[];for(let l=0;l<s.length;++l){let h=s[l],u=Qe.parseTrackName(h.name),p=Qe.findNode(t,u.nodeName),d=$d[u.propertyName];if(u.objectName==="bones"&&(p.isSkinnedMesh===!0?p=p.skeleton.getBoneByName(u.objectIndex):p=void 0),!p||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let f=1,v=h.values.length/h.times.length;d===$d.morphTargetInfluences&&(v/=p.morphTargetInfluences.length);let m;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",v/=3):h.getInterpolation()===bi?m="STEP":m="LINEAR",o.push({input:this.processAccessor(new dt(h.times,f)),output:this.processAccessor(new dt(h.values,v)),interpolation:m}),a.push({sampler:o.length-1,target:{node:r.get(p),path:d}})}let c={name:e.name||"clip_"+n.animations.length,samplers:o,channels:a};return this.serializeUserData(e,c),n.animations.push(c),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,r=t.nodes[n.get(e)],s=e.skeleton;if(s===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],c=new Float32Array(s.bones.length*16),l=new Le;for(let u=0;u<s.bones.length;++u)o.push(n.get(s.bones[u])),l.copy(s.boneInverses[u]),l.multiply(e.bindMatrix).toArray(c,u*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new dt(c,16)),joints:o,skeleton:n.get(a)}),r.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,r=this.nodeMap;t.nodes||(t.nodes=[]);let s={};if(n.trs){let o=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();As(o,[0,0,0,1])||(s.rotation=o),As(c,[0,0,0])||(s.translation=c),As(l,[1,1,1])||(s.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),Ig(e.matrix)===!1&&(s.matrix=e.matrix.elements);if(e.name!==""&&(s.name=String(e.name)),this.serializeUserData(e,s),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(s.mesh=o)}else e.isCamera&&(s.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(s)-1;if(r.set(e,a),e.children.length>0){let o=[];for(let c=0,l=e.children.length;c<l;c++){let h=e.children[c];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&o.push(u)}}o.length>0&&(s.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,s)}),a}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let r={};e.name!==""&&(r.name=e.name),t.scenes.push(r);let s=[];for(let a=0,o=e.children.length;a<o;a++){let c=e.children[a];if(c.visible||n.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&s.push(l)}}s.length>0&&(r.nodes=s),this.serializeUserData(e,r)}async processObjectsAsync(e){let t=new ai;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(r){r.beforeParse&&r.beforeParse(e)});let n=[];for(let r=0;r<e.length;r++)e[r]instanceof ai?await this.processSceneAsync(e[r]):n.push(e[r]);n.length>0&&await this.processObjectsAsync(n);for(let r=0;r<this.skins.length;++r)this.processSkin(this.skins[r]);for(let r=0;r<t.animations.length;++r)this.processAnimation(t.animations[r],e[0]);await this._invokeAllAsync(function(r){r.afterParse&&r.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},kc=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,r=n.json,s=n.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),s[this.name]||(r.extensions=r.extensions||{},r.extensions[this.name]={lights:[]},s[this.name]=!0);let o=r.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},Hc=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let r=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},r[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Gc=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.clearcoatFactor=e.clearcoat,e.clearcoatMap){let a={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(a,e.clearcoatMap),s.clearcoatTexture=a}if(s.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let a={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(a,e.clearcoatRoughnessMap),s.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){let a={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(a.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(a,e.clearcoatNormalMap),s.clearcoatNormalTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Vc=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let r=this.writer.extensionsUsed,s={};s.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Wc=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.iridescenceFactor=e.iridescence,e.iridescenceMap){let a={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(a,e.iridescenceMap),s.iridescenceTexture=a}if(s.iridescenceIor=e.iridescenceIOR,s.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],s.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let a={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(a,e.iridescenceThicknessMap),s.iridescenceThicknessTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},jc=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.transmissionFactor=e.transmission,e.transmissionMap){let a={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(a,e.transmissionMap),s.transmissionTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Xc=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.thicknessFactor=e.thickness,e.thicknessMap){let a={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(a,e.thicknessMap),s.thicknessTexture=a}e.attenuationDistance!==1/0&&(s.attenuationDistance=e.attenuationDistance),s.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},qc=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let r=this.writer.extensionsUsed,s={};s.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Yc=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Tg)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.specularIntensityMap){let a={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(a,e.specularIntensityMap),s.specularTexture=a}if(e.specularColorMap){let a={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(a,e.specularColorMap),s.specularColorTexture=a}s.specularFactor=e.specularIntensity,s.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},$c=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.sheenRoughnessMap){let a={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(a,e.sheenRoughnessMap),s.sheenRoughnessTexture=a}if(e.sheenColorMap){let a={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(a,e.sheenColorMap),s.sheenColorTexture=a}s.sheenRoughnessFactor=e.sheenRoughness,s.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Kc=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.anisotropyMap){let a={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(a,e.anisotropyMap),s.anisotropyTexture=a}s.anisotropyStrength=e.anisotropy,s.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Zc=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let r=this.writer.extensionsUsed,s={};s.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Jc=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.bumpMap){let a={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(a,e.bumpMap),s.bumpTexture=a}s.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Qc=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,r=e,s=new Float32Array(r.count*3),a=new Float32Array(r.count*4),o=new Float32Array(r.count*3),c=new Le,l=new w,h=new xt,u=new w;for(let d=0;d<r.count;d++)r.getMatrixAt(d,c),c.decompose(l,h,u),l.toArray(s,d*3),h.toArray(a,d*4),u.toArray(o,d*3);let p={TRANSLATION:n.processAccessor(new dt(s,3)),ROTATION:n.processAccessor(new dt(a,4)),SCALE:n.processAccessor(new dt(o,3))};r.instanceColor&&(p._COLOR_0=n.processAccessor(r.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:p},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};Ir.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),r=new i.TimeBufferType(i.times.length+1),s=new i.ValueBufferType(i.values.length+n),a=i.createInterpolant(new i.ValueBufferType(n)),o;if(i.times.length===0){r[0]=e;for(let c=0;c<n;c++)s[c]=0;o=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;r[0]=e,r.set(i.times,1),s.set(a.evaluate(e),0),s.set(i.values,n),o=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;r[r.length-1]=e,r.set(i.times,0),s.set(i.values,0),s.set(a.evaluate(e),i.values.length),o=r.length-1}else for(let c=0;c<i.times.length;c++){if(Math.abs(i.times[c]-e)<.001)return c;if(i.times[c]<e&&i.times[c+1]>e){r.set(i.times.slice(0,c+1),0),r[c+1]=e,r.set(i.times.slice(c+1),c+2),s.set(i.values.slice(0,(c+1)*n),0),s.set(a.evaluate(e),(c+1)*n),s.set(i.values.slice((c+1)*n),(c+2)*n),o=c+1;break}}return i.times=r,i.values=s,o},mergeMorphTargetTracks:function(i,e){let t=[],n={},r=i.tracks;for(let s=0;s<r.length;++s){let a=r[s],o=Qe.parseTrackName(a.name),c=Qe.findNode(e,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){t.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(rr)}let l=c.morphTargetInfluences.length,h=c.morphTargetDictionary[o.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let u;if(n[c.uuid]===void 0){u=a.clone();let d=new u.ValueBufferType(l*u.times.length);for(let f=0;f<u.times.length;f++)d[f*l+h]=u.values[f];u.name=(o.nodeName||"")+".morphTargetInfluences",u.values=d,n[c.uuid]=u,t.push(u);continue}let p=a.createInterpolant(new a.ValueBufferType(1));u=n[c.uuid];for(let d=0;d<u.times.length;d++)u.values[d*l+h]=p.evaluate(u.times[d]);for(let d=0;d<a.times.length;d++){let f=this.insertKeyframe(u,a.times[d]);u.values[f*l+h]=a.values[d]}}return i.tracks=t,i},toFloat32BufferAttribute:function(i){let e=new dt(new Float32Array(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return e.array.set(i.array),e;for(let t=0,n=i.count;t<n;t++)for(let r=0;r<i.itemSize;r++)e.setComponent(t,r,i.getComponent(t,r));return e}}});var Ye=Object.freeze({gravity:9.81,dynamicFactor:1.15,referenceBreakingKN:34.8,referenceDiameterMm:8,airDensity:1.225,dragCoefficient:1.3,towerSolidity:.22,loadAreaM2:1.5,loadCenterHeightM:.65,payloadEccentricityM:.2,movingHardwareKg:8,steelDensity:7850,terminalEfficiency:.8,windMS:10,slopeDeg:1,manualForceN:100,minCableFS:8,minPowerReservePct:20,minStabilityRatio:1.5,minPulleyRatio:18,maxFleetAngleDeg:2,maxSlenderness:5});function zi(i){let e=i.tubeSize/1e3,t=i.drumDiameter/1e3,n=i.cableDiameter/1e3,r=i.wheelDiameter/1e3+.152,s=t+.283,a=t+.065+20*n,o=9*n,c=i.reeving===2?a+o+.03:a+.04;if(i.mastMode!=="telescopic"){let b=i.guardHeight/1e3+.1;return{telescopic:!1,stages:1,start:r,tube:e,lowDeck:s,hoistMount:0,movingRadius:o,retracted:i.mastHeight,extended:i.mastHeight,stageTravel:0,overlap:0,requiredOverlap:0,travelMin:r+s,travelMax:r+i.mastHeight-b,travelRatio:1}}let l=i.stageCount,h=Math.max(.03,Math.round(e*450)/1e3),u=h+.026,p=i.retractedHeight-.02-(l-2)*.05,d=(i.mastHeight-i.retractedHeight)/(l-1),f=p-.05-d,v=Math.max(i.stageOverlap/1e3,s+.1,i.reeving===2?t+.175+38*n:0),m=i.baseDepth/2e3-e/2,g=[m];for(let b=1;b<l;b++)g.push(m-e/2-.026-h/2-(b-1)*u);let x=[null];for(let b=1;b<l;b++)x.push(g[b]+u/2);x.push(g[l-1]-u/2);let y=[r];for(let b=1;b<l;b++)y.push(r+.02+(b-1)*.05);let _=y.map((b,T)=>T===0?y[1]+p-.05:b+p);return{telescopic:!0,stages:l,start:r,tube:e,stageTube:h,pitch:u,stageLength:p,stageTravel:d,overlap:f,requiredOverlap:v,lowDeck:s,hoistMount:c,movingRadius:o,planes:g,corridors:x,feet:y,tops:_,sheaveRadius:u/2,retracted:i.retractedHeight,extended:i.mastHeight,roomM:i.baseDepth/2e3-e-i.platformDepth/2e3,requiredRoomM:(l-1)*u+.026,minStageTravel:.2,travelMin:r+s,travelMax:r+s+l*d,travelRatio:l}}var ut=(i,e,t,n,r,s)=>({key:i,label:e,type:"number",unit:t,min:n,max:r,step:s}),Ns=(i,e,t)=>({key:i,label:e,type:"select",options:t.map(([n,r])=>({value:n,label:r}))}),vn=(i,...e)=>({...ut(i,...e),optionalDefault:Ye[i]}),ki=i=>Number(i).toLocaleString("es-EC"),Us=[{id:"mast",label:"Geometr\xEDa del m\xE1stil",fields:[Ns("mastMode","Modo de m\xE1stil",[["telescopic","Telesc\xF3pico"],["fixed","Torre fija"]]),ut("mastHeight","Altura extendida del m\xE1stil","m",4,12,.5),{...ut("stageCount","N\xFAmero de etapas","",2,5,1),optionalDefault:4},{...ut("retractedHeight","Altura retra\xEDda","m",1.5,4,.1),optionalDefault:3.2},{...ut("stageOverlap","Solape m\xEDnimo entre etapas","mm",300,1500,10),optionalDefault:400},ut("moduleLength","Longitud de m\xF3dulo","m",1,3,.5)]},{id:"frame",label:"Perfil y arriostramiento",fields:[ut("tubeSize","Lado del tubo","mm",60,120,5),ut("wallThickness","Espesor de pared","mm",3,8,.5),Ns("bracing","Arriostramiento",[["x","Cruz de San Andr\xE9s (X)"],["k","Arriostramiento en K"],["diagonal","Diagonal simple"],["none","Sin diagonales"]])]},{id:"base",label:"Base y estabilizadores",fields:[ut("baseWidth","Ancho de base","mm",1e3,2200,10),ut("baseDepth","Fondo de base","mm",1100,2400,10),ut("wheelDiameter","Di\xE1metro de rueda","mm",100,250,10),{key:"outriggers",label:"Estabilizadores desplegados",type:"boolean"},ut("outriggerLength","Extensi\xF3n de brazo","mm",200,900,10)]},{id:"platform",label:"Plataforma y carga",fields:[ut("platformWidth","Ancho de plataforma","mm",700,1600,10),ut("platformDepth","Fondo de plataforma","mm",650,1800,10),ut("guardHeight","Altura de baranda","mm",900,1300,10),ut("payload","Carga \xFAtil","kg",0,1e3,10),{key:"showPeople",label:"Figuras de escala",type:"boolean",optionalDefault:!1}]},{id:"ropes",label:"Cables y poleas",fields:[Ns("cableCount","N\xFAmero de cables",[[2,"2 cables"],[4,"4 cables"]]),ut("cableDiameter","Di\xE1metro de cable","mm",6,12,1),vn("terminalEfficiency","Eficiencia de terminal","",.4,1,.01),Ns("reeving","Disposici\xF3n de poleas",[[1,"Directa \xB7 1:1"],[2,"Reenv\xEDo m\xF3vil \xB7 2:1"]])]},{id:"drive",label:"Motor y winche",fields:[ut("motorPower","Potencia instalada","kW",.5,7.5,.1),ut("drumDiameter","Di\xE1metro efectivo del tambor","mm",100,320,10),ut("motorRpm","R\xE9gimen del motor","rpm",900,3e3,10),ut("reduction","Relaci\xF3n de reducci\xF3n",":1",30,240,1),ut("efficiency","Rendimiento global","",.5,.95,.01)]},{id:"stability",label:"Acciones laterales",fields:[vn("windMS","Velocidad del viento","m/s",0,40,.5),vn("slopeDeg","Pendiente adversa","\xB0",0,10,.1),vn("manualForceN","Empuje manual","N",0,1e3,10)]},{id:"criteria",label:"Umbrales orientativos",fields:[vn("minCableFS","FS m\xEDnimo de cable","",1,40,.5),vn("minPowerReservePct","Reserva m\xEDnima de potencia","%",0,95,1),vn("minStabilityRatio","R m\xEDnimo de vuelco","",1,10,.1),vn("minPulleyRatio","D/d m\xEDnimo de polea","",5,60,1),vn("maxSlenderness","Esbeltez m\xE1xima H/(2 b)","",1,20,.5),vn("maxFleetAngleDeg","Desv\xEDo m\xE1ximo en tambor","\xB0",.5,20,.1)]},{id:"finish",label:"Acabado",fields:[{key:"color",label:"Color de la estructura",type:"color"}]}],Fr=Object.freeze({...Object.fromEntries(Us.flatMap(({fields:i})=>i.filter(e=>Object.hasOwn(e,"optionalDefault")).map(e=>[e.key,e.optionalDefault]))),mastMode:"telescopic",mastHeight:10,moduleLength:2,tubeSize:80,wallThickness:5,bracing:"x",baseWidth:1200,baseDepth:1500,wheelDiameter:150,outriggers:!0,outriggerLength:450,platformWidth:1100,platformDepth:900,guardHeight:1100,payload:250,cableCount:4,cableDiameter:10,reeving:2,motorPower:2.2,drumDiameter:160,motorRpm:1450,reduction:120,efficiency:.8,color:"#ce4934"}),qn={revj:{label:"Rev J \xB7 configuraci\xF3n base",params:Fr},video:{label:"Estilo video",params:{...Fr,mastHeight:6,stageCount:3,retractedHeight:2.6,baseWidth:1500,baseDepth:1600,platformWidth:1300,platformDepth:1020,tubeSize:70,wallThickness:4,cableCount:4,cableDiameter:8,reeving:2,showPeople:!0,color:"#c8402c"}},compact:{label:"Torre compacta",params:{...Fr,mastHeight:4,stageCount:2,retractedHeight:2.4,moduleLength:1.5,baseWidth:1100,baseDepth:1250,platformWidth:950,platformDepth:780,bracing:"diagonal",cableDiameter:8,reeving:1,payload:150,motorPower:1.5,color:"#35699f"}}};function zp(i,e){let{label:t,type:n}=i;if(n==="number"){let r=i.unit?` ${i.unit}`:"",s=typeof e=="string"&&e.trim()!==""?Number(e):e;if(!Number.isFinite(s)||s<i.min||s>i.max)throw new Error(`${t} debe estar entre ${ki(i.min)} y ${ki(i.max)}${r}.`);let a=(s-i.min)/i.step;if(Math.abs(a-Math.round(a))>1e-7)throw new Error(`El incremento de \xAB${t}\xBB es ${ki(i.step)}${r}.`);return s}if(n==="select"){let r=i.options.find(({value:s})=>s===e||String(s)===e);if(r)return r.value}if(n==="boolean"&&typeof e=="boolean")return e;if(n==="color"&&typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e))return e.toLowerCase();throw new Error(`Valor no v\xE1lido para \xAB${t}\xBB.`)}function Or(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Se esperaba un objeto de par\xE1metros.");Object.hasOwn(i,"mastMode")||(i={...i,mastMode:i.mastType==="sliding"?"telescopic":"fixed"});let e={};for(let{fields:n}of Us)for(let r of n){if(!Object.hasOwn(i,r.key)&&Object.hasOwn(r,"optionalDefault")){e[r.key]=r.optionalDefault;continue}if(!Object.hasOwn(i,r.key))throw new Error(`Falta el par\xE1metro \xAB${r.label}\xBB.`);e[r.key]=zp(r,i[r.key])}if(e.platformWidth>e.baseWidth-80)throw new Error("El ancho de la plataforma debe dejar 80 mm libres respecto a la base.");if(e.platformDepth>e.baseDepth-2*e.tubeSize-150)throw new Error("El fondo de la plataforma debe dejar espacio para ambos montantes y 150 mm de gu\xEDas.");let t=zi(e);if(t.telescopic){let n=r=>ki(Math.round(r*1e3));if(t.stageTravel<t.minStageTravel-1e-9)throw new Error(`La altura extendida debe superar a la retra\xEDda en al menos ${ki(t.minStageTravel)} m por etapa m\xF3vil.`);if(t.overlap<t.requiredOverlap-1e-9)throw new Error(`Solape insuficiente: ${e.stageCount} etapas de ${ki(e.retractedHeight)} m dejan ${n(t.overlap)} mm y se requieren ${n(t.requiredOverlap)} mm. A\xF1ade etapas, aumenta la altura retra\xEDda o reduce la extendida.`);if(t.roomM<t.requiredRoomM-1e-9)throw new Error(`Las ${e.stageCount-1} etapas anidadas necesitan ${n(t.requiredRoomM)} mm por lado entre montante y plataforma; hay ${n(t.roomM)} mm.`)}return e}var ze=(i,e=2)=>i.toLocaleString("es-EC",{maximumFractionDigits:e});function Th(i){let e=zi(i),t=e.telescopic;return[t?{title:"M\xE1stil telesc\xF3pico: altura actual y extendida",formula:"c = (H\u2091 \u2212 H\u1D63) / (N \u2212 1)   \xB7   s = L \u2212 c   \xB7   H(f) = H\u1D63 + (N \u2212 1) c f   \xB7   z(f) = z\u2080 + N c f",assumption:`N = ${ze(e.stages)} etapas anidadas, contando la base fija. H\u1D63 = ${ze(e.retracted)} m y H\u2091 = ${ze(e.extended)} m son las alturas retra\xEDda y extendida sobre la base del m\xE1stil, c = ${ze(e.stageTravel,3)} m la carrera de cada etapa sobre la anterior y f la fracci\xF3n de recorrido. L = ${ze(e.stageLength-.05,3)} m es la longitud guiada de etapa y s = ${ze(e.overlap,3)} m el solape que queda con todo extendido; se exige s \u2265 ${ze(e.requiredOverlap,3)} m. El piso corre sobre la \xFAltima etapa con la misma carrera c, as\xED que sube N c en total desde z\u2080. La extensi\xF3n simult\xE1nea y la cascada 1:1 son una hip\xF3tesis compatible con el video; el aparejo real no se ve completo.`}:{title:"Torre fija modular",formula:"H(f) = H   \xB7   z(f) = z\u2080 + (z\u2081 \u2212 z\u2080) f",assumption:"La torre conserva su altura completa y solo se desplaza el carro entre los topes z\u2080 y z\u2081. Es la opci\xF3n alternativa al m\xE1stil telesc\xF3pico que muestra el video."},{title:"Tensi\xF3n por cable y terminales",formula:t?"F\u2091 = \u03A3 i m\u1D62 + N (m\u2080 + Q)   \xB7   T\u2095 = \u03C6 F\u2091 g / (n r)   \xB7   T\u{1D4B8} = \u03C6 F\u2081 g / n   \xB7   T = m\xE1x(T\u2095, T\u{1D4B8})   \xB7   T\u2081 = T n / (n \u2212 1)":"T = \u03C6 (m\u2080 + Q) g / (n r)   \xB7   T\u2081 = \u03C6 (m\u2080 + Q) g / [(n \u2212 1) r]",assumption:(t?"F\u2091 es la carga equivalente en el izaje: la etapa i (masa m\u1D62) sube i veces la carrera de la primera y el piso N veces, de modo que el winche trabaja con m\xE1s fuerza y menos recorrido. F\u2081 = (F\u2091 \u2212 m\u2081) / 2 + F\u2082 / 2 sale del equilibrio de cada etapa (peso, dos ramales en su polea y el anclaje del cable siguiente). T\u2095 es la tensi\xF3n del cable de izaje y T\u{1D4B8} la del primer cable de cascada; gobierna la mayor. ":"")+`m\u2080 es la masa m\xF3vil, Q la carga \xFAtil, n el n\xFAmero de cables y r los ramales portantes por cable. g = ${ze(Ye.gravity)} m/s\xB2 y \u03C6 = ${ze(Ye.dynamicFactor)}. Con un cable flojo la carga se distribuye por igual entre los restantes. Esta hip\xF3tesis de sensibilidad omite el rozamiento de gu\xEDas y poleas, la inclinaci\xF3n del carro, el impacto y la redistribuci\xF3n real por las gu\xEDas. La tensi\xF3n no depende de la altura.`},{title:"Resistencia y factor de seguridad del cable",formula:`F\u1D63 \u2248 ${ze(Ye.referenceBreakingKN)} (d / ${ze(Ye.referenceDiameterMm)})\xB2 kN   \xB7   FS = \u03B7\u209C F\u1D63 / T   \xB7   FS\u2081 = \u03B7\u209C F\u1D63 / T\u2081`,assumption:`Di\xE1metro d en mm. Punto de cat\xE1logo PFEIFER 6\xD719M-FC, grado 1770 MPa. La eficiencia supuesta de terminal \u03B7\u209C es ${ze(i.terminalEfficiency)}. Se compara FS\u2081 con la referencia editable ${ze(i.minCableFS)}. La extrapolaci\xF3n presupone la misma construcci\xF3n de cable.`,source:"https://www.pfeifer.info/en/products-services/products/ropes-and-rope-accessories/unassembled-ropes/unassembled-round-strand-ropes/standard-round-strand-ropes/6x19m-fc.html"},{title:"Velocidad, potencia y par",formula:t?"n\u209C = n\u2098 / i   \xB7   v\u2081 = \u03C0 D n\u209C / (60 r)   \xB7   v = N v\u2081   \xB7   P\u1D63 = F\u2091 g v\u2081 / \u03B7   \xB7   P\u{1D4B9} = \u03C6 P\u1D63   \xB7   M\u209C = n T\u2095 D / 2":"n\u209C = n\u2098 / i   \xB7   v = \u03C0 D n\u209C / (60 r)   \xB7   P\u1D63 = m g v / \u03B7   \xB7   P\u{1D4B9} = \u03C6 P\u1D63   \xB7   M\u209C = n T D / 2",assumption:(t?"v\u2081 es la velocidad de la primera etapa m\xF3vil y v la del piso. P\u1D63 equivale a la suma del peso de cada masa por su propia velocidad. ":"")+`D es el di\xE1metro efectivo del tambor en m, v la velocidad en m/s y T la tensi\xF3n en N. P\u1D63 describe el r\xE9gimen uniforme y P\u{1D4B9} la potencia de dise\xF1o. El rendimiento global es ${ze(i.efficiency)}. Reserva = 100 (1 \u2212 P\u{1D4B9} / P instalada), referida a la potencia instalada. El radio efectivo supuesto corresponde a una capa.`},{title:"Tambor y poleas",formula:(t?"\u0394z\u2081 = \u0394z / N   \xB7   N\u{1D4CB} = r \u0394z\u2081 / (\u03C0 D)":"N\u{1D4CB} = r \u0394z / (\u03C0 D)")+"   \xB7   B = \u2308N\u{1D4CB}\u2309 d   \xB7   \u03B1 = atan[(B \u2212 d) / (2 L)]   \xB7   D\u209A/d = 2 R\u209A / d",assumption:(t?`El tambor solo recoge la carrera \u0394z\u2081 de la primera etapa. Las poleas de cascada tienen el di\xE1metro del paso entre bastidores, ${ze(2e3*e.sheaveRadius)} mm, y entran en la comprobaci\xF3n D\u209A/d. `:"")+`Para cada cable se suponen espiras contiguas a paso d, centradas en su carril. B es el ancho ocupado por las vueltas de carrera, sin vueltas muertas ni holguras. Se toma el menor ancho sim\xE9trico hasta una brida o la mediatriz del carril vecino. L es la distancia desde el tambor a la tangencia con la gu\xEDa. \u03B1 usa la posici\xF3n extrema del centro del cable. Si B excede el carril, \u03B1 describe el ancho que har\xEDa falta. La comprobaci\xF3n D\u209A/d usa el menor di\xE1metro primitivo de las poleas activas. Se usan las referencias editables D\u209A/d \u2265 ${ze(i.minPulleyRatio)} y \u03B1 \u2264 ${ze(i.maxFleetAngleDeg)}\xB0.`},{title:"Masa de acero",formula:"m = \u03C1 \u03A3 V   \xB7   A = b\xB2 \u2212 (b \u2212 2t)\xB2",assumption:`\u03C1 = ${ze(Ye.steelDensity)} kg/m\xB3. La secci\xF3n idealiza esquinas vivas y omite los radios de laminaci\xF3n. Para cada tubo se usa V = A L. La masa m\xF3vil suma ${ze(Ye.movingHardwareKg)} kg de herrajes estimados al acero del carro.${t?" Cada etapa telesc\xF3pica se pesa por separado para la carga equivalente.":""} Los equipos comerciales figuran por separado. La masa no cambia con la altura.`},{title:"Equilibrio al vuelco y esbeltez",formula:"M\u2091 = (m\u2090 + Q) g b cos \u03B2   \xB7   M\u1D65(f) = M\u1D64(f) + Q g e cos \u03B2 + g \u03A3[m\u2C7C z\u2C7C(f)] sin \u03B2 + F\u2095 z\u2095(f)   \xB7   R(f) = M\u2091 / M\u1D65(f)   \xB7   \u03BB(f) = H(f) / (2 b)",assumption:`Se usa el apoyo m\xE1s estrecho con todos los pies en contacto. Se calcula con la altura actual de la simulaci\xF3n y con la altura m\xE1xima extendida (f = 1), que es el caso cr\xEDtico y el que se compara con los criterios. m\u2090 es el acero de la lista de materiales, e = ${ze(Ye.payloadEccentricityM)} m y \u03B2 = ${ze(i.slopeDeg)}\xB0. Para la pendiente se suma masa por altura del centro de cada pieza de acero en esa posici\xF3n y se sit\xFAa Q a ${ze(Ye.loadCenterHeightM)} m sobre el piso. La masa comercial pendiente de especificaci\xF3n queda fuera del balance de vuelco. Se aplica el empuje horizontal de ${ze(i.manualForceN)} N a la baranda superior. Las acciones laterales usan brazos nominales y se suman en el sentido desfavorable con factores parciales unitarios. El cociente H/(2 b) representa la esbeltez del conjunto.`},{title:"Acci\xF3n lateral del viento",formula:"F = \xBD \u03C1\u2090 C\u1D05 u\xB2 A   \xB7   A\u209C(f) = \u03C3 H(f) a   \xB7   M\u1D64(f) = F\u209C [h\u2080 + H(f) / 2] + F\u209A z\u209A(f)",assumption:`Se adoptan u = ${ze(i.windMS)} m/s, \u03C1\u2090 = ${ze(Ye.airDensity,3)} kg/m\xB3 y C\u1D05 = ${ze(Ye.dragCoefficient)}. La torre ocupa el \u03C3 = ${ze(Ye.towerSolidity*100)} % de su alzado mayor, de ancho a y altura actual H(f) sobre la base h\u2080. Su fuerza act\xFAa a media altura. Plataforma y carga aportan ${ze(Ye.loadAreaM2)} m\xB2 a ${ze(Ye.loadCenterHeightM)} m sobre el piso.`,source:"https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/"}]}function fi(i){let e=0;for(let t=1;t<i.points.length;t++)e+=i.points[t-1].distanceTo(i.points[t]);return e}function Hp(i,e){let{metrics:t}=e,n=(e.deckHeight-t.travelMin)/t.travelRatio,r=e.routes.reduce((o,c)=>o+fi(c)+n*i.reeving,0),s=(o,c,l=null)=>({name:o,quantity:c,lengthM:l,massKg:null,material:"Equipo comercial"}),a=[s(`Cable de izaje \xD8 ${i.cableDiameter} mm \xB7 tendido m\xE1ximo`,i.cableCount,r),s("Poleas fijas de gu\xEDa y cabeza",2*i.cableCount),s("Ruedas giratorias",4),s("Motorreductor y winche",1)];return i.reeving===2&&a.splice(2,0,s("Poleas m\xF3viles",i.cableCount)),e.links.length&&a.splice(1,0,s(`Cable de cascada \xD8 ${i.cableDiameter} mm \xB7 longitud fija`,e.links.length,e.links.reduce((o,c)=>o+fi(c),0)),s("Poleas de cascada en cabeza de etapa",e.links.length)),a}function Gp(i,e,t){let n=i.reeving*t/(Math.PI*i.drumDiameter/1e3),r=Math.ceil(n)*i.cableDiameter,s=e.routes.map(({anchor:d})=>d.x).sort((d,f)=>d-f),a=s.map(d=>2*(e.metrics.drumHalfWidthM-Math.abs(d)));for(let d=1;d<s.length;d++)a.push(s[d]-s[d-1]);let o=1e3*Math.min(...a),c=Math.min(...e.routes.map(({points:d,pulleys:f})=>d[0].distanceTo(d[f[0].start]))),l=(r-i.cableDiameter)/2e3,h=Math.atan2(l,c)*180/Math.PI,u=[...e.routes,...e.links].flatMap(({pulleys:d})=>d.map(({radius:f})=>f)),p=2e3*Math.min(...u)/i.cableDiameter;return{drumTurns:n,occupiedWidthMm:r,availableWidthMm:o,fleetAngleDeg:h,pulleyRatio:p}}function Vp(i,e){let t=i.length+1,n=new Array(t+1).fill(0);n[t-1]=e;for(let r=t-1;r>=1;r--)n[r-1]=i[r-1]+2*n[r]-n[r+1];return n.slice(0,t)}var Sh=(i,e,t)=>i+(e-i)*t;function gi(i,e,t){let n=Sh(e.retractedM,e.extendedM,t),r=Sh(e.travelMin,e.travelMax,t),s=Math.min(e.supportHalfWidth,e.supportHalfDepth),a=i.slopeDeg*Math.PI/180,o=(e.steelKg+i.payload)*Ye.gravity*s*Math.cos(a)/1e3,c=.5*Ye.airDensity*Ye.dragCoefficient*i.windMS**2,l=n*Math.max(i.baseWidth,i.baseDepth)/1e3*Ye.towerSolidity,h=c*l,u=c*Ye.loadAreaM2,p=e.mastBaseHeight+n/2,d=r+Ye.loadCenterHeightM,f=(h*p+u*d)/1e3,v=i.payload*Ye.gravity*Ye.payloadEccentricityM*Math.cos(a)/1e3,g=e.staticMassHeightKgM+e.platformSteelKg*r+e.stageMassesKg.reduce((b,T,C)=>b+T*(C+1)*e.stageTravelM*t,0)+i.payload*d,x=Ye.gravity*g*Math.sin(a)/1e3,y=i.manualForceN*(r+i.guardHeight/1e3)/1e3,_=f+v+x+y;return{fraction:t,towerHeightM:n,deckHeightM:r,supportLeverM:s,slenderness:n/(2*s),windMomentKNm:f,eccentricMomentKNm:v,slopeMomentKNm:x,manualMomentKNm:y,stabilizingKNm:o,overturningKNm:_,stabilityRatio:_===0?1/0:o/_}}function Wp(i,e){let t=(n,r,s)=>({label:n,status:r,detail:s});return{cable:t("FS con un cable flojo",e.slackSafetyFactor>=i.minCableFS?"ok":"red",`${ze(e.slackSafetyFactor,1)} \xD7 \xB7 m\xEDnimo ${ze(i.minCableFS)} \xD7`),power:t("Reserva de potencia",e.powerReserveKW<0?"red":e.powerReservePct<i.minPowerReservePct?"amber":"ok",`${ze(e.powerReservePct,1)} % \xB7 m\xEDnimo ${ze(i.minPowerReservePct)} %`),stability:t("Relaci\xF3n de vuelco",e.stabilityRatio<=1?"red":e.stabilityRatio<i.minStabilityRatio?"amber":"ok",`${ze(e.stabilityRatio)} \xD7 \xB7 m\xEDnimo ${ze(i.minStabilityRatio)} \xD7`),pulley:t("Relaci\xF3n D/d de poleas",e.pulleyRatio<i.minPulleyRatio?"amber":"ok",`${ze(e.pulleyRatio)} \xB7 m\xEDnimo ${ze(i.minPulleyRatio)}`),drum:t("Cabida en una capa",e.occupiedWidthMm>e.availableWidthMm+1e-7?"amber":"ok",`${ze(e.occupiedWidthMm,1)} mm por cable \xB7 ${ze(e.availableWidthMm,1)} mm disponibles`),fleet:t("\xC1ngulo de desv\xEDo",e.fleetAngleDeg>i.maxFleetAngleDeg?"amber":"ok",`${ze(e.fleetAngleDeg)}\xB0 \xB7 m\xE1ximo ${ze(i.maxFleetAngleDeg)}\xB0`),slenderness:t("Esbeltez H/(2 b)",e.slenderness>i.maxSlenderness?"amber":"ok",`${ze(e.slenderness)} \xB7 m\xE1ximo ${ze(i.maxSlenderness)}`)}}function Eh(i,e){let{metrics:t}=e,n=t.movingKg+i.payload,r=Vp(t.stageMassesKg,n),s=r[0],a=Ye.dynamicFactor*Ye.gravity/1e3,o=a*s/(i.cableCount*i.reeving),c=r.length>1?a*r[1]/i.cableCount:0,l=Math.max(o,c),h=l*i.cableCount/(i.cableCount-1),u=Ye.referenceBreakingKN*(i.cableDiameter/Ye.referenceDiameterMm)**2,p=i.terminalEfficiency*u,d=i.drumDiameter/1e3,f=i.motorRpm/i.reduction,v=Math.PI*d*f/i.reeving,m=v*t.travelRatio,g=s*Ye.gravity*v/(60*1e3*i.efficiency),x=Ye.dynamicFactor*g,y=i.motorPower-x,_=t.travelMax-t.travelMin,b=_/t.travelRatio,T=gi(i,t,1),C=gi(i,t,e.travel),U={tensionKN:l,slackTensionKN:h,hoistTensionKN:o,cascadeTensionKN:c,breakingKN:u,effectiveBreakingKN:p,safetyFactor:p/l,slackSafetyFactor:p/h,drumRpm:f,drumTorqueNm:i.cableCount*o*1e3*d/2,speedMMin:m,hoistSpeedMMin:v,strokeM:_,hoistStrokeM:b,tripSeconds:60*_/m,runningKW:g,requiredKW:x,powerReserveKW:y,installedKW:i.motorPower,powerReservePct:100*y/i.motorPower,steelKg:t.steelKg,movingKg:t.movingKg,stagesKg:t.stagesKg,liftedKg:n,equivalentKg:s,stageCount:t.stageCount,retractedHeightM:t.retractedM,extendedHeightM:t.extendedM,stageTravelM:t.stageTravelM,overlapM:t.overlapM,maxDeckHeightM:t.travelMax,moduleCount:t.telescopic?t.stageCount:Math.ceil(i.mastHeight/i.moduleLength),...Gp(i,e,b),...T,bom:[...t.bom.map(D=>({...D,lengthM:D.lengthM||null})),...Hp(i,e)]};for(let[D,Y]of Object.entries(U))if(!(D==="bom"||D==="stabilityRatio"&&U.overturningKNm===0)&&!Number.isFinite(Y))throw new Error("El modelo contiene una magnitud de c\xE1lculo no finita.");let L=Wp(i,U),B=Object.values(L).map(({status:D})=>D),V=B.includes("red")?"red":B.includes("amber")?"amber":"ok";return{...U,critical:T,current:C,telescopic:t.telescopic,criteria:L,designStatus:V}}var Do=i=>i&&[i.x,i.y,i.z].every(Number.isFinite),Hi=i=>({passed:!0,detail:i}),Bt=i=>({passed:!1,detail:i}),ln=(i,e=2)=>i.toLocaleString("es-EC",{maximumFractionDigits:e}),Ut=2e-4;function jp(i){if(!i.length)return Bt("Faltan los perfiles estructurales.");let e=new Map;for(let t of i){let{a:n,b:r}=t;if(!Do(n)||!Do(r)||n.distanceTo(r)<Ut)return Bt(`Extremo o longitud inv\xE1lidos en ${t.name}.`);let s=r.clone().sub(n).normalize();s.toArray().find(u=>Math.abs(u)>1e-7)<0&&s.negate();let o=n.clone().cross(s),c=[...s.toArray(),...o.toArray()].map(u=>Math.round(u*1e6)).join("/"),l=s.dot(n),h=s.dot(r);e.has(c)||e.set(c,[]),e.get(c).push({min:Math.min(l,h),max:Math.max(l,h),name:t.name})}for(let t of e.values()){t.sort((n,r)=>n.min-r.min);for(let n=1;n<t.length;n++)if(t[n].min<t[n-1].max-Ut)return Bt(`Coincidencia longitudinal entre ${t[n-1].name} y ${t[n].name}.`)}return Hi(`${i.length} miembros con longitud positiva y ejes sin duplicados.`)}function wh(i,e){if(e.routes.length!==i.cableCount)return Bt("El n\xFAmero de tendidos difiere del configurado.");let t=i.reeving===1?2:3;for(let[n,r]of e.routes.entries())if(r.pulleys.length!==t||r.points.length<3||!r.points.every(Do))return Bt(`Ruta incompleta en cable ${n+1}.`);return e.validateRopes()}var Xp=[0,.5,1];function Fs(i,e,t){let n=i.travel;try{for(let r of Xp){i.setTravel(r);let s=e(r);if(s)return Bt(`${s} (recorrido al ${r*100} %).`)}return Hi(t())}finally{i.setTravel(n)}}function qp(i,e){let{travelMin:t,travelMax:n,travelRatio:r}=e.metrics,s=n-t;if(!Number.isFinite(s)||s<=0)return Bt("Los topes de carrera no son v\xE1lidos.");let a,o;return Fs(e,c=>{if(Math.abs(e.deckHeight-(t+c*s))>Ut)return"El piso no alcanza la cota prevista";let l=e.validateGeometry();if(!l.passed)return l.detail.replace(/\.$/,"");let h=wh(i,e);if(!h.passed)return h.detail.replace(/\.$/,"");c===0&&(a=e.routes.map(fi),o=e.links.map(fi));let u=c*s*i.reeving/r;for(let[p,d]of e.routes.entries())if(Math.abs(a[p]-fi(d)-u)>.012)return`Longitud de cable incoherente en tendido ${p+1}`;for(let[p,d]of e.links.entries())if(Math.abs(o[p]-fi(d))>1e-6)return`El cable de cascada ${p+1} cambia de longitud`;return null},()=>`${ln(s)} m de carrera de piso y ${ln(s/r)} m de izaje. Recorridos comprobados al 0, 50 y 100 %.`)}function No(i){let e=i.members.filter(({name:n})=>n==="Montante de m\xE1stil"||n==="Montante de etapa telesc\xF3pica"),t=new Map;for(let{owner:n,a:r,b:s}of e){let a=t.get(n)||{foot:1/0,top:-1/0};a.foot=Math.min(a.foot,r.y,s.y),a.top=Math.max(a.top,r.y,s.y),t.set(n,a)}return[...t.values()]}function Yp(i,e){let t=e.metrics;return t.telescopic?e.links.length!==i.cableCount*(i.stageCount-1)?Bt("Faltan cables de cascada entre etapas."):Fs(e,n=>{let r=No(e);if(r.length!==i.stageCount)return"El n\xFAmero de etapas difiere del configurado";let s=i.retractedHeight+n*(i.mastHeight-i.retractedHeight),a=Math.max(...r.map(c=>c.top))-t.mastBaseHeight;if(Math.abs(a-s)>Ut||Math.abs(e.towerHeight-s)>Ut)return`La torre mide ${ln(a,3)} m y se esperaban ${ln(s,3)} m`;for(let c=1;c<r.length;c++){let l=r[c-1].top-r[c].foot;if(l<t.requiredOverlapM-Ut)return`Solape de ${ln(l,3)} m entre las etapas ${c} y ${c+1}`;if(r[c].foot<r[c-1].foot-Ut||r[c].top<r[c-1].top-Ut)return`La etapa ${c+1} queda por debajo de la etapa ${c}`}if(e.deckHeight>Math.max(...r.map(c=>c.top))-.1)return"El piso rebasa la \xFAltima etapa";let o=e.validateLinks();return o.passed?null:o.detail.replace(/\.$/,"")},()=>`${i.stageCount} etapas: ${ln(i.retractedHeight,2)} m retra\xEDdo, ${ln(i.mastHeight,2)} m extendido y ${Math.round(t.overlapM*1e3)} mm de solape con todo extendido. ${e.links.length} cables de cascada de longitud fija.`):Fs(e,()=>{let n=Math.max(...No(e).map(r=>r.top));return Math.abs(n-t.mastBaseHeight-i.mastHeight)>Ut||Math.abs(e.towerHeight-i.mastHeight)>Ut?"La torre fija cambia de altura":null},()=>`Torre fija de ${ln(i.mastHeight,1)} m en todo el recorrido.`)}function $p(i,e,t){let n=e.metrics,r=[],s=Fs(e,c=>{let l=gi(i,n,c),h=Math.max(...No(e).map(u=>u.top))-n.mastBaseHeight;return Math.abs(l.towerHeightM-h)>Ut?"La altura de torre del c\xE1lculo difiere de la geometr\xEDa":Math.abs(l.deckHeightM-e.deckHeight)>Ut?"La cota de piso del c\xE1lculo difiere de la geometr\xEDa":Math.abs(l.slenderness-h/(2*l.supportLeverM))>1e-6?"La esbeltez no usa la altura actual":(r.push(l.stabilityRatio),null)},()=>`Altura, piso, esbeltez y vuelco coherentes al 0, 50 y 100 %. R = ${r.map(c=>Number.isFinite(c)?ln(c):"\u221E").join(" \u2192 ")}; cr\xEDtico con ${ln(t.towerHeightM,2)} m.`);if(!s.passed)return s;if(r[0]<r[1]-1e-9||r[1]<r[2]-1e-9)return Bt("El caso extendido no es el m\xE1s desfavorable para el vuelco.");let a=gi(i,n,1);return!["towerHeightM","deckHeightM","slenderness","overturningKNm","windMomentKNm"].every(c=>Math.abs(a[c]-t[c])<1e-9)||Math.abs(t.towerHeightM-i.mastHeight)>1e-9?Bt("Los criterios no usan la altura m\xE1xima extendida."):Math.abs(t.strokeM-t.hoistStrokeM*n.travelRatio)>1e-9?Bt("La carrera de izaje no corresponde a la del piso."):s}function Uo(i,e,t){let n=[];function r(s,a){try{let{passed:o,detail:c}=a();n.push({name:s,passed:!!o,detail:c})}catch(o){n.push({name:s,passed:!1,detail:o.message})}}return r("Dimensiones compatibles",()=>(Or(i),Hi(`Base de ${i.baseWidth} \xD7 ${i.baseDepth} mm con holgura de plataforma.`))),r("Perfiles y longitudes",()=>jp(e.members)),r("Intersecciones estructurales",()=>e.validateGeometry()),r("Tendido y contacto con poleas",()=>wh(i,e)),r("Carrera y reenv\xEDo de cable",()=>qp(i,e)),r(i.mastMode==="telescopic"?"Etapas telesc\xF3picas y solapes":"Altura de la torre fija",()=>Yp(i,e)),r("C\xE1lculo coherente con la altura",()=>$p(i,e,t)),r("Balance de acero",()=>{let s=e.metrics.bom,a=s.length>0&&s.every(l=>Number.isInteger(l.quantity)&&l.quantity>0&&Number.isFinite(l.massKg)&&l.massKg>0),o=s.reduce((l,h)=>l+h.massKg,0),c=Math.abs(o-t.steelKg);return a&&c<.01?Hi(`${s.length} partidas de acero, ${ln(o,1)} kg en total.`):Bt("Las masas de las partidas de acero no reproducen el total.")}),r("Carriles entre bridas",()=>{let s=e.metrics.drumHalfWidthM,a=e.routes.map(({anchor:l})=>l.x).sort((l,h)=>l-h),o=i.cableDiameter/1e3;return a.every((l,h)=>Math.abs(l)+o/2<=s+Ut&&(h===0||l-a[h-1]>=o-Ut))?Hi(`${a.length} salidas de cable diferenciadas entre las bridas del tambor.`):Bt("Un punto de salida rebasa la brida o invade el tendido vecino.")}),r("Radios y tramos de entrada",()=>e.routes.every(({points:a,pulleys:o})=>o.every(({radius:c})=>Number.isFinite(c)&&c>i.cableDiameter/2e3)&&a[0].distanceTo(a[o[0].start])>Ut)?Hi("Poleas de radio positivo y tramo libre entre tambor y primera gu\xEDa."):Bt("Falta un tramo de entrada o el cable rebasa el radio primitivo de una polea.")),{passed:n.every(s=>s.passed),results:n}}hi();hi();var k=(i=0,e=0,t=0)=>new w(i,e,t),ag=k(0,1,0),Rr=new Map,og=new On(1,1,1),lg=new Bn(1,1,1,20),{steelDensity:Lc}=Ye;function Rd(i){let e=(t,n,r,s)=>new wi({name:t,color:n,metalness:r,roughness:s});return{paint:e("Esmalte de la torre",i,.23,.44),stage:e("Esmalte de etapas m\xF3viles",new Ue(i).multiplyScalar(.62),.23,.48),chassis:e("Acero grafito","#495660",.28,.51),rubber:e("Banda de rodadura","#242b2c",.08,.82),steel:e("Acero galvanizado","#a9b3b6",.5,.38),bright:e("Acero mecanizado","#d1d5d2",.51,.3),ochre:e("Poleas y herrajes","#e6ad40",.35,.44),rope:e("Cable de izaje resaltado","#edbd63",.31,.45),deck:e("Plataforma antideslizante","#69777d",.29,.55)}}function cg(i,e,t){let n=[i,e,t].join("/");if(Rr.has(n))return Rr.get(n);let r=[[-i/2,-e/2],[i/2,-e/2],[i/2,e/2],[-i/2,e/2]],s=r.map(([h,u])=>[h-Math.sign(h)*t,u-Math.sign(u)*t]),a=[],o=(h,u,p)=>[h[u][0],p,h[u][1]],c=(h,u,p,d)=>a.push(...h,...u,...p,...h,...p,...d);for(let h=0;h<4;h++){let u=(h+1)%4,p=o(r,h,-.5),d=o(r,u,-.5),f=o(r,u,.5),v=o(r,h,.5),m=o(s,h,-.5),g=o(s,u,-.5),x=o(s,u,.5),y=o(s,h,.5);c(p,v,f,d),c(m,g,x,y),c(v,y,x,f),c(p,d,g,m)}let l=new tt;if(l.setAttribute("position",new Ce(a,3)),l.computeVertexNormals(),Rr.set(n,l),Rr.size>100){let[h,u]=Rr.entries().next().value;u.dispose(),Rr.delete(h)}return l}var Cr=class{constructor(e,t,n,r=!1){this.group=e,this.bom=t,this.members=n,this.moving=r,this.batches=new Map,this.mass=0,this.offsetY=0,this.massHeightKgM=0,this.context=null}assembly(e,t){let n=this.context;this.context=e;try{return t()}finally{this.context=n}}register(e,t,n,r=0){let s=this.bom.get(e)||{name:e,material:"Acero",quantity:0,lengthM:0,massKg:0};s.quantity++,s.lengthM+=r,s.massKg+=t,this.bom.set(e,s),this.mass+=t,this.massHeightKgM+=t*n}add(e,t,n,r,s,a){let o=this.batches.get(t);o||(o={positions:[],normals:[],indices:[],pieces:[]},this.batches.set(t,o));let c=o.indices.length,l=new Le().compose(n,r,s),h=new Oe().getNormalMatrix(l),u=e.attributes.position,p=e.attributes.normal,d=k(),f=o.positions.length/3;for(let m=0;m<u.count;m++)d.fromBufferAttribute(u,m).applyMatrix4(l),o.positions.push(d.x,d.y,d.z),d.fromBufferAttribute(p,m).applyNormalMatrix(h),o.normals.push(d.x,d.y,d.z);let v=e.index;for(let m=0,g=v?.count??u.count;m<g;m++)o.indices.push(f+(v?v.getX(m):m));o.pieces.push({start:c,count:o.indices.length-c,info:a||this.context||{kind:"detalle"}})}box(e,t,n,r){let s=Lc*t.x*t.y*t.z,a=[t.x,t.y,t.z].map(o=>Math.round(o*1e3)).sort((o,c)=>c-o);this.add(og,n,e,new xt,t,r&&{kind:"chapa",name:r,profile:"Chapa "+a.join(" \xD7 ")+" mm",lengthM:a[0]/1e3,massKg:s}),r&&this.register(r,s,e.y)}cylinder(e,t,n,r,s){let a=t.clone().sub(e),o=a.length(),c=new xt().setFromUnitVectors(ag,a.normalize()),l=Lc*Math.PI*n*n*o;this.add(lg,r,e.clone().lerp(t,.5),c,k(n,o,n),s&&{kind:"redondo",name:s,profile:"Redondo \xD8 "+Math.round(n*2e3)+" mm",lengthM:o,massKg:l}),s&&this.register(s,l,(e.y+t.y)/2,o)}beam(e,t,n,r,s,a,o,c){let l=n.clone().sub(t),h=l.length();if(h<1e-7)return;l.normalize();let u=(c||(Math.abs(l.x)<.1?k(1,0,0):k(0,0,1))).clone();u.addScaledVector(l,-u.dot(l)).normalize();let p=u.clone().cross(l),d=new xt().setFromRotationMatrix(new Le().makeBasis(u,l,p)),f=t.clone().lerp(n,.5),v=Lc*(r*s-(r-2*a)*(s-2*a))*h,m=g=>Number((g*1e3).toFixed(1));this.add(cg(r,s,a),o,f,d,k(1,h,1),{kind:"perfil",name:e,profile:`Tubo ${m(r)} \xD7 ${m(s)} \xD7 ${m(a)} mm`,lengthM:h,massKg:v}),this.register(e,v,f.y,h),this.members.push({name:e,a:t.clone(),b:n.clone(),localA:t,localB:n,width:r,depth:s,section:a,category:this.moving?"plataforma":"bastidor",mass:v,moving:this.moving,owner:this,axes:[u,l,p],half:[r/2,h/2,s/2]})}finish(){for(let[e,t]of this.batches){let n=new tt;n.setAttribute("position",new Ce(t.positions,3)),n.setAttribute("normal",new Ce(t.normals,3)),n.setIndex(t.indices),n.computeBoundingBox(),n.computeBoundingSphere();let r=new pt(n,e);r.name=this.group.name+" \xB7 "+e.name,r.castShadow=r.receiveShadow=!0,r.pieces=t.pieces,this.group.add(r)}this.batches.clear()}};function Cd(i,e){let t=i.a.clone().lerp(i.b,.5),r=e.a.clone().lerp(e.b,.5).sub(t),s=a=>{let o=a.length();if(o<1e-8)return!1;let c=0;for(let l=0;l<3;l++)c+=Math.abs(a.dot(i.axes[l]))*i.half[l]+Math.abs(a.dot(e.axes[l]))*e.half[l];return Math.abs(r.dot(a))>=c-1e-4*o};if(i.axes.some(s)||e.axes.some(s))return!1;for(let a of i.axes)for(let o of e.axes)if(s(a.clone().cross(o)))return!1;return!0}var St=[-1,1];function Id(i,e,t,n){let{halfW:r,halfD:s,postX:a,postZ:o,tube:c,wall:l,start:h,top:u,wheelRadius:p}=t,d=h-.05;for(let y of St)i.beam("Larguero de chasis",k(y*a,d,-s),k(y*a,d,s),c,.1,.004,t.telescopic?n.paint:n.chassis),i.beam("Testero de chasis",k(-a+c/2,d,y*o),k(a-c/2,d,y*o),c,.1,.004,n.paint),i.beam("Travesa\xF1o de bancada",k(-a+c/2,d,y*s*.34),k(a-c/2,d,y*s*.34),.065,.08,.003,n.chassis);let f=t.telescopic?1:Math.ceil(e.mastHeight/e.moduleLength);for(let y=0;y<f;y++){let _=h+y*e.moduleLength,b=t.telescopic?u:Math.min(u,_+e.moduleLength);for(let D of St)for(let Y of St){let H=D*a,j=Y*o;if(i.beam("Montante de m\xE1stil",k(H,_,j),k(H,b,j),c,c,l,n.paint),y>0){let q=j+Y*(c/2+.003);i.box(k(H,_+.007,q),k(c*.85,.145,.006),n.chassis,"Placa de empalme");for(let K of[_-.043,_+.05])i.cylinder(k(H,K,q+Y*.003),k(H,K,q+Y*.011),.012,n.bright)}}let T=b-.038;for(let D of St)i.beam("Larguero lateral",k(D*(r+.012),T,-o),k(D*(r+.012),T,o),.024,.064,.0025,n.paint,k(1,0,0)),i.beam("Travesa\xF1o de m\xF3dulo",k(-a+c/2,T,D*o),k(a-c/2,T,D*o),.048,.06,.003,n.paint,k(0,0,1));if(e.bracing==="none"||b-_<.24)continue;let C=y%2===0?1:-1,U=_+.13,L=b-.14,B=(_+b)/2,V=[[-C,U,C,L,.01]];e.bracing==="x"&&V.push([C,U,-C,L,.034]),e.bracing==="k"&&(V=[[-C,U,C,B-.029,.0145],[-C,L,C,B+.029,.0145]]);for(let D of t.telescopic?["left","right"]:["left","right","rear"]){let Y=D==="rear",H=D==="left"?-1:1,j=Y?a:o,q=Y?k(0,0,1):k(1,0,0),K=(Z,fe,xe)=>Y?k(Z*j,fe,-s-xe):k(H*(r+xe),fe,Z*j);if(e.bracing==="k"){let Z=Y?k(c*.8,.15,.006):k(.006,.15,c*.8);i.box(K(C,B,.003),Z,n.chassis,"Placa nodal de arriostramiento K")}for(let[Z,fe,xe,Me,Te]of V){let oe=K(Z,fe,Te),ce=K(xe,Me,Te);i.beam("Diagonal de arriostramiento",oe,ce,.017,.036,.002,n.paint,q);for(let he of[oe,ce]){let we=Y?k(0,0,-1):k(H,0,0);i.cylinder(he.clone().addScaledVector(we,-Te),he.clone().addScaledVector(we,.015),.014,n.bright)}}}}let v=.062,m=u+.032,g=Math.max(s,t.headZ+.024),x=t.telescopic?r+v/2:a;for(let y of St)i.beam("Larguero de cabecera",k(y*x,m,-g),k(y*x,m,g),v,.064,.003,n.chassis),i.beam("Soporte de poleas",k(-x+v/2,m,y*t.headZ),k(x-v/2,m,y*t.headZ),.048,.064,.003,n.chassis,k(0,0,1));if(t.telescopic)for(let y of St)for(let _ of St)i.box(k(y*x,u-.015,_*o),k(v,.03,c),n.chassis,"Asiento exterior de cabecera");t.telescopic||hg(i,t,e.moduleLength,f,n);for(let y of St)for(let _ of St)ug(i,y*a,_*o,p,t.start-.1,n,t.telescopic),e.outriggers&&pg(i,y,_,t,e.outriggerLength/1e3,n)}function hg(i,e,t,n,r){let{halfW:s,start:a,top:o,postZ:c}=e,l=s+.15,h=c*.29,u=.3;for(let p of St){let d=h+p*u/2;i.beam("Larguero de escalera",k(l,a+.11,d),k(l,o-.07,d),.027,.038,.002,r.steel);for(let f=0;f<=n;f++){let v=Math.min(a+.2+f*t,o-.17);i.box(k((s+l)/2,v,d),k(l-s,.025,.03),r.chassis,"Separador de escalera")}}for(let p=a+.28;p<o-.12;p+=.3)i.cylinder(k(l,p,h-u/2+.019),k(l,p,h+u/2-.019),.012,r.bright,"Pelda\xF1o de escalera")}function ug(i,e,t,n,r,s,a){i.assembly({kind:"equipo",name:"Rueda giratoria",profile:"Rueda \xD8 "+Math.round(n*2e3)+" mm",bomMatch:/^Ruedas giratorias/},()=>dg(i,e,t,n,r,s,a))}function dg(i,e,t,n,r,s,a){let o=Math.max(.033,n*.62),c=n;i.cylinder(k(e,r-.025,t),k(e,r,t),n*.66,s.steel);for(let l of St){let h=e+l*(o/2+.009);i.box(k(h,(r-.025+c)/2,t),k(.012,r-.025-c,.042),s.steel)}a&&i.box(k(e,c+n*1.04,t+n*.72),k(o,.006,n*1.18),s.steel,"Pedal de rueda"),i.cylinder(k(e-o/2,c,t),k(e+o/2,c,t),n,s.rubber);for(let l of St)i.cylinder(k(e+l*o/2,c,t),k(e+l*(o/2+.004),c,t),n*.61,s.bright),i.cylinder(k(e+l*(o/2+.014),c,t),k(e+l*(o/2+.022),c,t),n*.22,s.ochre)}function pg(i,e,t,n,r,s){let a=k(e,0,t).normalize(),o=(x,y)=>k(e*n.postX+a.x*x,y,t*n.postZ+a.z*x),c=n.tube/Math.SQRT2,l=n.start-.053,h=o(c,l),u=o(r*.6+c,l),p=o(r+c,l),d=k(t,0,-e).normalize();i.beam("Brazo estabilizador",h,u,.075,.068,.004,s.chassis,d),i.beam("Extensi\xF3n de estabilizador",u,p,.049,.046,.003,s.steel,d);let f=o(c+.026,n.start+.67),v=o(r*.92+c,l+.052);i.beam("Tornapunta de estabilizador",f,v,.03,.03,.002,s.chassis,d);for(let x of[f,v]){for(let y of St){let _=x.clone().addScaledVector(d,y*.023),b=_.clone();x===f?b.addScaledVector(a,-.047):b.y=l+.022,i.cylinder(_,b,.014,s.steel,"Oreja de tornapunta")}i.cylinder(x.clone().addScaledVector(d,-.04),x.clone().addScaledVector(d,.04),.012,s.ochre)}let{x:m,z:g}=p;i.cylinder(k(m,.025,g),k(m,n.start+.055,g),.017,s.steel),i.cylinder(k(m,.01,g),k(m,.025,g),.082,s.chassis,"Disco de apoyo"),i.cylinder(k(m,0,g),k(m,.01,g),.079,s.rubber),i.cylinder(k(m,n.start-.17,g),k(m,n.start-.025,g),.032,s.ochre),i.cylinder(k(m-.066,n.start+.058,g),k(m+.066,n.start+.058,g),.008,s.chassis)}function Pd(i,e,t){let n=e.pw/2,r=e.pd/2,s=e.guard,a=.032,o=.0025,c=e.telescopic?t.chassis:t.bright;for(let d of St)i.beam("Borde de plataforma",k(d*(n-.025),-.045,-r),k(d*(n-.025),-.045,r),.05,.09,.003,t.chassis),i.beam("Testero de plataforma",k(-n+.05,-.045,d*(r-.025)),k(n-.05,-.045,d*(r-.025)),.05,.09,.003,t.chassis),i.box(k(d*(n-o/2),.052,0),k(o,.104,e.pd),t.ochre,"Rodapi\xE9 de acero"),i.box(k(0,.052,d*(r-o/2)),k(e.pw-2*o,.104,o),t.ochre,"Rodapi\xE9 de acero");let l=e.pw-.1,h=Math.max(2,Math.round(l/.039));for(let d=0;d<h;d++){let f=-n+.05+l*(d+.5)/h;i.box(k(f,-.0125,0),k(.005,.025,e.pd-.1),t.steel,"Pletina de rejilla")}for(let d=-r+.09;d<r-.06;d+=.1)i.cylinder(k(-n+.05,-.029,d),k(n-.05,-.029,d),.004,t.chassis,"Redondo de rejilla");let u=n-.036,p=r-.036;for(let d of St)for(let f of St)i.beam("Poste de baranda",k(d*u,0,f*p),k(d*u,s,f*p),a,a,.002,c),i.box(k(d*u,s+.003,f*p),k(a+.002,.006,a+.002),c);for(let d of St)for(let f of[s*.52,s-a/2]){let v=f>s*.8,m=v?a:.026;i.beam("Baranda longitudinal",k(d*u,f,-p+a/2),k(d*u,f,p-a/2),m,m,.002,c),i.beam("Baranda transversal",k(-u+a/2,f,d*p),k(u-a/2,f,d*p),m,m,.002,c)}for(let d of St)for(let f of St){let v=e.guideZ-e.guideTube/2,m=.03,g=-.105,x=-.135;i.beam("Soporte transversal de pat\xEDn",k(d*(n-.088),g,f*(r-.029)),k(d*(e.postX+.02),g,f*(r-.029)),.054,.03,.003,t.deck,k(0,0,1)),i.beam("Brazo de pat\xEDn",k(d*e.postX,x,f*(r-.05)),k(d*e.postX,x,f*(v-2*m)),.035,.03,.003,t.deck),i.cylinder(k(d*e.postX-.022,x,f*(v-m)),k(d*e.postX+.022,x,f*(v-m)),m,t.rubber)}}hi();var Ts=12,Yt=8,yo=[-1,1];function Dc(i,e,t,n,r,s,a=!1){i.assembly({kind:"equipo",name:"Polea de cable",profile:"Garganta \xD8 "+Math.round(r*2e3)+" mm",bomMatch:/^Poleas (fijas|móviles)/},()=>mg(i,e,t,n,r,s,a))}function mg(i,e,t,n,r,s,a){i.cylinder(k(e-.013,t,n),k(e+.013,t,n),r-.005,s.chassis);for(let o of yo){let c=e+o*.013,l=e+o*.024;i.cylinder(k(c,t,n),k(l,t,n),r+.012,s.ochre),i.cylinder(k(l,t,n),k(l+o*.009,t,n),r*.37,s.chassis);for(let h=0;h<5;h++){let u=h*2*Math.PI/5,p=t+Math.sin(u)*r*.65,d=n+Math.cos(u)*r*.65;i.cylinder(k(l,p,d),k(l+o*.001,p,d),r*.122,s.chassis)}a&&i.box(k(e+o*.036,t-.048,n),k(.014,.126,.045),s.steel,"Oreja de polea")}i.cylinder(k(e-.05,t,n),k(e+.05,t,n),.012,s.bright)}function Ld(i,e,t,n){i.assembly({kind:"equipo",name:"Motorreductor y winche",profile:`Tambor \xD8 ${e.drumDiameter} mm \xB7 ${e.motorPower} kW`,bomMatch:/^Motorreductor y winche/},()=>fg(i,e,t,n))}function fg(i,e,t,n){let r=e.drumDiameter/2e3,s=t.drumY,a=0,o=t.drumHalfWidthM,c=e.cableDiameter/1e3;i.cylinder(k(-o,s,a),k(o,s,a),r-c/2,n.chassis);let l=o*2,h=Math.floor(l/c);for(let v=0;v<h;v++){let m=-o+(v+.5)*l/h;i.cylinder(k(m-c*.27,s,a),k(m+c*.27,s,a),r-c*.25,n.steel)}for(let v of yo){let m=v*o;i.cylinder(k(m,s,a),k(m+v*.013,s,a),r+.032,n.chassis),i.cylinder(k(m+v*.013,s,a),k(m+v*.047,s,a),r*.4,n.bright),i.box(k(m+v*.037,(s+t.start)/2,a),k(.032,s-t.start,.083),n.chassis,"Soporte de tambor")}let u=o-.01,p=.08*Math.cbrt(e.motorPower/2.2),d=t.start+p+.035,f=(v,m,g,x)=>i.cylinder(k(u,d,v),k(u,d,m),g,x);i.box(k(u,(s+d)/2,.103),k(.145,Math.abs(s-d)+.15,.145),n.chassis),f(.17,.365,p,n.deck);for(let v=.19;v<.365;v+=.019)f(v,v+.006,p+.01,n.chassis);f(.365,.383,p*.93,n.ochre),i.box(k(u,d+p+.025,.27),k(.08,.05,.101),n.chassis),i.box(k(u,t.start+.012,.267),k(.15,.024,.27),n.chassis,"Placa de motor")}function Dd(i,e,t){let n=new tt,r=i.length,s=new Ce(new Float32Array(r*Yt*3),3).setUsage(ho),a=new Ce(new Float32Array(r*Yt*3),3).setUsage(ho),o=[];for(let u=0;u<r-1;u++)for(let p=0;p<Yt;p++){let d=u*Yt+p,f=u*Yt+(p+1)%Yt;o.push(d,f,d+Yt,f,f+Yt,d+Yt)}n.setAttribute("position",s),n.setAttribute("normal",a),n.setIndex(o);let c=new pt(n,t);c.frustumCulled=!1;let l=k();function h(){for(let u=0;u<r;u++){l.subVectors(i[Math.min(u+1,r-1)],i[Math.max(u-1,0)]).normalize();let p=i[u];for(let d=0;d<Yt;d++){let f=d*Math.PI*2/Yt,v=Math.cos(f),m=Math.sin(f),g=l.z*m,x=-l.y*m;s.setXYZ(u*Yt+d,p.x+e*v,p.y+e*g,p.z+e*x),a.setXYZ(u*Yt+d,v,g,x)}}s.needsUpdate=a.needsUpdate=!0,n.boundingBox=null,n.boundingSphere=null}return h(),{mesh:c,update:h}}function Nd(i,e,t,n,r,s){let a=[],o=2*r.drumHalfWidthM/n.cableCount;for(let c=0;c<n.cableCount;c++){let T=function(q,K,Z,fe,xe,Me=!1){let Te=y.length;for(let oe=0;oe<=Ts;oe++){let ce=fe+(xe-fe)*oe/Ts;b(q+Z*Math.sin(ce),K+Z*Math.cos(ce))}_.push({center:k(h,q,l*K),radius:Z,start:Te,end:y.length-1,moving:Me})},l=c%2===0?-1:1,h=-r.drumHalfWidthM+(c+.5)*o,u=r.headRadius,p=r.guideRadius,d=r.drumY+n.drumDiameter/2e3+p,f=r.top+.064+Math.max(.106,u+.012),v=r.headZ+u,m=r.headZ-u,g=l*(v-p),x=l*r.headZ;Dc(i,h,d,g,p,s,!0),Dc(i,h,f,x,u,s,!0),i.box(k(h,d-.1,g),k(.097,.09,.075),s.chassis,"Soporte de gu\xEDa de cable"),i.box(k(h,(r.start+d-.145)/2,g),k(.052,d-.145-r.start,.052),s.chassis,"Peana de gu\xEDa");let y=[],_=[],b=(q,K)=>y.push(k(h,q,l*K));b(d-p,0),T(d,v-p,p,-Math.PI/2,0),T(f,r.headZ,u,0,Math.PI);let C=[],U=r.telescopic,L=U?r.start+r.layout.hoistMount-.13:0,B=L+.13,V=null;if(n.reeving===2){let q=r.movingRadius,K=U?m+q:m-q,Z=y.length;U?T(B,K,q,Math.PI,2*Math.PI,!0):T(B,K,q,0,-Math.PI,!0);for(let xe=Z;xe<y.length;xe++)C.push([xe,y[xe].y]);if(Dc(e,h,B,l*K,q,s,!0),U){let xe=m-.013,Me=K-xe;e.box(k(h,B-.1,l*(xe+Me/2)),k(.061,.024,Me+.04),s.chassis,"M\xE9nsula de polea m\xF3vil")}else e.box(k(h,L+.025,l*K),k(.102,.05,.081),s.chassis,"Anclaje de plataforma");let fe=U?K+q:K-q;V=k(h,U?f-u-.04:f-.1,l*fe),y.push(V.clone()),i.box(k(h+.047,V.y,l*(r.headZ+fe)/2),k(.03,.035,Math.abs(r.headZ-fe)+.034),s.chassis,"Brazo de punto muerto"),i.cylinder(k(h-.008,V.y,V.z),k(h+.06,V.y,V.z),.013,s.ochre)}else{b(B,m),C.push([y.length-1,B]);for(let q of yo)e.box(k(h+q*.021,L+.063,l*m),k(.013,.126,U?.022:.04),s.steel,"Oreja de anclaje");e.cylinder(k(h-.037,B,l*m),k(h+.037,B,l*m),.014,s.ochre)}let D=Dd(y,n.cableDiameter/2e3*2.2,s.rope);D.mesh.name="Cable "+(a.length+1),t.add(D.mesh);let Y=k(h,r.drumY+n.drumDiameter/2e3,0),H=V?.clone()||k(h,B,l*m),j={points:y,pulleys:_,anchor:Y,end:H,update(q){for(let[K,Z]of C)y[K].y=Z+q;n.reeving===2?_[2].center.y=B+q:H.y=B+q,D.update()}};a.push(j)}return a}function Ud(i,e,t,n,r){let s=n.layout,a=[],o=s.sheaveRadius,c=s.stages-1,l=2*n.drumHalfWidthM/t.cableCount;for(let h=1;h<=c;h++)for(let u=0;u<t.cableCount;u++){let p=u%2===0?-1:1,d=-n.drumHalfWidthM+(u+.5)*l+(h%2?.09:-.09),f=s.corridors[h],v=s.corridors[h+1],m=s.planes[h],g=i[h-1],x=i[h],y=i[h+1],_=s.tops[h-1]-.03,b=s.tops[h]+o+.012,T=h===c,C=T?-.1:s.feet[h+1]+.1,U=(j,q,K,Z,fe)=>{j.box(k(d,q,p*K),k(.03,.05,.026-.004),r.steel,fe),j.box(k(d,q,p*(K+Z)/2),k(.02,.02,Math.abs(K-Z)),r.steel)};U(g,_,f,s.planes[h-1],"Oreja de cable de cascada"),U(y,C,v,T?n.pd/2-.02:s.planes[h+1],"Oreja de cable de cascada"),x.cylinder(k(d-.008,b,p*m),k(d+.008,b,p*m),o-.004,r.chassis);for(let j of yo)x.cylinder(k(d+j*.008,b,p*m),k(d+j*.011,b,p*m),o+.004,r.ochre),x.box(k(d+j*.016,(s.tops[h]+b)/2,p*m),k(.006,b-s.tops[h]+.02,.028),r.steel,"Soporte de polea de cascada");x.cylinder(k(d-.022,b,p*m),k(d+.022,b,p*m),.006,r.bright);let L=[k(d,_,p*f)],B=L.length;for(let j=0;j<=Ts;j++){let q=Math.PI*j/Ts;L.push(k(d,b+o*Math.sin(q),p*(m+o*Math.cos(q))))}let V=L.map(j=>j.y);L.push(k(d,C,p*v));let D=Dd(L,t.cableDiameter/2e3*2.2,r.rope);D.mesh.name=`Cable de cascada ${h}.${u+1}`,e.add(D.mesh);let Y={center:k(d,b,p*m),radius:o,start:B,end:B+Ts,moving:!0},H={stage:h,points:L,pulleys:[Y],anchor:L[0].clone(),end:L.at(-1).clone(),update(){L[0].y=_+g.offsetY;for(let j=B;j<=Y.end;j++)L[j].y=V[j]+x.offsetY;L.at(-1).y=C+y.offsetY,Y.center.y=b+x.offsetY,H.anchor.copy(L[0]),H.end.copy(L.at(-1)),D.update()}};a.push(H)}return a}function Uc(i,e="recorridos continuos"){for(let t of i){let n=t.points,r=1e-6;if(n[0].distanceTo(t.anchor)>r||n.at(-1).distanceTo(t.end)>r)return{passed:!1,detail:"Extremo fuera de su anclaje."};for(let{center:s,radius:a,start:o,end:c}of t.pulleys){for(let l=o;l<=c;l++)if(Math.abs(n[l].distanceTo(s)-a)>r)return{passed:!1,detail:"El arco se separa de la garganta."};for(let[l,h]of[[o,o-1],[c,c+1]]){let u=n[l].clone().sub(s).normalize(),p=n[h].clone().sub(n[l]).normalize();if(Math.abs(u.dot(p))>r)return{passed:!1,detail:"Entrada o salida sin tangencia."}}}}return{passed:!0,detail:i.length+" "+e+", con tangencia comprobada en cada polea."}}hi();var gg=new mr(1,14,10),vg=new Bn(.8,1,1,12),Fd=k(0,1,0),yg=new pr([[.15,.91],[.19,.94],[.2,1.13],[.225,1.33],[.19,1.4],[.085,1.45]].map(([i,e])=>new de(i,e)),16);function Od(i,e,t){let n=(o,c)=>new wi({name:o,color:c,roughness:.85});t.cloth=n("Ropa de trabajo","#3d5057"),t.highVis=n("Chaleco de obra","#d6a538"),t.skin=n("Maniqu\xED de escala","#ac9280"),t.helmet=n("Casco de obra","#e7e2cc");let r=t,a=e.pw>=.92&&e.pd>=.76?[[-e.pw*.215,-e.pd*.1,.5,1],[e.pw*.2,e.pd*.12,-.65,.96]]:[[0,0,.32,.98]];for(let[o,c,l,h]of a){let v=function(m,g,x,y){let _=d(...m),b=d(...g),T=b.clone().sub(_),C=T.length(),U=new xt().setFromUnitVectors(Fd,T.normalize());i.add(vg,y,_.lerp(b,.5),U,k(x*h,C,x*h))};i.context={kind:"figura",name:"Figura de escala",note:"Referencia dimensional. Su peso forma parte de la carga \xFAtil introducida."};let u=new xt().setFromAxisAngle(Fd,l),p=k(o,0,c),d=(m,g,x)=>k(m,g,x).multiplyScalar(h).applyQuaternion(u).add(p),f=(m,g,x,y,_,b,T)=>i.add(gg,T,d(m,g,x),u,k(y,_,b).multiplyScalar(h));for(let m of[-1,1]){let g=m*.055;f(m*.09,.06,g+.043,.059,.059,.126,r.rubber),v([m*.09,.118,g],[m*.09,.477,g+.015],.055,r.cloth),f(m*.09,.48,g+.015,.062,.072,.065,r.cloth),v([m*.09,.46,g+.015],[m*.08,.91,0],.083,r.cloth)}f(0,.915,0,.167,.122,.123,r.cloth);for(let m of[-1,1])v([m*.253,1.13,.022],[m*.153,1.356,0],.065,r.cloth),f(m*.249,1.13,.023,.048,.052,.051,r.cloth),v([m*.247,1.12,.024],[m*.246,.934,.085],.046,r.cloth),f(m*.245,.9,.09,.037,.063,.034,r.rubber);i.add(yg,r.highVis,p,u,k(h,h,h*.64));for(let[m,g]of[[1.012,.195],[1.185,.209]])f(0,m,0,g+.003,.025,(g+.003)*.65,r.helmet);f(0,1.448,.005,.057,.072,.055,r.skin),f(0,1.551,0,.09,.118,.09,r.skin),f(0,1.645,-.008,.105,.082,.102,r.helmet),f(0,1.613,.019,.118,.012,.13,r.helmet),i.context=null}}var Fc=[-1,1];function Bd(i,e,t,n,r){let{postX:s}=t,a=n.stageTube,o=n.planes[e],c=n.feet[e],l=n.tops[e],h=Math.min(t.wall,a/5),u=e===1?n.start+n.hoistMount-.05:null,p=Math.max(1,Math.round((l-c)/.8)-1);for(let d of Fc){for(let v of Fc){let m=v*s;i.beam("Montante de etapa telesc\xF3pica",k(m,c,d*o),k(m,l,d*o),a,a,h,r.stage);for(let g of[.07,.21]){let x=c+g,y=d*n.corridors[e];i.cylinder(k(m-a/2,x,y),k(m+a/2,x,y),.026/2-.001,r.rubber)}}let f=(v,m,g)=>i.beam(v,k(-s+a/2,m,d*o),k(s-a/2,m,d*o),Math.min(.03,a),g,.0025,r.stage,k(0,0,1));f("Travesa\xF1o superior de etapa",l-.02,.04),f("Travesa\xF1o inferior de etapa",c+.06,.04);for(let v=1;v<=p;v++){let m=c+v*(l-c)/(p+1);(u===null||Math.abs(m-u)>.09)&&f("Pelda\xF1o de etapa",m,.026)}u!==null&&f("Traviesa de izaje",u,.05)}for(let d of Fc)i.beam("Tirante inferior de etapa",k(d*s,c+.02,-o+a/2),k(d*s,c+.02,o-a/2),a*.8,.03,.0025,r.stage)}function zd(i,e,t){let n=e.pw/2-.036,r=e.pd*.23,s=e.guard;i.cylinder(k(n,s-.03,r),k(n,s-.21,r),.003,t.rubber),i.box(k(n,s-.26,r),k(.031,.1,.045),t.ochre);for(let[a,o]of[[s-.24,t.paint],[s-.277,t.chassis]])i.cylinder(k(n+.016,a,r),k(n+.021,a,r),.011,o)}function kd(i){let e=new Gt;e.name="Elevador de m\xE1stil";let t=zi(i),n=t.telescopic,r=new Gt,s=new Gt,a=new Gt;r.name="M\xE1stil y bancada",s.name="Carro m\xF3vil",a.name="Cables",e.add(r);let o=Rd(i.color),c=[],l=new Map,h=new Cr(r,l,c),u=new Cr(s,l,c,!0),p=[];for(let P=1;P<t.stages;P++){let I=new Gt;I.name="Etapa telesc\xF3pica "+P,e.add(I),p.push(new Cr(I,l,c,!0))}e.add(s,a);let d=i.tubeSize/1e3,f=i.wallThickness/1e3,v=i.baseWidth/2e3,m=i.baseDepth/2e3,g=i.platformWidth/1e3,x=i.platformDepth/1e3,y=i.wheelDiameter/2e3,_=t.start,b=i.guardHeight/1e3,T=v-d/2,C=m-d/2,U=n?t.tops[0]:_+i.mastHeight,L=11*i.cableDiameter/1e3,B=10*i.cableDiameter/1e3,V=t.movingRadius,D=n?t.corridors[1]+L:x/2+.034-L,Y=_+i.drumDiameter/2e3+.053,H=g*.36+.045,{travelMin:j,travelMax:q}=t,K={telescopic:n,layout:t,guideRadius:B,movingRadius:V,drumHalfWidthM:H,guideZ:n?t.planes.at(-1):C,guideTube:n?t.stageTube:d,tube:d,wall:f,halfW:v,halfD:m,postX:T,postZ:C,pw:g,pd:x,guard:b,wheelRadius:y,start:_,top:U,headRadius:L,headZ:D,drumY:Y};Id(h,i,K,o),Ld(h,i,K,o),p.forEach((P,I)=>Bd(P,I+1,K,t,o)),Pd(u,K,o),n&&zd(u,K,o),i.showPeople&&Od(u,K,o);let Z=[h,...p,u],fe=Nd(h,n?p[0]:u,a,i,K,o),xe=n?Ud(Z,a,i,K,o):[];for(let P of Z)P.finish();let Me=i.outriggers?(i.outriggerLength/1e3+K.tube/Math.SQRT2)/Math.SQRT2:0,Te=p.map(P=>P.mass),oe=Te.reduce((P,I)=>P+I,0),ce=Z.reduce((P,I)=>P+I.massHeightKgM,0),he={bom:[...l.values()],steelKg:h.mass+oe+u.mass,staticMassHeightKgM:ce,steelMassHeightKgM:ce+u.mass*q+Te.reduce((P,I,J)=>P+I*(J+1)*t.stageTravel,0),platformSteelKg:u.mass,movingKg:u.mass+Ye.movingHardwareKg,telescopic:n,stageCount:t.stages,stageMassesKg:Te,stagesKg:oe,stageTravelM:t.stageTravel,overlapM:t.overlap,requiredOverlapM:t.requiredOverlap,retractedM:t.retracted,extendedM:t.extended,travelRatio:t.travelRatio,travelMin:j,travelMax:q,drumHalfWidthM:H,supportHalfWidth:T+Me,supportHalfDepth:C+Me,mastBaseHeight:_},we={mast:k(-T,_+i.mastHeight*.82,C),platform:k(),winch:k(g*.29,Y,.08)},Pe=0,E=0,S=t.extended,z=c.filter(P=>P.moving);function N(P){let I=_t.clamp(P,0,1);if(!Number.isFinite(I))return;Pe=I,E=_t.lerp(he.travelMin,he.travelMax,Pe),S=_t.lerp(t.retracted,t.extended,Pe),p.forEach((G,X)=>{G.offsetY=G.group.position.y=(X+1)*t.stageTravel*Pe}),u.offsetY=s.position.y=E;for(let G of z)G.a.y=G.localA.y+G.owner.offsetY,G.b.y=G.localB.y+G.owner.offsetY;let J=n?p[0].offsetY:E;for(let G of fe)G.update(J);for(let G of xe)G.update();we.platform.set(g/2,E+.12,x/2),n&&we.mast.set(-T,_+S-.25,t.planes.at(-1)),e.updateMatrixWorld(!0)}N(.64);function M(){let P=c;for(let I=0;I<P.length;I++)for(let J=I+1;J<P.length;J++)if(Cd(P[I],P[J]))return{passed:!1,detail:P[I].name+" interfiere con "+P[J].name+"."};return{passed:!0,detail:P.length+" perfiles de torre y plataforma sin penetraci\xF3n volum\xE9trica."}}function R(){e.traverse(P=>P.geometry?.dispose());for(let P of Object.values(o))P.dispose()}return{group:e,metrics:he,members:c,routes:fe,links:xe,layout:t,anchors:we,setTravel:N,get travel(){return Pe},get deckHeight(){return E},get towerHeight(){return S},validateLinks:()=>Uc(xe,"cables de cascada de longitud fija"),validateGeometry:M,validateRopes:()=>Uc(fe),dispose:R}}hi();hi();var Hd=35,Es=Math.tan(_t.degToRad(Hd)/2),xg=Math.PI/2,ws=5,_g=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Gd(i){let e=i.clone().normalize();return{theta:Math.atan2(e.x,e.z),phi:Math.acos(_t.clamp(e.y,-1,1))}}function Vd(i,{pick:e,onChange:t,onGesture:n,onClick:r,onDoubleClick:s,defaultPivot:a}){let o=new kn(-1,1,1,-1,.02,400),c=new It(Hd,1,.05,400),l=matchMedia("(prefers-reduced-motion: reduce)"),h={target:new w,theta:.6,phi:.9,viewHeight:10},u="ortho",p=1,d=1,f=10,v=!1,m=null,g=null,x=!1,y={rotX:0,rotY:0,panX:0,panY:0,zoom:0},_=new w,b=new w,T=new w,C=new w,U=new Le,L=new w,B=new w,V=new Ri,D=()=>u==="persp"?c:o,Y=()=>Math.max(12,f*2.7),H=()=>u==="persp"?h.viewHeight/(2*Es):Y(),j=()=>[.04,Math.max(40,f*8)];function q(F=h.theta,Q=h.phi){let se=Math.sin(Q);b.set(se*Math.sin(F),Math.cos(Q),se*Math.cos(F)),T.set(Math.cos(F),0,-Math.sin(F)),C.crossVectors(b,T)}function K(){q();let F=D(),Q=H(),se=Math.max(160,f*12);F.position.copy(h.target).addScaledVector(b,Q),F.quaternion.setFromRotationMatrix(U.makeBasis(T,C,b)),u==="persp"?(c.aspect=p/d,c.near=Math.max(.02,Q*.02),c.far=Q+se):(o.top=h.viewHeight/2,o.bottom=-o.top,o.right=h.viewHeight*p/d/2,o.left=-o.right,o.near=-Q,o.far=se),F.updateProjectionMatrix(),F.updateMatrixWorld(!0),t?.()}function Z(F,Q,se){let W=e?.(F,Q);if(W)return se.copy(W.point);q(),V.setFromCamera(L.set(F/p*2-1,1-Q/d*2,0),D());let{origin:ie,direction:ae}=V.ray,ge=B.copy(h.target).sub(ie).dot(b)/ae.dot(b);return!Number.isFinite(ge)||u==="persp"&&ge<=0?se.copy(h.target):se.copy(ie).addScaledVector(ae,ge)}function fe(F,Q){let[se,W]=j(),ie=_t.clamp(h.viewHeight/Q,se,W),ae=h.viewHeight/ie;Math.abs(ae-1)<1e-9||(h.target.sub(F).divideScalar(ae).add(F),h.viewHeight=ie)}function xe(F,Q){let se=g||a?.()||h.target;q(),B.copy(h.target).sub(se);let W=B.dot(T),ie=B.dot(C),ae=B.dot(b);h.theta-=F,h.phi=_t.clamp(h.phi-Q,0,xg),q(),h.target.copy(se).addScaledVector(T,W).addScaledVector(C,ie).addScaledVector(b,ae)}let Me=0;function Te(F,Q){q();let se=(u==="persp"?2*(Me||H())*Es:h.viewHeight)/d;h.target.addScaledVector(T,-F*se).addScaledVector(C,Q*se)}function oe(){m=null,y.rotX=y.rotY=y.panX=y.panY=y.zoom=0}function ce(F,{animate:Q=!0,duration:se=460}={}){oe();let W={target:F.target?F.target.clone():h.target.clone(),theta:F.theta??h.theta,phi:F.phi??h.phi,viewHeight:F.viewHeight??h.viewHeight};if(!Q||l.matches||se<=0){h.target.copy(W.target),Object.assign(h,{theta:W.theta,phi:W.phi,viewHeight:W.viewHeight}),K();return}let ie=Math.PI*2;W.theta=h.theta+((W.theta-h.theta)%ie+ie*1.5)%ie-Math.PI,m={from:{target:h.target.clone(),theta:h.theta,phi:h.phi,viewHeight:h.viewHeight},to:W,elapsed:0,duration:se/1e3}}function he(F,Q,se,W=.95){q(Q,se);let ie=T.clone(),ae=C.clone(),ge=b.clone(),re=F.map(Re=>new w(Re.dot(ie),Re.dot(ae),Re.dot(ge))),me=new Dt().setFromPoints(re),Ae=me.getCenter(new w),Ke=p/d,be=Math.max(me.max.y-me.min.y,(me.max.x-me.min.x)/Ke)/W;if(u==="persp"){let Re=1;for(let rt=0;rt<5;rt++){Re=.01;for(let Je of re){let zt=Je.z-Ae.z;Re=Math.max(Re,Math.abs(Je.y-Ae.y)/(Es*W)+zt,Math.abs(Je.x-Ae.x)/(Es*Ke*W)+zt)}let mt=1/0,O=-1/0,nt=1/0,it=-1/0;for(let Je of re){let zt=Math.max(.001,Re-(Je.z-Ae.z)),mn=(Je.x-Ae.x)/zt,Wn=(Je.y-Ae.y)/zt;mt=Math.min(mt,mn),O=Math.max(O,mn),nt=Math.min(nt,Wn),it=Math.max(it,Wn)}Ae.x+=(mt+O)/2*Re,Ae.y+=(nt+it)/2*Re}be=2*Re*Es}return{target:new w().addScaledVector(ie,Ae.x).addScaledVector(ae,Ae.y).addScaledVector(ge,Ae.z),theta:Q,phi:se,viewHeight:Math.max(be,.05)}}function we(F,Q){if(F!=="ortho"&&F!=="persp"||F===u)return!1;if(m){let{to:se}=m;h.target.copy(se.target),Object.assign(h,{theta:se.theta,phi:se.phi,viewHeight:se.viewHeight})}return oe(),F==="persp"&&Q&&(q(),h.target.addScaledVector(b,B.copy(Q).sub(h.target).dot(b))),u=F,K(),!0}function Pe(F){let Q=!1;if(m){m.elapsed+=F;let ae=Math.min(1,m.elapsed/m.duration),ge=_g(ae),{from:re,to:me}=m;h.target.lerpVectors(re.target,me.target,ge),h.theta=re.theta+(me.theta-re.theta)*ge,h.phi=re.phi+(me.phi-re.phi)*ge,h.viewHeight=re.viewHeight*Math.pow(me.viewHeight/re.viewHeight,ge),ae>=1&&(m=null),Q=!0}let se=l.matches,W=se?1:1-Math.exp(-F*20),ie=se?1:1-Math.exp(-F*11);if(y.rotX||y.rotY){let ae=y.rotX*W,ge=y.rotY*W;y.rotX-=ae,y.rotY-=ge,Math.abs(y.rotX)+Math.abs(y.rotY)<.02&&(y.rotX=y.rotY=0);let re=2*Math.PI*.8/d;xe(ae*re,ge*re),Q=!0}if(y.panX||y.panY){let ae=y.panX*W,ge=y.panY*W;y.panX-=ae,y.panY-=ge,Math.abs(y.panX)+Math.abs(y.panY)<.02&&(y.panX=y.panY=0),Te(ae,ge),Q=!0}if(y.zoom){let ae=y.zoom*ie;y.zoom-=ae,Math.abs(y.zoom)<5e-4&&(y.zoom=0),fe(_,Math.exp(ae)),Q=!0}return Q&&K(),Q}let E=new Map,S=null,z=null,N={x:-99,y:-99,time:0},M=F=>{let Q=i.getBoundingClientRect();return{x:F.clientX-Q.left,y:F.clientY-Q.top}},R=()=>{let F=[...E.values()],Q=F[0],se=F[1];return{x:(Q.x+se.x)/2,y:(Q.y+se.y)/2,spread:Math.hypot(Q.x-se.x,Q.y-se.y)}};function P(){S.started||(S.started=!0,m=null,n?.(S.kind))}function I(F){let Q=M(F),se=F.pointerType==="touch";if(se&&!v){S={kind:"tap",id:F.pointerId,x:Q.x,y:Q.y,time:F.timeStamp,travel:0};return}if(!se&&F.button>2)return;E.set(F.pointerId,Q);try{i.setPointerCapture(F.pointerId)}catch{}if(E.size===2){let ie=R();S={kind:"pinch",started:!1,...ie,travel:ws+1},Z(ie.x,ie.y,_),q(),Me=B.copy(D().position).sub(_).dot(b),P();return}if(E.size>2)return;let W=!se&&(F.button!==0||F.shiftKey||F.ctrlKey||F.metaKey);S={kind:W?"pan":"rotate",id:F.pointerId,button:F.button,x:Q.x,y:Q.y,time:F.timeStamp,travel:0,started:!1},W&&(q(),Me=B.copy(D().position).sub(Z(Q.x,Q.y,L.clone())).dot(b),F.preventDefault())}function J(F){if(!S)return;let Q=M(F);if(S.kind==="tap"){F.pointerId===S.id&&(S.travel=Math.max(S.travel,Math.hypot(Q.x-S.x,Q.y-S.y)));return}if(!E.has(F.pointerId))return;let se=E.get(F.pointerId);if(E.set(F.pointerId,Q),S.kind==="pinch"){if(E.size<2)return;let ae=R();y.panX+=ae.x-S.x,y.panY+=ae.y-S.y,S.spread>4&&ae.spread>4&&(y.zoom+=Math.log(ae.spread/S.spread)),Object.assign(S,ae);return}let W=Q.x-se.x,ie=Q.y-se.y;S.travel=Math.max(S.travel,Math.hypot(Q.x-S.x,Q.y-S.y)),!(S.travel<=ws)&&(P(),S.kind==="rotate"?(y.rotX+=W,y.rotY+=ie,x||(x=!0,t?.())):(y.panX+=W,y.panY+=ie))}function G(F,Q){let se=z&&Q-z.time<380&&Math.hypot(F.x-z.x,F.y-z.y)<24;z=se?null:{...F,time:Q},se?s?.(F.x,F.y):r?.(F.x,F.y)}function X(F){if(!S)return;let Q=M(F);if(S.kind==="tap"){if(F.pointerId!==S.id)return;let W=F.type==="pointerup"&&S.travel<=ws&&F.timeStamp-S.time<600;S=null,W&&G(Q,F.timeStamp);return}if(!E.has(F.pointerId))return;E.delete(F.pointerId);try{i.releasePointerCapture(F.pointerId)}catch{}if(S.kind==="pinch"){if(E.size===1){let[W,ie]=[...E.entries()][0];S={kind:"rotate",id:W,button:0,x:ie.x,y:ie.y,time:0,travel:ws+1,started:!0}}else E.size||(S=null);return}let se=F.type==="pointerup"&&S.kind==="rotate"&&S.button===0&&S.travel<=ws&&F.timeStamp-S.time<600;S=null,x&&(x=!1,t?.()),se&&G(Q,F.timeStamp)}function ue(F){F.preventDefault();let Q=M(F),se=F.deltaMode===1?16:F.deltaMode===2?d:1,W=_t.clamp(F.deltaY*se,-240,240);if(!W)return;let ie=F.timeStamp;(Math.hypot(Q.x-N.x,Q.y-N.y)>3||ie-N.time>400||!y.zoom)&&Z(Q.x,Q.y,_),N={...Q,time:ie},m=null,y.zoom=_t.clamp(y.zoom-W*(F.ctrlKey?.008:.0019),-2.5,2.5),n?.("zoom")}let _e=F=>F.preventDefault();return i.addEventListener("pointerdown",I),i.addEventListener("pointermove",J),i.addEventListener("pointerup",X),i.addEventListener("pointercancel",X),i.addEventListener("wheel",ue,{passive:!1}),i.addEventListener("contextmenu",_e),{get camera(){return D()},get mode(){return u},get pivot(){return g},get orbiting(){return x},get busy(){return!!(m||y.rotX||y.rotY||y.panX||y.panY||y.zoom)},state:h,basis(F,Q){return q(F,Q),{right:T,up:C,dir:b}},setSize(F,Q){p=F,d=Q,K()},setSpan(F){f=F},setTouchOrbit(F){v=F,F||(E.clear(),S=null)},setPivot(F){g=F?F.clone():null,t?.()},setMode:we,moveTo:ce,frame:he,update:Pe,apply:K,shiftY(F){h.target.y+=F,m&&(m.from.target.y+=F,m.to.target.y+=F),K()},zoomBy(F,Q=p/2,se=d/2){m=null,Z(Q,se,_),y.zoom=_t.clamp(y.zoom+Math.log(F),-2.5,2.5)},rotateBy(F,Q){m=null;let se=2*Math.PI*.8/d;y.rotX+=F/se,y.rotY+=Q/se},dispose(){i.removeEventListener("pointerdown",I),i.removeEventListener("pointermove",J),i.removeEventListener("pointerup",X),i.removeEventListener("pointercancel",X),i.removeEventListener("wheel",ue),i.removeEventListener("contextmenu",_e)}}}var Wd=Gd(new w(.78,1.25,1.1)),jd={iso:Wd,front:{theta:0,phi:Math.PI/2},side:{theta:Math.PI/2,phi:Math.PI/2},back:{theta:Math.PI,phi:Math.PI/2},left:{theta:-Math.PI/2,phi:Math.PI/2},top:{theta:0,phi:0},deck:Wd},Xd={x:new w(1,0,0),y:new w(0,1,0),z:new w(0,0,1)};function Mg(){let i=new Wt({transparent:!0,depthWrite:!1,uniforms:{ink:{value:new Ue("#889992")}},vertexShader:`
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
      }`}),e=new pt(new zn(200,200),i);return e.rotation.x=-Math.PI/2,e.position.y=-.012,e.renderOrder=-1,e}function bg(){let t=new Uint8Array(8192);for(let r=0;r<32;r++)for(let s=0;s<64;s++){let a=(r*64+s)*4,o=s>7&&s<24||s>40&&s<51,c=r<13?126:o?249:192;t.set([c,c,c,255],a)}let n=new Qr(t,64,32);return n.mapping=xr,n.colorSpace=yt,n.needsUpdate=!0,n}function Sg(i){let e=[],t=new Dt;return i.updateWorldMatrix(!0,!0),i.traverseVisible(n=>{if(n.geometry&&(n.isInstancedMesh?(n.boundingBox||n.computeBoundingBox(),t.copy(n.boundingBox)):(n.geometry.boundingBox||n.geometry.computeBoundingBox(),t.copy(n.geometry.boundingBox)),!t.isEmpty()))for(let r of[t.min.x,t.max.x])for(let s of[t.min.y,t.max.y])for(let a of[t.min.z,t.max.z])e.push(new w(r,s,a).applyMatrix4(n.matrixWorld))}),e}function qd(i,{onFrame:e,onViewChange:t,onSelect:n,onProjection:r}={}){let s=new ai,a=document.createElement("canvas");a.width=512,a.height=256;let o=a.getContext("2d"),c=o.createRadialGradient(250,100,5,250,100,320);c.addColorStop(0,"#465453"),c.addColorStop(.65,"#34413f"),c.addColorStop(1,"#2a3433"),o.fillStyle=c,o.fillRect(0,0,a.width,a.height),s.background=new es(a),s.background.colorSpace=yt,s.environment=bg(),s.environmentIntensity=.57;let l=new go({antialias:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(Math.max(1.5,window.devicePixelRatio||1),2)),l.shadowMap.enabled=!0,l.shadowMap.type=Xa,l.outputColorSpace=yt,l.localClippingEnabled=!0;let h=l.domElement;h.tabIndex=0,h.setAttribute("aria-label","Modelo 3D del elevador. Arrastra para orbitar, usa la rueda para acercar hacia el cursor y haz clic en una pieza para ver sus datos."),i.append(h),h.style.touchAction="pan-y";let u=document.createElement("div");u.className="pivot-mark",u.hidden=!0,i.append(u),s.add(new gs("#fffefa","#aca99c",1.65));let p=new fr("#fff9ed",2);p.castShadow=!0,p.shadow.mapSize.set(1024,1024),p.shadow.bias=-19e-5,p.shadow.normalBias=.012,s.add(p,p.target);let d=new fr("#e0edff",.75);d.position.set(9,7,-6),s.add(d);let f=Mg();s.add(f);let v=new pt(new zn(200,200),new ps({color:"#101918",opacity:.3,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.y=-.008,v.receiveShadow=!0,s.add(v);let m,g=[],x=[],y=1,_=1,b=0,T=0,C=0,U=0,L=!0,B="iso",V=!0,D=new w,Y=new Dt,H=new w,j=new Ri,q=new de,K=()=>{L=!0},Z={enabled:!1,axis:"x",position:.5,flip:!1},fe=new Qt(new w(-1,0,0),0),xe=[fe];function Me(){let W=Xd[Z.axis],ie=Y.min[Z.axis],ae=Y.max[Z.axis],ge=_t.lerp(ie-.01,ae+.01,Z.position);fe.normal.copy(W).multiplyScalar(Z.flip?1:-1),fe.constant=Z.flip?-ge:ge;let re=Z.enabled?xe:null;for(let me of x)me.material.clippingPlanes=re;for(let me of Te)me.clippingPlanes=re;K()}let Te=[new si({color:"#39a7ff",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),new si({color:"#7cc6ff",transparent:!0,opacity:.34,depthTest:!1,depthWrite:!1})],oe=null,ce=[];function he(){for(let{mesh:W,owned:ie}of ce)s.remove(W),ie&&W.geometry.dispose();ce=[]}function we(W,ie){let ae=W.geometry.index,ge=W.geometry.attributes.position,re=new Map,me=[],Ae=[];for(let{start:be,count:He}of ie)for(let Re=be;Re<be+He;Re++){let rt=ae.getX(Re),mt=re.get(rt);mt===void 0&&(mt=me.length/3,re.set(rt,mt),me.push(ge.getX(rt),ge.getY(rt),ge.getZ(rt))),Ae.push(mt)}let Ke=new tt;return Ke.setAttribute("position",new Ce(me,3)),Ke.setIndex(Ae),Ke}function Pe(W,ie,ae){Te.forEach((ge,re)=>{let me=new pt(ie,ge);me.matrixAutoUpdate=!1,me.frustumCulled=!1,me.renderOrder=re?12:11,me.castShadow=me.receiveShadow=!1,s.add(me),ce.push({mesh:me,source:W,owned:ae&&re===0})})}function E(){for(let{mesh:W,source:ie}of ce)W.matrix.copy(ie.matrixWorld),W.matrixWorld.copy(ie.matrixWorld)}function S(W){let ie=W.object,ae=ie.parent?.name||"";if(!ie.pieces)return{key:ie,info:{kind:"cable",name:ie.name},assembly:ae,material:ie.material.name,sources:[[ie,null]]};let ge=W.faceIndex*3,re=ie.pieces.find(Ke=>ge>=Ke.start&&ge<Ke.start+Ke.count);if(!re)return null;let me=re.info.kind==="equipo"||re.info.kind==="figura",Ae=[];for(let Ke of me?ie.parent.children:[ie]){let be=Ke.pieces?.filter(He=>me?He.info===re.info:He===re);be?.length&&Ae.push([Ke,be])}return{key:me?re.info:re,info:re.info,assembly:ae,material:ie.material.name,sources:Ae}}function z(W,{silent:ie=!1}={}){let ae=W&&S(W);if(!ae){if(!oe)return;oe=null,he(),K(),ie||n?.(null);return}if(oe?.key!==ae.key){he(),oe=ae;for(let[ge,re]of ae.sources)re?Pe(ge,we(ge,re),!0):Pe(ge,ge.geometry,!1);E(),K(),n?.({...ae.info,assembly:ae.assembly,materialName:ae.material})}}function N(W,ie){if(!x.length)return null;q.set(W/y*2-1,1-ie/_*2),j.setFromCamera(q,M.camera);for(let ae of j.intersectObjects(x,!1))if(!(Z.enabled&&fe.distanceToPoint(ae.point)<0))return ae;return null}let M=Vd(h,{pick:N,defaultPivot:()=>H,onChange:K,onGesture(){V=!1,B!=="custom"&&(B="custom",t?.(B))},onClick(W,ie){let ae=N(W,ie);z(ae),ae&&M.setPivot(ae.point)},onDoubleClick(W,ie){let ae=N(W,ie);if(!ae){se.fit();return}z(ae),M.setPivot(ae.point),V=!1,B!=="custom"&&(B="custom",t?.(B)),M.moveTo({target:ae.point,viewHeight:Math.min(M.state.viewHeight,Math.max(1.2,M.state.viewHeight*.55))})}});function R(){let W=Sg(m);return W.push(...g),W}function P({animate:W=!1}={}){if(!m)return;let ie=R();if(!ie.length)return;let ae=jd[B]||M.state,ge=M.frame(ie,ae.theta,ae.phi,g.length?.9:.965);if(B==="deck"){let{right:re}=M.basis(ae.theta,ae.phi),me=ie.map(Ae=>Ae.dot(re));ge.target.set(0,b,0),T=b,ge.viewHeight=Math.max(3,(Math.max(...me)-Math.min(...me))*_/y*1.15)}M.moveTo(ge,{animate:W}),V=!0}function I(W,{animate:ie=!0}={}){Object.hasOwn(jd,W)&&(B=W,P({animate:ie}),t?.(W))}function J(W,{fit:ie=!0,envelope:ae=[]}={}){z(null),M.setPivot(null),m&&s.remove(m),m=W,g=ae.map(re=>new w(...re)),s.add(W),x=[],W.traverse(re=>{re.isMesh&&(re.castShadow=!0,re.receiveShadow=!0,x.push(re))}),Y.setFromObject(W);for(let re of g)Y.expandByPoint(re);Y.getCenter(H);let ge=Math.max(2,Y.min.distanceTo(Y.max));M.setSpan(ge),p.target.position.copy(H),p.position.copy(H).addScaledVector(new w(-.48,1.65,.52),ge),Object.assign(p.shadow.camera,{left:-ge*.78,right:ge*.78,bottom:-ge*.78,top:ge*.78,near:.1,far:ge*3}),p.shadow.camera.updateProjectionMatrix(),Me(),ie&&P(),K()}function G(){y=Math.max(1,i.clientWidth),_=Math.max(1,i.clientHeight),l.setSize(y,_,!1),M.setSize(y,_),V&&m&&P()}function X(W){return Array.isArray(W)?D.fromArray(W):D.copy(W),D.project(M.camera),{x:(D.x+1)*y/2,y:(1-D.y)*_/2,visible:Math.abs(D.x)<=1&&Math.abs(D.y)<=1&&Math.abs(D.z)<=1}}let ue="";function _e(){let W=M.pivot,ie=W||M.orbiting?X(W||H):null,ae=ie?.visible?`${ie.x.toFixed(1)},${ie.y.toFixed(1)},${M.orbiting}`:"";ae!==ue&&(ue=ae,u.hidden=!ae,ae&&(u.style.transform=`translate(${ie.x.toFixed(1)}px,${ie.y.toFixed(1)}px)`,u.classList.toggle("is-active",M.orbiting)))}function F(W){C=requestAnimationFrame(F);let ie=Math.min(.1,Math.max(0,(W-(U||W))/1e3));U=W,M.update(ie);let ae=e?.(ie,L);(L||ae)&&(ce.length&&E(),_e(),l.render(s,M.camera),L=!1)}let Q=new ResizeObserver(G);Q.observe(i);let se={setModel:J,setView:I,fit(){B==="deck"?I("iso"):P({animate:!0})},followPlatform(W){b=W,!(B!=="deck"||T===W)&&(M.shiftY(W-T),T=W)},setTouchOrbit(W){M.setTouchOrbit(W),h.style.touchAction=W?"none":"pan-y"},render:K,canvas:h,get camera(){return M.camera},get projection(){return M.mode},setProjection(W){let ie=N(y/2,_/2);M.setMode(W,ie?.point||M.pivot||H)&&(r?.(M.mode),K())},clearSelection(){z(null)},get selected(){return!!oe},setSection(W={}){if(!(W.axis&&!Object.hasOwn(Xd,W.axis))){if(W.position!==void 0){let ie=Number(W.position);if(!Number.isFinite(ie))return;W={...W,position:_t.clamp(ie,0,1)}}Object.assign(Z,W),Z.enabled=!!Z.enabled,Z.flip=!!Z.flip,Me()}},get section(){return{...Z}},getState(){let{target:W,theta:ie,phi:ae,viewHeight:ge}=M.state,re=M.pivot;return{view:B,projection:M.mode,busy:M.busy,target:W.toArray(),theta:ie,phi:ae,viewHeight:ge,pivot:re?re.toArray():null,pivotScreen:re?X(re):null,selected:oe?oe.info.name||"Detalle":null,highlights:ce.length,section:{...Z}}},orientation:()=>M.basis(),pickAt(W,ie){let ae=N(W,ie);return ae?{point:ae.point.toArray(),name:S(ae)?.info.name||null}:null},captureDetail(W,ie=.57){let re=ie*420/720/2,me=new kn(-ie/2,ie/2,re,-re,.8,1.95),Ae=W.clone().add(new w(0,-.044,0));me.position.copy(Ae).addScaledVector(new w(1,.58,-.55).normalize(),1.4),me.lookAt(Ae);let Ke=new nn(720,420,{colorSpace:yt,samples:4}),be=l.getRenderTarget(),He=l.localClippingEnabled;l.localClippingEnabled=!1;for(let{mesh:Re}of ce)Re.visible=!1;try{l.setRenderTarget(Ke),l.render(s,me);let Re=new Uint8Array(720*420*4);l.readRenderTargetPixels(Ke,0,0,720,420,Re);let rt=document.createElement("canvas");rt.width=720,rt.height=420;let mt=rt.getContext("2d"),O=mt.createImageData(720,420),nt=720*4;for(let it=0;it<420;it++)O.data.set(Re.subarray(it*nt,(it+1)*nt),(420-it-1)*nt);return mt.putImageData(O,0,0),rt.toDataURL("image/png")}finally{l.setRenderTarget(be),l.localClippingEnabled=He;for(let{mesh:Re}of ce)Re.visible=!0;Ke.dispose(),K()}},project:X,zoomBy(W){W>0&&Number.isFinite(W)&&(V=!1,M.zoomBy(W),K())},rotateBy(W,ie){V=!1,B!=="custom"&&(B="custom",t?.(B)),M.rotateBy(W,ie)},setGridVisible(W){f.visible=!!W,K()},dispose(){cancelAnimationFrame(C),Q.disconnect(),M.dispose(),he();for(let W of Te)W.dispose();for(let W of[f,v])W.geometry.dispose(),W.material.dispose();p.shadow.dispose(),s.background.dispose(),s.environment.dispose(),l.dispose(),u.remove(),h.remove()}};return G(),C=requestAnimationFrame(F),se}function th(i,e){let t=URL.createObjectURL(i),n=document.createElement("a");n.href=t,n.download=e,document.body.append(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),2e3)}function np(i){let e={format:"elevador-mastil",version:1,params:i};th(new Blob([JSON.stringify(e,null,2)+`
`],{type:"application/json"}),"elevador-parametros.json")}async function ip(i){let e;try{e=JSON.parse(await i.text())}catch{throw new Error("El archivo debe contener JSON v\xE1lido.")}if(!e||typeof e!="object"||Array.isArray(e))throw new Error("El archivo debe contener un objeto de par\xE1metros.");if(!Object.hasOwn(e,"format")&&!Object.hasOwn(e,"params"))return e;if(e.format!=="elevador-mastil"||e.version!==1||!e.params||typeof e.params!="object"||Array.isArray(e.params))throw new Error("Formato o versi\xF3n de par\xE1metros incompatible.");return e.params}function eh(i){return Number.isFinite(i)?Number(i.toFixed(3)).toString().replace(".",","):""}function rp(i){let e=[["Componente","Material","Cantidad","Longitud total (m)","Masa total (kg)"]];for(let n of i)e.push([n.name,n.material,eh(n.quantity),eh(n.lengthM),eh(n.massKg)]);let t=e.map(n=>n.map(r=>`"${String(r??"").replaceAll('"','""')}"`).join(";")).join(`\r
`);th(new Blob(["\uFEFF",t,`\r
`],{type:"text/csv;charset=utf-8"}),"elevador-materiales.csv")}async function sp(i){let e=i.clone(!0),t=new Map;e.traverse(n=>{n.geometry&&(t.has(n.geometry)||t.set(n.geometry,n.geometry.clone()),n.geometry=t.get(n.geometry))});try{let{GLTFExporter:n}=await Promise.resolve().then(()=>(tp(),ep)),r=await new n().parseAsync(e,{binary:!0,onlyVisible:!0});th(new Blob([r],{type:"model/gltf-binary"}),"elevador-mastil.glb")}finally{for(let n of t.values())n.dispose()}}var Dg={book:'<path d="M3 4.5c3-1 6-.5 9 1.5 3-2 6-2.5 9-1.5v14c-3-1-6-.5-9 1.5-3-2-6-2.5-9-1.5zM12 6v14"/>',cube:'<path d="m12 2.8 8.5 4.9v9.2L12 21.8l-8.5-4.9V7.7zM3.5 7.7 12 13l8.5-5.3M12 13v8.8"/>',sliders:'<path d="M3 7h7m5 0h6M3 17h11m5 0h2"/><circle cx="12.5" cy="7" r="2.5"/><circle cx="16.5" cy="17" r="2.5"/>',rotate:'<path d="M4 9a8 8 0 1 1 .6 7M4 4v5h5"/>',down:'<path d="m6.5 9 5.5 5.5L17.5 9"/>',right:'<path d="m9 6 6 6-6 6"/>',upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/>',download:'<path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',mast:'<path d="M7 21V3m10 18V3M7 4l10 7-10 8m10-15L7 11l10 8M5 21h14"/>',frame:'<path d="m3 8 10-5 8 4-10 5-8-4Zm0 0v8l8 5 10-6V7m-10 5v9"/>',base:'<path d="m3.5 14 8.5-4 8.5 4-8.5 4zM5 15v4m14-4v4M12 8V3m-3 3 3-3 3 3"/>',platform:'<path d="M3 13h18v4H3zM4 13V5h16v8M12 5v8M6 17v3m12-3v3"/>',ropes:'<circle cx="12" cy="8" r="4.5"/><circle cx="12" cy="8" r="1"/><path d="M4.5 20V8a7.5 7.5 0 0 1 15 0v12"/>',drive:'<path d="m13.5 2-9 12H11l-.5 8 9-12H13z"/>',finish:'<path d="M12 3c-1.5 3-7 7.8-7 12a7 7 0 0 0 14 0c0-4.2-5.5-9-7-12Z"/>',layers:'<path d="m3 7 9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4"/>',fit:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/><path d="M9 12h6m-3-3v6"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',play:'<path d="m8 4 12 8-12 8z" fill="currentColor" stroke="none"/>',pause:'<path d="M7 5h3v14H7zm7 0h3v14h-3z" fill="currentColor" stroke="none"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18m6-18v18M3 9h18m-18 6h18"/>',chart:'<path d="M4 3v17h17M8 15v-4m5 4V7m5 8v-6"/>',tension:'<path d="m5 19 14-14M5 14v5h5m4-14h5v5"/>',shield:'<path d="m12 3 8 3v6c0 4-4.5 7.5-8 9-3.5-1.5-8-5-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',speed:'<path d="M3.5 17a9 9 0 1 1 17 0H16m-8 0H3.5M12 13l4-4"/><circle cx="12" cy="14" r="1.5"/>',weight:'<path d="M6 9h12l3 11H3z"/><circle cx="12" cy="6" r="3"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/>',arrow:'<path d="M4 12h15m-5-5 5 5-5 5"/>',check:'<path d="m4.5 12 5 5 10-11"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M3.5 6h.5m-.5 6h.5m-.5 6h.5"/>',document:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6"/>',orbit:'<ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-32 12 12)"/><circle cx="12" cy="12" r="2.3"/>',pointer:'<path d="M12 2a6 6 0 0 0-6 6v8a6 6 0 0 0 12 0V8a6 6 0 0 0-6-6Zm0 0v7"/>',tag:'<path d="M3 5h9l9 9-7 7-11-10z"/><circle cx="8" cy="9" r="1"/>',ruler:'<path d="m3 16 13-13 5 5L8 21zM7 12l3 3m1-7 3 3m1-7 3 3"/>',perspective:'<path d="M3 6.5 12 3l9 3.5v11L12 21l-9-3.5zM12 3v18M3 6.5l9 3 9-3"/>',ortho:'<rect x="3.5" y="7.5" width="12" height="12" rx="1"/><path d="M8.5 7.5v-4h12v12h-5M3.5 7.5l5-4m7 4 5-4m-5 16 5-4"/>',section:'<path d="M4 20 20 4"/><path d="M4 13V5h8M20 11v8h-8" /><path d="m7 20 13-13" stroke-dasharray="2 2.5"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9.3a2.7 2.7 0 1 1 3.9 2.4c-.8.5-1.3 1-1.3 2m0 2.8v.2"/>',home:'<path d="m3.5 11 8.5-7 8.5 7M6 9.5V20h12V9.5"/>',flip:'<path d="M12 3v18M8 7 4 12l4 5zM16 7l4 5-4 5z"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'},Ot=(i,e=18)=>`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Dg[i]||""}</svg>`;function ap(i=document){i.querySelectorAll("[data-icon]").forEach(e=>{e.innerHTML=Ot(e.dataset.icon,e.dataset.size||18)})}var ee=i=>document.getElementById(i),ve=(i,e=0)=>i.toLocaleString("es-EC",{minimumFractionDigits:e,maximumFractionDigits:e}),Ng=[["#ce4934","Rojo \xF3xido"],["#76818b","Gris acero"],["#35699f","Azul industrial"]],nh=(i,e)=>`<option value="${i}">${e}</option>`,lp=i=>{let e=100*(i.valueAsNumber-Number(i.min))/(Number(i.max)-Number(i.min));i.style.setProperty("--progress",e+"%")};function Ug(i){let{key:e,label:t,type:n,unit:r,min:s,max:a,step:o,options:c}=i,l="param-"+e,h=`<label class="field-label" for="${l}">${t}</label>`,u=`id="${l}" data-param="${e}"`;if(n==="select"){let d=c.map(f=>nh(f.value,f.label)).join("");return`<div class="inline-field">
      ${h}
      <div class="select-wrap"><select ${u}>${d}</select>${Ot("down",12)}</div>
    </div>`}if(n==="boolean")return`<div class="inline-field">${h}<input ${u} type="checkbox"></div>`;if(n==="color"){let d=Ng.map(([f,v])=>`
      <button type="button" class="swatch" data-color="${f}" title="${v}"
        aria-label="${v}" style="background:${f}"></button>`).join("");return`<div class="color-field">${h}
      <div class="swatches">${d}<input ${u} type="color" title="Color personalizado"></div>
    </div>`}let p=`<div class="num">
    <input ${u} type="number" min="${s}" max="${a}" step="${o}" aria-label="${r?t+" en "+r:t}">
    <span>${r}</span>
  </div>`;return e==="mastHeight"?`<div class="ranged">
      <div class="field-head">${h}${p}</div>
      <input type="range" data-slider="${e}" aria-label="Ajustar la altura del m\xE1stil"
        min="${s}" max="${a}" step="${o}">
      <div class="range-extremes"><span>${s} m</span><span>${a} m</span></div>
    </div>`:`<div class="inline-field">${h}${p}</div>`}function cp(i){ee("preset").innerHTML=Object.entries(qn).map(([t,n])=>nh(t,n.label)).join("")+nh("custom","Personalizado"),ee("preset").querySelector("[value=custom]").disabled=!0,ee("fields").innerHTML=Us.map(({id:t,label:n,fields:r})=>`<details name="param-groups" class="param-group" ${t==="mast"?"open":""}>
        <summary>
          ${Ot({stability:"base",criteria:"chart"}[t]||t,16)}<span>${n}</span>${t==="finish"?'<i id="color-dot"></i>':""}
          <span class="chev">${Ot("down",13)}</span>
        </summary>
        <div class="group-fields">${r.map(Ug).join("")}</div>
      </details>`).join("");let e=ee("fields");e.addEventListener("input",t=>{let n=t.target;n.dataset.slider?(lp(n),i(n.dataset.slider,n.value)):n.type==="number"&&n.value!==""&&n.validity.valid&&i(n.dataset.param,n.value,!0)}),e.addEventListener("change",t=>{let n=t.target;n.dataset.param&&i(n.dataset.param,n.type==="checkbox"?n.checked:n.value)}),e.addEventListener("click",t=>{let n=t.target.closest("[data-color]");n&&i("color",n.dataset.color)})}function ih(i,e){ee("preset").value=e,ee("fields").querySelectorAll("[data-param]").forEach(n=>{let r=i[n.dataset.param];n.type==="checkbox"?n.checked=r:n.value!==String(r)&&(n.value=r)}),ee("fields").querySelectorAll("[data-slider]").forEach(n=>{n.value=i[n.dataset.slider],lp(n)}),ee("fields").querySelectorAll("[data-color]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.color===i.color))),ee("param-outriggerLength").disabled=!i.outriggers;let t=i.mastMode==="telescopic";ee("param-moduleLength").disabled=t;for(let n of["stageCount","retractedHeight","stageOverlap"])ee("param-"+n).disabled=!t;document.querySelector("label[for=param-mastHeight]").textContent=t?"Altura extendida del m\xE1stil":"Altura del m\xE1stil",ee("color-dot").style.background=i.color}function hp(i,e){let t={ok:"En referencia",amber:"Aviso",red:"Fuera de referencia"},n={cable:["shield","FS con un cable flojo",ve(e.slackSafetyFactor,1),"\xD7"],power:["drive","Potencia de dise\xF1o",ve(e.requiredKW,2),`/ ${ve(e.installedKW,1)} kW`],stability:["base","Relaci\xF3n de vuelco",ve(e.stabilityRatio,2),"\xD7"],pulley:["ropes","Poleas \xB7 D/d m\xEDnimo",ve(e.pulleyRatio,1),""]},r=Object.entries(n).map(([p,[d,f,v,m]])=>{let{status:g,detail:x}=e.criteria[p];return`<article class="metric" data-criterion="${p}" data-state="${g}">
      <div class="metric-label"><span class="metric-icon">${Ot(d,16)}</span>${f}</div>
      <div class="metric-reading">
        <div class="metric-value">${v}<span>${m}</span></div>
        <span class="state-label">${t[g]}</span>
      </div>
      <p>${x}</p>
    </article>`}),s=["drum","fleet","slenderness"].map(p=>{let{label:d,status:f,detail:v}=e.criteria[p];return`<article class="metric-secondary" data-criterion="${p}" data-state="${f}">
      <div><b>${d}</b><span class="state-label">${t[f]}</span></div>
      <p>${p==="drum"?ve(e.drumTurns,1)+" vueltas \xB7 ":""}${v}</p></article>`});ee("metrics").innerHTML=r.join("")+`<div class="secondary-criteria">${s.join("")}</div>`;let a=Object.values(e.criteria).filter(p=>p.status!=="ok");ee("design-status").dataset.state=e.designStatus,ee("design-status").textContent=a.length?`${a.length} por revisar`:"En referencia";let o=a.map(({label:p})=>p);ee("criteria-summary").textContent=new Intl.ListFormat("es",{type:"conjunction"}).format(o);let c=[["Tensi\xF3n nominal por cable",ve(e.tensionKN,2)+" kN"],["Tensi\xF3n con un cable flojo",ve(e.slackTensionKN,2)+" kN"],["Velocidad del piso",ve(e.speedMMin,2)+" m/min"],["Masa de acero",ve(e.steelKg,1)+" kg"]];ee("operating-results").innerHTML=c.map(([p,d])=>`<div><span>${p}</span><strong>${d}</strong></div>`).join("");let l=e.telescopic?["Altura actual","Extendido \xB7 cr\xEDtico"]:["Piso actual","Piso arriba \xB7 cr\xEDtico"];ee("height-results").innerHTML=`<h3>${e.telescopic?"M\xE1stil telesc\xF3pico":"Torre fija"} \xB7 c\xE1lculo seg\xFAn la altura</h3>
    <table aria-label="C\xE1lculo con la altura actual y con la altura m\xE1xima">
      <thead><tr><th>Magnitud</th><th>${l[0]}</th><th>${l[1]}</th></tr></thead>
      <tbody>${up.map(([p,d])=>`<tr><th scope="row">${d}</th><td data-current="${p}"></td><td data-critical="${p}"></td></tr>`).join("")}</tbody>
    </table>
    <p>${e.telescopic?`${e.stageCount} etapas \xB7 ${ve(e.retractedHeightM,2)} m retra\xEDdo \xB7 carrera por etapa ${ve(e.stageTravelM,2)} m \xB7 solape ${ve(e.overlapM*1e3)} mm. `:""}Los criterios usan la columna cr\xEDtica. La tensi\xF3n de cable y la masa no dependen de la altura.</p>`,rh(i,e,e.current);let h=p=>Number.isFinite(p)?ve(p,2):"\u2014",u=e.bom.map(p=>`<tr>
    <td>${p.name}<small>${p.material}</small></td><td>${p.quantity}</td>
    <td>${h(p.lengthM)}</td><td>${h(p.massKg)}</td>
  </tr>`).join("");ee("bom-content").innerHTML=`
    <div class="bom-title"><h3>Lista de materiales</h3><span>${e.bom.length} partidas</span></div>
    <div class="table-scroll"><table aria-label="Lista de materiales">
      <thead><tr><th>Componente</th><th>Cant.</th><th>Long. (m)</th><th>Masa (kg)</th></tr></thead>
      <tbody>${u}</tbody>
    </table></div>
    <p class="small-note">Longitudes y masas totales por partida. Los equipos comerciales requieren
      selecci\xF3n por cat\xE1logo. Tendido de cable sin reserva de tambor ni terminales.</p>`}var up=[["towerHeightM","Altura de torre H","m"],["deckHeightM","Cota del piso","m"],["slenderness","Esbeltez H/(2 b)",""],["windMomentKNm","Momento por viento","kN\xB7m"],["overturningKNm","Momento volcante","kN\xB7m"],["stabilityRatio","Relaci\xF3n de vuelco R","\xD7"]];function rh(i,e,t){let n=ee("height-results"),r=(s,a)=>{for(let[o,,c]of up){let l=n.querySelector(`[data-${s}="${o}"]`),h=Number.isFinite(a[o])?ve(a[o],2)+(c?" "+c:""):"\u221E";l&&l.textContent!==h&&(l.textContent=h)}};r("current",t),r("critical",e.critical)}var dp=(i,e)=>gi(i,e.metrics,e.travel);function xo(i,e){ee("dialog-title").textContent=i,ee("dialog-body").innerHTML=e,ee("dialog").open||ee("dialog").showModal(),ee("dialog").scrollTop=0,ee("close-dialog").focus({preventScroll:!0})}function pp(i,e){let n=[...i.telescopic?[["Etapas del m\xE1stil",ve(i.stageCount)],["Altura retra\xEDda / extendida",ve(i.retractedHeightM,2)+" / "+ve(i.extendedHeightM,2)+" m"],["Carrera por etapa",ve(i.stageTravelM,3)+" m"],["Solape con todo extendido",ve(i.overlapM*1e3)+" mm"],["Altura actual de torre",ve(i.current.towerHeightM,2)+" m"],["Masa de las etapas m\xF3viles",ve(i.stagesKg,1)+" kg"],["Carga equivalente en el izaje",ve(i.equivalentKg,0)+" kg"],["Tensi\xF3n en cable de izaje",ve(i.hoistTensionKN,3)+" kN"],["Tensi\xF3n en cable de cascada",ve(i.cascadeTensionKN,3)+" kN"]]:[],["Tensi\xF3n nominal por cable",ve(i.tensionKN,3)+" kN"],["Con un cable flojo",ve(i.slackTensionKN,3)+" kN"],["Rotura estimada del cable",ve(i.breakingKN,2)+" kN"],["Rotura con terminal",ve(i.effectiveBreakingKN,2)+" kN"],["FS nominal con terminal",ve(i.safetyFactor,2)],["FS con un cable flojo",ve(i.slackSafetyFactor,2)],["Menor D/d de polea",ve(i.pulleyRatio,2)],["Masa m\xF3vil sin carga",ve(i.movingKg,1)+" kg"],["Carga \xFAtil",ve(e.payload)+" kg"],["Velocidad del piso",ve(i.speedMMin,2)+" m/min"],["Velocidad del cable de izaje",ve(i.hoistSpeedMMin*e.reeving,2)+" m/min"],["Carrera vertical del piso",ve(i.strokeM,3)+" m"],["Cota m\xE1xima del piso",ve(i.maxDeckHeightM,2)+" m"],["Tiempo de trayecto a \xD71",ve(i.tripSeconds,1)+" s"],["Potencia en r\xE9gimen",ve(i.runningKW,2)+" kW"],["Potencia de dise\xF1o",ve(i.requiredKW,2)+" kW"],["Potencia instalada",ve(e.motorPower,1)+" kW"],["Reserva sobre potencia instalada",ve(i.powerReservePct,1)+" %"],["R\xE9gimen del tambor",ve(i.drumRpm,1)+" rpm"],["Par en el tambor",ve(i.drumTorqueNm,1)+" N\xB7m"],["Vueltas de trabajo por cable",ve(i.drumTurns,2)],["Ancho ocupado / disponible por cable",ve(i.occupiedWidthMm,1)+" / "+ve(i.availableWidthMm,1)+" mm"],["\xC1ngulo m\xE1ximo de desv\xEDo",ve(i.fleetAngleDeg,2)+"\xB0"],["Brazo de apoyo m\xEDnimo",ve(i.supportLeverM,3)+" m"],["Momento por viento \xB7 actual",ve(i.current.windMomentKNm,2)+" kN\xB7m"],["Momento volcante \xB7 actual",ve(i.current.overturningKNm,2)+" kN\xB7m"],["Relaci\xF3n de vuelco \xB7 actual",(Number.isFinite(i.current.stabilityRatio)?ve(i.current.stabilityRatio,2):"\u221E")+" \xD7"],["Esbeltez \xB7 actual",ve(i.current.slenderness,2)],["Momento por viento",ve(i.windMomentKNm,2)+" kN\xB7m"],["Momento por excentricidad",ve(i.eccentricMomentKNm,2)+" kN\xB7m"],["Momento por inclinaci\xF3n",ve(i.slopeMomentKNm,2)+" kN\xB7m"],["Momento por fuerza manual",ve(i.manualMomentKNm,2)+" kN\xB7m"],["Momento estabilizante",ve(i.stabilizingKNm,2)+" kN\xB7m"],["Momento volcante",ve(i.overturningKNm,2)+" kN\xB7m"],["Relaci\xF3n estabilizante / volcante",ve(i.stabilityRatio,2)+" \xD7"],["Esbeltez altura / base efectiva",ve(i.slenderness,2)]].map(([s,a])=>`
    <div class="data-point"><small>${s}</small><b>${a}</b></div>`).join(""),r=Th(e).map(({title:s,formula:a,assumption:o,source:c})=>`
    <article class="formula">
      <b>${s}</b><code>${a}</code><p>${o}</p>
      ${c?`<a href="${c}" target="_blank" rel="noopener">Referencia t\xE9cnica \u2197</a>`:""}
    </article>`).join("");xo("Estimaciones preliminares",`<section class="dialog-section"><h3>Izaje y estabilidad</h3><p class="small-note">Vuelco, viento y esbeltez sin la etiqueta \xABactual\xBB corresponden a la altura m\xE1xima extendida, que es el caso cr\xEDtico.</p><div class="details-grid">${n}</div></section>
    <section class="dialog-section"><h3>F\xF3rmulas y supuestos</h3>${r}
      <p>Este estudio conceptual requiere validaci\xF3n profesional antes de fabricar, instalar o elevar personas.</p>
    </section>`)}function mp(i){let e=i.results.filter(n=>n.passed).length,t=i.results.map(n=>`
    <div class="qa-item" data-ok="${n.passed}">
      ${Ot(n.passed?"shield":"info")}<div><b>${n.name}</b><small>${n.detail}</small></div>
    </div>`).join("");xo("Integridad del modelo",`<p class="small-note">${e} de ${i.results.length} controles de geometr\xEDa, recorrido e inventario correctos.</p>${t}`)}function fp(){xo("Gu\xEDa de uso",[["sliders","Configura el elevador","Selecciona un preset y abre un grupo de par\xE1metros. El modelo, los resultados y los materiales se actualizan al editar una medida."],["orbit","Inspecciona el modelo","Arrastra para orbitar y usa la rueda para acercarte hacia el cursor. El bot\xF3n derecho o central desplaza la vista. Haz clic en una pieza para ver su perfil, longitud y masa; el giro pasa a hacerse alrededor de ese punto. En pantalla t\xE1ctil, desliza para recorrer la p\xE1gina. Activa \xABGirar modelo\xBB para orbitar con un dedo y desplazar o ampliar con dos, y \xABTerminar giro\xBB para volver al desplazamiento."],["fit","Recupera una vista","Elige una vista en el selector o en el cubo de vistas, o usa \xABSeguir plataforma\xBB para inspeccionar el carro durante el ascenso. \xABAjustar a la vista\xBB muestra la torre completa. La barra inferior alterna perspectiva y ortogr\xE1fica, abre el plano de secci\xF3n y controla las etiquetas y la rejilla. El bot\xF3n de ayuda re\xFAne los atajos de teclado."],["play","Mueve la plataforma","Pausa o reproduce el izaje a \xD71, \xD75 o \xD710. El multiplicador solo afecta a la reproducci\xF3n. Arrastra el control de recorrido para inspeccionar una posici\xF3n. En modo telesc\xF3pico la torre arranca retra\xEDda y sus etapas salen a la vez que sube el piso. La cota del piso se mide desde el suelo."],["chart","Consulta el c\xE1lculo","Las tarjetas comparan los resultados con los criterios orientativos de Par\xE1metros. \xABVer c\xE1lculo\xBB muestra las magnitudes y sus supuestos. \xABIntegridad del modelo\xBB comprueba la geometr\xEDa y el recorrido."],["download","Guarda tu dise\xF1o","El JSON conserva los par\xE1metros para retomarlos con Importar. El CSV contiene la lista de materiales y el GLB conserva el modelo en la posici\xF3n actual."]].map(([e,t,n])=>`<div class="guide-item">${Ot(e)}<div><b>${t}</b><p>${n}</p></div></div>`).join(""))}var op;function ui(i){ee("toast").textContent=i,ee("toast").hidden=!1,clearTimeout(op),op=setTimeout(()=>{ee("toast").hidden=!0},4200)}function sh(){let i=t=>t.split(" ").map(n=>`<kbd>${n}</kbd>`).join(" "),e=(t,n)=>`<section class="dialog-section"><h3>${t}</h3><table class="shortcuts" aria-label="${t}"><tbody>${n.map(([r,s])=>`<tr><th scope="row">${r}</th><td>${s}</td></tr>`).join("")}</tbody></table></section>`;xo("Navegaci\xF3n y atajos",e("Rat\xF3n",[["Arrastrar con el bot\xF3n izquierdo","Orbitar alrededor del pivote"],["Clic en una pieza","Seleccionarla, ver sus datos y fijar el pivote de giro"],["Doble clic en una pieza","Centrar la vista en ese punto y acercar"],["Doble clic en el fondo","Ajustar el modelo a la vista"],["Rueda","Zoom suave hacia la posici\xF3n del cursor"],["Bot\xF3n derecho o central \xB7 "+i("May\xFAs")+" + arrastrar","Desplazar la vista"]])+e("Pantalla t\xE1ctil",[["Deslizar","Recorre la p\xE1gina; el visor no retiene el desplazamiento"],["Tocar una pieza","Seleccionarla y fijar el pivote"],["\xABGirar modelo\xBB + un dedo","Orbitar"],["\xABGirar modelo\xBB + dos dedos","Desplazar y pellizcar para ampliar hacia el punto medio"]])+e("Teclado",[[i("F"),"Ajustar a la vista"],[i("1 2 3 4"),"Vistas isom\xE9trica, frente, lateral y planta"],[i("O")+" / "+i("P"),"C\xE1mara ortogr\xE1fica / perspectiva"],[i("S"),"Activar o quitar el plano de secci\xF3n"],[i("+")+" / "+i("\u2212"),"Acercar / alejar"],[i("\u2190 \u2191 \u2193 \u2192"),"Girar la vista (con el visor enfocado)"],[i("Espacio"),"Reproducir o pausar el izaje"],[i("Esc"),"Deseleccionar la pieza y cerrar paneles"],[i("?"),"Abrir esta ayuda"]]))}function gp(i,e){let t=document.createElement("div");t.className="sheave-detail",t.innerHTML=`
    <article class="sheave-card" aria-label="Detalle de la polea de cabeza">
      <div class="sheave-caption"><span>Polea de cabeza</span><button type="button" class="sheave-hide" title="Ocultar detalle" aria-label="Ocultar detalle">${Ot("minus",13)}</button></div>
      <button type="button" class="sheave-preview" aria-label="Ampliar detalle de la polea" title="Ampliar detalle de la polea">
        <img alt="Polea de cabeza y cable de izaje" width="720" height="420">
        <span class="sheave-expand">${Ot("full",12)}</span>
      </button>
    </article>
    <button type="button" class="sheave-toggle" aria-label="Ver detalle de la polea">${Ot("plus",12)} Detalle de polea</button>`,e.append(t);let n=document.createElement("dialog");n.className="sheave-dialog",n.setAttribute("aria-label","Inspecci\xF3n de la polea de cabeza"),n.innerHTML=`
    <header class="dialog-head"><h2>Polea de cabeza</h2><button type="button" class="icon-btn" aria-label="Cerrar inspecci\xF3n">${Ot("x")}</button></header>
    <img alt="Detalle ampliado de la polea y su soporte" width="720" height="420">
    <p class="sheave-spec"></p>`,document.body.append(n);let r=t.querySelector("img"),s=n.querySelector("img"),a=t.querySelector(".sheave-preview"),o=t.querySelector(".sheave-toggle"),c=matchMedia("(max-width: 760px)"),l,h=!1,u;function p(){window.clearTimeout(u),!(!l||!h)&&(r.src=s.src=i.captureDetail(l),h=!1)}function d(){(n.open||!c.matches&&!t.classList.contains("is-folded"))&&p()}c.addEventListener("change",d);let f=()=>{p(),n.showModal()};return a.addEventListener("click",f),t.querySelector(".sheave-hide").addEventListener("click",()=>{t.classList.add("is-folded"),o.focus({preventScroll:!0})}),o.addEventListener("click",()=>{if(c.matches){f();return}t.classList.remove("is-folded"),p(),a.focus({preventScroll:!0})}),n.querySelector("button").addEventListener("click",()=>n.close()),n.addEventListener("click",v=>{v.target===n&&n.close()}),{update(v,m){let g=v.routes.at(-1).pulleys[1];l=g.center,h=!0,window.clearTimeout(u),r.hasAttribute("src")?u=window.setTimeout(d,100):d(),n.querySelector(".sheave-spec").textContent=`Garganta \xD8 ${Math.round(2e3*g.radius)} mm  \xB7  Cable \xD8 ${m.cableDiameter} mm  \xB7  Aparejo ${m.reeving}:1`},dispose(){window.clearTimeout(u),c.removeEventListener("change",d),n.close(),n.remove(),t.remove()}}}var _o=(i,e,t)=>Math.max(e,Math.min(i,t)),vp=ee("canvas-host"),Fg=["mast","deck"].map(i=>({id:i,box:ee("call-"+i),path:ee("leader-"+i),dot:ee("dot-"+i)})),Og="http://www.w3.org/2000/svg";function Pr(i,e,t){let n=document.createElementNS(Og,i);for(let[r,s]of Object.entries(e))n.setAttribute(r,s);return t.append(n),n}var Bg=["X","Y","Z"].map((i,e)=>{let t=["#ae5740","#677c56","#546f82"][e],n=ee("axis-paths"),r=Pr("line",{x1:25,y1:24,stroke:t},n),s=Pr("text",{fill:t,"text-anchor":"middle","dominant-baseline":"central"},n);return s.textContent=i,{line:r,text:s}}),Mo=Pr("g",{class:"dimension"},ee("leaders")),zg=Pr("path",{},Mo),kg=Pr("path",{class:"projection-line"},Mo),ah=Pr("text",{"text-anchor":"middle"},Mo),En=(i,e,t)=>{let n=String(t);i.getAttribute(e)!==n&&i.setAttribute(e,n)};function yp(i,e,t,n,r,s){let{box:a,path:o,dot:c}=Fg[t],l=i.project(e),h=l.visible&&!(ee("view-name").textContent==="Planta"&&t===0);if(a.hidden=!h,o.style.display=c.style.display=h?"":"none",!h)return;let u=l.x<n/2?-1:1,p=s?t===0?57:46:_o(n*.105,68,135),d=a.offsetWidth,f=a.offsetHeight,v=Math.round(_o(l.x+u*p-(u<0?d:0),s?5:15,n-d-(s?34:54))),m=Math.round(_o(l.y+(t===0?-1:1)*(s?15:27)-f/2,s?30:47,r-f-(s?28:32)));a.style.transform=`translate(${v}px,${m}px)`;let g=u>0?v:v+d,x=m+f/2;En(o,"d",`M${l.x.toFixed(1)},${l.y.toFixed(1)} L${(g-u*(s?7:13)).toFixed(1)},${x} H${g}`),En(c,"cx",l.x.toFixed(1)),En(c,"cy",l.y.toFixed(1))}function xp(i,e,t){let n=vp.clientWidth,r=vp.clientHeight;if(!n||!r)return;let s=i.project([0,0,0]),a=[[1,0,0],[0,1,0],[0,0,1]].map(b=>{let T=i.project(b);return[T.x-s.x,T.y-s.y]}),o=Math.max(...a.map(([b,T])=>Math.hypot(b,T)),.1);if(a.forEach(([b,T],C)=>{let{line:U,text:L}=Bg[C];En(U,"x2",(25+14*b/o).toFixed(1)),En(U,"y2",(24+14*T/o).toFixed(1)),En(L,"x",(25+21*b/o).toFixed(1)),En(L,"y",(24+21*T/o).toFixed(1))}),ee("annotations").hidden)return;yp(i,e.anchors.mast,0,n,r,n<550),yp(i,e.anchors.platform,1,n,r,n<550);let c=e.metrics.mastBaseHeight,l=-(t.baseWidth-t.tubeSize)/2e3,h=(t.baseDepth-t.tubeSize)/2e3,u=t.mastMode==="telescopic",p=e.towerHeight,d=i.project([l,c+p,h]),f=i.project([l,c,h]),v=n>670&&d.visible&&f.visible&&f.y-d.y>r*.4;if(Mo.style.display=v?"":"none",!v)return;let m=Math.round(d.x-_o(n*.19,125,202)),g=Math.round(d.y),x=Math.round(f.y);En(zg,"d",`M${m},${g} V${x} M${m-4},${g} h8 M${m-4},${x} h8`);let y=[];for(let b=t.moduleLength;!u&&b<p;b+=t.moduleLength){let T=x+(g-x)*b/t.mastHeight;y.push(`M${m-2},${T.toFixed(1)}h4`)}En(kg,"d",`M${m+3},${g}H${Math.round(d.x)-8} M${m+3},${x}H${Math.round(f.x)-8} ${y.join(" ")}`),En(ah,"transform",`translate(${m-7} ${(x+g)/2}) rotate(-90)`);let _="H "+ve(p,1)+" m";ah.textContent!==_&&(ah.textContent=_)}var Hg=[["front","Frente","translateZ(var(--half))"],["back","Posterior","rotateY(180deg) translateZ(var(--half))"],["side","Lateral","rotateY(90deg) translateZ(var(--half))"],["left","Izquierda","rotateY(-90deg) translateZ(var(--half))"],["top","Planta","rotateX(90deg) translateZ(var(--half))"],["bottom","Base","rotateX(-90deg) translateZ(var(--half))"]];function _p(i,e){let t=document.createElement("div");t.className="cube";for(let[r,s,a]of Hg){let o=document.createElement(r==="bottom"?"span":"button");o.className="cube-face",o.style.transform=a,o.textContent=s,r!=="bottom"?(o.type="button",o.tabIndex=-1,o.dataset.cube=r,o.setAttribute("aria-label","Vista "+s.toLowerCase())):o.setAttribute("aria-hidden","true"),t.append(o)}i.prepend(t),i.addEventListener("click",r=>{let s=r.target.closest("[data-cube]")?.dataset.cube;s&&e(s)});let n="";return{update({right:r,up:s,dir:a}){let o=[r.x,-s.x,a.x,0,-r.y,s.y,-a.y,0,r.z,-s.z,a.z,0,0,0,0,1].map(c=>c.toFixed(4)).join(",");o!==n&&(n=o,t.style.transform=`matrix3d(${o})`)}}}var Gg={iso:"Isom\xE9trica",front:"Frente",side:"Lateral",top:"Planta",back:"Posterior",left:"Izquierda",deck:"Plataforma",custom:"Libre"},Mp={1:"iso",2:"front",3:"side",4:"top"},Et,Tt,Kt,Dr,$e,Ep,wp,lh="revj",Ap="revj",ch=1,di=!matchMedia("(prefers-reduced-motion: reduce)").matches,bp,Cs=!0,Rp=Number(ee("playback-rate").value),hh="",Cp=[["export","export-menu"],["views","view-menu"]],Vg=(i,e,t)=>Math.max(e,Math.min(i,t));function uh(){let i=Math.round(Tt.travel*1e3),e=ve(Tt.deckHeight,2)+" m";hh!==i+e&&(hh=i+e,ee("travel").value=i,ee("travel").style.setProperty("--progress",i/10+"%"),ee("travel-height").textContent=e,ee("travel").setAttribute("aria-valuetext",e),Kt.current=dp(Et,Tt),rh(Et,Kt,Kt.current),ee("call-mast-val").textContent=Kt.telescopic?ve(Tt.towerHeight,1)+" de "+ve(Et.mastHeight,1)+" m \xB7 "+Kt.stageCount+" etapas":ve(Et.mastHeight,1)+" m \xB7 "+Kt.moduleCount+" m\xF3dulos")}function bo(i){di=i,ee("play").innerHTML=Ot(di?"pause":"play",16),ee("play").title=di?"Pausar simulaci\xF3n":"Reproducir simulaci\xF3n",ee("play").setAttribute("aria-label",ee("play").title),ee("play-state").textContent=di?"En movimiento":"En pausa"}function Wg(i,e){if(!Tt||!Cs)return!1;let t=di&&!document.hidden;if(t){let n=Tt.metrics.travelMax-Tt.metrics.travelMin,r=Tt.travel+ch*i*Rp*Kt.speedMMin/(60*n);(r>=1||r<=0)&&(ch=r>=1?-1:1),Tt.setTravel(Vg(r,0,1)),uh()}return e&&wp.update($e.orientation()),(t||e)&&($e.followPlatform(Tt.deckHeight+Et.guardHeight/2e3),xp($e,Tt,Et)),t}function So(i,{fit:e=!1,id:t="custom",keepTravel:n=!0}={}){let r=Or(i),s=kd(r),a,o;try{n&&Tt&&s.setTravel(Tt.travel),a=Eh(r,s),o=Uo(r,s,a)}catch(p){throw s.dispose(),p}let c=Tt,l=r.mastMode==="telescopic",h=Math.max(s.metrics.mastBaseHeight+r.mastHeight,s.metrics.travelMax+r.guardHeight/1e3+(r.showPeople?.75:0)),u=l?[[-r.baseWidth/2e3,h,-r.baseDepth/2e3],[-r.baseWidth/2e3,h,r.baseDepth/2e3],[r.baseWidth/2e3,h,-r.baseDepth/2e3],[r.baseWidth/2e3,h,r.baseDepth/2e3]]:[];$e.setModel(s.group,{fit:e||!c,envelope:u}),Tt=s,Et=r,Kt=a,Dr=o,lh=t,qn[t]&&(Ap=t),c?.dispose(),ih(Et,lh),hp(Et,Kt),ee("mat-name").textContent=t==="revj"?"REV J":t==="custom"?"PERSONALIZADO":qn[t].label.toLocaleUpperCase("es"),ee("call-mast-title").textContent=l?"M\xE1stil telesc\xF3pico":"M\xE1stil modular",hh="",ee("call-deck-val").textContent=ve(Et.platformWidth)+" \xD7 "+ve(Et.platformDepth)+" mm",Ip(),uh(),Ep?.update(Tt,Et)}function Ip(){ee("qa-status").dataset.passed=Dr.passed;let i=Dr.results.filter(e=>e.passed).length;ee("qa-line").textContent=i+"/"+Dr.results.length+" controles de integridad"}function jg(i,e,t=!1){if(String(Et[i])!==String(e))try{So({...Et,[i]:e},{fit:["mastHeight","mastMode","stageCount","retractedHeight"].includes(i)})}catch(n){t||(ui(n.message),ih(Et,lh))}}function Sp(i){qn[i]&&(So(qn[i].params,{fit:!0,id:i,keepTravel:!1}),$e.setView("iso"),ch=1)}function Nr(){for(let[i,e]of Cp)ee(e).hidden=!0,ee(i).setAttribute("aria-expanded","false")}function Rs(i,e=ee("open-config")){ee("config").classList.toggle("is-open",i),ee("scrim").hidden=!i,ee("open-config").setAttribute("aria-expanded",String(i)),i?(bp=e,ee("config").setAttribute("role","dialog"),ee("config").setAttribute("aria-modal","true"),document.body.style.overflow="hidden",ee("close-config").focus()):(ee("config").removeAttribute("role"),ee("config").removeAttribute("aria-modal"),document.body.style.overflow="",bp?.focus({preventScroll:!0}))}function oh(i){Cs=i,ee("tab-model").setAttribute("aria-selected",String(i)),ee("tab-bom").setAttribute("aria-selected",String(!i)),ee("model-content").hidden=!i,ee("bom-content").hidden=i,ee("views").disabled=ee("fullscreen").disabled=!i,Nr(),i&&$e.render()}function Xg(){cp(jg),ee("preset").addEventListener("change",i=>Sp(i.target.value)),ee("reset").onclick=()=>{Sp(Ap),ui("Preset restablecido.")},ee("guide").onclick=fp,ee("details").onclick=()=>pp(Kt,Et),ee("qa-status").onclick=()=>mp(window.runQA()),ee("close-dialog").onclick=()=>ee("dialog").close(),ee("dialog").onclick=i=>{if(i.target!==ee("dialog"))return;let e=ee("dialog").getBoundingClientRect();i.clientX>=e.left&&i.clientX<=e.right&&i.clientY>=e.top&&i.clientY<=e.bottom||ee("dialog").close()},ee("open-config").onclick=()=>Rs(!0),ee("edit-criteria").onclick=i=>{matchMedia("(max-width: 900px)").matches&&Rs(!0,i.currentTarget);let e=ee("param-minCableFS");e.closest("details").open=!0,e.focus()},ee("close-config").onclick=ee("scrim").onclick=()=>Rs(!1),matchMedia("(min-width:901px)").addEventListener("change",i=>{i.matches&&ee("config").classList.contains("is-open")&&Rs(!1)})}function qg(){ee("tab-model").onclick=()=>oh(!0),ee("tab-bom").onclick=()=>oh(!1);for(let i of[ee("tab-model"),ee("tab-bom")])i.onkeydown=e=>{["ArrowLeft","ArrowRight","Home","End"].includes(e.key)&&(e.preventDefault(),oh(e.key==="Home"||e.key!=="End"&&!Cs),ee(Cs?"tab-model":"tab-bom").focus())};for(let[i,e]of Cp)ee(i).onclick=()=>{let t=ee(e).hidden;Nr(),ee(e).hidden=!t,ee(i).setAttribute("aria-expanded",String(t))};document.addEventListener("click",i=>{i.target.closest(".menu-wrap")||Nr()}),document.addEventListener("keydown",i=>{if(!document.querySelector("dialog[open]")&&(i.key==="Escape"&&($e.clearSelection(),Nr(),ee("config").classList.contains("is-open")&&Rs(!1),ee("view-panel").classList.contains("expanded")&&ee("view-panel").classList.remove("expanded")),i.key==="Tab"&&ee("config").classList.contains("is-open"))){let e=[...ee("config").querySelectorAll("button, input, select, summary")].filter(r=>!r.disabled&&r.checkVisibility()),t=e[0],n=e.at(-1);i.shiftKey&&document.activeElement===t&&(i.preventDefault(),n.focus()),!i.shiftKey&&document.activeElement===n&&(i.preventDefault(),t.focus())}})}function Yg(){ee("view-menu").onclick=i=>{let e=i.target.closest("[data-view]")?.dataset.view;e&&($e.setView(e),Nr(),ee("views").focus())},ee("fullscreen").onclick=async()=>{let i=ee("view-panel");if(document.fullscreenElement){await document.exitFullscreen();return}if(i.classList.contains("expanded")){i.classList.remove("expanded");return}try{i.requestFullscreen?await i.requestFullscreen():i.classList.add("expanded")}catch{i.classList.add("expanded")}},document.querySelector(".canvas-tools").onclick=i=>{let e=i.target.closest("[data-tool]");if(!e)return;let t=e.dataset.tool;if(t==="plus"||t==="minus")$e.zoomBy(t==="plus"?1.35:1/1.35);else if(t==="fit")$e.fit();else if(t==="projection")$e.setProjection($e.projection==="persp"?"ortho":"persp");else if(t==="section")Lr(!$e.section.enabled);else if(t==="help")sh();else{let n=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(n)),t==="grid"&&$e.setGridVisible(n),t==="tag"&&(ee("annotations").hidden=!n,$e.render())}},ee("pick-close").onclick=()=>$e.clearSelection(),ee("section-panel").onclick=i=>{let e=i.target.closest("[data-axis]")?.dataset.axis;e&&Lr(!0,{axis:e})},ee("section-position").oninput=i=>Lr(!0,{position:Number(i.target.value)/100}),ee("section-flip").onclick=()=>Lr(!0,{flip:!$e.section.flip}),ee("section-close").onclick=()=>{Lr(!1),document.querySelector('[data-tool="section"]').focus({preventScroll:!0})},ee("section-position").style.setProperty("--progress","50%"),document.addEventListener("keydown",Zg),ee("play").onclick=()=>bo(!di),ee("playback-rate").onchange=i=>{Rp=Number(i.target.value)},ee("touch-orbit").onclick=i=>{let e=i.currentTarget,t=e.getAttribute("aria-pressed")==="false";e.setAttribute("aria-pressed",String(t)),e.querySelector("span:last-child").textContent=t?"Terminar giro":"Girar modelo",$e.setTouchOrbit(t)},ee("travel").oninput=i=>{bo(!1),Tt.setTravel(Number(i.target.value)/1e3),uh(),$e.render()}}function Lr(i,e={}){$e.setSection({...e,enabled:i});let t=$e.section;ee("section-panel").hidden=!t.enabled,document.querySelector('[data-tool="section"]').setAttribute("aria-pressed",String(t.enabled));for(let r of ee("section-panel").querySelectorAll("[data-axis]"))r.setAttribute("aria-checked",String(r.dataset.axis===t.axis));ee("section-flip").setAttribute("aria-pressed",String(t.flip));let n=Math.round(t.position*100);ee("section-position").value=n,ee("section-position").style.setProperty("--progress",n+"%")}function $g(i){let e=document.querySelector('[data-tool="projection"]'),t=i==="persp";e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",t?"C\xE1mara en perspectiva activa. Cambiar a ortogr\xE1fica":"C\xE1mara ortogr\xE1fica activa. Cambiar a perspectiva")}var Tp={perfil:"Perfil tubular",chapa:"Chapa o pletina",redondo:"Redondo macizo",equipo:"Equipo comercial",cable:"Cable de acero",figura:"Referencia de escala",detalle:"Detalle del modelo"};function Kg(i){if(ee("pick-card").hidden=!i,!i)return;let e=i.kind==="cable",t=e&&i.name.startsWith("Cable de cascada"),n=e?t?/^Cable de cascada/:/^Cable de izaje/:i.bomMatch,r=Kt.bom.find(c=>n?n.test(c.name):c.name===i.name),s=[["Tipo",Tp[i.kind]||Tp.detalle]],a=e?`\xD8 ${ve(Et.cableDiameter)} mm nominal`:i.profile;if(a&&s.push([i.kind==="equipo"||e?"Dimensi\xF3n":"Perfil",a]),i.lengthM&&s.push(["Longitud",ve(i.lengthM*1e3)+" mm"]),i.massKg&&s.push(["Masa",ve(i.massKg,2)+" kg"]),s.push(["Acabado",i.materialName]),r){let c=[r.quantity+" ud."];r.lengthM&&c.push(ve(r.lengthM,2)+" m"),r.massKg&&c.push(ve(r.massKg,1)+" kg"),s.push(["En materiales",c.join(" \xB7 ")])}ee("pick-group").textContent=i.assembly,ee("pick-name").textContent=e&&!t?i.name.replace("Cable","Cable de izaje"):i.name||"Pieza de detalle",ee("pick-data").replaceChildren(...s.flatMap(([c,l])=>{let h=document.createElement("dt"),u=document.createElement("dd");return h.textContent=c,u.textContent=l,u.dataset.key=c,[h,u]}));let o=i.note||(r?"":"Sin partida propia en la lista de materiales.");ee("pick-note").hidden=!o,ee("pick-note").textContent=o}function Zg(i){if(i.defaultPrevented||i.ctrlKey||i.metaKey||i.altKey||!Cs||document.querySelector("dialog[open]")||ee("config").classList.contains("is-open"))return;let e=i.target;if(e.closest?.('input, select, textarea, [contenteditable="true"]'))return;let t=!!e.closest?.('button, summary, a, [role="tab"]'),n=i.key.length===1?i.key.toLowerCase():i.key,r=Math.PI/12,s={ArrowLeft:[-r,0],ArrowRight:[r,0],ArrowUp:[0,-r],ArrowDown:[0,r]};if(n==="f")$e.fit();else if(Mp[n])$e.setView(Mp[n]);else if(n==="o")$e.setProjection("ortho");else if(n==="p")$e.setProjection("persp");else if(n==="s")Lr(!$e.section.enabled);else if(n==="+"||n==="=")$e.zoomBy(1.35);else if(n==="-")$e.zoomBy(1/1.35);else if(n==="?"||n==="h")sh();else if(n===" "&&!t)bo(!di);else if(s[n]&&e===$e.canvas)$e.rotateBy(...s[n]);else return;i.preventDefault()}function Jg(){ee("import").onclick=()=>ee("import-file").click(),ee("import-file").onchange=async i=>{let e=i.target.files[0];if(e){try{let t=Or(await ip(e)),n=Object.entries(qn).find(([,r])=>Object.keys(t).every(s=>r.params[s]===t[s]));So(t,{fit:!0,id:n?.[0]||"custom"}),ui("Par\xE1metros importados.")}catch(t){ui(t.message)}i.target.value=""}},ee("export-menu").onclick=async i=>{let e=i.target.closest("[data-export]")?.dataset.export;if(e){Nr();try{e==="json"&&np(Et),e==="csv"&&rp(Kt.bom),e==="glb"&&(ui("Preparando el modelo GLB\u2026"),await sp(Tt.group),ui("Modelo GLB exportado."))}catch(t){ui("Error al exportar. "+t.message)}}}}ap();try{$e=qd(ee("canvas-host"),{onFrame:Wg,onViewChange:i=>{ee("view-name").textContent=Gg[i]},onSelect:Kg,onProjection:$g}),wp=_p(ee("view-cube"),i=>$e.setView(i)),window.mastilViewer=$e,Ep=gp($e,document.querySelector(".stage")),Xg(),qg(),Yg(),Jg(),So(Fr,{id:"revj",fit:!0}),bo(di),window.runQA=()=>(Dr=Uo(Et,Tt,Kt),Ip(),$e.render(),Dr)}catch(i){ee("startup").hidden=!1,ee("startup").textContent="No se pudo iniciar el visor 3D. Comprueba que WebGL 2 est\xE9 disponible. "+i.message,console.error(i)}})();
