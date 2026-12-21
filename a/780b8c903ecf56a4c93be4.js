(()=>{var ky=Object.defineProperty;var Zd=(i,e)=>{for(var t in e)ky(i,t,{get:e[t],enumerable:!0})};var el=[1,.92,.83,.74,.65];function Gy(i){let e=null,t=0,n=null,s="";function r(a){a!==s&&(i.textContent=a,s=a)}return(a,o,l)=>{if(!((!l||n!==null&&(a<n||a-n>1500))&&(e=n=null,t=0,r(""),!l))){if(!o){n!==null&&a-n>=700&&(r("\u9759\u6B62"),e=null,t=0);return}if(n=a,e===null){e=a,r("\u2026 FPS");return}t++,a-e>=800&&(r(Math.round(t*1e3/(a-e))+" FPS"),e=a,t=0)}}}function Jg(i=globalThis.document?.getElementById?.("room-fps")){let e=i?Gy(i):null,t=0,n=null,s=null,r=0,a=0,o=0,l=0,c=-1/0,h=-1/0;function f(){n=null,r=a=o=l=0}return function(d,p,v=!1){if(e?.(d,p,v||p),!p)return f(),v?s===null?s=d:d-s>=5e3&&(t=0):s=null,el[t];if(s=null,n===null||d<=n||d-n>1500)return f(),n=d,el[t];if(r+=d-n,n=d,a++,r<600)return el[t];let m=1e3*a/r;return r=a=0,o=m<29.95?o+1:0,l=m>=42?l+1:0,o>=2&&t<el.length-1?(d-c<3400&&(h=d+15e3),t++,f()):l>=8&&t>0&&d>=h&&(t--,c=d,f()),el[t]}}async function Kg(i,e){let t=[new AbortController,new AbortController],n,s,r=0,a=0,o=!1,l=new Promise(u=>{n=u});function c(){if(r-a<288*1024){n();return}a=r,s=setTimeout(c,3e3)}s=setTimeout(c,3e3);async function h(u){if(u&&(await l,o))return;let d=u?!e:e;try{return{data:await i(d,t[u],v=>{u||(r=v)}),secondary:d,i:u}}catch(p){throw u||(clearTimeout(s),n()),p}}let f;try{return f=await Promise.any([h(0),h(1)]),f}catch(u){throw u.errors?.[0]||u}finally{o=!0,clearTimeout(s),n(),f&&t[1-f.i].abort()}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.3
*/var Xn=Uint8Array,ra=Uint16Array,Vy=Int32Array,$g=new Xn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jg=new Xn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Hy=new Xn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Qg=function(i,e){for(var t=new ra(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new Vy(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},e0=Qg($g,2),t0=e0.b,Wy=e0.r;t0[28]=258,Wy[258]=28;var n0=Qg(jg,0),Xy=n0.b,e3=n0.r,$d=new ra(32768);for(xt=0;xt<32768;++xt)rs=(xt&43690)>>1|(xt&21845)<<1,rs=(rs&52428)>>2|(rs&13107)<<2,rs=(rs&61680)>>4|(rs&3855)<<4,$d[xt]=((rs&65280)>>8|(rs&255)<<8)>>1;var rs,xt,tl=(function(i,e,t){for(var n=i.length,s=0,r=new ra(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new ra(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new ra(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[$d[f]>>l]=c}else for(o=new ra(n),s=0;s<n;++s)i[s]&&(o[s]=$d[a[i[s]-1]++]>>15-i[s]);return o}),nl=new Xn(288);for(xt=0;xt<144;++xt)nl[xt]=8;var xt;for(xt=144;xt<256;++xt)nl[xt]=9;var xt;for(xt=256;xt<280;++xt)nl[xt]=7;var xt;for(xt=280;xt<288;++xt)nl[xt]=8;var xt,i0=new Xn(32);for(xt=0;xt<32;++xt)i0[xt]=5;var xt;var qy=tl(nl,9,1);var Yy=tl(i0,5,1),Jd=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},vi=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Kd=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Zy=function(i){return(i+7)/8|0},Jy=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Xn(i.subarray(e,t))};var Ky=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],xi=function(i,e,t){var n=new Error(e||Ky[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,xi),!t)throw n;return n},$y=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Xn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Xn(s*3));var c=function(Le){var We=t.length;if(Le>We){var Ve=new Xn(Math.max(We*2,Le));Ve.set(t),t=Ve}},h=e.f||0,f=e.p||0,u=e.b||0,d=e.l,p=e.d,v=e.m,m=e.n,g=s*8;do{if(!d){h=vi(i,f,1);var x=vi(i,f+1,3);if(f+=3,x)if(x==1)d=qy,p=Yy,v=9,m=5;else if(x==2){var A=vi(i,f,31)+257,_=vi(i,f+10,15)+4,M=A+vi(i,f+5,31)+1;f+=14;for(var R=new Xn(M),E=new Xn(19),I=0;I<_;++I)E[Hy[I]]=vi(i,f+I*3,7);f+=_*3;for(var D=Jd(E),U=(1<<D)-1,P=tl(E,D,1),I=0;I<M;){var z=P[vi(i,f,U)];f+=z&15;var S=z>>4;if(S<16)R[I++]=S;else{var G=0,k=0;for(S==16?(k=3+vi(i,f,3),f+=2,G=R[I-1]):S==17?(k=3+vi(i,f,7),f+=3):S==18&&(k=11+vi(i,f,127),f+=7);k--;)R[I++]=G}}var re=R.subarray(0,A),V=R.subarray(A);v=Jd(re),m=Jd(V),d=tl(re,v,1),p=tl(V,m,1)}else xi(1);else{var S=Zy(f)+4,y=i[S-4]|i[S-3]<<8,T=S+y;if(T>s){l&&xi(0);break}o&&c(u+y),t.set(i.subarray(S,T),u),e.b=u+=y,e.p=f=T*8,e.f=h;continue}if(f>g){l&&xi(0);break}}o&&c(u+131072);for(var Y=(1<<v)-1,te=(1<<m)-1,X=f;;X=f){var G=d[Kd(i,f)&Y],ie=G>>4;if(f+=G&15,f>g){l&&xi(0);break}if(G||xi(2),ie<256)t[u++]=ie;else if(ie==256){X=f,d=null;break}else{var F=ie-254;if(ie>264){var I=ie-257,J=$g[I];F=vi(i,f,(1<<J)-1)+t0[I],f+=J}var Q=p[Kd(i,f)&te],oe=Q>>4;Q||xi(3),f+=Q&15;var V=Xy[oe];if(oe>3){var J=jg[oe];V+=Kd(i,f)&(1<<J)-1,f+=J}if(f>g){l&&xi(0);break}o&&c(u+131072);var le=u+F;if(u<V){var xe=r-V,Je=Math.min(V,le);for(xe+u<0&&xi(3);u<Je;++u)t[u]=n[xe+u]}for(;u<le;++u)t[u]=t[u-V]}}e.l=d,e.p=X,e.b=u,e.f=h,d&&(h=1,e.m=v,e.d=p,e.n=m)}while(!h);return u!=t.length&&a?Jy(t,0,u):t.subarray(0,u)};var jy=new Xn(0);var Qy=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&xi(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},e1=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function s0(i,e){var t=Qy(i);return t+8>i.length&&xi(6,"invalid gzip data"),$y(i.subarray(t,-8),{i:2},e&&e.out||new Xn(e1(i)),e&&e.dictionary)}var t1=typeof TextDecoder<"u"&&new TextDecoder,n1=0;try{t1.decode(jy,{stream:!0}),n1=1}catch{}async function Qd(i){if(i[0]!==31||i[1]!==139)return i;if(typeof DecompressionStream=="function")try{let e=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}catch{}return s0(i)}var ep=i=>/^(?:(?:spring|summer|autumn|winter)_[hv]|center_(?:spring|autumn|winter)|snow[LR]?|ice[LR]|.+Ice)$/.test(i);function Kh(i,e){let t=Math.floor(Math.min(e.cursor,e.goal)),n=Math.ceil(Math.max(e.cursor,e.goal));if(/^(ice|snow)[LR]$/.test(i))return t===0||n===3;if(i==="snow"||i.endsWith("Ice"))return n===3;let s=["spring","summer","autumn","winter"].findIndex(r=>i.startsWith(r+"_")||i==="center_"+r);return s>=t&&s<=n}var r0=i=>new Promise(e=>setTimeout(e,i)),il=2*1024*1024;async function i1(){try{return await globalThis.caches?.open("zermatt-assets-v1")}catch{return null}}async function jd(i,e,t){if(e.length!==t)return!1;let n=i.match(/^a\/([0-9a-f]{22})\./)?.[1];return!n||!globalThis.crypto?.subtle?!0:[...new Uint8Array(await crypto.subtle.digest("SHA-256",e)).subarray(0,11)].map(r=>r.toString(16).padStart(2,"0")).join("")===n}function a0(i,e,t){let n={...i.assets,...e?i.lite:{}},s=new Set(Object.entries(i.files).filter(([D])=>!ep(D)).map(([,D])=>D));for(let D of["room","earth","banks","larch","orchard"])n[D]&&s.add(D);let r=D=>i.sizes[n[D]]||0,a=new Set,o=i1(),l=null;function c(){if(globalThis.navigator?.onLine===!1)return l||(l=new Promise(D=>{let U=()=>{clearTimeout(P),globalThis.removeEventListener("online",U),l=null,D()},P=setTimeout(U,6e4);globalThis.addEventListener("online",U,{once:!0})})),l}let h=globalThis.location?.hostname==="zhy1738606205-ctrl.github.io"&&globalThis.crypto?.subtle?"https://raw.githubusercontent.com/zhy1738606205-ctrl/zermatt/main/":"",f=null;function u(D){if(!f){f=D||Error("\u5DF2\u505C\u6B62\u672C\u6B21\u52A0\u8F7D");for(let U of a)U.abort()}}function d(){if(f)throw f}let p=0,v=0,m=new Map;for(let D of s)p+=r(D);function g(D,U){f||!s.has(D)||U<=(m.get(D)||0)||(m.set(D,U),t(v+[...m.values()].reduce((P,z)=>P+z,0),p))}function x(D){d(),s.delete(D)&&(m.delete(D),v+=r(D),t(v+[...m.values()].reduce((U,P)=>U+P,0),p))}async function S(D){try{let U=await(await o)?.match(D);if(U)return new Uint8Array(await U.arrayBuffer())}catch{}}async function y(D,U){try{let P=await o;if(!P)return;U?await P.put(D,new Response(U)):await P.delete(D)}catch{}}let T=!!i.preferMirror;async function A(D,U,P,z,G,k,re){if(d(),await c(),d(),globalThis.navigator?.onLine===!1)throw Object.assign(Error("\u7F51\u7EDC\u5DF2\u65AD\u5F00"),{offline:!0});let V=(te,X,ie)=>_(D,U,P,z,G,k,re,te,X,ie);if(!h||!/^a\/[a-f0-9]{22}\./.test(U)||!Promise.any)return V(!1,new AbortController,()=>{});let Y=await Kg(V,T);return Y.data.length>=65536&&(T=Y.secondary),Y.data}async function _(D,U,P,z,G,k,re,V,Y,te){d(),a.add(Y);let X,ie=F=>{clearTimeout(X),X=setTimeout(()=>Y.abort(),F)};ie([14500,18e3,13e3,3e4][re]);try{let F=k?{Range:"bytes="+P+"-"+(z-1)}:{},J=await fetch(V?h+U:U,{headers:F,signal:Y.signal,credentials:"same-origin",cache:re?"reload":"default",referrerPolicy:"no-referrer"});if(!J.ok)throw Object.assign(Error("\u8D44\u6E90\u54CD\u5E94\u5F02\u5E38 "+J.status),{status:J.status});let Q=J.status===206,oe=J.headers.get("Content-Range"),le="bytes "+P+"-"+(z-1)+"/"+G;if(Q&&(!k||oe!==le&&!(V&&!oe)))throw Error("\u5206\u6BB5\u4F4D\u7F6E\u4E0D\u5339\u914D");let xe=Q?z-P:G,Je=J,Le=0,We=-1/0;J.body?.pipeThrough&&typeof TransformStream=="function"?(ie(24e3),Je=new Response(J.body.pipeThrough(new TransformStream({transform(j,ce){if(j.byteLength){ie(24e3),Le+=j.byteLength,te(Le);let ue=performance.now();G>=65536&&Le<xe&&ue-We>=160&&(g(D,(Q?P:0)+Le),We=ue)}ce.enqueue(j)}})))):ie(48e3+Math.ceil(xe/16));let Ve=new Uint8Array(await Je.arrayBuffer());if(d(),Ve.length!==xe||!xe||Ve[0]===60&&Ve[1]===33&&!Q)throw Error("\u8D44\u6E90\u4E0D\u5B8C\u6574");if(Ve.length===G&&!await jd(U,Ve,G))throw Error("\u8D44\u6E90\u6821\u9A8C\u5931\u8D25");return Ve}finally{clearTimeout(X),a.delete(Y)}}async function M(D,U=!1){d();let P=n[D],z=r(D);if(!P||!z)throw Error("\u6B64\u7248\u672C\u7F3A\u5C11\u623F\u95F4\u6570\u636E");let G=z>il,k=Y=>P+"?segment="+Y+"-"+il,re=!U&&await S(P);if(re&&await jd(P,re,z))return re;re&&await y(P,null);let V=G?new Uint8Array(z):null;for(let Y=0;Y<z;Y+=il){let te=Math.min(z,Y+il),X=G&&!U?await S(k(Y)):null;if(X?.length!==te-Y&&(X=null),!X)for(let ie=U?1:0;ie<4;ie++)try{if(X=await A(D,P,Y,te,z,G,ie),X.length===z)return await y(P,X),X;await y(k(Y),X);break}catch(F){if(d(),F.offline||(globalThis.navigator?.onLine===!1&&await c(),globalThis.navigator?.onLine===!1||ie===3||ie>=1&&F.status===404&&!h))throw F;await r0([450,900,1800][ie]+Math.random()*150)}V.set(X,Y),te<z&&g(D,te)}if(!await jd(P,V,z)){for(let Y=0;Y<z;Y+=il)await y(k(Y),null);if(!U)return M(D,!0);throw Error("\u6A21\u578B\u5206\u6BB5\u6821\u9A8C\u5931\u8D25")}return V}async function R(D,U,P=!1){for(let z=0;z<2;z++)try{let G=await M(D);d();try{let k=await U(G);return x(D),k}catch(k){if(f||z)throw k;await y(n[D],null),await r0(550)}}catch(G){throw P||u(G),f||G}}function E(D){return R(D,async U=>{let P=await Qd(U);if(P.length<12||P[4]!==123)throw Error("\u6CA1\u6709\u8BFB\u5230\u6709\u6548\u7684\u6A21\u578B");return P.byteLength===P.buffer.byteLength?P.buffer:P.slice().buffer})}function I(D,U,P=!1){return R(U,async z=>{let G=URL.createObjectURL(new Blob([z],{type:n[U].endsWith(".webp")?"image/webp":"image/png"})),k;try{return await Promise.race([D.loadAsync(G),new Promise((re,V)=>{k=setTimeout(()=>V(Error("\u8D34\u56FE\u89E3\u7801\u8D85\u65F6")),24e3)})])}finally{clearTimeout(k),URL.revokeObjectURL(G)}},P)}return{url:D=>n[D],data:E,texture:I,cancel:u,get stopped(){return!!f}}}var ur=Object.freeze([.11554073,.76394385,.992]);function o0(i,e,t,n,s,r){if(t>=-9)return!1;if(e>.088)return Math.hypot(i+.053,e-1.087)<1.45&&Math.max(n(-.053,1.087,.723),n(...ur))>.812;if(e<-.56||!s||r<.86)return!1;let a=i+(ur[0]-i)*-e/(ur[1]-e);return a>-.61&&a<.9&&Math.hypot(i-ur[0],e-ur[1])<1.445&&n(...ur)>.855}var tp;function l0(i,e,t,n=ur){tp||(tp=i.position.clone());let s=tp.fromArray(n).project(i);return s.z>=-1&&s.z<=1&&Math.abs(s.x)<1&&Math.abs(s.y)<1?{x:(1+s.x)*e*.5,y:(1-s.y)*t*.5}:null}function c0(i,e,t,n=56,s=67,r=0,a=0){if(!i||e-r-a<112||i.x<Math.max(20,r+7)||i.x>e-Math.max(20,a+7)||i.y<n+9||i.y>t-s-7)return null;let o=i.y<n+78;if(o&&i.y+78>t-s)return null;let l=Math.max(r+55-i.x,Math.min(0,e-a-55-i.x));return{x:i.x,y:i.y,shift:l,down:o}}var np=i=>i?.n==="\u5531\u7247\u673A\uFF5C\u5531\u7247"||i?.emissiveMap==="notebook/player.png";function h0(i,e,t,n,s=()=>{},r=null){let a=new i.Vector4(1,0,0,0),o={stereoState:{value:a}},l=[],c=[],h=[],f=new i.Vector3,u=new i.Vector2,d=new i.Raycaster,p=new i.Frustum,v=new i.Matrix4,m=new i.Ray,g=new i.Matrix4,x=new i.Sphere,S=new i.Box3,y=new i.Vector3,T=new i.Vector3,A=new i.Vector3,_=null,M=null,R=0,E=!1,I=-1,D=-1/0,U=!1,P=-1,z=-1;function G(F,J){if(!F?.isMesh)return!1;let Q=F.geometry;if(["motion_glass","glass","guard","gauze"].includes(F.name))return!1;if(l.includes(F))return F===_;Q.boundingBox||Q.computeBoundingBox(),l.push(F);for(let oe of Q.groups){if(!np(J?.[oe.materialIndex]))continue;let le=xe=>new i.Vector3().fromBufferAttribute(Q.attributes.position,Q.index?Q.index.getX(xe):xe);_=F;for(let xe=oe.start;xe<oe.start+oe.count;xe+=3){let Je=new i.Triangle(le(xe),le(xe+1),le(xe+2));h.push(Je),S.expandByPoint(Je.a).expandByPoint(Je.b).expandByPoint(Je.c)}}return F===_}function k(){return!_||!_.visible||!h.length||(_.updateWorldMatrix(!0,!1),t.updateWorldMatrix(!0,!1),S.getBoundingSphere(x).applyMatrix4(_.matrixWorld),y.copy(x.center),h[0].getNormal(T).transformDirection(_.matrixWorld),A.setFromMatrixPosition(t.matrixWorld).sub(y).dot(T)<=0)?!1:(p.setFromProjectionMatrix(v.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),p.intersectsSphere(x))}function re(F,J){if(typeof F=="object"&&F&&(J=F.clientY,F=F.clientX),!Number.isFinite(F)||!Number.isFinite(J)||!k())return!1;let Q=e.getBoundingClientRect();if(!(Q.width>0&&Q.height>0)||(u.set(2*(F-Q.left)/Q.width-1,1-2*(J-Q.top)/Q.height),Math.max(Math.abs(u.x),Math.abs(u.y))>1)||(d.setFromCamera(u,t),m.copy(d.ray).applyMatrix4(g.copy(_.matrixWorld).invert()),!h.some(oe=>m.intersectTriangle(oe.a,oe.b,oe.c,!0,f)))||(d.near=t.near,d.far=f.applyMatrix4(_.matrixWorld).distanceTo(d.ray.origin)-45e-6,d.far<=d.near||d.far>t.far))return!1;c.length=0;for(let oe of l)if(oe.visible&&(oe.updateWorldMatrix(!0,!1),!!m.copy(d.ray).applyMatrix4(g.copy(oe.matrixWorld).invert()).intersectsBox(oe.geometry.boundingBox)&&(d.intersectObject(oe,!1,c),c.length)))return!1;return!0}function V(F){R!==F||I===F||(I=F,E=!1,M?.pause(),P=-1,M?.error&&(M=null),s("\u97F3\u4E50\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\uFF0C\u70B9\u7535\u8111\u5C4F\u5E55\u6216\u6309 M \u91CD\u8BD5\u3002",2500))}function Y(){++R,E=!1,M&&(M.pause(),P=-1)}function te(){if(!_)return!1;if(E||M&&!M.paused&&!M.ended)return Y(),s("\u97F3\u4E50\u5DF2\u6682\u505C",1200),!0;let F=++R;try{if(!M){let J=r||n("blue");if(!J)throw Error("\u97F3\u8F68\u4E3A\u7A7A");let Q=new Audio;Q.preload="none",Q.volume=.65,Q.addEventListener("error",()=>{Q===M&&V(R)}),Q.addEventListener("ended",()=>{Q===M&&(E=!1,P=-1)}),M=Q,Q.src=r||"data:audio/mp4;base64,"+J}(M.ended||M.currentTime>=X()-.001)&&(M.currentTime=0),E=!0,Promise.resolve(M.play()).then(()=>{R===F&&(E=!1,M?.paused||(P=-1,s("\u6B63\u5728\u64AD\u653E\u300A\u84DD\u8C03\u65F6\u523B\u300B",1400)))},()=>V(F))}catch{V(F)}return!0}function X(){return Number.isFinite(M?.duration)&&M.duration>0?M.duration:45}function ie(F=performance.now()){if(!M)return a.w===0?!1:(a.w=0,k());let J=!M.paused&&!M.ended&&!E,Q=X(),oe=M.ended?Q:Math.max(0,Math.min(Q,Number(M.currentTime)||0));if(!J&&a.w===0&&oe===P||J&&a.w===1&&P>=0&&z===oe)return!1;let le=oe*(2*Math.PI/1.8),xe=P<0||a.w!==Number(J);if(a.set(Math.cos(le),Math.sin(le),oe/Q,Number(J)),P=oe,!k())return U=!1,!1;let Je=A.lengthSq()>4?1e3/30-.6:1e3/60-.6;return J&&U&&!xe&&F>=D&&F-D<Je?!1:(U=!0,D=F,z=oe,!0)}return{toggle:te,hit:re,pause:Y,register:G,uniforms:o,update:ie}}var u0=`// \u4E0E notebook/player.mjs \u5171\u7528 1512 \xD7 945 \u753B\u5E03\u3002\u7EB9\u7406\u6309 sRGB \u89E3\u7801\uFF0C\u8FD4\u56DE\u7EBF\u6027\u989C\u8272\u3002
uniform vec4 stereoState;
float stereoStroke(vec2 p,vec2 a,vec2 b,float r,float aa){
 vec2 q=p-a,d=b-a;
 float l=length(q-d*clamp(dot(q,d)/dot(d,d),0.0,1.0));
 return 1.0-smoothstep(r-aa,r+aa,l);
}
float stereoDigit(vec2 p,int d,float aa){
 // \u5C0F\u53F7\u6570\u5B57\uFF0C\u53EA\u5728\u5DE6\u4FA7\u7684\u64AD\u653E\u65F6\u95F4\u533A\u57DF\u7ED8\u5236\u3002\u7B14\u753B\u4E24\u7AEF\u505A\u5706\u5904\u7406\u3002
 int bits=d==0?63:d==1?6:d==2?91:d==3?79:d==4?102:d==5?109:d==6?125:d==7?7:d==8?127:111;
 float v=0.0;
 if((bits&1)!=0)v=max(v,stereoStroke(p,vec2(-2.45,-5.4),vec2(2.45,-5.4),.75,aa));
 if((bits&2)!=0)v=max(v,stereoStroke(p,vec2(3.0,-4.8),vec2(3.0,-.22),.75,aa));
 if((bits&4)!=0)v=max(v,stereoStroke(p,vec2(3.0,.22),vec2(3.0,4.8),.75,aa));
 if((bits&8)!=0)v=max(v,stereoStroke(p,vec2(-2.45,5.4),vec2(2.45,5.4),.75,aa));
 if((bits&16)!=0)v=max(v,stereoStroke(p,vec2(-3.0,.22),vec2(-3.0,4.8),.75,aa));
 if((bits&32)!=0)v=max(v,stereoStroke(p,vec2(-3.0,-4.8),vec2(-3.0,-.22),.75,aa));
 if((bits&64)!=0)v=max(v,stereoStroke(p,vec2(-2.5,0.0),vec2(2.5,0.0),.75,aa));
 return v;
}
vec3 stereoPixel(sampler2D panel,vec2 uv){
 vec2 size=vec2(1512.0,945.0),q=vec2(uv.x,1.0-uv.y)*size;
 vec2 gx=dFdx(uv),gy=dFdy(uv);
 float aa=clamp(.40*length(fwidth(q)),.52,8.0);
 vec3 pixel=texture2D(panel,uv).rgb;
 vec2 center=vec2(756.,345.),delta=q-center;
 // \u53EA\u8F6C\u9ED1\u80F6\u4E0A\u7684\u5C71\u666F\u6807\u7B7E\uFF0C\u4E0D\u5E26\u52A8\u5531\u9488\u3001\u9634\u5F71\u3001\u5916\u58F3\u548C\u8868\u9762\u53CD\u5149\u3002
 mat2 rotation=mat2(stereoState.x,-stereoState.y,stereoState.y,stereoState.x);
 vec2 samplePoint=(center+rotation*delta)/size;
 vec2 screenUV=vec2(samplePoint.x,1.-samplePoint.y);
 vec2 sx=dFdx(screenUV),sy=dFdy(screenUV);
 float r=length(delta);
 if(r<158.){
  vec3 rotating=textureGrad(panel,screenUV,sx,sy).rgb;
  pixel=mix(pixel,rotating,1.-smoothstep(153.0,157.5,r));
 }
 if(abs(q.y-764.5)<16.){
  float f=stereoState.z;
  float endX=489.+534.*f;
  if(q.x>478.&&q.x<1034.&&f>.0001){
   float track=stereoStroke(q,vec2(489.,764.5),vec2(max(489.01,endX),764.5),1.95,aa);
   float knob=1.-smoothstep(6.25-aa,6.25+aa,length(q-vec2(endX,764.5)));
   pixel=mix(pixel,vec3(1.),max(track,knob));
  }
  // 0:00 \u5DE6\u4FA7\u7684\u5206\u949F\u548C\u5192\u53F7\u4FDD\u6301\u539F\u5B57\u5F62\uFF0C\u53EA\u66FF\u6362\u5269\u4F59\u4E24\u4F4D\u79D2\u6570\u3002
  if(q.x>449.0&&q.x<475.&&f*45.>=1.&&aa<3.6){
   vec3 above=textureGrad(panel,vec2(uv.x,1.-746./size.y),gx,gy).rgb;
   vec3 below=textureGrad(panel,vec2(uv.x,1.-783./size.y),gx,gy).rgb;
   vec3 paper=mix(above,below,clamp((q.y-746.)/37.,0.,1.));
   int sec=int(floor(f*45.+.0001));
   float glyph=max(stereoDigit(q-vec2(454.,764.5),sec/10,aa),
                   stereoDigit(q-vec2(464.25,764.5),sec%10,aa));
   float fade=1.-smoothstep(2.2,3.6,aa);
   pixel=mix(pixel,mix(paper,vec3(1.),glyph*.80),fade);
  }
 }
 vec2 local=q-vec2(756.,841.);
 if(stereoState.w>.5&&length(local)<34.){
  // \u4E09\u89D2\u64AD\u653E\u7B26\u53F7\u4E0B\u8FD8\u539F\u540C\u4E00\u5706\u5F62\u6309\u94AE\u7684\u5E95\u8272\uFF0C\u518D\u7ED8\u5236\u4E24\u6761\u6682\u505C\u7EBF\u3002
  vec3 left=textureGrad(panel,vec2(728./size.x,uv.y),gx,gy).rgb;
  vec3 right=textureGrad(panel,vec2(784./size.x,uv.y),gx,gy).rgb;
  vec3 field=mix(left,right,clamp(.5+local.x/56.,0.,1.));
  float mask=1.-smoothstep(22.,32.,length(local));
  float bars=stereoStroke(vec2(abs(local.x),local.y),vec2(8.,-12.),vec2(8.,12.),4.1,aa);
  pixel=mix(pixel,mix(field,vec3(1.),bars),mask);
 }
 return pixel;
}

`;var f0=`varying vec2 pUv;
varying float alpha;
uniform float envelope,mid;
uniform sampler2D green,snow;
uniform vec3 color,offset;
uniform int bank;
// \u539F\u5C3A\u5BF8\u8FD1\u666F\u53EA\u5728\u653E\u5927\u65F6\u6062\u590D\u53CC\u7EBF\u6027\u8FC7\u6EE4\u4E22\u5931\u7684\u5BF9\u6BD4\uFF0C\u4E0D\u9510\u5316\u679D\u53F6\u7684\u534A\u900F\u660E\u8F6E\u5ED3\u3002
vec4 closeDetail(sampler2D layer,vec4 center){
 vec2 size=vec2(textureSize(layer,0));
 vec2 d=pUv*size;
 float scale=max(length(dFdx(d)),length(dFdy(d)));
 if(scale>=1.28||center.a<.96)return center;
 vec2 t=1./size;
 vec4 v=(textureLod(layer,pUv+vec2(t.x,0.),0.)+textureLod(layer,pUv-vec2(t.x,0.),0.)
        +textureLod(layer,pUv+vec2(0.,t.y),0.)+textureLod(layer,pUv-vec2(0.,t.y),0.))*.25;
 float amount=.425*(1.-smoothstep(.64,1.28,scale))*smoothstep(.963,.998,v.a);
 vec3 limit=.0018+.16*center.rgb;
 center.rgb+=amount*clamp(center.rgb-v.rgb,-limit,limit);
 return center;
}
void main(){
 vec4 a=texture2D(green,pUv), b=texture2D(snow,pUv);
 float sub=alpha*envelope;
 vec3 tint=color, veil=offset;
 if(bank!=0){
  if(mid<1.)a=closeDetail(green,a);
  if(mid>0.)b=closeDetail(snow,b);
  // \u72EC\u7ACB\u590F\u3001\u51AC\u666F\u7684\u900F\u660E\u679D\u5C16\u3002\u6309\u8986\u76D6\u5EA6\u5408\u6210\uFF0C\u5728\u79EF\u96EA\u5207\u6362\u65F6\u8BA9\u9488\u53F6\u81EA\u7136\u6302\u96EA\u3002
  float clear=smoothstep(.062,.899,a.a),cover=smoothstep(.096,.914,b.a);
  if(bank==5){
   // \u6CBF\u659C\u5761\u53EA\u5728\u534A\u900F\u660E\u679D\u68A2\u6D88\u9664\u9ED1\u5E95\u548C\u8FD8\u539F\u96EA\u8272\u3002\u77F3\u5934\u548C\u811A\u4E0B\u7684\u9634\u5F71\u4FDD\u6301\u5B9E\u5FC3\u3002
   float value=max(b.b,b.r);
   float border=smoothstep(.893,.982,b.a)*smoothstep(.18,.53,value);
   float inside=smoothstep(.802,.939,b.a)*smoothstep(.004,.049,value);
   float blend=smoothstep(.852,.917,pUv.y+.379*pUv.x);
   float cut=mix(inside,border,blend);
   float restore=clamp(.574/max(value,.0001),1.,1.84);
   b.rgb*=mix(1.,restore,blend);
   cover=mix(1.,cut,smoothstep(.44,.58,pUv.y));
  }
  if(bank==2){
   // \u4EE5\u84DD\u8272\u901A\u9053\u4F30\u8BA1\u9488\u53F6\u5B54\u9699\u91CC\u7684\u767D\u5E95\uFF0C\u4EC5\u5728\u6797\u68A2\u8FD8\u539F\u679D\u53F6\u672C\u8272\u3002
   float white=clamp(min(min(a.r,a.g),a.b)-.007,0.,1.);
   float core=smoothstep(.894,.974,a.a);
   float matte=smoothstep(.752,.963,a.a)*(1.-smoothstep(.028,.267+core*.197,white));
   vec3 body=max(a.rgb*.053,(a.rgb-white)/max(.56,1.-white));
   vec3 needles=mix(vec3(.018,.025,.005),vec3(.081,.118,.018),smoothstep(.009,.095,a.g-a.b));
   body=mix(body,needles,smoothstep(.008,.101,white)*(.87-core*.36));
   // \u6697\u90E8\u4ECD\u4F1A\u6536\u5230\u8C37\u5730\u53CD\u5C04\u7684\u6F2B\u5C04\u5149\uFF0C\u907F\u514D\u76F8\u90BB\u7684\u58A8\u8272\u9488\u5B54\u3002
   body+=vec3(.0011,.00154,.00102)*(1.-smoothstep(.011,.061,body.g));
   a.rgb=mix(a.rgb,body,smoothstep(.225,.39,pUv.y));
   clear=mix(smoothstep(.1,.865,a.a),matte,smoothstep(.225,.39,pUv.y));
  }
  float total=mix(clear,cover,mid);
  sub*=total;
  vec3 irradiance=mix(a.rgb*clear,b.rgb*cover,mid)/max(.00001,total);
  // \u6D45\u84DD\u5929\u7A7A\u7684\u95F4\u63A5\u5149\u843D\u5728\u9634\u5761\uFF0C\u4FDD\u62A4\u96EA\u5730\u7684\u9AD8\u5149\u7EB9\u7406\u3002
  tint*=mix(vec3(.813,.84,.942),vec3(.779,.797,.84),mid);
  veil*=.51;
  gl_FragColor=vec4(irradiance*tint+veil,sub);
 }else{
  gl_FragColor=vec4(mix(a.rgb,b.rgb,mid)*tint+veil,sub);
 }
}
`;var a1="varying vec2 pUv;attribute float fade;varying float alpha;void main(){alpha=fade;pUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function d0(i,e,[t,n],s,r){for(let a of t.scene){let o=new i.BufferGeometry,l=[];o.setAttribute("position",new i.BufferAttribute(n[a.key+"p"],3)),o.setAttribute("uv",new i.BufferAttribute(n[a.key+"t"],2,!0)),o.setAttribute("fade",new i.BufferAttribute(n[a.key+"a"],1,!0));for(let f=0;f<a.ny-1;f++)for(let u=0;u<a.nx-1;u++){let d=f*a.nx+u;l.push(d,d+1,d+a.nx+1,d,d+a.nx+1,d+a.nx)}o.setIndex(l),o.computeBoundingBox(),o.computeBoundingSphere();let c=new i.ShaderMaterial({uniforms:{...s,bank:{value:+a.key},green:{value:r[a.day]},snow:{value:r[a.ice]}},vertexShader:a1,fragmentShader:f0,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:i.DoubleSide}),h=new i.Mesh(o,c);h.name=a.name,h.renderOrder=1.22+.118*[0,2,1,3,4,5][+a.key],e.add(h)}}function p0(i,e){if(!i)return null;let t=330+Math.floor(e*60+1e-6),n=([a,o])=>t>=a&&t<o,s=new Set,r=n(i.ranges.keys);if(r){for(let a of i.key_intervals)if(t>=a.start&&t<a.end_exclusive)for(let o of a.keys)s.add("Key"+o)}return{visible:r,caps:[...s],cue:n(i.ranges.seat),hit:n(i.hit),slider:n(i.ranges.slider)}}function m0(i,{places:e,viable:t}){let[n,s,r]=i;if(r<1.471&&Math.hypot(n-e.seat[0],s-e.seat[1])<.525)return{loc:[n,s],stool:!0};if(t(n,s))return{loc:[n,s],stool:!1};for(let a=1;a<=87;a++){let o=a*.014;for(let l=0;l<48;l++){let c=Math.PI*l/24,h=n+o*Math.sin(c),f=s-o*Math.cos(c);if(t(h,f))return{loc:[h,f],stool:!1}}}return{loc:s>0?e.deck:e.window,stool:!1}}var o1=Math.log(.46),l1=Math.log(1.39);function g0(){let i=0,e=0,t=0,n=23;function s(r,a){t=Math.max(o1,Math.min(r,l1)),n=a,(t-i)*e<0&&(e*=.18)}return{get value(){return Math.exp(i)},home(r=!1){s(0,20),r&&(i=0,e=0)},wheel(r,a,o){let l=r*(a===1?18:a===2?284:1);s(t+Math.max(-.47,Math.min(.47,l*(o?.0055:.00164))),o?33:23)},pinch(r){s(t+Math.log(Math.max(.05,r)),38)},tap(){s(Math.abs(t)<.07?Math.log(.71):0,21)},step(r,a=!1){if(t===i&&e===0)return!1;let o=i-t,l=a?47:n,c=e+l*o,h=Math.exp(-l*r);return i=t+(o+r*c)*h,e=(e-l*r*c)*h,((i-t)*o<0||Math.abs(t-i)<47e-6&&Math.abs(e)<.001)&&(i=t,e=0),!0}}}var tr={};Zd(tr,{ACESFilmicToneMapping:()=>id,AddEquation:()=>js,AddOperation:()=>Mm,AdditiveAnimationBlendMode:()=>pd,AdditiveBlending:()=>Jf,AgXToneMapping:()=>rd,AlphaFormat:()=>fd,AlwaysCompare:()=>vd,AlwaysDepth:()=>bl,AlwaysStencilFunc:()=>Rm,AmbientLight:()=>Tc,AnimationAction:()=>Fc,AnimationClip:()=>Js,AnimationLoader:()=>cf,AnimationMixer:()=>Mf,AnimationObjectGroup:()=>yf,AnimationUtils:()=>lf,ArcCurve:()=>ql,ArrayCamera:()=>Lc,ArrowHelper:()=>Hf,AttachedBindMode:()=>ku,Audio:()=>Nc,AudioAnalyser:()=>_f,AudioContext:()=>uo,AudioListener:()=>vf,AudioLoader:()=>mf,AxesHelper:()=>Wf,BackSide:()=>Sn,BasicDepthPacking:()=>Tm,BasicShadowMap:()=>Nv,BatchedMesh:()=>Bl,BezierInterpolant:()=>yc,Bone:()=>ka,BooleanKeyframeTrack:()=>Xi,Box2:()=>Oc,Box3:()=>Kt,Box3Helper:()=>Gf,BoxGeometry:()=>Xs,BoxHelper:()=>kf,BufferAttribute:()=>yt,BufferGeometry:()=>je,BufferGeometryLoader:()=>Pc,ByteType:()=>ld,Cache:()=>wi,Camera:()=>Br,CameraHelper:()=>zf,CanvasTexture:()=>rf,CapsuleGeometry:()=>Vl,CatmullRomCurve3:()=>Yl,CineonToneMapping:()=>nd,CircleGeometry:()=>Hl,ClampToEdgeWrapping:()=>Cn,Clock:()=>Ef,Color:()=>Ie,ColorKeyframeTrack:()=>ro,ColorManagement:()=>lt,Compatibility:()=>Sx,CompressedArrayTexture:()=>nf,CompressedCubeTexture:()=>sf,CompressedTexture:()=>Lr,CompressedTextureLoader:()=>hf,ConeGeometry:()=>qa,ConstantAlphaFactor:()=>xm,ConstantColorFactor:()=>gm,Controls:()=>qf,CubeCamera:()=>zr,CubeDepthTexture:()=>Ha,CubeReflectionMapping:()=>Yi,CubeRefractionMapping:()=>Qs,CubeTexture:()=>Ws,CubeTextureLoader:()=>uf,CubicBezierCurve:()=>Ya,CubicBezierCurve3:()=>Zl,CubicInterpolant:()=>xc,CullFaceBack:()=>Zf,CullFaceFront:()=>em,CullFaceFrontBack:()=>Dv,CullFaceNone:()=>Qp,Curve:()=>kn,CurvePath:()=>Kl,CustomBlending:()=>nm,CustomToneMapping:()=>sd,CylinderGeometry:()=>Xa,Cylindrical:()=>Cf,Data3DTexture:()=>Rr,DataArrayTexture:()=>Er,DataTexture:()=>hn,DataTextureLoader:()=>ff,DataUtils:()=>Xu,DecrementStencilOp:()=>Qv,DecrementWrapStencilOp:()=>tx,DefaultLoadingManager:()=>km,DepthFormat:()=>Gi,DepthStencilFormat:()=>Zi,DepthTexture:()=>Wi,DetachedBindMode:()=>Sm,DirectionalLight:()=>Ac,DirectionalLightHelper:()=>Bf,DiscreteInterpolant:()=>_c,DodecahedronGeometry:()=>Wl,DoubleSide:()=>Ln,DstAlphaFactor:()=>um,DstColorFactor:()=>dm,DynamicCopyUsage:()=>gx,DynamicDrawUsage:()=>hx,DynamicReadUsage:()=>dx,EdgesGeometry:()=>Xl,EllipseCurve:()=>Dr,EqualCompare:()=>Pm,EqualDepth:()=>Al,EqualStencilFunc:()=>rx,EquirectangularReflectionMapping:()=>go,EquirectangularRefractionMapping:()=>vo,Euler:()=>ii,EventDispatcher:()=>zn,ExternalTexture:()=>Wa,ExtrudeGeometry:()=>ec,FileLoader:()=>si,Float16BufferAttribute:()=>$u,Float32BufferAttribute:()=>De,FloatType:()=>rn,Fog:()=>Ll,FogExp2:()=>Pl,FramebufferTexture:()=>tf,FrontSide:()=>ys,Frustum:()=>Hi,FrustumArray:()=>Ga,GLBufferAttribute:()=>Tf,GLSL1:()=>xx,GLSL3:()=>xd,GreaterCompare:()=>Lm,GreaterDepth:()=>El,GreaterEqualCompare:()=>gd,GreaterEqualDepth:()=>Tl,GreaterEqualStencilFunc:()=>cx,GreaterStencilFunc:()=>ox,GridHelper:()=>Ff,Group:()=>In,HTMLTexture:()=>af,HalfFloatType:()=>Gn,HemisphereLight:()=>Sc,HemisphereLightHelper:()=>Uf,IcosahedronGeometry:()=>tc,ImageBitmapLoader:()=>pf,ImageLoader:()=>Ks,ImageUtils:()=>Il,IncrementStencilOp:()=>jv,IncrementWrapStencilOp:()=>ex,InstancedBufferAttribute:()=>ms,InstancedBufferGeometry:()=>Ic,InstancedInterleavedBuffer:()=>Af,InstancedMesh:()=>Ol,Int16BufferAttribute:()=>Ju,Int32BufferAttribute:()=>Ku,Int8BufferAttribute:()=>qu,IntType:()=>zc,InterleavedBuffer:()=>Pr,InterleavedBufferAttribute:()=>Hs,Interpolant:()=>xs,InterpolateBezier:()=>Gu,InterpolateDiscrete:()=>Ia,InterpolateLinear:()=>Cl,InterpolateSmooth:()=>vl,InterpolationSamplingMode:()=>Mx,InterpolationSamplingType:()=>yx,InvertStencilOp:()=>nx,KeepStencilOp:()=>xl,KeyframeTrack:()=>Pn,LOD:()=>Nl,LatheGeometry:()=>nc,Layers:()=>Cr,LessCompare:()=>Im,LessDepth:()=>wl,LessEqualCompare:()=>md,LessEqualDepth:()=>Ar,LessEqualStencilFunc:()=>ax,LessStencilFunc:()=>sx,Light:()=>Ti,LightProbe:()=>Rc,LightShadow:()=>Or,Line:()=>Ai,Line3:()=>Pf,LineBasicMaterial:()=>on,LineCurve:()=>Za,LineCurve3:()=>Jl,LineDashedMaterial:()=>vc,LineLoop:()=>zl,LineSegments:()=>Jn,LinearFilter:()=>At,LinearInterpolant:()=>so,LinearMipMapLinearFilter:()=>zv,LinearMipMapNearestFilter:()=>Bv,LinearMipmapLinearFilter:()=>ri,LinearMipmapNearestFilter:()=>xo,LinearSRGBColorSpace:()=>La,LinearToneMapping:()=>ed,LinearTransfer:()=>Da,Loader:()=>dn,LoaderUtils:()=>ho,LoadingManager:()=>oo,LoopOnce:()=>bm,LoopPingPong:()=>Am,LoopRepeat:()=>wm,MOUSE:()=>Pv,Material:()=>Jt,MaterialBlending:()=>Uv,MaterialLoader:()=>Cc,MathUtils:()=>Ix,Matrix2:()=>If,Matrix3:()=>$e,Matrix4:()=>Ke,MaxEquation:()=>am,Mesh:()=>Rt,MeshBasicMaterial:()=>Vi,MeshDepthMaterial:()=>no,MeshDistanceMaterial:()=>io,MeshLambertMaterial:()=>mc,MeshMatcapMaterial:()=>gc,MeshNormalMaterial:()=>pc,MeshPhongMaterial:()=>fc,MeshPhysicalMaterial:()=>uc,MeshStandardMaterial:()=>to,MeshToonMaterial:()=>dc,MinEquation:()=>rm,MirroredRepeatWrapping:()=>Ca,MixOperation:()=>ym,MultiplyBlending:()=>$f,MultiplyOperation:()=>mo,NearestFilter:()=>It,NearestMipMapLinearFilter:()=>Ov,NearestMipMapNearestFilter:()=>Fv,NearestMipmapLinearFilter:()=>Vr,NearestMipmapNearestFilter:()=>od,NeutralToneMapping:()=>ad,NeverCompare:()=>Cm,NeverDepth:()=>Sl,NeverStencilFunc:()=>ix,NoBlending:()=>$s,NoColorSpace:()=>ai,NoNormalPacking:()=>Yv,NoToneMapping:()=>Ei,NormalAnimationBlendMode:()=>yh,NormalBlending:()=>Gr,NormalGAPacking:()=>Jv,NormalRGPacking:()=>Zv,NotEqualCompare:()=>Dm,NotEqualDepth:()=>Rl,NotEqualStencilFunc:()=>lx,NumberKeyframeTrack:()=>Ur,Object3D:()=>gt,ObjectLoader:()=>df,ObjectSpaceNormalMap:()=>Em,OctahedronGeometry:()=>Qa,OneFactor:()=>lm,OneMinusConstantAlphaFactor:()=>_m,OneMinusConstantColorFactor:()=>vm,OneMinusDstAlphaFactor:()=>fm,OneMinusDstColorFactor:()=>pm,OneMinusSrcAlphaFactor:()=>Qf,OneMinusSrcColorFactor:()=>hm,OrthographicCamera:()=>_s,PCFShadowMap:()=>po,PCFSoftShadowMap:()=>tm,PMREMGenerator:()=>wh,Path:()=>qs,PerspectiveCamera:()=>Ht,Plane:()=>ti,PlaneGeometry:()=>vs,PlaneHelper:()=>Vf,PointLight:()=>wc,PointLightHelper:()=>Nf,Points:()=>kl,PointsMaterial:()=>Va,PolarGridHelper:()=>Of,PolyhedronGeometry:()=>gs,PositionalAudio:()=>xf,PropertyBinding:()=>bt,PropertyMixer:()=>Uc,QuadraticBezierCurve:()=>Ja,QuadraticBezierCurve3:()=>Ka,Quaternion:()=>sn,QuaternionKeyframeTrack:()=>Fr,QuaternionLinearInterpolant:()=>Mc,R11_EAC_Format:()=>$c,RED_GREEN_RGTC2_Format:()=>Ao,RED_RGTC1_Format:()=>vh,REVISION:()=>jp,RG11_EAC_Format:()=>wo,RGBADepthPacking:()=>Wv,RGBAFormat:()=>un,RGBAIntegerFormat:()=>Hc,RGBA_ASTC_10x10_Format:()=>uh,RGBA_ASTC_10x5_Format:()=>lh,RGBA_ASTC_10x6_Format:()=>ch,RGBA_ASTC_10x8_Format:()=>hh,RGBA_ASTC_12x10_Format:()=>fh,RGBA_ASTC_12x12_Format:()=>dh,RGBA_ASTC_4x4_Format:()=>eh,RGBA_ASTC_5x4_Format:()=>th,RGBA_ASTC_5x5_Format:()=>nh,RGBA_ASTC_6x5_Format:()=>ih,RGBA_ASTC_6x6_Format:()=>sh,RGBA_ASTC_8x5_Format:()=>rh,RGBA_ASTC_8x6_Format:()=>ah,RGBA_ASTC_8x8_Format:()=>oh,RGBA_BPTC_Format:()=>ph,RGBA_ETC2_EAC_Format:()=>Kc,RGBA_PVRTC_2BPPV1_Format:()=>Yc,RGBA_PVRTC_4BPPV1_Format:()=>qc,RGBA_S3TC_DXT1_Format:()=>Mo,RGBA_S3TC_DXT3_Format:()=>So,RGBA_S3TC_DXT5_Format:()=>bo,RGBDepthPacking:()=>Xv,RGBFormat:()=>dd,RGBIntegerFormat:()=>kv,RGB_BPTC_SIGNED_Format:()=>mh,RGB_BPTC_UNSIGNED_Format:()=>gh,RGB_ETC1_Format:()=>Zc,RGB_ETC2_Format:()=>Jc,RGB_PVRTC_2BPPV1_Format:()=>Xc,RGB_PVRTC_4BPPV1_Format:()=>Wc,RGB_S3TC_DXT1_Format:()=>yo,RGDepthPacking:()=>qv,RGFormat:()=>Ms,RGIntegerFormat:()=>Vc,RawShaderMaterial:()=>eo,Ray:()=>ps,Raycaster:()=>fo,RectAreaLight:()=>Ec,RedFormat:()=>Wr,RedIntegerFormat:()=>_o,ReinhardToneMapping:()=>td,RenderObjectRefreshType:()=>bx,RenderTarget:()=>Fa,RenderTarget3D:()=>Sf,RepeatWrapping:()=>zs,ReplaceStencilOp:()=>$v,ReverseSubtractEquation:()=>sm,RingGeometry:()=>ic,SIGNED_R11_EAC_Format:()=>jc,SIGNED_RED_GREEN_RGTC2_Format:()=>_h,SIGNED_RED_RGTC1_Format:()=>xh,SIGNED_RG11_EAC_Format:()=>Qc,SRGBColorSpace:()=>nn,SRGBTransfer:()=>_t,Scene:()=>Vs,ShaderChunk:()=>it,ShaderLib:()=>Ri,ShaderMaterial:()=>fn,ShadowMaterial:()=>hc,Shape:()=>Ys,ShapeGeometry:()=>sc,ShapePath:()=>Xf,ShapeUtils:()=>ni,ShortType:()=>cd,Skeleton:()=>Fl,SkeletonHelper:()=>Df,SkinnedMesh:()=>Ul,Source:()=>Vu,Sphere:()=>Zt,SphereGeometry:()=>Zs,Spherical:()=>Rf,SphericalHarmonics3:()=>co,SplineCurve:()=>$a,SpotLight:()=>bc,SpotLightHelper:()=>Lf,Sprite:()=>Dl,SpriteMaterial:()=>za,SrcAlphaFactor:()=>jf,SrcAlphaSaturateFactor:()=>mm,SrcColorFactor:()=>cm,StaticCopyUsage:()=>mx,StaticDrawUsage:()=>Mh,StaticReadUsage:()=>fx,StereoCamera:()=>gf,StreamCopyUsage:()=>vx,StreamDrawUsage:()=>ux,StreamReadUsage:()=>px,StringKeyframeTrack:()=>qi,SubtractEquation:()=>im,SubtractiveBlending:()=>Kf,TOUCH:()=>Lv,TangentSpaceNormalMap:()=>Ji,TetrahedronGeometry:()=>rc,Texture:()=>Dt,TextureLoader:()=>lo,TextureSource:()=>Zn,TextureUtils:()=>Yf,Timer:()=>Dc,TimestampQuery:()=>_x,TorusGeometry:()=>ac,TorusKnotGeometry:()=>oc,Triangle:()=>bi,TriangleFanDrawMode:()=>Hv,TriangleStripDrawMode:()=>Vv,TrianglesDrawMode:()=>Gv,TubeGeometry:()=>lc,UVMapping:()=>Bc,Uint16BufferAttribute:()=>Oa,Uint32BufferAttribute:()=>Ba,Uint8BufferAttribute:()=>Yu,Uint8ClampedBufferAttribute:()=>Zu,Uniform:()=>bf,UniformsGroup:()=>wf,UniformsLib:()=>Re,UniformsUtils:()=>zm,UnsignedByteType:()=>pn,UnsignedInt101111Type:()=>ud,UnsignedInt248Type:()=>er,UnsignedInt5999Type:()=>hd,UnsignedIntType:()=>Kn,UnsignedShort4444Type:()=>kc,UnsignedShort5551Type:()=>Gc,UnsignedShortType:()=>Hr,VSMShadowMap:()=>kr,Vector2:()=>ae,Vector3:()=>L,Vector4:()=>ft,VectorKeyframeTrack:()=>ao,VideoFrameTexture:()=>ef,VideoTexture:()=>Gl,WebGL3DRenderTarget:()=>Wu,WebGLArrayRenderTarget:()=>Hu,WebGLCoordinateSystem:()=>Bn,WebGLCubeRenderTarget:()=>Eo,WebGLRenderTarget:()=>an,WebGLRenderer:()=>Ah,WebGLUtils:()=>x_,WebGPUCoordinateSystem:()=>ks,WebXRController:()=>Ir,WireframeGeometry:()=>cc,WrapAroundEnding:()=>Pa,ZeroCurvatureEnding:()=>Os,ZeroFactor:()=>om,ZeroSlopeEnding:()=>Bs,ZeroStencilOp:()=>Kv,createCanvasElement:()=>Nm,error:()=>ke,getConsoleFunction:()=>Tx,log:()=>Ua,setConsoleFunction:()=>Ax,warn:()=>Ae,warnOnce:()=>ki});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var jp="187",Pv={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Lv={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qp=0,Zf=1,em=2,Dv=3,Nv=0,po=1,tm=2,kr=3,ys=0,Sn=1,Ln=2,$s=0,Gr=1,Jf=2,Kf=3,$f=4,nm=5,Uv=6,js=100,im=101,sm=102,rm=103,am=104,om=200,lm=201,cm=202,hm=203,jf=204,Qf=205,um=206,fm=207,dm=208,pm=209,mm=210,gm=211,vm=212,xm=213,_m=214,Sl=0,bl=1,wl=2,Ar=3,Al=4,Tl=5,El=6,Rl=7,mo=0,ym=1,Mm=2,Ei=0,ed=1,td=2,nd=3,id=4,sd=5,rd=6,ad=7,ku="attached",Sm="detached",Bc=300,Yi=301,Qs=302,go=303,vo=304,zs=1e3,Cn=1001,Ca=1002,It=1003,od=1004,Fv=1004,Vr=1005,Ov=1005,At=1006,xo=1007,Bv=1007,ri=1008,zv=1008,pn=1009,ld=1010,cd=1011,Hr=1012,zc=1013,Kn=1014,rn=1015,Gn=1016,kc=1017,Gc=1018,er=1020,hd=35902,ud=35899,fd=1021,dd=1022,un=1023,Gi=1026,Zi=1027,Wr=1028,_o=1029,Ms=1030,Vc=1031,kv=1032,Hc=1033,yo=33776,Mo=33777,So=33778,bo=33779,Wc=35840,Xc=35841,qc=35842,Yc=35843,Zc=36196,Jc=37492,Kc=37496,$c=37488,jc=37489,wo=37490,Qc=37491,eh=37808,th=37809,nh=37810,ih=37811,sh=37812,rh=37813,ah=37814,oh=37815,lh=37816,ch=37817,hh=37818,uh=37819,fh=37820,dh=37821,ph=36492,mh=36494,gh=36495,vh=36283,xh=36284,Ao=36285,_h=36286,bm=2200,wm=2201,Am=2202,Ia=2300,Cl=2301,vl=2302,Gu=2303,Os=2400,Bs=2401,Pa=2402,yh=2500,pd=2501,Gv=0,Vv=1,Hv=2,Tm=3200,Wv=3201,Xv=3202,qv=3203,Ji=0,Em=1,ai="",nn="srgb",La="srgb-linear",Da="linear",_t="srgb",Yv="",Zv="rg",Jv="ga",Kv=0,xl=7680,$v=7681,jv=7682,Qv=7683,ex=34055,tx=34056,nx=5386,ix=512,sx=513,rx=514,ax=515,ox=516,lx=517,cx=518,Rm=519,Cm=512,Im=513,Pm=514,md=515,Lm=516,Dm=517,gd=518,vd=519,Mh=35044,hx=35048,ux=35040,fx=35045,dx=35049,px=35041,mx=35046,gx=35050,vx=35042,xx="100",xd="300 es",Bn=2e3,ks=2001,_x={COMPUTE:"compute",RENDER:"render"},yx={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Mx={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Sx={TEXTURE_COMPARE:"depthTextureCompare"},bx={NONE:0,SHARED:1,FULL:2};function c1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var h1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Ta(i,e){return new h1[i](e)}function wx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nm(){let i=Na("canvas");return i.style.display="block",i}var v0={},Gs=null;function Ax(i){Gs=i}function Tx(){return Gs}function Ua(...i){let e="THREE."+i.shift();Gs?Gs("log",e,...i):console.log(e,...i)}function Ex(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ae(...i){i=Ex(i);let e="THREE."+i.shift();if(Gs)Gs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=Ex(i);let e="THREE."+i.shift();if(Gs)Gs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ki(...i){let e=i.join(" ");e in v0||(v0[e]=!0,Ae(...i))}function Rx(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Cx={[Sl]:Sl,[wl]:El,[Al]:Al,[Ar]:Tl,[bl]:bl,[El]:wl,[Rl]:Rl,[Tl]:Ar},zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],x0=1234567,wr=Math.PI/180,Tr=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function Um(i,e){return(i%e+e)%e}function u1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function f1(i,e,t){return i!==e?(t-i)/(e-i):0}function _l(i,e,t){return(1-t)*i+t*e}function d1(i,e,t,n){return _l(i,e,1-Math.exp(-t*n))}function p1(i,e=1){return e-Math.abs(Um(i,e*2)-e)}function m1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function g1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function v1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function x1(i,e){return i+Math.random()*(e-i)}function _1(i){return i*(.5-Math.random())}function y1(i){i!==void 0&&(x0=i);let e=x0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function M1(i){return i*wr}function S1(i){return i*Tr}function b1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function w1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function A1(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _d(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function br(i,e){if(e.constructor===Float32Array)return i;let t=_d(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Mn(i,e){if(e.constructor===Float32Array)return i;let t=_d(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ix={DEG2RAD:wr,RAD2DEG:Tr,generateUUID:oi,clamp:Ye,euclideanModulo:Um,mapLinear:u1,inverseLerp:f1,lerp:_l,damp:d1,pingpong:p1,smoothstep:m1,smootherstep:g1,randInt:v1,randFloat:x1,randFloatSpread:_1,seededRandom:y1,degToRad:M1,radToDeg:S1,isPowerOfTwo:b1,ceilPowerOfTwo:w1,floorPowerOfTwo:Fm,setQuaternionFromProperEuler:A1,normalize:Mn,denormalize:br},ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*v;m<0&&(u=-u,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);g=Math.sin(g*x)/S,o=Math.sin(o*x)/S,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+v*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ip.copy(this).projectOnVector(e),this.sub(ip)}reflect(e){return this.sub(ip.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ip=new L,_0=new sn,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],x=s[1],S=s[4],y=s[7],T=s[2],A=s[5],_=s[8];return r[0]=a*v+o*x+l*T,r[3]=a*m+o*S+l*A,r[6]=a*g+o*y+l*_,r[1]=c*v+h*x+f*T,r[4]=c*m+h*S+f*A,r[7]=c*g+h*y+f*_,r[2]=u*v+d*x+p*T,r[5]=u*m+d*S+p*A,r[8]=u*g+d*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sp.makeScale(e,t)),this}rotate(e){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sp.makeRotation(-e)),this}translate(e,t){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sp=new $e,y0=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),M0=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T1(){let i={enabled:!0,workingColorSpace:La,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Ra(s.r),s.g=Ra(s.g),s.b=Ra(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[La]:{primaries:e,whitePoint:n,transfer:Da,toXYZ:y0,fromXYZ:M0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:y0,fromXYZ:M0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var lt=T1();function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ra(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var aa,Il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{aa===void 0&&(aa=Na("canvas")),aa.width=e.width,aa.height=e.height;let s=aa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=aa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ds(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ds(t[n]/255)*255):t[n]=ds(t[n]);return{data:t,width:e.width,height:e.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},E1=0,Zn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rp(s[a].image)):r.push(rp(s[a]))}else r=rp(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function rp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var Vu=class extends Zn{constructor(e=null){ki('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},R1=0,ap=new L,Dt=class i extends zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=At,a=ri,o=un,l=pn,c=i.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=oi(),this.name="",this.source=new Zn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ap).x}get height(){return this.source.getSize(ap).y}get depth(){return this.source.getSize(ap).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ae(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ae(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zs:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zs:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Bc;Dt.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,T=(g+1)/2,A=(h+u)/4,_=(f+v)/4,M=(p+m)/4;return S>y&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=_/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=M/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fa=class extends zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zn(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Er=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Hu=class extends an{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Er(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Rr=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Wu=class extends an{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Rr(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Ke=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,v,m)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/oa.setFromMatrixColumn(e,0).length(),r=1/oa.setFromMatrixColumn(e,1).length(),a=1/oa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,v=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;t[0]=u+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;t[0]=u-v*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,v=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C1,e,I1)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ps.crossVectors(n,qn),Ps.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ps.crossVectors(n,qn)),Ps.normalize(),$h.crossVectors(qn,Ps),s[0]=Ps.x,s[4]=$h.x,s[8]=qn.x,s[1]=Ps.y,s[5]=$h.y,s[9]=qn.y,s[2]=Ps.z,s[6]=$h.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],S=n[7],y=n[11],T=n[15],A=s[0],_=s[4],M=s[8],R=s[12],E=s[1],I=s[5],D=s[9],U=s[13],P=s[2],z=s[6],G=s[10],k=s[14],re=s[3],V=s[7],Y=s[11],te=s[15];return r[0]=a*A+o*E+l*P+c*re,r[4]=a*_+o*I+l*z+c*V,r[8]=a*M+o*D+l*G+c*Y,r[12]=a*R+o*U+l*k+c*te,r[1]=h*A+f*E+u*P+d*re,r[5]=h*_+f*I+u*z+d*V,r[9]=h*M+f*D+u*G+d*Y,r[13]=h*R+f*U+u*k+d*te,r[2]=p*A+v*E+m*P+g*re,r[6]=p*_+v*I+m*z+g*V,r[10]=p*M+v*D+m*G+g*Y,r[14]=p*R+v*U+m*k+g*te,r[3]=x*A+S*E+y*P+T*re,r[7]=x*_+S*I+y*z+T*V,r[11]=x*M+S*D+y*G+T*Y,r[15]=x*R+S*U+y*k+T*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],x=l*d-c*u,S=o*d-c*f,y=o*u-l*f,T=a*d-c*h,A=a*u-l*h,_=a*f-o*h;return t*(v*x-m*S+g*y)-n*(p*x-m*T+g*A)+s*(p*S-v*T+g*_)-r*(p*y-v*A+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],x=t*o-n*a,S=t*l-s*a,y=t*c-r*a,T=n*l-s*o,A=n*c-r*o,_=s*c-r*l,M=h*v-f*p,R=h*m-u*p,E=h*g-d*p,I=f*m-u*v,D=f*g-d*v,U=u*g-d*m,P=x*U-S*D+y*I+T*E-A*R+_*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return e[0]=(o*U-l*D+c*I)*z,e[1]=(s*D-n*U-r*I)*z,e[2]=(v*_-m*A+g*T)*z,e[3]=(u*A-f*_-d*T)*z,e[4]=(l*E-a*U-c*R)*z,e[5]=(t*U-s*E+r*R)*z,e[6]=(m*y-p*_-g*S)*z,e[7]=(h*_-u*y+d*S)*z,e[8]=(a*D-o*E+c*M)*z,e[9]=(n*E-t*D-r*M)*z,e[10]=(p*A-v*y+g*x)*z,e[11]=(f*y-h*A-d*x)*z,e[12]=(o*R-a*I-l*M)*z,e[13]=(t*I-n*R+s*M)*z,e[14]=(v*S-p*T-m*x)*z,e[15]=(h*T-f*S+u*x)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,v=a*h,m=a*f,g=o*f,x=l*c,S=l*h,y=l*f,T=n.x,A=n.y,_=n.z;return s[0]=(1-(v+g))*T,s[1]=(d+y)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(u+g))*A,s[6]=(m+x)*A,s[7]=0,s[8]=(p+S)*_,s[9]=(m-x)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=oa.set(s[0],s[1],s[2]).length(),o=oa.set(s[4],s[5],s[6]).length(),l=oa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_i.copy(this);let c=1/a,h=1/o,f=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=f,_i.elements[9]*=f,_i.elements[10]*=f,t.setFromRotationMatrix(_i),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Bn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ks)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Bn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ks)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},oa=new L,_i=new Ke,C1=new L(0,0,0),I1=new L(1,1,1),Ps=new L,$h=new L,qn=new L,S0=new Ke,b0=new sn,ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return S0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(S0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return b0.setFromEuler(this),this.setFromQuaternion(b0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},P1=0,w0=new L,la=new sn,as=new Ke,jh=new L,sl=new L,L1=new L,D1=new sn,A0=new L(1,0,0),T0=new L(0,1,0),E0=new L(0,0,1),R0={type:"added"},N1={type:"removed"},ca={type:"childadded",child:null},op={type:"childremoved",child:null},gt=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new ii,n=new sn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new $e}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(A0,e)}rotateY(e){return this.rotateOnAxis(T0,e)}rotateZ(e){return this.rotateOnAxis(E0,e)}translateOnAxis(e,t){return w0.copy(e).applyQuaternion(this.quaternion),this.position.add(w0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(A0,e)}translateY(e){return this.translateOnAxis(T0,e)}translateZ(e){return this.translateOnAxis(E0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jh.copy(e):jh.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(sl,jh,this.up):as.lookAt(jh,sl,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),la.setFromRotationMatrix(as),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(R0),ca.child=e,this.dispatchEvent(ca),ca.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N1),op.child=e,this.dispatchEvent(op),op.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(R0),ca.child=e,this.dispatchEvent(ca),ca.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,e,L1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,D1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gt.DEFAULT_UP=new L(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},U1={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Px={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Qh={h:0,s:0,l:0};function lp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Um(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=lp(a,r,e+1/3),this.g=lp(a,r,e),this.b=lp(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Px[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ae("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return lt.workingToColorSpace(_n.copy(this),e),Math.round(Ye(_n.r*255,0,255))*65536+Math.round(Ye(_n.g*255,0,255))*256+Math.round(Ye(_n.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=nn){lt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ls),this.setHSL(Ls.h+e,Ls.s+t,Ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ls),e.getHSL(Qh);let n=_l(Ls.h,Qh.h,t),s=_l(Ls.s,Qh.s,t),r=_l(Ls.l,Qh.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Ie;Ie.NAMES=Px;var Pl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ll=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vs=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new L,os=new L,cp=new L,ls=new L,ha=new L,ua=new L,C0=new L,hp=new L,up=new L,fp=new L,dp=new ft,pp=new ft,mp=new ft,bi=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),os.subVectors(n,t),cp.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(os),l=yi.dot(cp),c=os.dot(os),h=os.dot(cp),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(a,ls.y),l.addScaledVector(o,ls.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return dp.setScalar(0),pp.setScalar(0),mp.setScalar(0),dp.fromBufferAttribute(e,t),pp.fromBufferAttribute(e,n),mp.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(dp,r.x),a.addScaledVector(pp,r.y),a.addScaledVector(mp,r.z),a}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),os.subVectors(e,t),yi.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),yi.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ha.subVectors(s,n),ua.subVectors(r,n),hp.subVectors(e,n);let l=ha.dot(hp),c=ua.dot(hp);if(l<=0&&c<=0)return t.copy(n);up.subVectors(e,s);let h=ha.dot(up),f=ua.dot(up);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ha,a);fp.subVectors(e,r);let d=ha.dot(fp),p=ua.dot(fp);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ua,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return C0.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(C0,o);let g=1/(m+v+u);return a=v*g,o=u*g,t.copy(n).addScaledVector(ha,a).addScaledVector(ua,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eu.copy(n.boundingBox)),eu.applyMatrix4(e.matrixWorld),this.union(eu)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rl),tu.subVectors(this.max,rl),fa.subVectors(e.a,rl),da.subVectors(e.b,rl),pa.subVectors(e.c,rl),Ds.subVectors(da,fa),Ns.subVectors(pa,da),fr.subVectors(fa,pa);let t=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-fr.z,fr.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,fr.z,0,-fr.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-fr.y,fr.x,0];return!gp(t,fa,da,pa,tu)||(t=[1,0,0,0,1,0,0,0,1],!gp(t,fa,da,pa,tu))?!1:(nu.crossVectors(Ds,Ns),t=[nu.x,nu.y,nu.z],gp(t,fa,da,pa,tu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new L,new L,new L,new L,new L,new L,new L,new L],Mi=new L,eu=new Kt,fa=new L,da=new L,pa=new L,Ds=new L,Ns=new L,fr=new L,rl=new L,tu=new L,nu=new L,dr=new L;function gp(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){dr.fromArray(i,r);let o=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=e.dot(dr),c=t.dot(dr),h=n.dot(dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fs=F1();function F1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function On(i){Math.abs(i)>65504&&Ae("DataUtils.toHalfFloat(): Value out of range."),i=Ye(i,-65504,65504),fs.floatView[0]=i;let e=fs.uint32View[0],t=e>>23&511;return fs.baseTable[t]+((e&8388607)>>fs.shiftTable[t])}function ml(i){let e=i>>10;return fs.uint32View[0]=fs.mantissaTable[fs.offsetTable[e]+(i&1023)]+fs.exponentTable[e],fs.floatView[0]}var Xu=class{static toHalfFloat(e){return On(e)}static fromHalfFloat(e){return ml(e)}},Yt=new L,iu=new ae,O1=0,yt=class extends zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?_d(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)iu.fromBufferAttribute(this,t),iu.applyMatrix3(e),this.setXY(t,iu.x,iu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):br(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mn(e,this.array)}},qu=class extends yt{constructor(e,t,n){super(new Int8Array(e),t,n)}},Yu=class extends yt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Zu=class extends yt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Ju=class extends yt{constructor(e,t,n){super(new Int16Array(e),t,n)}},Oa=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ku=class extends yt{constructor(e,t,n){super(new Int32Array(e),t,n)}},Ba=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},$u=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=ml(this.array[e*this.itemSize]);return this.normalized&&(t=br(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize]=On(t),this}getY(e){let t=ml(this.array[e*this.itemSize+1]);return this.normalized&&(t=br(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+1]=On(t),this}getZ(e){let t=ml(this.array[e*this.itemSize+2]);return this.normalized&&(t=br(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+2]=On(t),this}getW(e){let t=ml(this.array[e*this.itemSize+3]);return this.normalized&&(t=br(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+3]=On(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array)),this.array[e+0]=On(t),this.array[e+1]=On(n),this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.array[e+0]=On(t),this.array[e+1]=On(n),this.array[e+2]=On(s),this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[e+0]=On(t),this.array[e+1]=On(n),this.array[e+2]=On(s),this.array[e+3]=On(r),this}},De=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},B1=new Kt,al=new L,vp=new L,Zt=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):B1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;al.subVectors(e,this.center);let t=al.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(al,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(al.copy(e.center).add(vp)),this.expandByPoint(al.copy(e.center).sub(vp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},z1=0,ei=new Ke,xp=new gt,ma=new L,Yn=new Kt,ol=new Kt,tn=new L,je=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(c1(e)?Ba:Oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return xp.lookAt(e),xp.updateMatrix(),this.applyMatrix4(xp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ol.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Yn.min,ol.min),Yn.expandByPoint(tn),tn.addVectors(Yn.max,ol.max),Yn.expandByPoint(tn)):(Yn.expandByPoint(ol.min),Yn.expandByPoint(ol.max))}Yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(ma.fromBufferAttribute(e,c),tn.add(ma)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new L,l[R]=new L;let h=new L,f=new L,u=new L,d=new ae,p=new ae,v=new ae,m=new L,g=new L;function x(R,E,I){c[R]=c[E]=c[I]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),v.fromBufferAttribute(r,I),f.sub(h),u.sub(h),p.sub(d),v.sub(d);let D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(D),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(D),o[R].add(m),o[E].add(m),o[I].add(m),l[R].add(g),l[E].add(g),l[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,E=S.length;R<E;++R){let I=S[R],D=I.start,U=I.count;for(let P=D,z=D+U;P<z;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new L,T=new L,A=new L,_=new L;function M(R){A.fromBufferAttribute(s,R),_.copy(A);let E=o[R];y.copy(E),y.sub(A.multiplyScalar(A.dot(E))).normalize(),T.crossVectors(_,E);let D=T.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,D)}for(let R=0,E=n.count;R<E;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new yt(u,h,f)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=I0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=I0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function I0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Rn=new L,Hs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?_d(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):br(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mn(e,this.data.array)}},_p=new L,k1=new L,G1=new $e,ti=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_p.subVectors(n,t).cross(k1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_p),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||G1.getNormalMatrix(e),s=this.coplanarPoint(_p).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},V1=0,Jt=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Gr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jf,this.blendDst=Qf,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ae(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},za=class extends Jt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ga,ll=new L,va=new L,xa=new L,_a=new ae,cl=new ae,Lx=new Ke,su=new L,hl=new L,ru=new L,P0=new ae,yp=new ae,L0=new ae,Dl=class extends gt{constructor(e=new za){if(super(),this.isSprite=!0,this.type="Sprite",ga===void 0){ga=new je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pr(t,5);ga.setIndex([0,1,2,0,2,3]),ga.setAttribute("position",new Hs(n,3,0,!1)),ga.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=ga,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),va.setFromMatrixScale(this.matrixWorld),Lx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&va.multiplyScalar(-xa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;au(su.set(-.5,-.5,0),xa,a,va,s,r),au(hl.set(.5,-.5,0),xa,a,va,s,r),au(ru.set(.5,.5,0),xa,a,va,s,r),P0.set(0,0),yp.set(1,0),L0.set(1,1);let o=e.ray.intersectTriangle(su,hl,ru,!1,ll);if(o===null&&(au(hl.set(-.5,.5,0),xa,a,va,s,r),yp.set(0,1),o=e.ray.intersectTriangle(su,ru,hl,!1,ll),o===null))return;let l=e.ray.origin.distanceTo(ll);l<e.near||l>e.far||t.push({distance:l,point:ll.clone(),uv:bi.getInterpolation(ll,su,hl,ru,P0,yp,L0,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function au(i,e,t,n,s,r){_a.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(cl.x=r*_a.x-s*_a.y,cl.y=s*_a.x+r*_a.y):cl.copy(_a),i.copy(e),i.x+=cl.x,i.y+=cl.y,i.applyMatrix4(Lx)}var ou=new L,D0=new L,Nl=class extends gt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){ou.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(ou);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){ou.setFromMatrixPosition(e.matrixWorld),D0.setFromMatrixPosition(this.matrixWorld);let n=ou.distanceTo(D0)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},hs=new L,Mp=new L,lu=new L,cu=new L,ps=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Mp.copy(e).add(t).multiplyScalar(.5),lu.copy(t).sub(e).normalize(),cu.copy(this.origin).sub(Mp);let r=e.distanceTo(t)*.5,a=-this.direction.dot(lu),o=cu.dot(this.direction),l=-cu.dot(lu),c=cu.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Mp).addScaledVector(lu,u),d}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),s=hs.dot(hs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=n.x-a.x,x=n.y-a.y,S=n.z-a.z,y=Math.abs(l),T=Math.abs(c),A=Math.abs(h),_,M,R,E,I,D,U,P,z,G,k,re;if(y>=T&&y>=A?(R=l,D=f,z=p,re=g,l>=0?(_=c,M=h,E=u,I=d,U=v,P=m,G=x,k=S):(_=h,M=c,E=d,I=u,U=m,P=v,G=S,k=x)):T>=A?(R=c,D=u,z=v,re=x,c>=0?(_=h,M=l,E=d,I=f,U=m,P=p,G=S,k=g):(_=l,M=h,E=f,I=d,U=p,P=m,G=g,k=S)):(R=h,D=d,z=m,re=S,h>=0?(_=l,M=c,E=f,I=u,U=p,P=v,G=g,k=x):(_=c,M=l,E=u,I=f,U=v,P=p,G=x,k=g)),R===0)return null;let V=_/R,Y=M/R,te=1/R,X=E-V*D,ie=I-Y*D,F=U-V*z,J=P-Y*z,Q=G-V*re,oe=k-Y*re,le=Q*J-oe*F,xe=X*oe-ie*Q,Je=F*ie-J*X;if(s){if(le<0||xe<0||Je<0)return null}else if((le<0||xe<0||Je<0)&&(le>0||xe>0||Je>0))return null;let Le=le+xe+Je;if(Le===0)return null;let We=te*(le*D+xe*z+Je*re);return(Le>0?We<0:We>0)?null:this.at(We/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vi=class extends Jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},N0=new Ke,pr=new ps,hu=new Zt,U0=new L,uu=new L,fu=new L,du=new L,Sp=new L,pu=new L,F0=new L,mu=new L,Rt=class extends gt{constructor(e=new je,t=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){pu.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Sp.fromBufferAttribute(f,e),a?pu.addScaledVector(Sp,h):pu.addScaledVector(Sp.sub(t),h))}t.add(pu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hu.copy(n.boundingSphere),hu.applyMatrix4(r),pr.copy(e.ray).recast(e.near),!(hu.containsPoint(pr.origin)===!1&&(pr.intersectSphere(hu,U0)===null||pr.origin.distanceToSquared(U0)>(e.far-e.near)**2))&&(N0.copy(r).invert(),pr.copy(e.ray).applyMatrix4(N0),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,T=S;y<T;y+=3){let A=o.getX(y),_=o.getX(y+1),M=o.getX(y+2);s=gu(this,g,e,n,c,h,f,A,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let x=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=gu(this,a,e,n,c,h,f,x,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,T=S;y<T;y+=3){let A=y,_=y+1,M=y+2;s=gu(this,g,e,n,c,h,f,A,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let x=m,S=m+1,y=m+2;s=gu(this,a,e,n,c,h,f,x,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function H1(i,e,t,n,s,r,a,o){let l;if(e.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ys,o),l===null)return null;mu.copy(o),mu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mu);return c<t.near||c>t.far?null:{distance:c,point:mu.clone(),object:i}}function gu(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,uu),i.getVertexPosition(l,fu),i.getVertexPosition(c,du);let h=H1(i,e,t,n,uu,fu,du,F0);if(h){let f=new L;bi.getBarycoord(F0,uu,fu,du,f),s&&(h.uv=bi.getInterpolatedAttribute(s,o,l,c,f,new ae)),r&&(h.uv1=bi.getInterpolatedAttribute(r,o,l,c,f,new ae)),a&&(h.normal=bi.getInterpolatedAttribute(a,o,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};bi.getNormal(uu,fu,du,u.normal),h.face=u,h.barycoord=f}return h}var ul=new ft,O0=new ft,B0=new ft,W1=new ft,z0=new Ke,vu=new L,bp=new Zt,k0=new Ke,wp=new ps,Ul=class extends Rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ku,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vu),this.boundingBox.expandByPoint(vu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vu),this.boundingSphere.expandByPoint(vu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bp.copy(this.boundingSphere),bp.applyMatrix4(s),e.ray.intersectsSphere(bp)!==!1&&(k0.copy(s).invert(),wp.copy(e.ray).applyMatrix4(k0),!(this.boundingBox!==null&&wp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wp)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ku?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;O0.fromBufferAttribute(s.attributes.skinIndex,e),B0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ul.copy(t),t.set(0,0,0,0)):(ul.set(t.x,t.y,t.z,1),t.set(0,0,0)),ul.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=B0.getComponent(r);if(a!==0){let o=O0.getComponent(r);z0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(W1.copy(ul).applyMatrix4(z0),a)}}return t.isVector4&&(t.w=ul.w),t.applyMatrix4(this.bindMatrixInverse)}},ka=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},hn=class extends Dt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=It,h=It,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},G0=new Ke,X1=new Ke,Fl=class i{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:X1;G0.multiplyMatrices(o,t[r]),G0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hn(t,e,e,un,rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ae("Skeleton: No bone found with UUID:",r),a=new ka),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ms=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ya=new Ke,V0=new Ke,xu=[],H0=new Kt,q1=new Ke,fl=new Rt,dl=new Zt,Ol=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,q1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),H0.copy(e.boundingBox).applyMatrix4(ya),this.boundingBox.union(H0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),dl.copy(e.boundingSphere).applyMatrix4(ya),this.boundingSphere.union(dl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fl.geometry=this.geometry,fl.material=this.material,fl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dl.copy(this.boundingSphere),dl.applyMatrix4(n),e.ray.intersectsSphere(dl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ya),V0.multiplyMatrices(n,ya),fl.matrixWorld=V0,fl.raycast(e,xu);for(let a=0,o=xu.length;a<o;a++){let l=xu[a];l.instanceId=r,l.object=this,t.push(l)}xu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hn(new Float32Array(s*this.count),s,this.count,Wr,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mr=new Zt,Y1=new ae(.5,.5),_u=new L,Hi=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],S=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,g-p,T-x).normalize(),s[1].setComponents(c+a,d+h,g+p,T+x).normalize(),s[2].setComponents(c+o,d+f,g+v,T+S).normalize(),s[3].setComponents(c-o,d-f,g-v,T-S).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,g-m,T-y).normalize();else if(s[4].setComponents(c-l,d-u,g-m,T-y).normalize(),t===Bn)s[5].setComponents(c+l,d+u,g+m,T+y).normalize();else if(t===ks)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=Y1.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_u.x=s.normal.x>0?e.max.x:e.min.x,_u.y=s.normal.y>0?e.max.y:e.min.y,_u.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_u)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},W0=new Ke,Ga=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];W0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(W0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};function Ap(i,e){return i-e}function Z1(i,e){return i.z-e.z}function J1(i,e){return e.z-i.z}var kp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},Fn=new Ke,K1=new Ie(1,1,1),$1=new Hi,j1=new Ga,yu=new Kt,gr=new Zt,Tp=new L,X0=new L,q0=new L,Q1=new L,Ep=new kp,yn=new Rt,Mu=[];function eM(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,i.getComponent(r,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Bi(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var Bl=class extends Rt{constructor(e,t,n=t*2,s){super(new je,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new hn(t,e,e,un,rn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new hn(t,e,e,_o,Kn);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new hn(t,e,e,un,rn);n.colorSpace=lt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),f=new yt(h,l,c);t.setAttribute(r,f)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new yt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Fn),this.getBoundingBoxAt(r,yu).applyMatrix4(Fn),e.union(yu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Fn),this.getBoundingSphereAt(r,gr).applyMatrix4(Fn),e.union(gr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Ap),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Fn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(K1.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Ap),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let f=t.getAttribute(h),u=n.getAttribute(h);eM(f,u,l);let d=f.itemSize;for(let p=f.count,v=c;p<v;p++){let m=l+p;for(let g=0;g<d;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(l*d,c*d)}if(s){let h=o.indexStart,f=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,d=f;u<d;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,d=r.index,p=d.array,v=e-f;for(let m=h;m<h+u;m++)p[m]=p[m]+v;d.array.copyWithin(t,h,h+u),d.addUpdateRange(t,u),d.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:f}=c,u=r.attributes;for(let d in u){let p=u[d],{array:v,itemSize:m}=p;v.copyWithin(e*m,h*m,(h+f)*m),p.addUpdateRange(e*m,f*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new Kt,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Tp.fromBufferAttribute(o,h))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new Zt;this.getBoundingBoxAt(e,yu),yu.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let f=c;a&&(f=a.getX(f)),Tp.fromBufferAttribute(o,f),l=Math.max(l,r.center.distanceToSquared(Tp))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Ap);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);Bi(this._multiDrawCounts,s),Bi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);Bi(this._mergedDrawCounts,a),Bi(this._mergedDrawStarts,o),Bi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._initIndirectTexture(),Bi(c.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),Bi(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),Bi(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new je,this._initializeGeometry(r));let a=this.geometry;r.index&&Bi(r.index.array,a.index.array);for(let o in r.attributes)Bi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;yn.material=this.material,yn.geometry.index=a.index,yn.geometry.attributes=a.attributes,yn.geometry.boundingBox===null&&(yn.geometry.boundingBox=new Kt),yn.geometry.boundingSphere===null&&(yn.geometry.boundingSphere=new Zt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];yn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,yn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,yn.geometry.boundingBox),this.getBoundingSphereAt(c,yn.geometry.boundingSphere),yn.raycast(e,Mu);for(let f=0,u=Mu.length;f<u;f++){let d=Mu[f];d.object=this,d.batchId=o,t.push(d)}Mu.length=0}yn.material=null,yn.geometry.index=null,yn.geometry.attributes={},yn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,n,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=t.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,o=1;n.wireframe&&(o=2,a=t.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,f=this._mergedDrawStarts,u=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,p=this._geometryInfo,v=this.perObjectFrustumCulled,m=this._indirectTexture,g=m.image.data,x=e.isArrayCamera?j1:$1;v&&(e.isArrayCamera?x.setFromArrayCamera(e):(Fn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),x.setFromProjectionMatrix(Fn,e.coordinateSystem,e.reversedDepth)));let S=0,y=0;if(this.sortObjects){Fn.copy(this.matrixWorld).invert(),X0.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Fn),q0.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Fn);for(let _=0,M=l.length;_<M;_++)if(l[_].visible&&l[_].active){let R=l[_].geometryIndex;this.getMatrixAt(_,Fn),this.getBoundingSphereAt(R,gr).applyMatrix4(Fn);let E=!1;if(v&&(E=!x.intersectsSphere(gr)),!E){let I=p[R],D=Q1.subVectors(gr.center,X0).dot(q0);Ep.push(I.start,I.count,D,_)}}let T=Ep.list,A=this.customSort;A===null?T.sort(n.transparent?J1:Z1):A.call(this,T,e);for(let _=0,M=T.length;_<M;_++){let R=T[_],E=R.start*a*o,I=R.count*o;s==="merged"?y>0&&f[y-1]===E&&u[y-1]===I?d[y-1]++:(f[y]=E,u[y]=I,d[y]=1,y++):(c[S]=E,h[S]=I),g[S]=R.index,S++}Ep.reset()}else for(let T=0,A=l.length;T<A;T++)if(l[T].visible&&l[T].active){let _=l[T].geometryIndex,M=!1;if(v&&(this.getMatrixAt(T,Fn),this.getBoundingSphereAt(_,gr).applyMatrix4(Fn),M=!x.intersectsSphere(gr)),!M){let R=p[_],E=R.start*a*o,I=R.count*o;s==="merged"?y>0&&f[y-1]===E&&u[y-1]===I?d[y-1]++:(f[y]=E,u[y]=I,d[y]=1,y++):(c[S]=E,h[S]=I),g[S]=T,S++}}m.needsUpdate=!0,this._multiDrawCount=S,this._mergedDrawCount=y,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,n,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(e,t,n,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},on=class extends Jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ju=new L,Qu=new L,Y0=new Ke,pl=new ps,Su=new Zt,Rp=new L,Z0=new L,Ai=class extends gt{constructor(e=new je,t=new on){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ju.fromBufferAttribute(t,s-1),Qu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ju.distanceTo(Qu);e.setAttribute("lineDistance",new De(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Su.copy(n.boundingSphere),Su.applyMatrix4(s),Su.radius+=r,e.ray.intersectsSphere(Su)===!1)return;Y0.copy(s).invert(),pl.copy(e.ray).applyMatrix4(Y0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=h.getX(v),x=h.getX(v+1),S=bu(this,e,pl,l,g,x,v);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),g=bu(this,e,pl,l,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=bu(this,e,pl,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=bu(this,e,pl,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bu(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ju.fromBufferAttribute(o,s),Qu.fromBufferAttribute(o,r),t.distanceSqToSegment(ju,Qu,Rp,Z0)>n)return;Rp.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Rp);if(!(c<e.near||c>e.far))return{distance:c,point:Z0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var J0=new L,K0=new L,Jn=class extends Ai{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)J0.fromBufferAttribute(t,s),K0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+J0.distanceTo(K0);e.setAttribute("lineDistance",new De(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zl=class extends Ai{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Va=class extends Jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$0=new Ke,Gp=new ps,wu=new Zt,Au=new L,kl=class extends gt{constructor(e=new je,t=new Va){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wu.copy(n.boundingSphere),wu.applyMatrix4(s),wu.radius+=r,e.ray.intersectsSphere(wu)===!1)return;$0.copy(s).invert(),Gp.copy(e.ray).applyMatrix4($0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,v=d;p<v;p++){let m=c.getX(p);Au.fromBufferAttribute(f,m),j0(Au,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,v=d;p<v;p++)Au.fromBufferAttribute(f,p),j0(Au,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function j0(i,e,t,n,s,r,a){let o=Gp.distanceSqToPoint(i);if(o<t){let l=new L;Gp.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Gl=class extends Dt{constructor(e,t,n,s,r=At,a=At,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},ef=class extends Gl{constructor(e,t,n,s,r,a,o,l){super({},e,t,n,s,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},tf=class extends Dt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=It,this.minFilter=It,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Zn(Object.assign({},e.image)),this}},Lr=class extends Dt{constructor(e=[],t,n,s,r,a,o,l,c,h,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},nf=class extends Lr{constructor(e,t,n,s,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Cn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},sf=class extends Lr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Yi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Ws=class extends Dt{constructor(e=[],t=Yi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rf=class extends Dt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},af=class extends Dt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Wi=class extends Dt{constructor(e,t,n=Kn,s,r,a,o=It,l=It,c,h=Gi,f=1){if(h!==Gi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ha=class extends Wi{constructor(e,t=Kn,n=Yi,s,r,a=It,o=It,l,c=Gi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wa=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xs=class i extends je{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2));function p(v,m,g,x,S,y,T,A,_,M,R){let E=y/_,I=T/M,D=y/2,U=T/2,P=A/2,z=_+1,G=M+1,k=0,re=0,V=new L;for(let Y=0;Y<G;Y++){let te=Y*I-U;for(let X=0;X<z;X++){let ie=X*E-D;V[v]=ie*x,V[m]=te*S,V[g]=P,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[g]=A>0?1:-1,h.push(V.x,V.y,V.z),f.push(X/_),f.push(1-Y/M),k+=1}}for(let Y=0;Y<M;Y++)for(let te=0;te<_;te++){let X=u+te+z*Y,ie=u+te+z*(Y+1),F=u+(te+1)+z*(Y+1),J=u+(te+1)+z*Y;l.push(X,ie,J),l.push(ie,F,J),re+=6}o.addGroup(d,re,R),d+=re,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Vl=class i extends je{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=n*2+r,v=s+1,m=new L,g=new L;for(let x=0;x<=p;x++){let S=0,y=0,T=0,A=0;if(x<=n){let R=x/n,E=R*Math.PI/2;y=-h-e*Math.cos(E),T=e*Math.sin(E),A=-e*Math.cos(E),S=R*f}else if(x<=n+r){let R=(x-n)/r;y=-h+R*t,T=e,A=0,S=f+R*u}else{let R=(x-n-r)/n,E=R*Math.PI/2;y=h+e*Math.sin(E),T=e*Math.cos(E),A=e*Math.sin(E),S=f+u+R*f}let _=Math.max(0,Math.min(1,S/d)),M=0;x===0?M=.5/s:x===p&&(M=-.5/s);for(let R=0;R<=s;R++){let E=R/s,I=E*Math.PI*2,D=Math.sin(I),U=Math.cos(I);g.x=-T*U,g.y=y,g.z=T*D,o.push(g.x,g.y,g.z),m.set(-T*U,A,T*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+M,_)}if(x>0){let R=(x-1)*v;for(let E=0;E<s;E++){let I=R+E,D=R+E+1,U=x*v+E,P=x*v+E+1;a.push(I,D,U),a.push(D,P,U)}}}this.setIndex(a),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Hl=class i extends je{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,h=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xa=class i extends je{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],m=n/2,g=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2));function x(){let y=new L,T=new L,A=0,_=(t-e)/n;for(let M=0;M<=r;M++){let R=[],E=M/r,I=E*(t-e)+e;for(let D=0;D<=s;D++){let U=D/s,P=U*l+o,z=Math.sin(P),G=Math.cos(P);T.x=I*z,T.y=-E*n+m,T.z=I*G,f.push(T.x,T.y,T.z),y.set(z,_,G).normalize(),u.push(y.x,y.y,y.z),d.push(U,1-E),R.push(p++)}v.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let E=v[R][M],I=v[R+1][M],D=v[R+1][M+1],U=v[R][M+1];(e>0||R!==0)&&(h.push(E,I,U),A+=3),(t>0||R!==r-1)&&(h.push(I,D,U),A+=3)}c.addGroup(g,A,0),g+=A}function S(y){let T=p,A=new ae,_=new L,M=0,R=y===!0?e:t,E=y===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*E,0),u.push(0,E,0),d.push(.5,.5),p++;let I=p;for(let D=0;D<=s;D++){let P=D/s*l+o,z=Math.cos(P),G=Math.sin(P);_.x=R*G,_.y=m*E,_.z=R*z,f.push(_.x,_.y,_.z),u.push(0,E,0),A.x=z*.5+.5,A.y=G*.5*E+.5,d.push(A.x,A.y),p++}for(let D=0;D<s;D++){let U=T+D,P=I+D;y===!0?h.push(P,P+1,U):h.push(P+1,P,U),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qa=class i extends Xa{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gs=class i extends je{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(r.slice(),3)),this.setAttribute("uv",new De(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new L,y=new L,T=new L;for(let A=0;A<t.length;A+=3)d(t[A+0],S),d(t[A+1],y),d(t[A+2],T),l(S,y,T,x)}function l(x,S,y,T){let A=T+1,_=[];for(let M=0;M<=A;M++){_[M]=[];let R=x.clone().lerp(y,M/A),E=S.clone().lerp(y,M/A),I=A-M;for(let D=0;D<=I;D++)D===0&&M===A?_[M][D]=R:_[M][D]=R.clone().lerp(E,D/I)}for(let M=0;M<A;M++)for(let R=0;R<2*(A-M)-1;R++){let E=Math.floor(R/2);R%2===0?(u(_[M][E+1]),u(_[M+1][E]),u(_[M][E])):(u(_[M][E+1]),u(_[M+1][E+1]),u(_[M+1][E]))}}function c(x){let S=new L;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let x=new L;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=m(x)/2/Math.PI+.5,T=g(x)/Math.PI+.5;a.push(y,1-T)}p(),f()}function f(){for(let x=0;x<a.length;x+=6){let S=a[x+0],y=a[x+2],T=a[x+4],A=Math.max(S,y,T),_=Math.min(S,y,T);A>.9&&_<.1&&(S<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,S){let y=x*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function p(){let x=new L,S=new L,y=new L,T=new L,A=new ae,_=new ae,M=new ae;for(let R=0,E=0;R<r.length;R+=9,E+=6){x.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),A.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),T.copy(x).add(S).add(y).divideScalar(3);let I=m(T);v(A,E+0,x,I),v(_,E+2,S,I),v(M,E+4,y,I)}}function v(x,S,y,T){T<0&&x.x===1&&(a[S]=x.x-1),y.x===0&&y.z===0&&(a[S]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Wl=class i extends gs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Tu=new L,Eu=new L,Cp=new L,Ru=new bi,Xl=class extends je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(wr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=Ru;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Ru.getNormal(Cp),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let x=0;x<3;x++){let S=(x+1)%3,y=f[x],T=f[S],A=Ru[h[x]],_=Ru[h[S]],M=`${y}_${T}`,R=`${T}_${y}`,E=u.get(R);E?(Cp.dot(E.normal)<=r&&(d.push(A.x,A.y,A.z),d.push(_.x,_.y,_.z)),u.set(R,null)):u.has(M)||u.set(M,{index0:c[x],index1:c[S],normal:Cp.clone()})}}for(let p of u.values())if(p){let{index0:v,index1:m}=p;Tu.fromBufferAttribute(o,v),Eu.fromBufferAttribute(o,m),d.push(Tu.x,Tu.y,Tu.z),d.push(Eu.x,Eu.y,Eu.z)}this.setAttribute("position",new De(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ae("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ae:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new Ke;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ye(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Dr=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends Dr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Om(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Q0=new L,ev=new L,Ip=new Om,Pp=new Om,Lp=new Om,Yl=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ev.subVectors(s[0],s[1]).add(s[0]),c=ev);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Q0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Q0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Ip.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,m),Pp.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,m),Lp.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Ip.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Pp.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Lp.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ip.calc(l),Pp.calc(l),Lp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tv(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function tM(i,e){let t=1-i;return t*t*e}function nM(i,e){return 2*(1-i)*i*e}function iM(i,e){return i*i*e}function yl(i,e,t,n){return tM(i,e)+nM(i,t)+iM(i,n)}function sM(i,e){let t=1-i;return t*t*t*e}function rM(i,e){let t=1-i;return 3*t*t*i*e}function aM(i,e){return 3*(1-i)*i*i*e}function oM(i,e){return i*i*i*e}function Ml(i,e,t,n,s){return sM(i,e)+rM(i,t)+aM(i,n)+oM(i,s)}var Ya=class extends kn{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ml(e,s.x,r.x,a.x,o.x),Ml(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends kn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ml(e,s.x,r.x,a.x,o.x),Ml(e,s.y,r.y,a.y,o.y),Ml(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends kn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends kn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends kn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(yl(e,s.x,r.x,a.x),yl(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends kn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(yl(e,s.x,r.x,a.x),yl(e,s.y,r.y,a.y),yl(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(tv(o,l.x,c.x,h.x,f.x),tv(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},of=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Yl,CubicBezierCurve:Ya,CubicBezierCurve3:Zl,EllipseCurve:Dr,LineCurve:Za,LineCurve3:Jl,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:Ka,SplineCurve:$a}),Kl=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new of[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new of[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qs=class extends Kl{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Za(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ja(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ya(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Dr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ys=class extends qs{constructor(e){super(e),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new qs().fromJSON(s))}return this}};function lM(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Dx(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=dM(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return $l(r,a,t,o,l,c,0),a}function Dx(i,e,t,n,s){let r;if(s===wM(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=nv(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=nv(a/n|0,i[a],i[a+1],r);return r&&ja(r,r.next)&&(Ql(r),r=r.next),r}function Nr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ja(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Ql(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $l(i,e,t,n,s,r,a){if(!i)return;!a&&r&&xM(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hM(i,n,s,r):cM(i)){e.push(l.i,i.i,c.i),Ql(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=uM(Nr(i),e),$l(i,e,t,n,s,r,2)):a===2&&fM(i,e,t,n,s,r):$l(Nr(i),e,t,n,s,r,1);break}}}function cM(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&gl(s,o,r,l,a,c,p.x,p.y)&&Ft(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hM(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ft(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),v=Math.max(o,l,c),m=Math.max(h,f,u),g=Vp(d,p,e,t,n),x=Vp(v,m,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=g&&y&&y.z<=x;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&gl(o,h,l,f,c,u,S.x,S.y)&&Ft(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&gl(o,h,l,f,c,u,y.x,y.y)&&Ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&gl(o,h,l,f,c,u,S.x,S.y)&&Ft(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&gl(o,h,l,f,c,u,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function uM(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ja(n,s)&&Ux(n,t,t.next,s)&&jl(n,s)&&jl(s,n)&&(e.push(n.i,t.i,s.i),Ql(t),Ql(t.next),t=i=s),t=t.next}while(t!==i);return Nr(t)}function fM(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&MM(a,o)){let l=Fx(a,o);a=Nr(a,a.next),l=Nr(l,l.next),$l(a,e,t,n,s,r,0),$l(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function dM(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Dx(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yM(c))}s.sort(pM);for(let r=0;r<s.length;r++)t=mM(s[r],t);return t}function pM(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function mM(i,e){let t=gM(i,e);if(!t)return e;let n=Fx(t,i);return Nr(n,n.next),Nr(t,t.next)}function gM(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ja(i,t))return t;do{if(ja(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Nx(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);jl(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&vM(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function vM(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function xM(i,e,t,n){let s=i;do s.z===0&&(s.z=Vp(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_M(s)}function _M(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Vp(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nx(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function gl(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Nx(i,e,t,n,s,r,a,o)}function MM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!SM(i,e)&&(jl(i,e)&&jl(e,i)&&bM(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||ja(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ja(i,e){return i.x===e.x&&i.y===e.y}function Ux(i,e,t,n){let s=Iu(Ft(i,e,t)),r=Iu(Ft(i,e,n)),a=Iu(Ft(t,n,i)),o=Iu(Ft(t,n,e));return!!(s!==r&&a!==o||s===0&&Cu(i,t,e)||r===0&&Cu(i,n,e)||a===0&&Cu(t,i,n)||o===0&&Cu(t,e,n))}function Cu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Iu(i){return i>0?1:i<0?-1:0}function SM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ux(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jl(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function bM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fx(i,e){let t=Hp(i.i,i.x,i.y),n=Hp(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nv(i,e,t,n){let s=Hp(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ql(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hp(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wM(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Wp=class{static triangulate(e,t,n=2){return lM(e,t,n)}},ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];iv(e),sv(n,e);let a=e.length;t.forEach(iv);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,sv(n,t[l]);let o=Wp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function iv(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sv(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ec=class i extends je{constructor(e=new Ys([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:AM,S,y=!1,T,A,_,M;if(g){S=g.getSpacedPoints(h),y=!0,u=!1;let j=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,j),A=new L,_=new L,M=new L}u||(m=0,d=0,p=0,v=0);let R=o.extractPoints(c),E=R.shape,I=R.holes;if(!ni.isClockWise(E)){E=E.reverse();for(let j=0,ce=I.length;j<ce;j++){let ue=I[j];ni.isClockWise(ue)&&(I[j]=ue.reverse())}}function U(j){let ue=10000000000000001e-36,Ee=j[0];for(let Me=1;Me<=j.length;Me++){let Qe=Me%j.length,Ne=j[Qe],rt=Ne.x-Ee.x,at=Ne.y-Ee.y,ut=rt*rt+at*at,B=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Ee.x),Math.abs(Ee.y)),Gt=ue*B*B;if(ut<=Gt){j.splice(Qe,1),Me--;continue}Ee=Ne}}U(E),I.forEach(U);let P=I.length,z=E;for(let j=0;j<P;j++){let ce=I[j];E=E.concat(ce)}function G(j,ce,ue){return ce||ke("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ce,ue)}let k=E.length;function re(j,ce,ue){let Ee,Me,Qe,Ne=j.x-ce.x,rt=j.y-ce.y,at=ue.x-j.x,ut=ue.y-j.y,B=Ne*Ne+rt*rt,Gt=Ne*ut-rt*at;if(Math.abs(Gt)>Number.EPSILON){let tt=Math.sqrt(B),pt=Math.sqrt(at*at+ut*ut),me=ce.x-rt/tt,St=ce.y+Ne/tt,He=ue.x-ut/pt,qe=ue.y+at/pt,C=((He-me)*ut-(qe-St)*at)/(Ne*ut-rt*at);Ee=me+Ne*C-j.x,Me=St+rt*C-j.y;let b=Ee*Ee+Me*Me;if(b<=2)return new ae(Ee,Me);Qe=Math.sqrt(b/2)}else{let tt=!1;Ne>Number.EPSILON?at>Number.EPSILON&&(tt=!0):Ne<-Number.EPSILON?at<-Number.EPSILON&&(tt=!0):Math.sign(rt)===Math.sign(ut)&&(tt=!0),tt?(Ee=-rt,Me=Ne,Qe=Math.sqrt(B)):(Ee=Ne,Me=rt,Qe=Math.sqrt(B/2))}return new ae(Ee/Qe,Me/Qe)}let V=[];for(let j=0,ce=z.length,ue=ce-1,Ee=j+1;j<ce;j++,ue++,Ee++)ue===ce&&(ue=0),Ee===ce&&(Ee=0),V[j]=re(z[j],z[ue],z[Ee]);let Y=[],te,X=V.concat();for(let j=0,ce=P;j<ce;j++){let ue=I[j];te=[];for(let Ee=0,Me=ue.length,Qe=Me-1,Ne=Ee+1;Ee<Me;Ee++,Qe++,Ne++)Qe===Me&&(Qe=0),Ne===Me&&(Ne=0),te[Ee]=re(ue[Ee],ue[Qe],ue[Ne]);Y.push(te),X=X.concat(te)}let ie;if(m===0)ie=ni.triangulateShape(z,I);else{let j=[],ce=[];for(let ue=0;ue<m;ue++){let Ee=ue/m,Me=d*Math.cos(Ee*Math.PI/2),Qe=p*Math.sin(Ee*Math.PI/2)+v;for(let Ne=0,rt=z.length;Ne<rt;Ne++){let at=G(z[Ne],V[Ne],Qe);xe(at.x,at.y,-Me),Ee===0&&j.push(at)}for(let Ne=0,rt=P;Ne<rt;Ne++){let at=I[Ne];te=Y[Ne];let ut=[];for(let B=0,Gt=at.length;B<Gt;B++){let tt=G(at[B],te[B],Qe);xe(tt.x,tt.y,-Me),Ee===0&&ut.push(tt)}Ee===0&&ce.push(ut)}}ie=ni.triangulateShape(j,ce)}let F=ie.length,J=p+v;for(let j=0;j<k;j++){let ce=u?G(E[j],X[j],J):E[j];y?(_.copy(T.normals[0]).multiplyScalar(ce.x),A.copy(T.binormals[0]).multiplyScalar(ce.y),M.copy(S[0]).add(_).add(A),xe(M.x,M.y,M.z)):xe(ce.x,ce.y,0)}for(let j=1;j<=h;j++)for(let ce=0;ce<k;ce++){let ue=u?G(E[ce],X[ce],J):E[ce];y?(_.copy(T.normals[j]).multiplyScalar(ue.x),A.copy(T.binormals[j]).multiplyScalar(ue.y),M.copy(S[j]).add(_).add(A),xe(M.x,M.y,M.z)):xe(ue.x,ue.y,f/h*j)}for(let j=m-1;j>=0;j--){let ce=j/m,ue=d*Math.cos(ce*Math.PI/2),Ee=p*Math.sin(ce*Math.PI/2)+v;for(let Me=0,Qe=z.length;Me<Qe;Me++){let Ne=G(z[Me],V[Me],Ee);xe(Ne.x,Ne.y,f+ue)}for(let Me=0,Qe=I.length;Me<Qe;Me++){let Ne=I[Me];te=Y[Me];for(let rt=0,at=Ne.length;rt<at;rt++){let ut=G(Ne[rt],te[rt],Ee);y?xe(ut.x,ut.y+S[h-1].y,S[h-1].x+ue):xe(ut.x,ut.y,f+ue)}}}Q(),oe();function Q(){let j=s.length/3;if(u){let ce=0,ue=k*ce;for(let Ee=0;Ee<F;Ee++){let Me=ie[Ee];Je(Me[2]+ue,Me[1]+ue,Me[0]+ue)}ce=h+m*2,ue=k*ce;for(let Ee=0;Ee<F;Ee++){let Me=ie[Ee];Je(Me[0]+ue,Me[1]+ue,Me[2]+ue)}}else{for(let ce=0;ce<F;ce++){let ue=ie[ce];Je(ue[2],ue[1],ue[0])}for(let ce=0;ce<F;ce++){let ue=ie[ce];Je(ue[0]+k*h,ue[1]+k*h,ue[2]+k*h)}}n.addGroup(j,s.length/3-j,0)}function oe(){let j=s.length/3,ce=0;le(z,ce),ce+=z.length;for(let ue=0,Ee=I.length;ue<Ee;ue++){let Me=I[ue];le(Me,ce),ce+=Me.length}n.addGroup(j,s.length/3-j,1)}function le(j,ce){let ue=j.length;for(;--ue>=0;){let Ee=ue,Me=ue-1;Me<0&&(Me=j.length-1);for(let Qe=0,Ne=h+m*2;Qe<Ne;Qe++){let rt=k*Qe,at=k*(Qe+1),ut=ce+Ee+rt,B=ce+Me+rt,Gt=ce+Me+at,tt=ce+Ee+at;Le(ut,B,Gt,tt)}}}function xe(j,ce,ue){l.push(j),l.push(ce),l.push(ue)}function Je(j,ce,ue){We(j),We(ce),We(ue);let Ee=s.length/3,Me=x.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);Ve(Me[0]),Ve(Me[1]),Ve(Me[2])}function Le(j,ce,ue,Ee){We(j),We(ce),We(Ee),We(ce),We(ue),We(Ee);let Me=s.length/3,Qe=x.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);Ve(Qe[0]),Ve(Qe[1]),Ve(Qe[3]),Ve(Qe[1]),Ve(Qe[2]),Ve(Qe[3])}function We(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function Ve(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return TM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new of[s.type]().fromJSON(s)),new i(n,e.options)}},AM={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ae(r,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-f),new ae(u,1-p),new ae(v,1-g)]:[new ae(o,1-l),new ae(h,1-f),new ae(d,1-p),new ae(m,1-g)]}};function TM(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tc=class i extends gs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},nc=class i extends je{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ye(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new L,u=new ae,d=new L,p=new L,v=new L,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=t;x++){let S=n+x*h*s,y=Math.sin(S),T=Math.cos(S);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*y,f.y=e[A].y,f.z=e[A].x*T,a.push(f.x,f.y,f.z),u.x=x/t,u.y=A/(e.length-1),o.push(u.x,u.y);let _=l[3*A+0]*y,M=l[3*A+1],R=l[3*A+0]*T;c.push(_,M,R)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){let y=S+x*e.length,T=y,A=y+e.length,_=y+e.length+1,M=y+1;r.push(T,A,M),r.push(_,M,A)}this.setIndex(r),this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Qa=class i extends gs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},vs=class i extends je{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*u-a;for(let S=0;S<c;S++){let y=S*f-r;p.push(y,-x,0),v.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let S=x+c*g,y=x+c*(g+1),T=x+1+c*(g+1),A=x+1+c*g;d.push(S,y,A),d.push(y,T,A)}this.setIndex(d),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ic=class i extends je{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new L,p=new ae;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let x=g+m,S=x,y=x+n+1,T=x+n+2,A=x+1;o.push(S,y,A),o.push(y,T,A)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sc=class i extends je{constructor(e=new Ys([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(r,3)),this.setAttribute("uv",new De(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;ni.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];ni.isClockWise(x)===!0&&(p[m]=x.reverse())}let v=ni.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],S=x[0]+f,y=x[1]+f,T=x[2]+f;n.push(S,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return EM(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function EM(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Zs=class i extends je{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new L,u=new L,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let x=[],S=g/n,y=a+S*o,T=e*Math.cos(y),A=Math.sqrt(e*e-T*T),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let R=M/t,E=s+R*r;f.x=-A*Math.cos(E),f.y=T,f.z=A*Math.sin(E),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(R+_,1-S),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let S=h[g][x+1],y=h[g][x],T=h[g+1][x],A=h[g+1][x+1];(g!==0||a>0)&&d.push(S,y,A),(g!==n-1||l<Math.PI)&&d.push(y,T,A)}this.setIndex(d),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},rc=class i extends gs{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ac=class i extends je{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new L,d=new L,p=new L;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,x,y),l.push(x,S,y)}this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},oc=class i extends je{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],f=new L,u=new L,d=new L,p=new L,v=new L,m=new L,g=new L;for(let S=0;S<=n;++S){let y=S/n*r*Math.PI*2;x(y,r,a,e,d),x(y+.01,r,a,e,p),m.subVectors(p,d),g.addVectors(p,d),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let T=0;T<=s;++T){let A=T/s*Math.PI*2,_=-t*Math.cos(A),M=t*Math.sin(A);f.x=d.x+(_*g.x+M*v.x),f.y=d.y+(_*g.y+M*v.y),f.z=d.z+(_*g.z+M*v.z),l.push(f.x,f.y,f.z),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(S/n),h.push(T/s)}}for(let S=1;S<=n;S++)for(let y=1;y<=s;y++){let T=(s+1)*(S-1)+(y-1),A=(s+1)*S+(y-1),_=(s+1)*S+y,M=(s+1)*(S-1)+y;o.push(T,A,M),o.push(A,_,M)}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2));function x(S,y,T,A,_){let M=Math.cos(S),R=Math.sin(S),E=T/y*S,I=Math.cos(E);_.x=A*(2+I)*.5*M,_.y=A*(2+I)*R*.5,_.z=A*Math.sin(E)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},lc=class i extends je{constructor(e=new Ka(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new ae,h=new L,f=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2));function v(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),x(),g()}function m(S){h=e.getPointAt(S/t,h);let y=a.normals[S],T=a.binormals[S];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,M=Math.sin(_),R=-Math.cos(_);l.x=R*y.x+M*T.x,l.y=R*y.y+M*T.y,l.z=R*y.z+M*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let T=(s+1)*(S-1)+(y-1),A=(s+1)*S+(y-1),_=(s+1)*S+y,M=(s+1)*(S-1)+y;p.push(T,A,M),p.push(A,_,M)}}function x(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)c.x=S/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new of[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},cc=class extends je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new L,r=new L;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let p=u,v=u+d;p<v;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),x=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,x),rv(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),rv(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function rv(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var av=Object.freeze({__proto__:null,BoxGeometry:Xs,CapsuleGeometry:Vl,CircleGeometry:Hl,ConeGeometry:qa,CylinderGeometry:Xa,DodecahedronGeometry:Wl,EdgesGeometry:Xl,ExtrudeGeometry:ec,IcosahedronGeometry:tc,LatheGeometry:nc,OctahedronGeometry:Qa,PlaneGeometry:vs,PolyhedronGeometry:gs,RingGeometry:ic,ShapeGeometry:sc,SphereGeometry:Zs,TetrahedronGeometry:rc,TorusGeometry:ac,TorusKnotGeometry:oc,TubeGeometry:lc,WireframeGeometry:cc}),hc=class extends Jt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ie(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ov(s))s.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ov(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Xr(i[t]);for(let s in n)e[s]=n[s]}return e}function ov(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function RM(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var zm={clone:Xr,merge:bn},CM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CM,this.fragmentShader=IM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=RM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},eo=class extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},to=class extends Jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uc=class extends to{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},fc=class extends Jt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=mo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dc=class extends Jt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pc=class extends Jt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},mc=class extends Jt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=mo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},no=class extends Jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},io=class extends Jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},gc=class extends Jt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ie(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},vc=class extends on{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Si(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ox(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Xp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Bx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function PM(i,e,t,n,s=30){let r=i.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),f=[],u=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*s;if(!(p<t||p>=n)){f.push(c.times[d]);for(let v=0;v<h;++v)u.push(c.values[d*h+v])}}f.length!==0&&(c.times=Si(f,c.times.constructor),c.values=Si(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function LM(i,e=0,t=i,n=30){n<=0&&(n=30);let s=t.tracks.length,r=e/n;for(let a=0;a<s;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let p=o.times.length-1,v;if(r<=o.times[0]){let g=h,x=f-h;v=o.values.slice(g,x)}else if(r>=o.times[p]){let g=p*f+h,x=g+f-h;v=o.values.slice(g,x)}else{let g=o.createInterpolant();g.evaluate(r),v=g.resultBuffer.slice()}l==="quaternion"&&new sn().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g){let x=g*d+u;if(l==="quaternion")sn.multiplyQuaternionsFlat(c.values,x,v,0,c.values,x);else{let S=d-u*2;for(let y=0;y<S;++y)c.values[x+y]-=v[y]}}}return i.blendMode=pd,i}var lf=class{static convertArray(e,t){return Si(e,t)}static isTypedArray(e){return wx(e)}static hasTangents(e){return Ea(e)}static getKeyframeOrder(e){return Ox(e)}static sortedArray(e,t,n){return Xp(e,t,n)}static flattenJSON(e,t,n,s){Bx(e,t,n,s)}static subclip(e,t,n,s,r=30){return PM(e,t,n,s,r)}static makeClipAdditive(e,t=0,n=e,s=30){return LM(e,t,n,s)}},xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xc=class extends xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Os,endingEnd:Os}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bs:r=e,o=2*t-n;break;case Pa:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bs:a=e,l=2*n-t;break;case Pa:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,S=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+x*a[c+T]+S*a[l+T]+y*a[f+T];return r}},so=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},_c=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yc=class extends xs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*u+p*2,x=f[g],S=f[g+1],y=e*u+p*2,T=h[y],A=h[y+1],_=NM(n,t,x,T,s);r[p]=zx(_,v,S,A,m)}return r}};function zx(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function DM(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function NM(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=zx(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=DM(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Si(t,this.TimeBufferType),this.values=Si(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Si(e.times,Array),values:Si(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ea(e.settings)&&(n.settings={inTangents:Si(e.settings.inTangents,Array),outTangents:Si(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case Cl:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case Gu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return Gu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ea(this.settings)&&(lv(this.settings.inTangents,e),lv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ea(this.settings)&&(cv(this.settings.inTangents,e),cv(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&wx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=t[f+p];if(v!==t[u+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lv(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function cv(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Cl;var Xi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Ia;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};ro.prototype.ValueTypeName="color";var Ur=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Ur.prototype.ValueTypeName="number";var Mc=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fr=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Pn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Ia;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};ao.prototype.ValueTypeName="vector";var Js=class{constructor(e="",t=-1,n=[],s=yh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(FM(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Ox(l);l=Xp(l,1,h),c=Xp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ur(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function UM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ur;case"vector":case"vector2":case"vector3":case"vector4":return ao;case"color":return ro;case"quaternion":return Fr;case"bool":case"boolean":return Xi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function FM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=UM(i.type);if(i.times===void 0){let n=[],s=[];Bx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ea(i.settings)&&(t.settings={inTangents:Si(i.settings.inTangents,Float32Array),outTangents:Si(i.settings.outTangents,Float32Array)}),t}var wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(hv(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!hv(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hv(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var oo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},km=new oo,dn=class{constructor(e){this.manager=e!==void 0?e:km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dn.DEFAULT_MATERIAL_NAME="__DEFAULT";var us={},qp=class extends Error{constructor(e,t){super(e),this.response=t}},si=class extends dn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=wi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(us[e]!==void 0){us[e].push({onLoad:t,onProgress:n,onError:s});return}us[e]=[],us[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=us[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,v=0,m=new ReadableStream({start(g){x();function x(){f.read().then(({done:S,value:y})=>{if(S)g.close();else{v+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let A=0,_=h.length;A<_;A++){let M=h[A];M.onProgress&&M.onProgress(T)}g.enqueue(y),x()}},S=>{g.error(S)})}}});return new Response(m)}else throw new qp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{wi.add(`file:${e}`,c);let h=us[e];delete us[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=us[e];if(h===void 0)throw this.manager.itemError(e),c;delete us[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},cf=class extends dn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new si(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ke(l),r.manager.itemError(e)}},n,s)}parse(e){let t=[];for(let n=0;n<e.length;n++){let s=Js.parse(e[n]);t.push(s)}return t}},hf=class extends dn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=[],o=new Lr,l=new si(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(f){l.load(e[f],function(u){let d=r.parse(u,!0);a[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=At),o.image=a,o.format=d.format,o.needsUpdate=!0,t&&t(o))},n,s)}if(Array.isArray(e))for(let f=0,u=e.length;f<u;++f)h(f);else l.load(e,function(f){let u=r.parse(f,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let v=0;v<u.mipmapCount;v++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+v]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=At),o.format=u.format,o.needsUpdate=!0,t&&t(o)},n,s);return o}},Ma=new WeakMap,Ks=class extends dn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Ma.get(a);f===void 0&&(f=[],Ma.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Na("img");function l(){h(),t&&t(this);let f=Ma.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ma.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),wi.remove(`image:${e}`);let u=Ma.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Ma.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},uf=class extends dn{constructor(e){super(e)}load(e,t,n,s){let r=new Ws;r.colorSpace=nn;let a=new Ks(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,s)}for(let c=0;c<e.length;++c)l(c);return r}},ff=class extends dn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new hn,o=new si(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):ke(h);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){let t=new hn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Cn,e.wrapT=t.wrapT!==void 0?t.wrapT:Cn,e.magFilter=t.magFilter!==void 0?t.magFilter:At,e.minFilter=t.minFilter!==void 0?t.minFilter:At,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ri),t.mipmapCount===1&&(e.minFilter=At),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},lo=class extends dn{constructor(e){super(e)}load(e,t,n,s){let r=new Dt,a=new Ks(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ti=class extends gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sc=class extends Ti{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dp=new Ke,uv=new L,fv=new L,Or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uv.setFromMatrixPosition(e.matrixWorld),t.position.copy(uv),fv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Dp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Dp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pu=new L,Lu=new sn,zi=new L,Br=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pu,Lu,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pu,Lu,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Pu,Lu,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pu,Lu,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Us=new L,dv=new ae,pv=new ae,Ht=class extends Br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,dv,pv),t.subVectors(pv,dv)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yp=class extends Or{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},bc=class extends Ti{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Yp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Zp=class extends Or{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}},wc=class extends Ti{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_s=class extends Br{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jp=class extends Or{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ac=class extends Ti{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Jp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Tc=class extends Ti{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Ec=class extends Ti{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},co=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new L)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*s),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*s)),t.addScaledVector(a[5],1.092548*(s*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-s*s)),t}getIrradianceAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*s),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*s),t.addScaledVector(a[5],2*.429043*s*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-s*s)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(e,t+s*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(e,t+s*3);return e}static getBasisAt(e,t){let n=e.x,s=e.y,r=e.z;t[0]=.282095,t[1]=.488603*s,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*s,t[5]=1.092548*s*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-s*s)}},Rc=class extends Ti{constructor(e=new co,t=1){super(void 0,t),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},mv={},Cc=class i extends dn{constructor(e){super(e),this.textures={}}load(e,t,n,s){let r=this,a=new si(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ke(l),r.manager.itemError(e)}},n,s)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return i.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:hc,SpriteMaterial:za,RawShaderMaterial:eo,ShaderMaterial:fn,PointsMaterial:Va,MeshPhysicalMaterial:uc,MeshStandardMaterial:to,MeshPhongMaterial:fc,MeshToonMaterial:dc,MeshNormalMaterial:pc,MeshLambertMaterial:mc,MeshDepthMaterial:no,MeshDistanceMaterial:io,MeshBasicMaterial:Vi,MeshMatcapMaterial:gc,LineDashedMaterial:vc,LineBasicMaterial:on,Material:Jt,...mv}[e],s;return n===void 0?(ki(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),s=new Jt):s=new n,s}static registerMaterial(e,t){mv[e]=t}},ho=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ic=class extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Pc=class extends dn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new si(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ke(l),r.manager.itemError(e)}},n,s)}parse(e){let t={},n={};function s(d,p){if(t[p]!==void 0)return t[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),x=Ta(m.type,g),S=new Pr(x,m.stride);return S.uuid=m.uuid,m.usage!==void 0&&S.setUsage(m.usage),t[p]=S,S}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=e.isInstancedBufferGeometry?new Ic:new je,o=e.data.index;if(o!==void 0){let d=Ta(o.type,o.array);a.setIndex(new yt(d,1))}let l=e.data.attributes;for(let d in l){let p=l[d],v;if(p.isInterleavedBufferAttribute){let m=s(e.data,p.data);v=new Hs(m,p.itemSize,p.offset,p.normalized)}else{let m=Ta(p.type,p.array),g=p.isInstancedBufferAttribute?ms:yt;v=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),a.setAttribute(d,v)}let c=e.data.morphAttributes;if(c)for(let d in c){let p=c[d],v=[];for(let m=0,g=p.length;m<g;m++){let x=p[m],S;if(x.isInterleavedBufferAttribute){let y=s(e.data,x.data);S=new Hs(y,x.itemSize,x.offset,x.normalized)}else{let y=Ta(x.type,x.array);S=new yt(y,x.itemSize,x.normalized)}x.name!==void 0&&(S.name=x.name),x.usage!==void 0&&S.setUsage(x.usage),x.gpuType!==void 0&&(S.gpuType=x.gpuType),v.push(S)}a.morphAttributes[d]=v}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=e.data.groups||e.data.drawcalls||e.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let v=f[d];a.addGroup(v.start,v.count,v.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new Zt().fromJSON(u)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Np={},df=class extends dn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=this.path===""?ho.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new si(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(f){s!==void 0&&s(f),ke("ObjectLoader: Can't parse "+e+".",f.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+e)),ke("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,s)}async loadAsync(e,t){let n=this,s=this.path===""?ho.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||s;let r=new si(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),s=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,s),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let f=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,s,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){Np[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,s=e.length;n<s;n++){let r=new Ys().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},s={};if(t.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new Fl().fromJSON(e[r],s);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let s=new Pc;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(l);break;default:l.type in av?o=av[l.type].fromJSON(l,t):l.type in Np?o=Np[l.type].fromJSON(l,t):Ae(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},s={};if(e!==void 0){let r=new Cc;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let s=e[n],r=Js.parse(s);t[r.uuid]=r}return t}parseImages(e,t){let n=this,s={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Ta(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new oo(t);r=new Ks(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let f=e[c],u=f.url;if(Array.isArray(u)){let d=[];for(let p=0,v=u.length;p<v;p++){let m=u[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new hn(g.data,g.width,g.height)))}s[f.uuid]=new Zn(d)}else{let d=o(f.url);s[f.uuid]=new Zn(d)}}}return s}async parseImagesAsync(e){let t=this,n={},s;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await s.loadAsync(l)}else return a.data?{data:Ta(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){s=new Ks(this.manager),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new hn(p.data,p.width,p.height)))}n[l.uuid]=new Zn(h)}else{let h=await r(l.url);n[l.uuid]=new Zn(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(Ae("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let s={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&Ae('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&Ae("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new Ws,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new hn:h=new Dt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,OM)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],gv),h.wrapT=n(o.wrap[1],gv)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,vv)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,vv)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),s[o.uuid]=h}return s}parseObject(e,t,n,s,r){let a;function o(u){return t[u]===void 0&&Ae("ObjectLoader: Undefined geometry",u),t[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,v=u.length;p<v;p++){let m=u[p];n[m]===void 0&&Ae("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[u]===void 0&&Ae("ObjectLoader: Undefined material",u),n[u]}}function c(u){return s[u]===void 0&&Ae("ObjectLoader: Undefined texture",u),s[u]}let h,f;switch(e.type){case"Scene":a=new Vs,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new Ie(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Ll(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new Pl(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Ht(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new _s(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new Tc(e.color,e.intensity);break;case"DirectionalLight":a=new Ac(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new wc(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new Ec(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new bc(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new Sc(e.color,e.groundColor,e.intensity);break;case"LightProbe":let u=new co().fromArray(e.sh);a=new Rc(u,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),f=l(e.material),a=new Ul(h,f),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),f=l(e.material),a=new Rt(h,f);break;case"InstancedMesh":h=o(e.geometry),f=l(e.material);let d=e.count,p=e.instanceMatrix,v=e.instanceColor;a=new Ol(h,f,d),a.instanceMatrix=new ms(new Float32Array(p.array),16),v!==void 0&&(a.instanceColor=new ms(new Float32Array(v.array),v.itemSize));break;case"BatchedMesh":h=o(e.geometry),f=l(e.material),a=new Bl(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,f),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let g=null,x=null;return m.boundingBox!==void 0&&(g=new Kt().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(x=new Zt().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:x}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds,a._availableGeometryIds=e.availableGeometryIds,a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Zt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new Kt().fromJSON(e.boundingBox));break;case"LOD":a=new Nl;break;case"Line":a=new Ai(o(e.geometry),l(e.material));break;case"LineLoop":a=new zl(o(e.geometry),l(e.material));break;case"LineSegments":a=new Jn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new kl(o(e.geometry),l(e.material));break;case"Sprite":a=new Dl(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new In;break;case"Bone":a=new ka;break;default:a=new gt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new L().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let d=0;d<u.length;d++)a.add(this.parseObject(u[d],t,n,s,r))}if(e.animations!==void 0){let u=e.animations;for(let d=0;d<u.length;d++){let p=u[d];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);let u=e.levels;for(let d=0;d<u.length;d++){let p=u[d],v=a.getObjectByProperty("uuid",p.object);v!==void 0&&a.addLevel(v,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=t[n.skeleton];s===void 0?Ae("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,s=e.getObjectByProperty("uuid",n);s!==void 0?t.target=s:t.target=new gt}})}},OM={UVMapping:Bc,CubeReflectionMapping:Yi,CubeRefractionMapping:Qs,EquirectangularReflectionMapping:go,EquirectangularRefractionMapping:vo},gv={RepeatWrapping:zs,ClampToEdgeWrapping:Cn,MirroredRepeatWrapping:Ca},vv={NearestFilter:It,NearestMipmapNearestFilter:od,NearestMipmapLinearFilter:Vr,LinearFilter:At,LinearMipmapNearestFilter:xo,LinearMipmapLinearFilter:ri},Up=new WeakMap,pf=class extends dn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ae("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ae("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Up.has(a)===!0?(s&&s(Up.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Up.set(l,c),wi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});wi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Du,uo=class{static getContext(){return Du===void 0&&(Du=new(window.AudioContext||window.webkitAudioContext)),Du}static setContext(e){Du=e}},mf=class extends dn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new si(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=uo.getContext(),f=e+"#decode";r.manager.itemStart(f),h.decodeAudioData(c,function(u){t(u),r.manager.itemEnd(f)}).catch(function(u){o(u),r.manager.itemEnd(f)})}catch(c){o(c)}},n,s);function o(l){s?s(l):ke(l),r.manager.itemError(e)}}},xv=new Ke,_v=new Ke,vr=new Ke,gf=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ht,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ht,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,vr.copy(e.projectionMatrix);let s=t.eyeSep/2,r=s*t.near/t.focus,a=t.near*Math.tan(wr*t.fov*.5)/t.zoom,o,l;_v.elements[12]=-s,xv.elements[12]=s,o=-a*t.aspect+r,l=a*t.aspect+r,vr.elements[0]=2*t.near/(l-o),vr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(vr),o=-a*t.aspect-r,l=a*t.aspect-r,vr.elements[0]=2*t.near/(l-o),vr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(vr)}this.cameraL.matrix.copy(e.matrixWorld).multiply(_v),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(xv),this.cameraR.matrixWorldNeedsUpdate=!0}},Sa=-90,ba=1,zr=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(Sa,ba,e,t);s.layers=this.layers,this.add(s);let r=new Ht(Sa,ba,e,t);r.layers=this.layers,this.add(r);let a=new Ht(Sa,ba,e,t);a.layers=this.layers,this.add(a);let o=new Ht(Sa,ba,e,t);o.layers=this.layers,this.add(o);let l=new Ht(Sa,ba,e,t);l.layers=this.layers,this.add(l);let c=new Ht(Sa,ba,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Lc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Dc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=BM.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function BM(){this._document.hidden===!1&&this.reset()}var xr=new L,Fp=new sn,zM=new L,_r=new L,yr=new L,vf=class extends gt{constructor(){super(),this.type="AudioListener",this.context=uo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Dc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(xr,Fp,zM),_r.set(0,0,-1).applyQuaternion(Fp),yr.set(0,1,0).applyQuaternion(Fp),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(xr.x,n),t.positionY.linearRampToValueAtTime(xr.y,n),t.positionZ.linearRampToValueAtTime(xr.z,n),t.forwardX.linearRampToValueAtTime(_r.x,n),t.forwardY.linearRampToValueAtTime(_r.y,n),t.forwardZ.linearRampToValueAtTime(_r.z,n),t.upX.linearRampToValueAtTime(yr.x,n),t.upY.linearRampToValueAtTime(yr.y,n),t.upZ.linearRampToValueAtTime(yr.z,n)}else t.setPosition(xr.x,xr.y,xr.z),t.setOrientation(_r.x,_r.y,_r.z,yr.x,yr.y,yr.z)}},Nc=class extends gt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Ae("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Ae("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Ae("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Ae("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Ae("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Ae("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Ae("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Ae("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Mr=new L,yv=new sn,kM=new L,Sr=new L,xf=class extends Nc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Mr,yv,kM),Sr.set(0,0,1).applyQuaternion(yv);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Mr.x,n),t.positionY.linearRampToValueAtTime(Mr.y,n),t.positionZ.linearRampToValueAtTime(Mr.z,n),t.orientationX.linearRampToValueAtTime(Sr.x,n),t.orientationY.linearRampToValueAtTime(Sr.y,n),t.orientationZ.linearRampToValueAtTime(Sr.z,n)}else t.setPosition(Mr.x,Mr.y,Mr.z),t.setOrientation(Sr.x,Sr.y,Sr.z)}},_f=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Uc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){sn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;sn.multiplyQuaternionsFlat(e,a,e,t,e,n),sn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Gm="\\[\\]\\.:\\/",GM=new RegExp("["+Gm+"]","g"),Vm="[^"+Gm+"]",VM="[^"+Gm.replace("\\.","")+"]",HM=/((?:WC+[\/:])*)/.source.replace("WC",Vm),WM=/(WCOD+)?/.source.replace("WCOD",VM),XM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vm),qM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vm),YM=new RegExp("^"+HM+WM+XM+qM+"$"),ZM=["material","materials","bones","map"],Kp=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(GM,"")}static parseTrackName(e){let t=YM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ZM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Kp;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yf=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=oi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,s=arguments.length;n!==s;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){let u=arguments[h],d=u.uuid,p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(u);for(let v=0,m=a;v!==m;++v)r[v].push(new bt(u,n[v],s[v]))}else if(p<c){o=e[p];let v=--c,m=e[v];t[m.uuid]=p,e[p]=m,t[d]=v,e[v]=u;for(let g=0,x=a;g!==x;++g){let S=r[g],y=S[v],T=S[p];S[p]=y,T===void 0&&(T=new bt(u,n[g],s[g])),S[v]=T}}else e[p]!==o&&ke("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let f=r++,u=e[f];t[u.uuid]=h,e[h]=u,t[c]=f,e[f]=l;for(let d=0,p=s;d!==p;++d){let v=n[d],m=v[f],g=v[h];v[h]=m,v[f]=g}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,f=t[h];if(f!==void 0)if(delete t[h],f<r){let u=--r,d=e[u],p=--a,v=e[p];f!==u&&(t[d.uuid]=f),e[f]=d,u!==p&&(t[v.uuid]=u),e[u]=v,e.pop();for(let m=0,g=s;m!==g;++m){let x=n[m],S=x[u],y=x[p];x[f]=S,x[u]=y,x.pop()}}else{let u=--a,d=e[u];f!==u&&(t[d.uuid]=f),e[f]=d,e.pop();for(let p=0,v=s;p!==v;++p){let m=n[p];m[f]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,s=n[e],r=this._bindings;if(s!==void 0)return r[s];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,f=new Array(c);s=r.length,n[e]=s,a.push(e),o.push(t),r.push(f);for(let u=h,d=l.length;u!==d;++u){let p=l[u];f[u]=new bt(p,e,t)}return f}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=s[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}},Fc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Os,endingEnd:Os};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=wm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case pd:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case yh:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Am;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===bm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Bs,s.endingEnd=Bs):(e?s.endingStart=this.zeroSlopeAtStart?Bs:Os:s.endingStart=Pa,t?s.endingEnd=this.zeroSlopeAtEnd?Bs:Os:s.endingEnd=Pa)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},JM=new Float32Array(1),Mf=class extends zn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let f=0;f!==r;++f){let u=s[f],d=u.name,p=h[d];if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let v=t&&t._propertyBindings[f].binding.parsedPath;p=new Uc(bt.create(n,d,v),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete f[u],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new so(new Float32Array(2),new Float32Array(2),1,JM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Js.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=yh),l!==void 0){let f=l.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Fc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Js.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Sf=class extends Fa{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Rr(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(s)}},bf=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},KM=0,wf=class extends zn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:KM++}),this.name="",this.usage=Mh,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,s=t.length;n<s;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Af=class extends Pr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Tf=class{constructor(e,t,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Mv=new Ke,fo=class{constructor(e,t,n=0,s=1/0){this.ray=new ps(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mv),this}intersectObject(e,t=!0,n=[]){return $p(e,this,n,t),n.sort(Sv),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)$p(e[s],this,n,t);return n.sort(Sv),n}};function Sv(i,e){return i.distance-e.distance}function $p(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)$p(r[a],e,t,!0)}}var Ef=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ae("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Rf=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Cf=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},If=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},bv=new ae,Oc=class{constructor(e=new ae(1/0,1/0),t=new ae(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bv.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bv).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wv=new L,Nu=new L,wa=new L,Aa=new L,Op=new L,$M=new L,jM=new L,Pf=class{constructor(e=new L,t=new L){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){wv.subVectors(e,this.start),Nu.subVectors(this.end,this.start);let n=Nu.dot(Nu);if(n===0)return 0;let r=Nu.dot(wv)/n;return t&&(r=Ye(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=$M,n=jM){let s=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;wa.subVectors(c,o),Aa.subVectors(h,l),Op.subVectors(o,l);let f=wa.dot(wa),u=Aa.dot(Aa),d=Aa.dot(Op);if(f<=s&&u<=s)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(f<=s)r=0,a=d/u,a=Ye(a,0,1);else{let p=wa.dot(Op);if(u<=s)a=0,r=Ye(-p/f,0,1);else{let v=wa.dot(Aa),m=f*u-v*v;m!==0?r=Ye((v*d-p*u)/m,0,1):r=0,a=(v*r+d)/u,a<0?(a=0,r=Ye(-p/f,0,1)):a>1&&(a=1,r=Ye((v-p)/f,0,1))}}return t.copy(o).addScaledVector(wa,r),n.copy(l).addScaledVector(Aa,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Av=new L,Lf=class extends gt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new je,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new De(s,3));let r=new on({fog:!1,toneMapped:!1});this.cone=new Jn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Av.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Av),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Fs=new L,Uu=new Ke,Bp=new Ke,Df=class extends Jn{constructor(e){let t=kx(e),n=new je,s=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new De(s,3)),n.setAttribute("color",new De(r,3));let a=new on({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new Ie(255),l=new Ie(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");Bp.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(Uu.multiplyMatrices(Bp,o.matrixWorld),Fs.setFromMatrixPosition(Uu),s.setXYZ(a,Fs.x,Fs.y,Fs.z),Uu.multiplyMatrices(Bp,o.parent.matrixWorld),Fs.setFromMatrixPosition(Uu),s.setXYZ(a+1,Fs.x,Fs.y,Fs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function kx(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...kx(i.children[t]));return e}var Nf=class extends Rt{constructor(e,t,n){let s=new Zs(t,4,2),r=new Vi({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},QM=new L,Tv=new Ie,Ev=new Ie,Uf=class extends gt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new Qa(t);s.rotateY(Math.PI*.5),this.material=new Vi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new yt(a,3)),this.add(new Rt(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Tv.copy(this.light.color),Ev.copy(this.light.groundColor);for(let n=0,s=t.count;n<s;n++){let r=n<s/2?Tv:Ev;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(QM.setFromMatrixPosition(this.light.matrixWorld).negate())}},Ff=class extends Jn{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ie(n),s=new Ie(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let v=u===r?n:s;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}let h=new je;h.setAttribute("position",new De(l,3)),h.setAttribute("color",new De(c,3));let f=new on({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Of=class extends Jn{constructor(e=10,t=16,n=8,s=64,r=4473924,a=8947848){r=new Ie(r),a=new Ie(a);let o=[],l=[];if(t>1)for(let f=0;f<t;f++){let u=f/t*(Math.PI*2),d=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(d,0,p);let v=f&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let f=0;f<n;f++){let u=f&1?r:a,d=e-e/n*f;for(let p=0;p<s;p++){let v=p/s*(Math.PI*2),m=Math.sin(v)*d,g=Math.cos(v)*d;o.push(m,0,g),l.push(u.r,u.g,u.b),v=(p+1)/s*(Math.PI*2),m=Math.sin(v)*d,g=Math.cos(v)*d,o.push(m,0,g),l.push(u.r,u.g,u.b)}}let c=new je;c.setAttribute("position",new De(o,3)),c.setAttribute("color",new De(l,3));let h=new on({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Rv=new L,Fu=new L,Cv=new L,Bf=class extends gt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let s=new je;s.setAttribute("position",new De([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new on({fog:!1,toneMapped:!1});this.lightPlane=new Ai(s,r),this.add(this.lightPlane),s=new je,s.setAttribute("position",new De([0,0,0,0,0,1],3)),this.targetLine=new Ai(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Rv.setFromMatrixPosition(this.light.matrixWorld),Fu.setFromMatrixPosition(this.light.target.matrixWorld),Cv.subVectors(Fu,Rv),this.lightPlane.lookAt(Fu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Fu),this.targetLine.scale.z=Cv.length()}},Ou=new L,Vt=new Br,zf=class extends Jn{constructor(e){let t=new je,n=new on({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,v){l(p),l(v)}function l(p){s.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(s.length/3-1)}t.setAttribute("position",new De(s,3)),t.setAttribute("color",new De(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Ie(16755200),h=new Ie(16711680),f=new Ie(43775),u=new Ie(16777215),d=new Ie(3355443);this.setColors(c,h,f,u,d)}setColors(e,t,n,s,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,s=1,r,a;if(Vt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Bn)r=-1,a=1;else if(this.camera.coordinateSystem===ks)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Xt("c",t,e,Vt,0,0,r),Xt("t",t,e,Vt,0,0,a),Xt("n1",t,e,Vt,-n,-s,r),Xt("n2",t,e,Vt,n,-s,r),Xt("n3",t,e,Vt,-n,s,r),Xt("n4",t,e,Vt,n,s,r),Xt("f1",t,e,Vt,-n,-s,a),Xt("f2",t,e,Vt,n,-s,a),Xt("f3",t,e,Vt,-n,s,a),Xt("f4",t,e,Vt,n,s,a),Xt("u1",t,e,Vt,n*.7,s*1.1,r),Xt("u2",t,e,Vt,-n*.7,s*1.1,r),Xt("u3",t,e,Vt,0,s*2,r),Xt("cf1",t,e,Vt,-n,0,a),Xt("cf2",t,e,Vt,n,0,a),Xt("cf3",t,e,Vt,0,-s,a),Xt("cf4",t,e,Vt,0,s,a),Xt("cn1",t,e,Vt,-n,0,r),Xt("cn2",t,e,Vt,n,0,r),Xt("cn3",t,e,Vt,0,-s,r),Xt("cn4",t,e,Vt,0,s,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Xt(i,e,t,n,s,r,a){Ou.set(s,r,a).unproject(n);let o=e[i];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Ou.x,Ou.y,Ou.z)}}var Bu=new Kt,kf=class extends Jn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new je;r.setIndex(new yt(n,1)),r.setAttribute("position",new yt(s,3)),super(r,new on({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Bu.setFromObject(this.object),Bu.isEmpty())return;let e=Bu.min,t=Bu.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Gf=class extends Jn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new je;r.setIndex(new yt(n,1)),r.setAttribute("position",new De(s,3)),super(r,new on({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Vf=class extends Ai{constructor(e,t=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new je;a.setAttribute("position",new De(r,3)),a.computeBoundingSphere(),super(a,new on({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new je;l.setAttribute("position",new De(o,3)),l.computeBoundingSphere(),this.add(new Rt(l,new Vi({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Iv=new L,zu,zp,Hf=class extends gt{constructor(e=new L(0,0,1),t=new L(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",zu===void 0&&(zu=new je,zu.setAttribute("position",new De([0,0,0,0,1,0],3)),zp=new qa(.5,1,5,1),zp.translate(0,-.5,0)),this.position.copy(t),this.line=new Ai(zu,new on({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Rt(zp,new Vi({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Iv.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Iv,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Wf=class extends Jn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new je;s.setAttribute("position",new De(t,3)),s.setAttribute("color",new De(n,3));let r=new on({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,n){let s=new Ie,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Xf=class{constructor(){this.type="ShapePath",this.color=new Ie,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new qs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],v=c[d];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new ae);if(e(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let v=l[p],m=l[(p+1)%d];if(v.y>f!=m.y>f){let g=v.x+(f-v.y)*(m.x-v.x)/(m.y-v.y);u.push(g)}}return u.length>1&&(u.sort((p,v)=>p-v),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ae('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ni.area(c);if(h===0)continue;let f=new Oc;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ys;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new qs;h.curves=l.subPath.curves,c.holes.push(h)}return a}},qf=class extends zn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function eS(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function tS(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function nS(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function yd(i,e,t,n){let s=iS(n);switch(t){case fd:return i*e;case Wr:return i*e/s.components*s.byteLength;case _o:return i*e/s.components*s.byteLength;case Ms:return i*e*2/s.components*s.byteLength;case Vc:return i*e*2/s.components*s.byteLength;case dd:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case Hc:return i*e*4/s.components*s.byteLength;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xc:case Yc:return Math.max(i,16)*Math.max(e,8)/4;case Wc:case qc:return Math.max(i,8)*Math.max(e,8)/2;case Zc:case Jc:case $c:case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kc:case wo:case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ah:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ch:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ph:case mh:case gh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vh:case xh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ao:case _h:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iS(i){switch(i){case pn:case ld:return{byteLength:1,components:1};case Hr:case cd:case Gn:return{byteLength:2,components:1};case kc:case Gc:return{byteLength:2,components:4};case Kn:case zc:case rn:return{byteLength:4,components:1};case hd:case ud:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Yf=class{static contain(e,t){return eS(e,t)}static cover(e,t){return tS(e,t)}static fill(e){return nS(e)}static getByteLength(e,t,n,s){return yd(e,t,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function l_(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sS(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var rS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aS=`#ifdef USE_ALPHAHASH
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
#endif`,oS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uS=`#ifdef USE_AOMAP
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
#endif`,fS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dS=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,pS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xS=`#ifdef USE_IRIDESCENCE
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
#endif`,_S=`#ifdef USE_BUMPMAP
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
#endif`,yS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,MS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,SS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,AS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,TS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ES=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,RS=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,CS=`vec3 transformedNormal = objectNormal;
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
#endif`,IS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,PS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,NS="gl_FragColor = linearToOutputTexel( gl_FragColor );",US=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,FS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,OS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,BS=`#ifdef USE_ENVMAP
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
#endif`,zS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,GS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,HS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XS=`#ifdef USE_GRADIENTMAP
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
}`,qS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,YS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ZS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,JS=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,KS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$S=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,QS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,nb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ib=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ab=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ob=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ub=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,db=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pb=`#if defined( USE_POINTS_UV )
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
#endif`,mb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yb=`#ifdef USE_MORPHTARGETS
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
#endif`,Mb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Eb=`#ifdef USE_NORMALMAP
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
#endif`,Rb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ib=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Nb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ub=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ob=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Gb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Vb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Hb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Wb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xb=`#ifdef USE_SKINNING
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
#endif`,qb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yb=`#ifdef USE_SKINNING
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
#endif`,Zb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$b=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jb=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qb=`#ifdef USE_TRANSMISSION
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
#endif`,ew=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,tw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,nw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,iw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rw=`uniform sampler2D t2D;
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
}`,aw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ow=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hw=`#include <common>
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
}`,uw=`#if DEPTH_PACKING == 3200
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
}`,fw=`#define DISTANCE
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
}`,dw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gw=`uniform float scale;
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
}`,vw=`uniform vec3 diffuse;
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
}`,xw=`#include <common>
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
}`,_w=`uniform vec3 diffuse;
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
}`,yw=`#define LAMBERT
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
}`,Mw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Sw=`#define MATCAP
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
}`,bw=`#define MATCAP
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
}`,ww=`#define NORMAL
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
}`,Aw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tw=`#define PHONG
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
}`,Ew=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Rw=`#define STANDARD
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
}`,Cw=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Iw=`#define TOON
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
}`,Pw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Lw=`uniform float size;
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
}`,Dw=`uniform vec3 diffuse;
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
}`,Nw=`#include <common>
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
}`,Uw=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Fw=`uniform float rotation;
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
}`,Ow=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:rS,alphahash_pars_fragment:aS,alphamap_fragment:oS,alphamap_pars_fragment:lS,alphatest_fragment:cS,alphatest_pars_fragment:hS,aomap_fragment:uS,aomap_pars_fragment:fS,batching_pars_vertex:dS,batching_vertex:pS,begin_vertex:mS,beginnormal_vertex:gS,bsdfs:vS,iridescence_fragment:xS,bumpmap_pars_fragment:_S,clipping_planes_fragment:yS,clipping_planes_pars_fragment:MS,clipping_planes_pars_vertex:SS,clipping_planes_vertex:bS,color_fragment:wS,color_pars_fragment:AS,color_pars_vertex:TS,color_vertex:ES,common:RS,defaultnormal_vertex:CS,displacementmap_pars_vertex:IS,displacementmap_vertex:PS,emissivemap_fragment:LS,emissivemap_pars_fragment:DS,colorspace_fragment:NS,colorspace_pars_fragment:US,envmap_fragment:FS,envmap_common_pars_fragment:OS,envmap_pars_fragment:BS,envmap_pars_vertex:zS,envmap_physical_pars_fragment:KS,envmap_vertex:kS,fog_vertex:GS,fog_pars_vertex:VS,fog_fragment:HS,fog_pars_fragment:WS,gradientmap_pars_fragment:XS,lightmap_pars_fragment:qS,lights_lambert_fragment:YS,lights_lambert_pars_fragment:ZS,lights_pars_begin:JS,lights_toon_fragment:$S,lights_toon_pars_fragment:jS,lights_phong_fragment:QS,lights_phong_pars_fragment:eb,lights_physical_fragment:tb,lights_physical_pars_fragment:nb,lights_fragment_begin:ib,lights_fragment_maps:sb,lights_fragment_end:rb,lightprobes_pars_fragment:ab,logdepthbuf_fragment:ob,logdepthbuf_pars_fragment:lb,logdepthbuf_pars_vertex:cb,logdepthbuf_vertex:hb,map_fragment:ub,map_pars_fragment:fb,map_particle_fragment:db,map_particle_pars_fragment:pb,metalnessmap_fragment:mb,metalnessmap_pars_fragment:gb,morphinstance_vertex:vb,morphcolor_vertex:xb,morphnormal_vertex:_b,morphtarget_pars_vertex:yb,morphtarget_vertex:Mb,normal_fragment_begin:Sb,normal_fragment_maps:bb,normal_pars_fragment:wb,normal_pars_vertex:Ab,normal_vertex:Tb,normalmap_pars_fragment:Eb,clearcoat_normal_fragment_begin:Rb,clearcoat_normal_fragment_maps:Cb,clearcoat_pars_fragment:Ib,iridescence_pars_fragment:Pb,opaque_fragment:Lb,packing:Db,premultiplied_alpha_fragment:Nb,project_vertex:Ub,dithering_fragment:Fb,dithering_pars_fragment:Ob,roughnessmap_fragment:Bb,roughnessmap_pars_fragment:zb,shadowmap_pars_fragment:kb,shadowmap_pars_vertex:Gb,shadowmap_vertex:Vb,shadowmask_pars_fragment:Hb,skinbase_vertex:Wb,skinning_pars_vertex:Xb,skinning_vertex:qb,skinnormal_vertex:Yb,specularmap_fragment:Zb,specularmap_pars_fragment:Jb,tonemapping_fragment:Kb,tonemapping_pars_fragment:$b,transmission_fragment:jb,transmission_pars_fragment:Qb,uv_pars_fragment:ew,uv_pars_vertex:tw,uv_vertex:nw,worldpos_vertex:iw,background_vert:sw,background_frag:rw,backgroundCube_vert:aw,backgroundCube_frag:ow,cube_vert:lw,cube_frag:cw,depth_vert:hw,depth_frag:uw,distance_vert:fw,distance_frag:dw,equirect_vert:pw,equirect_frag:mw,linedashed_vert:gw,linedashed_frag:vw,meshbasic_vert:xw,meshbasic_frag:_w,meshlambert_vert:yw,meshlambert_frag:Mw,meshmatcap_vert:Sw,meshmatcap_frag:bw,meshnormal_vert:ww,meshnormal_frag:Aw,meshphong_vert:Tw,meshphong_frag:Ew,meshphysical_vert:Rw,meshphysical_frag:Cw,meshtoon_vert:Iw,meshtoon_frag:Pw,points_vert:Lw,points_frag:Dw,shadow_vert:Nw,shadow_frag:Uw,sprite_vert:Fw,sprite_frag:Ow},Re={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ri={basic:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:bn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:bn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:bn([Re.points,Re.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:bn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:bn([Re.common,Re.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:bn([Re.sprite,Re.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:bn([Re.common,Re.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:bn([Re.lights,Re.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ri.physical={uniforms:bn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Md={r:0,b:0,g:0},Bw=new Ke,c_=new $e;c_.set(-1,0,0,0,1,0,0,0,1);function zw(i,e,t,n,s,r){let a=new Ie(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let y=x.backgroundBlurriness>0;S=e.get(S,y)}return S}function p(x){let S=!1,y=d(x);y===null?m(a,o):y&&y.isColor&&(m(y,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,S){let y=d(S);y&&y.isCubeTexture?(c===void 0&&(c=new Rt(new Xs(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Xr(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bw.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(c_),c.material.toneMapped=lt.getTransfer(y.colorSpace)!==_t,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Rt(new vs(2,2),new fn({name:"BackgroundMaterial",uniforms:Xr(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=lt.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,S){x.getRGB(Md,Bm(i)),t.buffers.color.setClear(Md.r,Md.g,Md.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:v,dispose:g}}function kw(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,D,U,P,z){let G=!1,k=f(I,P,U,D);r!==k&&(r=k,c(r.object)),G=d(I,P,U,z),G&&p(I,P,U,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(I,D,U,P),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,D,U,P){let z=P.wireframe===!0,G=n[D.id];G===void 0&&(G={},n[D.id]=G);let k=I.isInstancedMesh===!0?I.id:0,re=G[k];re===void 0&&(re={},G[k]=re);let V=re[U.id];V===void 0&&(V={},re[U.id]=V);let Y=V[z];return Y===void 0&&(Y=u(l()),V[z]=Y),Y}function u(I){let D=[],U=[],P=[];for(let z=0;z<t;z++)D[z]=0,U[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:P,object:I,attributes:{},index:null}}function d(I,D,U,P){let z=r.attributes,G=D.attributes,k=0,re=U.getAttributes();for(let V in re)if(re[V].location>=0){let te=z[V],X=G[V];if(X===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),te===void 0||te.attribute!==X||X&&te.data!==X.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function p(I,D,U,P){let z={},G=D.attributes,k=0,re=U.getAttributes();for(let V in re)if(re[V].location>=0){let te=G[V];te===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(te=I.instanceColor));let X={};X.attribute=te,te&&te.data&&(X.data=te.data),z[V]=X,k++}r.attributes=z,r.attributesNum=k,r.index=P}function v(){let I=r.newAttributes;for(let D=0,U=I.length;D<U;D++)I[D]=0}function m(I){g(I,0)}function g(I,D){let U=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;U[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),z[I]!==D&&(i.vertexAttribDivisor(I,D),z[I]=D)}function x(){let I=r.newAttributes,D=r.enabledAttributes;for(let U=0,P=D.length;U<P;U++)D[U]!==I[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function S(I,D,U,P,z,G,k){k===!0?i.vertexAttribIPointer(I,D,U,z,G):i.vertexAttribPointer(I,D,U,P,z,G)}function y(I,D,U,P){v();let z=P.attributes,G=U.getAttributes(),k=D.defaultAttributeValues;for(let re in G){let V=G[re];if(V.location>=0){let Y=z[re];if(Y===void 0&&(re==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),re==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){let te=Y.normalized,X=Y.itemSize,ie=e.get(Y);if(ie===void 0)continue;let F=ie.buffer,J=ie.type,Q=ie.bytesPerElement,oe=J===i.INT||J===i.UNSIGNED_INT||Y.gpuType===zc;if(Y.isInterleavedBufferAttribute){let le=Y.data,xe=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Je=Y.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Le=0;Le<V.locationSize;Le++)g(V.location+Le,le.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Le=0;Le<V.locationSize;Le++)m(V.location+Le);i.bindBuffer(i.ARRAY_BUFFER,F);for(let Le=0;Le<V.locationSize;Le++)S(V.location+Le,X/V.locationSize,J,te,xe*Q,(Je+X/V.locationSize*Le)*Q,oe)}else{if(Y.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)g(V.location+le,Y.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let le=0;le<V.locationSize;le++)m(V.location+le);i.bindBuffer(i.ARRAY_BUFFER,F);for(let le=0;le<V.locationSize;le++)S(V.location+le,X/V.locationSize,J,te,X*Q,X/V.locationSize*le*Q,oe)}}else if(k!==void 0){let te=k[re];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(V.location,te);break;case 3:i.vertexAttrib3fv(V.location,te);break;case 4:i.vertexAttrib4fv(V.location,te);break;default:i.vertexAttrib1fv(V.location,te)}}}}x()}function T(){R();for(let I in n){let D=n[I];for(let U in D){let P=D[U];for(let z in P){let G=P[z];for(let k in G)h(G[k].object),delete G[k];delete P[z]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let U in D){let P=D[U];for(let z in P){let G=P[z];for(let k in G)h(G[k].object),delete G[k];delete P[z]}}delete n[I.id]}function _(I){for(let D in n){let U=n[D];for(let P in U){let z=U[P];if(z[I.id]===void 0)continue;let G=z[I.id];for(let k in G)h(G[k].object),delete G[k];delete z[I.id]}}}function M(I){for(let D in n){let U=n[D],P=I.isInstancedMesh===!0?I.id:0,z=U[P];if(z!==void 0){for(let G in z){let k=z[G];for(let re in k)h(k[re].object),delete k[re];delete z[G]}delete U[P],Object.keys(U).length===0&&delete n[D]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Gw(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vw(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==un&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==pn&&_!==rn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:A}}function Hw(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ti,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,S=x*4,y=g.clippingState||null;l.value=y,y=h(p,u,S,d);for(let T=0;T!==S;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=d;S!==v;++S,y+=4)a.copy(f[S]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Eo=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ws(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xs(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:$s});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=At),new zr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Gx=256,Ww=3,Xw=20,h_=256,u_=16,qw=3,Yw=new L,Zw=new Ie,wh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zr(1,10,null),this._boxMesh=new Rt(new Xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Yw}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Zw));let m=new zr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gx,Fm(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===Qs?this._setSize(e.image.length===0?Gx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vx(e,!1,!1),n=Math.log2(e)-Ww;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vx(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Yi||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jw(),this._integrationMaterial=Kw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/u_);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-qw)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(h_*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$w());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Vx(i,e,t){return new Eo(i,{minFilter:ri,generateMipmaps:e,type:Gn,colorSpace:La,depthBuffer:t})}function Th(i,e,t){return new fn({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Sn,blending:$s,depthTest:!1,depthWrite:!1})}function Jw(){return Th("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${h_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kw(){return Th("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $w(){return Th("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xw}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hx(){return Th("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Wx(){return Th("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jw(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===go||d===vo)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Eo(p.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===go||d===vo,v=d===Yi||d===Qs;if(p||v){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new wh(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new wh(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===go?u.mapping=Yi:d===vo&&(u.mapping=Qs),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Qw(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ki("WebGLRenderer: "+n+" extension not supported."),s}}}function eA(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?Ba:Oa,y=new S(Math.ceil(x/3)*6,1),T=y.array;if(v!==null){let _=v.array;g=v.version;for(let M=0,R=0;M<x;M+=3){let E=_[M+0],I=_[M+1],D=_[M+2];T[R++]=E,T[R++]=I,T[R++]=I,T[R++]=D,T[R++]=D,T[R++]=E}}else{g=m.version;for(let _=0,M=0;_<x;_+=3){let R=_+0,E=_+1,I=_+2;T[M++]=R,T[M++]=E,T[M++]=E,T[M++]=I,T[M++]=I,T[M++]=R}}y.version=g;let A=r.get(p);A&&e.remove(A),r.set(p,y)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function tA(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function nA(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function iA(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let y=o.attributes.position.count*S,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*T*4*f),_=new Er(A,y,T,f);_.type=rn,_.needsUpdate=!0;let M=S*4;for(let E=0;E<f;E++){let I=m[E],D=g[E],U=x[E],P=y*T*4*E;for(let z=0;z<I.count;z++){let G=z*M;d===!0&&(s.fromBufferAttribute(I,z),A[P+G+0]=s.x,A[P+G+1]=s.y,A[P+G+2]=s.z,A[P+G+3]=0),p===!0&&(s.fromBufferAttribute(D,z),A[P+G+4]=s.x,A[P+G+5]=s.y,A[P+G+6]=s.z,A[P+G+7]=0),v===!0&&(s.fromBufferAttribute(U,z),A[P+G+8]=s.x,A[P+G+9]=s.y,A[P+G+10]=s.z,A[P+G+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new ae(y,T)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sA(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var rA={[ed]:"LINEAR_TONE_MAPPING",[td]:"REINHARD_TONE_MAPPING",[nd]:"CINEON_TONE_MAPPING",[id]:"ACES_FILMIC_TONE_MAPPING",[rd]:"AGX_TONE_MAPPING",[ad]:"NEUTRAL_TONE_MAPPING",[sd]:"CUSTOM_TONE_MAPPING"};function aA(i,e,t,n,s,r){let a=new an(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new je;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let f=new eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Rt(h,f),d=new _s(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,x=null,S=[],y=!1;this.setSize=function(T,A){a.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let _=0;_<S.length;_++){let M=S[_];M.setSize&&M.setSize(T,A)}},this.setEffects=function(T){S=T,y=S.length>0&&S[0].isRenderPass===!0;let A=a.width,_=a.height;S.length>0&&o===null&&(o=new an(A,_,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new an(A,_,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(R=>R.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Wi(A,_),r===!0&&(c.format=Zi,c.type=er)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let R=0;R<S.length;R++){let E=S[R];E.setSize&&E.setSize(A,_),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(T,A){if(m||T.toneMapping===Ei&&S.length===0)return!1;if(x=A,A!==null){let _=A.width,M=A.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return y===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Ei,!0},this.hasRenderPass=function(){return y},this.end=function(T,A){T.toneMapping=g,m=!0;let _=a,M=o;for(let R=0;R<S.length;R++){let E=S[R];E.enabled!==!1&&(E.render(T,M,_,A),E.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,f.defines={},lt.getTransfer(p)===_t&&(f.defines.SRGB_TRANSFER="");let R=rA[v];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(x),T.render(u,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var f_=new Dt,d_=new Wi(1,1),p_=new Ha(1),m_=new Er,g_=new Rr,v_=new Ws,Xx=[],qx=[],Yx=new Float32Array(16),Zx=new Float32Array(9),Jx=new Float32Array(4);function Ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xx[s];if(r===void 0&&(r=new Float32Array(s),Xx[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bd(i,e){let t=qx[e];t===void 0&&(t=new Int32Array(e),qx[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function oA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function cA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function hA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function uA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;Jx.set(n),i.uniformMatrix2fv(this.addr,!1,Jx),jt(t,n)}}function fA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;Zx.set(n),i.uniformMatrix3fv(this.addr,!1,Zx),jt(t,n)}}function dA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;Yx.set(n),i.uniformMatrix4fv(this.addr,!1,Yx),jt(t,n)}}function pA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function gA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function vA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function xA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _A(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function yA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function MA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function wd(i){return i.version===0&&(i.compareFunction=vd,i.needsUpdate=!0),i}function SA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wd(d_):r=f_,t.setTexture2D(e||r,s)}function bA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||g_,s)}function wA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wd(p_):r=v_,t.setTextureCube(e||r,s)}function AA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||m_,s)}function TA(i){switch(i){case 5126:return oA;case 35664:return lA;case 35665:return cA;case 35666:return hA;case 35674:return uA;case 35675:return fA;case 35676:return dA;case 5124:case 35670:return pA;case 35667:case 35671:return mA;case 35668:case 35672:return gA;case 35669:case 35673:return vA;case 5125:return xA;case 36294:return _A;case 36295:return yA;case 36296:return MA;case 35678:case 36198:case 36298:case 36306:case 35682:return SA;case 35679:case 36299:case 36307:return bA;case 35680:case 36300:case 36308:case 36293:return wA;case 36289:case 36303:case 36311:case 36292:return AA}}function EA(i,e){i.uniform1fv(this.addr,e)}function RA(i,e){let t=Ro(e,this.size,2);i.uniform2fv(this.addr,t)}function CA(i,e){let t=Ro(e,this.size,3);i.uniform3fv(this.addr,t)}function IA(i,e){let t=Ro(e,this.size,4);i.uniform4fv(this.addr,t)}function PA(i,e){let t=Ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function LA(i,e){let t=Ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function DA(i,e){let t=Ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function NA(i,e){i.uniform1iv(this.addr,e)}function UA(i,e){i.uniform2iv(this.addr,e)}function FA(i,e){i.uniform3iv(this.addr,e)}function OA(i,e){i.uniform4iv(this.addr,e)}function BA(i,e){i.uniform1uiv(this.addr,e)}function zA(i,e){i.uniform2uiv(this.addr,e)}function kA(i,e){i.uniform3uiv(this.addr,e)}function GA(i,e){i.uniform4uiv(this.addr,e)}function VA(i,e,t){let n=this.cache,s=e.length,r=bd(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=wd(d_):a=f_;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function HA(i,e,t){let n=this.cache,s=e.length,r=bd(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||g_,r[a])}function WA(i,e,t){let n=this.cache,s=e.length,r=bd(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=wd(p_):a=v_;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function XA(i,e,t){let n=this.cache,s=e.length,r=bd(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||m_,r[a])}function qA(i){switch(i){case 5126:return EA;case 35664:return RA;case 35665:return CA;case 35666:return IA;case 35674:return PA;case 35675:return LA;case 35676:return DA;case 5124:case 35670:return NA;case 35667:case 35671:return UA;case 35668:case 35672:return FA;case 35669:case 35673:return OA;case 5125:return BA;case 36294:return zA;case 36295:return kA;case 36296:return GA;case 35678:case 36198:case 36298:case 36306:case 35682:return VA;case 35679:case 36299:case 36307:return HA;case 35680:case 36300:case 36308:case 36293:return WA;case 36289:case 36303:case 36311:case 36292:return XA}}var Xm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=TA(t.type)}},qm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qA(t.type)}},Ym=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Hm=/(\w+)(\])?(\[|\.)?/g;function Kx(i,e){i.seq.push(e),i.map[e.id]=e}function YA(i,e,t){let n=i.name,s=n.length;for(Hm.lastIndex=0;;){let r=Hm.exec(n),a=Hm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kx(t,c===void 0?new Xm(o,i,e):new qm(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Ym(o),Kx(t,f)),t=f}}}var To=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);YA(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $x(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ZA=37297,JA=0;function KA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var jx=new $e;function $A(i){lt._getMatrix(jx,lt.workingColorSpace,i);let e=`mat3( ${jx.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Da:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qx(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+KA(i.getShaderSource(e),o)}else return r}function jA(i,e){let t=$A(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var QA={[ed]:"Linear",[td]:"Reinhard",[nd]:"Cineon",[id]:"ACESFilmic",[rd]:"AgX",[ad]:"Neutral",[sd]:"Custom"};function eT(i,e){let t=QA[e];return t===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sd=new L;function tT(){lt.getLuminanceCoefficients(Sd);let i=Sd.x.toFixed(4),e=Sd.y.toFixed(4),t=Sd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bh).join(`
`)}function iT(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sT(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function bh(i){return i!==""}function e_(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function t_(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zm(i){return i.replace(rT,aT)}function aT(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zm(t)}var oT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n_(i){return i.replace(oT,lT)}function lT(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function i_(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var cT={[po]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function hT(i){return cT[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uT={[Qs]:"ENVMAP_MODE_REFRACTION"};function fT(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uT[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dT={[mo]:"ENVMAP_BLENDING_MULTIPLY",[ym]:"ENVMAP_BLENDING_MIX",[Mm]:"ENVMAP_BLENDING_ADD"};function pT(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dT[i.combine]||"ENVMAP_BLENDING_NONE"}function mT(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=hT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fT(t),f=pT(t),u=nT(t),d=iT(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(bh).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(bh).join(`
`),m.length>0&&(m+=`
`)):(v=[i_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bh).join(`
`),m=[i_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?it.tonemapping_pars_fragment:"",t.toneMapping!==Ei?eT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,jA("linearToOutputTexel",t.outputColorSpace),tT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bh).join(`
`)),a=Zm(a),a=e_(a,t),a=t_(a,t),o=Zm(o),o=e_(o,t),o=t_(o,t),a=n_(a),o=n_(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+a,S=g+m+o,y=$x(s,s.VERTEX_SHADER,x),T=$x(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(T)||"",P=I.trim(),z=D.trim(),G=U.trim(),k=!0,re=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let V=Qx(s,y,"vertex"),Y=Qx(s,T,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+V+`
`+Y)}else P!==""?Ae("WebGLProgram: Program Info Log:",P):(z===""||G==="")&&(re=!1);re&&(E.diagnostics={runnable:k,programLog:P,vertexShader:{log:z,prefix:v},fragmentShader:{log:G,prefix:m}})}s.deleteShader(y),s.deleteShader(T),_=new To(s,p),M=sT(s,p)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,ZA)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=JA++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var gT=0,Jm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Km(e),t.set(e,n)),n}},Km=class{constructor(e){this.id=gT++,this.code=e,this.usedTimes=0}};function vT(i){return i===Ms||i===wo||i===Ao}function xT(i,e,t,n,s,r){let a=new Cr,o=new Jm,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,R,E,I,D){let U=E.fog,P=I.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||z,G),re=u[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&Ae("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,te=Y!==void 0?Y.length:0,X=0;P.morphAttributes.position!==void 0&&(X=1),P.morphAttributes.normal!==void 0&&(X=2),P.morphAttributes.color!==void 0&&(X=3);let ie,F,J,Q;if(re){let Ce=Ri[re];ie=Ce.vertexShader,F=Ce.fragmentShader}else{ie=_.vertexShader,F=_.fragmentShader;let Ce=o.getVertexShaderStage(_),wt=o.getFragmentShaderStage(_);o.update(_,Ce,wt),J=Ce.id,Q=wt.id}let oe=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),xe=I.isInstancedMesh===!0,Je=I.isBatchedMesh===!0,Le=!!_.map,We=!!_.matcap,Ve=!!k,j=Ve&&k.isPMREMTexture===!0,ce=!!_.aoMap,ue=!!_.lightMap,Ee=!!_.bumpMap&&_.wireframe===!1,Me=!!_.normalMap,Qe=!!_.displacementMap,Ne=!!_.emissiveMap,rt=!!_.metalnessMap,at=!!_.roughnessMap,ut=_.anisotropy>0,B=_.clearcoat>0,Gt=_.diffuseRoughness>0,tt=_.dispersion>0,pt=_.retroreflectivity>0,me=_.iridescence>0,St=_.sheen>0,He=_.transmission>0,qe=ut&&!!_.anisotropyMap,C=B&&!!_.clearcoatMap,b=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,he=Gt&&!!_.diffuseRoughnessMap,se=me&&!!_.iridescenceMap,ge=me&&!!_.iridescenceThicknessMap,be=St&&!!_.sheenColorMap,$=St&&!!_.sheenRoughnessMap,ee=!!_.specularMap,_e=!!_.specularColorMap,N=!!_.specularIntensityMap,ne=He&&!!_.transmissionMap,K=He&&!!_.thicknessMap,ye=!!_.gradientMap,pe=!!_.alphaMap,ve=_.alphaTest>0,Ge=!!_.alphaHash,st=!!_.extensions,de=Ei;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(de=i.toneMapping);let Xe=j?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,nt={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:F,defines:_.defines,customVertexShaderID:J,customFragmentShaderID:Q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:Je,batchingColor:Je&&I._colorsTexture!==null,instancing:xe,instancingColor:xe&&I.instanceColor!==null,instancingMorph:xe&&I.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Le,matcap:We,envMap:Ve,envMapMode:Ve&&k.mapping,envMapPMREM:j,envMapMaxLod:j?Xe.length-1:null,envMapSize:j?Xe[0].width:null,aoMap:ce,lightMap:ue,bumpMap:Ee,normalMap:Me,displacementMap:Qe,emissiveMap:Ne,normalMapObjectSpace:Me&&_.normalMapType===Em,normalMapTangentSpace:Me&&_.normalMapType===Ji,packedNormalMap:Me&&_.normalMapType===Ji&&vT(_.normalMap.format),metalnessMap:rt,roughnessMap:at,anisotropy:ut,anisotropyMap:qe,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:Gt,diffuseRoughnessMap:he,dispersion:tt,retroreflection:pt,iridescence:me,iridescenceMap:se,iridescenceThicknessMap:ge,sheen:St,sheenColorMap:be,sheenRoughnessMap:$,specularMap:ee,specularColorMap:_e,specularIntensityMap:N,transmission:He,transmissionMap:ne,thicknessMap:K,gradientMap:ye,opaque:_.transparent===!1&&_.blending===Gr&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:ve,alphaHash:Ge,combine:_.combine,mapUv:Le&&d(_.map.channel),aoMapUv:ce&&d(_.aoMap.channel),lightMapUv:ue&&d(_.lightMap.channel),bumpMapUv:Ee&&d(_.bumpMap.channel),normalMapUv:Me&&d(_.normalMap.channel),displacementMapUv:Qe&&d(_.displacementMap.channel),emissiveMapUv:Ne&&d(_.emissiveMap.channel),metalnessMapUv:rt&&d(_.metalnessMap.channel),roughnessMapUv:at&&d(_.roughnessMap.channel),anisotropyMapUv:qe&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:ee&&d(_.specularMap.channel),specularColorMapUv:_e&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:ne&&d(_.transmissionMap.channel),thicknessMapUv:K&&d(_.thicknessMap.channel),alphaMapUv:pe&&d(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Me||ut),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Le||pe),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:X,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Le&&_.map.isVideoTexture===!0&&lt.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&lt.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ln,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function v(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let M=u[_.type],R;if(M){let E=Ri[M];R=zm.clone(E.uniforms)}else R=_.uniforms;return R}function S(_,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new mT(i,M,_,s),c.push(R),h.set(M,R)),R}function y(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:A}}function _T(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function s_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function r_(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,m,g){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[e]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=p,x.materialVariant=a(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=m,x.group=g),e++,x}function l(u,d,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);let S=o(u,d,p,v,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(u,d,p,v,m,g){let x=o(u,d,p,v,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,d){t.length>1&&t.sort(u||yT),n.length>1&&n.sort(d||s_),s.length>1&&s.sort(d||s_)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function MT(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new r_,i.set(n,[a])):s>=r.length?(a=new r_,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ST(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ie};break;case"SpotLight":t={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function bT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wT=0;function AT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function TT(i){let e=new ST,t=bT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ke,a=new Ke;function o(c){let h=0,f=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,x=0,S=0,y=0,T=0,A=0,_=0,M=0,R=0,E=0;c.sort(AT);for(let D=0,U=c.length;D<U;D++){let P=c[D],z=P.color,G=P.intensity,k=P.distance,re=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ms?re=P.shadow.map.texture:re=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*G,f+=z.g*G,u+=z.b*G;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],G);E++}else if(P.isSunLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,te=t.get(P);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=re;let X=Y.getViewportCount();for(let ie=0;ie<X;ie++)n.sunShadowMatrix[v+ie]=Y.getMatrix(ie),n.sunShadowCascade[v+ie]=Y._cascadeData[ie];v+=X,p++}n.sun[d]=V,d++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,te=t.get(P);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=V,m++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(z).multiplyScalar(G),V.distance=k,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[x]=V;let Y=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,Y.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[x]=Y.matrix,P.castShadow){let te=t.get(P);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,n.spotShadow[x]=te,n.spotShadowMap[x]=re,_++}x++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(z).multiplyScalar(G),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=V,S++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let Y=P.shadow,te=t.get(P);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,te.shadowCameraNear=Y.camera.near,te.shadowCameraFar=Y.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=re,n.pointShadowMatrix[g]=P.shadow.matrix,A++}n.point[g]=V,g++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(G),V.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[y]=V,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==S||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==A||I.numSpotShadows!==_||I.numSpotMaps!==M||I.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=x,I.rectAreaLength=S,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=A,I.numSpotShadows=_,I.numSpotMaps=M,I.numLightProbes=E,n.version=wT++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let y=c[x];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function a_(i){let e=new TT(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ET(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new a_(i),e.set(s,[o])):r>=a.length?(o=new a_(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var RT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,IT=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],PT=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],o_=new Ke,Sh=new L,Wm=new L;function LT(i,e,t){let n=new Hi,s=new ae,r=new ae,a=new ft,o=new no,l=new io,c={},h=t.maxTextureSize,f={[ys]:Sn,[Sn]:ys,[Ln]:Ln},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:RT,fragmentShader:CT}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Rt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=po;let g=this.type;this.render=function(A,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===tm&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=po);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending($s),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=g!==this.type;U&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=A.length;P<z;P++){let G=A[P],k=G.shadow;if(k===void 0){Ae("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let re=k.getFrameExtents();s.multiply(re),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===kr){if(G.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new an(s.x,s.y,{format:Ms,type:Gn,minFilter:At,magFilter:At,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new Wi(s.x,s.y,rn),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=Gi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=It,k.map.depthTexture.magFilter=It}else G.isPointLight?(k.map=new Eo(s.x),k.map.depthTexture=new Ha(s.x,Kn)):(k.map=new an(s.x,s.y),k.map.depthTexture=new Wi(s.x,s.y,Kn)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=Gi,this.type===po?(k.map.depthTexture.compareFunction=V?gd:md,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=It,k.map.depthTexture.magFilter=It);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Y=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,M);let te=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let X=0;X<Y;X++){let ie=k.getCamera(X);if(G.isPointLight){let F=k.camera,J=k.matrix,Q=G.distance||F.far;Q!==F.far&&(F.far=Q,F.updateProjectionMatrix()),Sh.setFromMatrixPosition(G.matrixWorld),F.position.copy(Sh),Wm.copy(F.position),Wm.add(IT[X]),F.up.copy(PT[X]),F.lookAt(Wm),F.updateMatrixWorld(),J.makeTranslation(-Sh.x,-Sh.y,-Sh.z),o_.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),k._frustum.setFromProjectionMatrix(o_,F.coordinateSystem,F.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,X),i.clear();else{X===0&&(i.setRenderTarget(k.map),i.clear());let F=k.getViewport(X);a.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),D.viewport(a)}n=k.getFrustum(X),y(_,M,ie,G,te,this.type)}k.isPointLightShadow!==!0&&this.type===kr&&x(k,M),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,I)};function x(A,_){let M=e.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new an(s.x,s.y,{format:Ms,type:Gn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,M,u,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,M,d,v,null)}function S(A,_,M,R){let E=null,I=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)E=I;else if(E=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=E.uuid,U=_.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let z=P[U];z===void 0&&(z=E.clone(),P[U]=z,_.addEventListener("dispose",T)),E=z}if(E.visible=_.visible,E.wireframe=_.wireframe,R===kr?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:f[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=M}return E}function y(A,_,M,R,E,I){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===kr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let P=e.update(A),z=A.material;if(Array.isArray(z)){let G=P.groups;for(let k=0,re=G.length;k<re;k++){let V=G[k],Y=z[V.materialIndex];if(Y&&Y.visible){let te=S(A,Y,R,I);A.onBeforeShadow(i,A,_,M,P,te,V),i.renderBufferDirect(M,null,P,te,A,V),A.onAfterShadow(i,A,_,M,P,te,V)}}}else if(z.visible){let G=S(A,z,R,I);A.onBeforeShadow(i,A,_,M,P,G,null),i.renderBufferDirect(M,null,P,G,A,null),A.onAfterShadow(i,A,_,M,P,G,null)}}let U=A.children;for(let P=0,z=U.length;P<z;P++)y(U[P],_,M,R,E,I)}function T(A){A.target.removeEventListener("dispose",T);for(let M in c){let R=c[M],E=A.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function DT(i,e){function t(){let N=!1,ne=new ft,K=null,ye=new ft(0,0,0,0);return{setMask:function(pe){K!==pe&&!N&&(i.colorMask(pe,pe,pe,pe),K=pe)},setLocked:function(pe){N=pe},setClear:function(pe,ve,Ge,st,de){de===!0&&(pe*=st,ve*=st,Ge*=st),ne.set(pe,ve,Ge,st),ye.equals(ne)===!1&&(i.clearColor(pe,ve,Ge,st),ye.copy(ne))},reset:function(){N=!1,K=null,ye.set(-1,0,0,0)}}}function n(){let N=!1,ne=!1,K=null,ye=null,pe=null;return{setReversed:function(ve){if(ne!==ve){let Ge=e.get("EXT_clip_control");ve?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ne=ve;let st=pe;pe=null,this.setClear(st)}},getReversed:function(){return ne},setTest:function(ve){ve?le(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(ve){K!==ve&&!N&&(i.depthMask(ve),K=ve)},setFunc:function(ve){if(ne&&(ve=Cx[ve]),ye!==ve){switch(ve){case Sl:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=ve}},setLocked:function(ve){N=ve},setClear:function(ve){pe!==ve&&(pe=ve,ne&&(ve=1-ve),i.clearDepth(ve))},reset:function(){N=!1,K=null,ye=null,pe=null,ne=!1}}}function s(){let N=!1,ne=null,K=null,ye=null,pe=null,ve=null,Ge=null,st=null,de=null;return{setTest:function(Xe){N||(Xe?le(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(Xe){ne!==Xe&&!N&&(i.stencilMask(Xe),ne=Xe)},setFunc:function(Xe,nt,Ce){(K!==Xe||ye!==nt||pe!==Ce)&&(i.stencilFunc(Xe,nt,Ce),K=Xe,ye=nt,pe=Ce)},setOp:function(Xe,nt,Ce){(ve!==Xe||Ge!==nt||st!==Ce)&&(i.stencilOp(Xe,nt,Ce),ve=Xe,Ge=nt,st=Ce)},setLocked:function(Xe){N=Xe},setClear:function(Xe){de!==Xe&&(i.clearStencil(Xe),de=Xe)},reset:function(){N=!1,ne=null,K=null,ye=null,pe=null,ve=null,Ge=null,st=null,de=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],v=null,m=!1,g=null,x=null,S=null,y=null,T=null,A=null,_=null,M=new Ie(0,0,0),R=0,E=!1,I=null,D=null,U=null,P=null,z=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,re=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=re>=1):V.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=re>=2);let Y=null,te={},X=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),F=new ft().fromArray(X),J=new ft().fromArray(ie);function Q(N,ne,K,ye){let pe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(N,ve),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<K;Ge++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ne+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ve}let oe={};oe[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(Ar),Ee(!1),Me(Zf),le(i.CULL_FACE),ce($s);function le(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function xe(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Je(N,ne){return u[N]!==ne?(i.bindFramebuffer(N,ne),u[N]=ne,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ne),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Le(N,ne){let K=p,ye=!1;if(N){K=d.get(ne),K===void 0&&(K=[],d.set(ne,K));let pe=N.textures;if(K.length!==pe.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ge=pe.length;ve<Ge;ve++)K[ve]=i.COLOR_ATTACHMENT0+ve;K.length=pe.length,ye=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ye=!0);ye&&i.drawBuffers(K)}function We(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let Ve={[js]:i.FUNC_ADD,[im]:i.FUNC_SUBTRACT,[sm]:i.FUNC_REVERSE_SUBTRACT};Ve[rm]=i.MIN,Ve[am]=i.MAX;let j={[om]:i.ZERO,[lm]:i.ONE,[cm]:i.SRC_COLOR,[jf]:i.SRC_ALPHA,[mm]:i.SRC_ALPHA_SATURATE,[dm]:i.DST_COLOR,[um]:i.DST_ALPHA,[hm]:i.ONE_MINUS_SRC_COLOR,[Qf]:i.ONE_MINUS_SRC_ALPHA,[pm]:i.ONE_MINUS_DST_COLOR,[fm]:i.ONE_MINUS_DST_ALPHA,[gm]:i.CONSTANT_COLOR,[vm]:i.ONE_MINUS_CONSTANT_COLOR,[xm]:i.CONSTANT_ALPHA,[_m]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(N,ne,K,ye,pe,ve,Ge,st,de,Xe){if(N===$s){m===!0&&(xe(i.BLEND),m=!1);return}if(m===!1&&(le(i.BLEND),m=!0),N!==nm){if(N!==g||Xe!==E){if((x!==js||T!==js)&&(i.blendEquation(i.FUNC_ADD),x=js,T=js),Xe)switch(N){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jf:i.blendFunc(i.ONE,i.ONE);break;case Kf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $f:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",N);break}else switch(N){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kf:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $f:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",N);break}S=null,y=null,A=null,_=null,M.set(0,0,0),R=0,g=N,E=Xe}return}pe=pe||ne,ve=ve||K,Ge=Ge||ye,(ne!==x||pe!==T)&&(i.blendEquationSeparate(Ve[ne],Ve[pe]),x=ne,T=pe),(K!==S||ye!==y||ve!==A||Ge!==_)&&(i.blendFuncSeparate(j[K],j[ye],j[ve],j[Ge]),S=K,y=ye,A=ve,_=Ge),(st.equals(M)===!1||de!==R)&&(i.blendColor(st.r,st.g,st.b,de),M.copy(st),R=de),g=N,E=!1}function ue(N,ne){N.side===Ln?xe(i.CULL_FACE):le(i.CULL_FACE);let K=N.side===Sn;ne&&(K=!K),Ee(K),N.blending===Gr&&N.transparent===!1?ce($s):ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ye=N.stencilWrite;o.setTest(ye),ye&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ne(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function Me(N){N!==Qp?(le(i.CULL_FACE),N!==D&&(N===Zf?i.cullFace(i.BACK):N===em?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),D=N}function Qe(N){N!==U&&(k&&i.lineWidth(N),U=N)}function Ne(N,ne,K){N?(le(i.POLYGON_OFFSET_FILL),(P!==ne||z!==K)&&(P=ne,z=K,a.getReversed()&&(ne=-ne,K=-K),i.polygonOffset(ne,K))):xe(i.POLYGON_OFFSET_FILL)}function rt(N){N?le(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function at(N){N===void 0&&(N=i.TEXTURE0+G-1),Y!==N&&(i.activeTexture(N),Y=N)}function ut(N,ne,K){K===void 0&&(Y===null?K=i.TEXTURE0+G-1:K=Y);let ye=te[K];ye===void 0&&(ye={type:void 0,texture:void 0},te[K]=ye),(ye.type!==N||ye.texture!==ne)&&(Y!==K&&(i.activeTexture(K),Y=K),i.bindTexture(N,ne||oe[N]),ye.type=N,ye.texture=ne)}function B(){let N=te[Y];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function pt(){try{i.texSubImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function me(){try{i.texSubImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function qe(){try{i.texStorage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function b(){try{i.texImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function W(){try{i.texImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function he(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function se(N,ne){f[N]!==ne&&(i.pixelStorei(N,ne),f[N]=ne)}function ge(N){F.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),F.copy(N))}function be(N){J.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function $(N,ne){let K=c.get(ne);K===void 0&&(K=new WeakMap,c.set(ne,K));let ye=K.get(N);ye===void 0&&(ye=i.getUniformBlockIndex(ne,N.name),i.uniformBlockBinding(ne,ye,ye),K.set(N,ye))}function ee(N,ne,K){let pe=c.get(ne).get(N);l[pe]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,K),l[pe]=K)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Y=null,te={},u={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,x=null,S=null,y=null,T=null,A=null,_=null,M=new Ie(0,0,0),R=0,E=!1,I=null,D=null,U=null,P=null,z=null,F.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:xe,bindFramebuffer:Je,drawBuffers:Le,useProgram:We,setBlending:ce,setMaterial:ue,setFlipSided:Ee,setCullFace:Me,setLineWidth:Qe,setPolygonOffset:Ne,setScissorTest:rt,activeTexture:at,bindTexture:ut,unbindTexture:B,compressedTexImage2D:Gt,compressedTexImage3D:tt,texImage2D:b,texImage3D:W,pixelStorei:se,getParameter:he,updateUBOMapping:$,uniformBlockBinding:ee,texStorage2D:qe,texStorage3D:C,texSubImage2D:pt,texSubImage3D:me,compressedTexSubImage2D:St,compressedTexSubImage3D:He,scissor:ge,viewport:be,reset:_e}}function NT(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):Na("canvas")}function x(C,b,W){let he=1,se=qe(C);if((se.width>W||se.height>W)&&(he=W/Math.max(se.width,se.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(he*se.width),be=Math.floor(he*se.height);u===void 0&&(u=g(ge,be));let $=b?g(ge,be):u;return $.width=ge,$.height=be,$.getContext("2d").drawImage(C,0,0,ge,be),Ae("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ge+"x"+be+")."),$}else return"data"in C&&Ae("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function S(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,b,W,he,se,ge=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let be;he&&(be=e.get("EXT_texture_norm16"),be||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===i.RED&&(W===i.FLOAT&&($=i.R32F),W===i.HALF_FLOAT&&($=i.R16F),W===i.UNSIGNED_BYTE&&($=i.R8),W===i.UNSIGNED_SHORT&&be&&($=be.R16_EXT),W===i.SHORT&&be&&($=be.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.R8UI),W===i.UNSIGNED_SHORT&&($=i.R16UI),W===i.UNSIGNED_INT&&($=i.R32UI),W===i.BYTE&&($=i.R8I),W===i.SHORT&&($=i.R16I),W===i.INT&&($=i.R32I)),b===i.RG&&(W===i.FLOAT&&($=i.RG32F),W===i.HALF_FLOAT&&($=i.RG16F),W===i.UNSIGNED_BYTE&&($=i.RG8),W===i.UNSIGNED_SHORT&&be&&($=be.RG16_EXT),W===i.SHORT&&be&&($=be.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RG8UI),W===i.UNSIGNED_SHORT&&($=i.RG16UI),W===i.UNSIGNED_INT&&($=i.RG32UI),W===i.BYTE&&($=i.RG8I),W===i.SHORT&&($=i.RG16I),W===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGB8UI),W===i.UNSIGNED_SHORT&&($=i.RGB16UI),W===i.UNSIGNED_INT&&($=i.RGB32UI),W===i.BYTE&&($=i.RGB8I),W===i.SHORT&&($=i.RGB16I),W===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGBA8UI),W===i.UNSIGNED_SHORT&&($=i.RGBA16UI),W===i.UNSIGNED_INT&&($=i.RGBA32UI),W===i.BYTE&&($=i.RGBA8I),W===i.SHORT&&($=i.RGBA16I),W===i.INT&&($=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&be&&($=be.RGB16_EXT),W===i.SHORT&&be&&($=be.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),b===i.RGBA){let ee=ge?Da:lt.getTransfer(se);W===i.FLOAT&&($=i.RGBA32F),W===i.HALF_FLOAT&&($=i.RGBA16F),W===i.UNSIGNED_BYTE&&($=ee===_t?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&be&&($=be.RGBA16_EXT),W===i.SHORT&&be&&($=be.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(C,b){let W;return C?b===null||b===Kn||b===er?W=i.DEPTH24_STENCIL8:b===rn?W=i.DEPTH32F_STENCIL8:b===Hr&&(W=i.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Kn||b===er?W=i.DEPTH_COMPONENT24:b===rn?W=i.DEPTH_COMPONENT32F:b===Hr&&(W=i.DEPTH_COMPONENT16),W}function M(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==It&&C.minFilter!==At?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){let b=new WeakRef(C);n.get(C).__ref=b,p.add(b),v.register(C,b,b)}function E(C){let b=n.get(C).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function I(C){U(C.target)}function D(C){P(C.target)}function U(C){C.removeEventListener("dispose",I),E(C),G(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function P(C){C.removeEventListener("dispose",D),E(C),re(C)}function z(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):U(b))}p.clear(),f.clear()}function G(C){let b=n.get(C);if(b.__webglInit===void 0)return;let W=C.source,he=d.get(W);if(he){let se=he[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&k(C),Object.keys(he).length===0&&d.delete(W)}n.remove(C)}function k(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let W=C.source,he=d.get(W);delete he[b.__cacheKey],a.memory.textures--}function re(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&U(W),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(b.__webglFramebuffer[se]))for(let ge=0;ge<b.__webglFramebuffer[se].length;ge++)i.deleteFramebuffer(b.__webglFramebuffer[se][ge]);else i.deleteFramebuffer(b.__webglFramebuffer[se]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[se])}else{if(Array.isArray(b.__webglFramebuffer))for(let se=0;se<b.__webglFramebuffer.length;se++)i.deleteFramebuffer(b.__webglFramebuffer[se]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let se=0;se<b.__webglColorRenderbuffer.length;se++)b.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[se]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let he=C.textures;for(let se=0,ge=he.length;se<ge;se++){let be=n.get(he[se]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(he[se])}n.remove(C)}let V=0;function Y(){V=0}function te(){return V}function X(C){V=C}function ie(){let C=V;return C>=s.maxTextures&&Ae("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function F(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function J(C,b){let W=n.get(C);if(C.isVideoTexture&&St(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let he=C.image;if(he===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(W,C,b);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function Q(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ue(W,C,b);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function oe(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ue(W,C,b);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function le(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Ee(W,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let xe={[zs]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},Je={[It]:i.NEAREST,[od]:i.NEAREST_MIPMAP_NEAREST,[Vr]:i.NEAREST_MIPMAP_LINEAR,[At]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},Le={[Cm]:i.NEVER,[vd]:i.ALWAYS,[Im]:i.LESS,[md]:i.LEQUAL,[Pm]:i.EQUAL,[gd]:i.GEQUAL,[Lm]:i.GREATER,[Dm]:i.NOTEQUAL};function We(C,b){if(b.type===rn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===At||b.magFilter===xo||b.magFilter===Vr||b.magFilter===ri||b.minFilter===At||b.minFilter===xo||b.minFilter===Vr||b.minFilter===ri)&&Ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,xe[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,xe[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,xe[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Je[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Je[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===It||b.minFilter!==Vr&&b.minFilter!==ri||b.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ve(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",I),R(b));let he=b.source,se=d.get(he);se===void 0&&(se={},d.set(he,se));let ge=F(b);if(ge!==C.__cacheKey){se[ge]===void 0&&(se[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),se[ge].usedTimes++;let be=se[C.__cacheKey];be!==void 0&&(se[C.__cacheKey].usedTimes--,be.usedTimes===0&&k(b)),C.__cacheKey=ge,C.__webglTexture=se[ge].texture}return W}function j(C,b,W){return Math.floor(Math.floor(C/W)/b)}function ce(C,b,W,he){let ge=C.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,he,b.data);else{ge.sort((N,ne)=>N.start-ne.start);let be=0;for(let N=1;N<ge.length;N++){let ne=ge[be],K=ge[N],ye=ne.start+ne.count,pe=j(K.start,b.width,4),ve=j(ne.start,b.width,4);K.start<=ye+1&&pe===ve&&j(K.start+K.count-1,b.width,4)===pe?ne.count=Math.max(ne.count,K.start+K.count-ne.start):(++be,ge[be]=K)}ge.length=be+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let N=0,ne=ge.length;N<ne;N++){let K=ge[N],ye=Math.floor(K.start/4),pe=Math.ceil(K.count/4),ve=ye%b.width,Ge=Math.floor(ye/b.width),st=pe,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,ve,Ge,st,de,W,he,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function ue(C,b,W){let he=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(he=i.TEXTURE_3D);let se=Ve(C,b),ge=b.source;t.bindTexture(he,C.__webglTexture,i.TEXTURE0+W);let be=n.get(ge);if(ge.version!==be.__version||se===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let de=lt.getPrimaries(lt.workingColorSpace),Xe=b.colorSpace===ai?null:lt.getPrimaries(b.colorSpace),nt=b.colorSpace===ai||de===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=x(b.image,!1,s.maxTextureSize);ee=He(b,ee);let _e=r.convert(b.format,b.colorSpace),N=r.convert(b.type),ne=A(b.internalFormat,_e,N,b.normalized,b.colorSpace,b.isVideoTexture);We(he,b);let K,ye=b.mipmaps,pe=b.isVideoTexture!==!0,ve=be.__version===void 0||se===!0,Ge=ge.dataReady,st=M(b,ee);if(b.isDepthTexture)ne=_(b.format===Zi,b.type),ve&&(pe?t.texStorage2D(i.TEXTURE_2D,1,ne,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,ne,ee.width,ee.height,0,_e,N,null));else if(b.isDataTexture)if(ye.length>0){pe&&ve&&t.texStorage2D(i.TEXTURE_2D,st,ne,ye[0].width,ye[0].height);for(let de=0,Xe=ye.length;de<Xe;de++)K=ye[de],pe?Ge&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,K.width,K.height,_e,N,K.data):t.texImage2D(i.TEXTURE_2D,de,ne,K.width,K.height,0,_e,N,K.data);b.generateMipmaps=!1}else pe?(ve&&t.texStorage2D(i.TEXTURE_2D,st,ne,ee.width,ee.height),Ge&&ce(b,ee,_e,N)):t.texImage2D(i.TEXTURE_2D,0,ne,ee.width,ee.height,0,_e,N,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){pe&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,ne,ye[0].width,ye[0].height,ee.depth);for(let de=0,Xe=ye.length;de<Xe;de++)if(K=ye[de],b.format!==un)if(_e!==null)if(pe){if(Ge)if(b.layerUpdates.size>0){let nt=yd(K.width,K.height,b.format,b.type);for(let Ce of b.layerUpdates){let wt=K.data.subarray(Ce*nt/K.data.BYTES_PER_ELEMENT,(Ce+1)*nt/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ce,K.width,K.height,1,_e,wt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,K.width,K.height,ee.depth,_e,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,ne,K.width,K.height,ee.depth,0,K.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,K.width,K.height,ee.depth,_e,N,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,ne,K.width,K.height,ee.depth,0,_e,N,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{pe&&ve&&t.texStorage2D(i.TEXTURE_2D,st,ne,ye[0].width,ye[0].height);for(let de=0,Xe=ye.length;de<Xe;de++)K=ye[de],b.format!==un?_e!==null?pe?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,K.width,K.height,_e,K.data):t.compressedTexImage2D(i.TEXTURE_2D,de,ne,K.width,K.height,0,K.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ge&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,K.width,K.height,_e,N,K.data):t.texImage2D(i.TEXTURE_2D,de,ne,K.width,K.height,0,_e,N,K.data)}else if(b.isDataArrayTexture)if(pe){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,ne,ee.width,ee.height,ee.depth),Ge)if(b.layerUpdates.size>0){let de=yd(ee.width,ee.height,b.format,b.type);for(let Xe of b.layerUpdates){let nt=ee.data.subarray(Xe*de/ee.data.BYTES_PER_ELEMENT,(Xe+1)*de/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,ee.width,ee.height,1,_e,N,nt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,N,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,ee.width,ee.height,ee.depth,0,_e,N,ee.data);else if(b.isData3DTexture)pe?(ve&&t.texStorage3D(i.TEXTURE_3D,st,ne,ee.width,ee.height,ee.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,N,ee.data)):t.texImage3D(i.TEXTURE_3D,0,ne,ee.width,ee.height,ee.depth,0,_e,N,ee.data);else if(b.isFramebufferTexture){if(ve)if(pe)t.texStorage2D(i.TEXTURE_2D,st,ne,ee.width,ee.height);else{let de=ee.width,Xe=ee.height;for(let nt=0;nt<st;nt++)t.texImage2D(i.TEXTURE_2D,nt,ne,de,Xe,0,_e,N,null),de>>=1,Xe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),ee.parentNode!==de){de.appendChild(ee),f.add(b),de.onpaint=Xe=>{let nt=Xe.changedElements;for(let Ce of f)nt.includes(Ce.image)&&(Ce.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let nt=i.RGBA,Ce=i.RGBA,wt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,nt,Ce,wt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(pe&&ve){let de=qe(ye[0]);t.texStorage2D(i.TEXTURE_2D,st,ne,de.width,de.height)}for(let de=0,Xe=ye.length;de<Xe;de++)K=ye[de],pe?Ge&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,_e,N,K):t.texImage2D(i.TEXTURE_2D,de,ne,_e,N,K);b.generateMipmaps=!1}else if(pe){if(ve){let de=qe(ee);t.texStorage2D(i.TEXTURE_2D,st,ne,de.width,de.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,N,ee)}else t.texImage2D(i.TEXTURE_2D,0,ne,_e,N,ee);S(b)&&b.mipmapsAutoUpdate===!0&&y(he),be.__version=ge.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ee(C,b,W){if(b.image.length!==6)return;let he=Ve(C,b),se=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let ge=n.get(se);if(se.version!==ge.__version||he===!0){t.activeTexture(i.TEXTURE0+W);let be=lt.getPrimaries(lt.workingColorSpace),$=b.colorSpace===ai?null:lt.getPrimaries(b.colorSpace),ee=b.colorSpace===ai||be===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let _e=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,ne=[];for(let Ce=0;Ce<6;Ce++)!_e&&!N?ne[Ce]=x(b.image[Ce],!0,s.maxCubemapSize):ne[Ce]=N?b.image[Ce].image:b.image[Ce],ne[Ce]=He(b,ne[Ce]);let K=ne[0],ye=r.convert(b.format,b.colorSpace),pe=r.convert(b.type),ve=A(b.internalFormat,ye,pe,b.normalized,b.colorSpace),Ge=b.isVideoTexture!==!0,st=ge.__version===void 0||he===!0,de=se.dataReady,Xe=M(b,K);We(i.TEXTURE_CUBE_MAP,b);let nt;if(b.isDepthTexture){if(ve=_(b.format===Zi,b.type),st)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,K.width,K.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ve,K.width,K.height,0,ye,pe,null)}else if(_e){Ge&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ve,K.width,K.height);for(let Ce=0;Ce<6;Ce++){nt=ne[Ce].mipmaps;for(let wt=0;wt<nt.length;wt++){let Qt=nt[wt];b.format!==un?ye!==null?Ge?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt,0,0,Qt.width,Qt.height,ye,Qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt,ve,Qt.width,Qt.height,0,Qt.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt,0,0,Qt.width,Qt.height,ye,pe,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt,ve,Qt.width,Qt.height,0,ye,pe,Qt.data)}}}else{if(nt=b.mipmaps,Ge&&st){nt.length>0&&Xe++;let Ce=qe(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ve,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(N){Ge?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ne[Ce].width,ne[Ce].height,ye,pe,ne[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ve,ne[Ce].width,ne[Ce].height,0,ye,pe,ne[Ce].data);for(let wt=0;wt<nt.length;wt++){let Cs=nt[wt].image[Ce].image;Ge?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt+1,0,0,Cs.width,Cs.height,ye,pe,Cs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt+1,ve,Cs.width,Cs.height,0,ye,pe,Cs.data)}}else{Ge?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ye,pe,ne[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ve,ye,pe,ne[Ce]);for(let wt=0;wt<nt.length;wt++){let Qt=nt[wt];Ge?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt+1,0,0,ye,pe,Qt.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt+1,ve,ye,pe,Qt.image[Ce])}}}S(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ge.__version=se.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Me(C,b,W,he,se,ge){let be=r.convert(W.format,W.colorSpace),$=r.convert(W.type),ee=A(W.internalFormat,be,$,W.normalized,W.colorSpace),_e=n.get(b),N=n.get(W);if(N.__renderTarget=b,!_e.__hasExternalTextures){let ne=Math.max(1,b.width>>ge),K=Math.max(1,b.height>>ge);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ge,ee,ne,K,b.depth,0,be,$,null):t.texImage2D(se,ge,ee,ne,K,0,be,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,se,N.__webglTexture,0,pt(b)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,se,N.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let he=b.depthTexture,se=he&&he.isDepthTexture?he.type:null,ge=_(b.stencilBuffer,se),be=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(b),ge,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(b),ge,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ge,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,C)}else{let he=b.textures;for(let se=0;se<he.length;se++){let ge=he[se],be=r.convert(ge.format,ge.colorSpace),$=r.convert(ge.type),ee=A(ge.internalFormat,be,$,ge.normalized,ge.colorSpace);me(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(b),ee,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(b),ee,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ee,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(C,b,W){let he=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(b.depthTexture);se.__renderTarget=b;let ge=he?b.depthTexture.image[0]:b.depthTexture.image;(!se.__webglTexture||ge.width!==b.width||ge.height!==b.height)&&(ge.width=b.width,ge.height=b.height,b.depthTexture.needsUpdate=!0),he?le(b.depthTexture,0):J(b.depthTexture,0);let be=se.__webglTexture,$=pt(b),ee=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,_e=b.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Gi)me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ee,be,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ee,be,0);else if(b.depthTexture.format===Zi)me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ee,be,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ee,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(C){let b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let he=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),he){let se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,he.removeEventListener("dispose",se)};he.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=he}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let he=0;he<6;he++)Ne(b.__webglFramebuffer[he],C,he);else C.texture.mipmaps.length>0?Ne(b.__webglFramebuffer[0],C,0):Ne(b.__webglFramebuffer,C,0);else if(W){b.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[he]),b.__webglDepthbuffer[he]===void 0)b.__webglDepthbuffer[he]=i.createRenderbuffer(),Qe(b.__webglDepthbuffer[he],C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Qe(b.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(C,b,W){let he=n.get(C);b!==void 0&&Me(he.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&rt(C)}function ut(C){let b=C.texture,W=n.get(C),he=n.get(b);C.addEventListener("dispose",D),R(C);let se=C.textures,ge=C.isWebGLCubeRenderTarget===!0,be=se.length>1;if(be||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=b.version,a.memory.textures++),ge){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let ee=0;ee<b.mipmaps.length;ee++)W.__webglFramebuffer[$][ee]=i.createFramebuffer()}else W.__webglFramebuffer[$]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)W.__webglFramebuffer[$]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(be)for(let $=0,ee=se.length;$<ee;$++){let _e=n.get(se[$]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&me(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<se.length;$++){let ee=se[$];W.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let _e=r.convert(ee.format,ee.colorSpace),N=r.convert(ee.type),ne=A(ee.internalFormat,_e,N,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),K=pt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,ne,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,W.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),We(i.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)Me(W.__webglFramebuffer[$][ee],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ee);else Me(W.__webglFramebuffer[$],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(be){for(let $=0,ee=se.length;$<ee;$++){let _e=se[$],N=n.get(_e),ne=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,N.__webglTexture),We(ne,_e),Me(W.__webglFramebuffer,C,_e,i.COLOR_ATTACHMENT0+$,ne,0),S(_e)&&y(ne)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,he.__webglTexture),We($,b),b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)Me(W.__webglFramebuffer[ee],C,b,i.COLOR_ATTACHMENT0,$,ee);else Me(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,$,0);S(b)?y($):b.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&rt(C)}function B(C){let b=C.textures;for(let W=0,he=b.length;W<he;W++){let se=b[W];if(S(se)&&se.mipmapsAutoUpdate===!0){let ge=T(C),be=n.get(se).__webglTexture;t.bindTexture(ge,be),y(ge),t.unbindTexture()}}}let Gt=[];function tt(C){if(C.samples>0){if(me(C)===!1){let b=C.textures,W=C.width,he=C.height,se=i.COLOR_BUFFER_BIT,ge=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(C),$=b.length>1;if($)for(let _e=0;_e<b.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let N=n.get(b[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,W,he,0,0,W,he,se,i.NEAREST),l===!0&&(Gt.length=0,Gt.push(i.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Gt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let _e=0;_e<b.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let N=n.get(b[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function pt(C){return Math.min(s.maxSamples,C.samples)}function me(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function He(C,b){let W=C.colorSpace,he=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==La&&W!==ai&&(lt.getTransfer(W)===_t?(he!==un||se!==pn)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",W)),b}function qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=Y,this.getTextureUnits=te,this.setTextureUnits=X,this.setTexture2D=J,this.setTexture2DArray=Q,this.setTexture3D=oe,this.setTextureCube=le,this.rebindTextures=at,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=me,this.dispose=z}function x_(i,e){function t(n,s=ai){let r,a=lt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ud)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ld)return i.BYTE;if(n===cd)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===zc)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===fd)return i.ALPHA;if(n===dd)return i.RGB;if(n===un)return i.RGBA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Wr)return i.RED;if(n===_o)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===yo||n===Mo||n===So||n===bo)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wc||n===Xc||n===qc||n===Yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zc||n===Jc||n===Kc||n===$c||n===jc||n===wo||n===Qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zc||n===Jc)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$c)return r.COMPRESSED_R11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return r.COMPRESSED_RG11_EAC;if(n===Qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===eh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===th)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ih)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ah)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ch)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ph||n===mh||n===gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ph)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vh||n===xh||n===Ao||n===_h)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var UT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FT=`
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

}`,$m=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:UT,fragmentShader:FT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jm=class extends zn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new $m,g={},x=t.getContextAttributes(),S=null,y=null,T=[],A=[],_=new ae,M=null,R=null,E=new Ht;E.viewport=new ft;let I=new Ht;I.viewport=new ft;let D=[E,I],U=new Lc,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let J=T[F];return J===void 0&&(J=new Ir,T[F]=J),J.getTargetRaySpace()},this.getControllerGrip=function(F){let J=T[F];return J===void 0&&(J=new Ir,T[F]=J),J.getGripSpace()},this.getHand=function(F){let J=T[F];return J===void 0&&(J=new Ir,T[F]=J),J.getHandSpace()};function G(F){let J=A.indexOf(F.inputSource);if(J===-1)return;let Q=T[J];Q!==void 0&&(Q.update(F.inputSource,F.frame,c||a),Q.dispatchEvent({type:F.type,data:F.inputSource}))}function k(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",re);for(let F=0;F<T.length;F++){let J=A[F];J!==null&&(A[F]=null,T[F].disconnect(J))}P=null,z=null,m.reset();for(let F in g)delete g[F];if(e.setRenderTarget(S),d=null,u=null,f=null,s=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),R!==null){let F=R.camera;F.fov=R.fov,F.zoom=R.zoom,F.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",k),s.addEventListener("inputsourceschange",re),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,oe=null,le=null;x.depth&&(le=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=x.stencil?Zi:Gi,oe=x.stencil?er:Kn);let xe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(xe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new an(u.textureWidth,u.textureHeight,{format:un,type:pn,depthTexture:new Wi(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new an(d.framebufferWidth,d.framebufferHeight,{format:un,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(F){for(let J=0;J<F.removed.length;J++){let Q=F.removed[J],oe=A.indexOf(Q);oe>=0&&(A[oe]=null,T[oe].disconnect(Q))}for(let J=0;J<F.added.length;J++){let Q=F.added[J],oe=A.indexOf(Q);if(oe===-1){for(let xe=0;xe<T.length;xe++)if(xe>=A.length){A.push(Q),oe=xe;break}else if(A[xe]===null){A[xe]=Q,oe=xe;break}if(oe===-1)break}let le=T[oe];le&&le.connect(Q)}}function V(F,J){J===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(J.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let J=F.near,Q=F.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),U.near=I.near=E.near=J,U.far=I.far=E.far=Q,(P!==U.near||z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,z=U.far),U.layers.mask=F.layers.mask|6,E.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let oe=F.parent,le=U.cameras;V(U,oe);for(let xe=0;xe<le.length;xe++)V(le[xe],oe);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&F.isPerspectiveCamera&&(R={camera:F,fov:F.fov,zoom:F.zoom}),Y(F,U,oe)};function Y(F,J,Q){Q===null?F.matrix.copy(J.matrixWorld):(F.matrix.copy(Q.matrixWorld),F.matrix.invert(),F.matrix.multiply(J.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Tr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(F){l=F,u!==null&&(u.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(F){return g[F]};let te=null;function X(F,J){if(h=J.getViewerPose(c||a),p=J,h!==null){let Q=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let oe=!1;Q.length!==U.cameras.length&&(U.cameras.length=0,oe=!0);for(let Le=0;Le<Q.length;Le++){let We=Q[Le],Ve=null;if(d!==null)Ve=d.getViewport(We);else{let ce=f.getViewSubImage(u,We);Ve=ce.viewport,Le===0&&(e.setRenderTargetTextures(y,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(y))}let j=D[Le];j===void 0&&(j=new Ht,j.layers.enable(Le),j.viewport=new ft,D[Le]=j),j.matrix.fromArray(We.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(We.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Le===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),oe===!0&&U.cameras.push(j)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Le=f.getDepthInformation(Q[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(le&&le.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Le=0;Le<Q.length;Le++){let We=Q[Le].camera;if(We){let Ve=g[We];Ve||(Ve=new Wa,g[We]=Ve);let j=f.getCameraImage(We);Ve.sourceTexture=j}}}}for(let Q=0;Q<T.length;Q++){let oe=A[Q],le=T[Q];oe!==null&&le!==void 0&&le.update(oe,J,c||a)}te&&te(F,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let ie=new l_;ie.setAnimationLoop(X),this.setAnimationLoop=function(F){te=F},this.dispose=function(){}}},OT=new Ke,__=new $e;__.set(-1,0,0,0,1,0,0,0,1);function BT(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Bm(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),S=x.envMap,y=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(OT.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(__),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zT(i,e,t,n){let s={},r={};function a(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,S){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(x,T);let A=e.render.frame;r[x.id]!==A&&(c(x),r[x.id]=A)}function l(x){let S=i.createBuffer(),y=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],y=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,_=y.length;A<_;A++){let M=y[A];if(Array.isArray(M))for(let R=0,E=M.length;R<E;R++)h(M[R],A,R,T);else h(M,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,y,T){if(u(x,S,y,T)===!0){let A=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let R=0;R<_.length;R++){let E=_[R],I=v(E,!0);f(E,x.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,x.__data)}}function f(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function u(x,S,y,T){let A=x.value,_=S+"_"+y;if(Array.isArray(A)){T[_]===void 0&&(T[_]=[]);let M=T[_],R=!1;for(let E=0;E<A.length;E++)d(A[E],M,E)===!0&&(R=!0);return R}return d(A,T,_)}function d(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let T=S[y];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){let S=x.uniforms,y=0,T=16;for(let _=0,M=S.length;_<M;_++){let R=Array.isArray(S[_])?S[_]:[S[_]];for(let E=0,I=R.length;E<I;E++){let D=R[E],U=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(S[_])||Array.isArray(D.value),z=y;for(let k=0,re=U.length;k<re;k++){let V=U[k],Y=v(V,P),te=y%T,X=te%Y.boundary,ie=te+X;y+=X,ie!==0&&T-ie<Y.storage&&(y+=T-ie),k===0&&(z=y),y+=Y.storage}let G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((y-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let A=y%T;return A>0&&(y+=T-A),x.__size=y,x.__cache={},this}function v(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let S=x.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var kT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function GT(){return Ki===null&&(Ki=new hn(kT,16,16,Ms,Gn),Ki.name="DFG_LUT",Ki.minFilter=At,Ki.magFilter=At,Ki.wrapS=Cn,Ki.wrapT=Cn,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Ah=class{constructor(e={}){let{canvas:t=Nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=pn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,m=new Set([Hc,Vc,_o]),g=new Set([pn,Kn,Hr,er,kc,Gc]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,A=null,_=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,D=null,U=null,P=null,z=null;this._outputColorSpace=nn;let G=0,k=0,re=null,V=-1,Y=null,te=new ft,X=new ft,ie=null,F=new Ie(0),J=0,Q=t.width,oe=t.height,le=1,xe=null,Je=null,Le=new ft(0,0,Q,oe),We=new ft(0,0,Q,oe),Ve=!1,j=new Hi,ce=new Ga,ue=!1,Ee=!1,Me=new Ke,Qe=new L,Ne=new ft,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ut(){return re===null?le:1}let B=n;function Gt(w,O){return t.getContext(w,O)}let tt,pt,me,St,He,qe,C,b,W,he,se,ge,be,$,ee,_e,N,ne,K,ye,pe,ve,Ge;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),B===null){let O="webgl2";if(B=Gt(O,w),B===null)throw Gt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(w){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),ke("WebGLRenderer: "+w.message),w}function st(){tt=new Qw(B),tt.init(),pe=new x_(B,tt),pt=new Vw(B,tt,e,pe),me=new DT(B,tt),pt.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),U=B.createFramebuffer(),P=B.createFramebuffer(),z=B.createFramebuffer(),St=new nA(B),He=new _T,qe=new NT(B,tt,me,He,pt,pe,St),C=new jw(E),b=new sS(B),ve=new kw(B,b),W=new eA(B,b,St,ve),he=new sA(B,W,b,ve,St),ne=new iA(B,pt,qe),ee=new Hw(He),se=new xT(E,C,tt,pt,ve,ee),ge=new BT(E,He),be=new MT,$=new ET(tt),N=new zw(E,C,me,he,p,l),_e=new LT(E,he,pt),Ge=new zT(B,St,pt,me),K=new Gw(B,tt,St),ye=new tA(B,tt,St),St.programs=se.programs,E.capabilities=pt,E.extensions=tt,E.properties=He,E.renderLists=be,E.shadowMap=_e,E.state=me,E.info=St}v!==pn&&(R=new aA(v,t.width,t.height,o,s,r));let de=new jm(E,B);this.xr=de,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(w){w!==void 0&&(le=w,this.setSize(Q,oe,!1))},this.getSize=function(w){return w.set(Q,oe)},this.setSize=function(w,O,Z=!0){if(de.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=w,oe=O,t.width=Math.floor(w*le),t.height=Math.floor(O*le),Z===!0&&(t.style.width=w+"px",t.style.height=O+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Q*le,oe*le).floor()},this.setDrawingBufferSize=function(w,O,Z){Q=w,oe=O,le=Z,t.width=Math.floor(w*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(v===pn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(te)},this.getViewport=function(w){return w.copy(Le)},this.setViewport=function(w,O,Z,H){w.isVector4?Le.set(w.x,w.y,w.z,w.w):Le.set(w,O,Z,H),me.viewport(te.copy(Le).multiplyScalar(ut()).round())},this.getScissor=function(w){return w.copy(We)},this.setScissor=function(w,O,Z,H){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,O,Z,H),me.scissor(X.copy(We).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(w){me.setScissorTest(Ve=w)},this.setOpaqueSort=function(w){xe=w},this.setTransparentSort=function(w){Je=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Z=!0){let H=0;if(w){let q=!1;if(re!==null){let we=re.texture.format;q=m.has(we)}if(q){let we=re.texture.type,Ue=g.has(we),Se=N.getClearColor(),Pe=N.getClearAlpha(),ze=Se.r,et=Se.g,ct=Se.b;Ue?(x[0]=ze,x[1]=et,x[2]=ct,x[3]=Pe,B.clearBufferuiv(B.COLOR,0,x)):(S[0]=ze,S[1]=et,S[2]=ct,S[3]=Pe,B.clearBufferiv(B.COLOR,0,S))}else H|=B.COLOR_BUFFER_BIT}O&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),N.dispose(),be.dispose(),$.dispose(),qe.dispose(),He.dispose(),C.dispose(),he.dispose(),W.dispose(),ve.dispose(),Ge.dispose(),se.dispose(),de.dispose(),de.removeEventListener("sessionstart",zg),de.removeEventListener("sessionend",kg),lr.stop()};function Xe(w){w.preventDefault(),Ua("WebGLRenderer: Context Lost."),I=!0}function nt(){Ua("WebGLRenderer: Context Restored."),I=!1;let w=St.autoReset,O=_e.enabled,Z=_e.autoUpdate,H=_e.needsUpdate,q=_e.type;st(),St.autoReset=w,_e.enabled=O,_e.autoUpdate=Z,_e.needsUpdate=H,_e.type=q}function Ce(w){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wt(w){let O=w.target;O.removeEventListener("dispose",wt),Qt(O)}function Qt(w){Cs(w),He.remove(w)}function Cs(w){let O=He.get(w).programs;O!==void 0&&(O.forEach(function(Z){se.releaseProgram(Z)}),w.isShaderMaterial&&se.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Z,H,q,we){O===null&&(O=rt);let Ue=q.isMesh&&q.matrixWorld.determinantAffine()<0,Se=Oy(w,O,Z,H,q);me.setMaterial(H,Ue);let Pe=Z.index,ze=1;if(H.wireframe===!0){if(Pe=W.getWireframeAttribute(Z),Pe===void 0)return;ze=2}let et=Z.drawRange,ct=Z.attributes.position,Fe=et.start*ze,ht=(et.start+et.count)*ze;we!==null&&(Fe=Math.max(Fe,we.start*ze),ht=Math.min(ht,(we.start+we.count)*ze)),Pe!==null?(Fe=Math.max(Fe,0),ht=Math.min(ht,Pe.count)):ct!=null&&(Fe=Math.max(Fe,0),ht=Math.min(ht,ct.count));let qt=ht-Fe;if(qt<0||qt===1/0)return;ve.setup(q,H,Se,Z,Pe);let Et,Tt=K;if(Pe!==null&&(Et=b.get(Pe),Tt=ye,Tt.setIndex(Et)),q.isMesh)H.wireframe===!0?(me.setLineWidth(H.wireframeLinewidth*ut()),Tt.setMode(B.LINES)):Tt.setMode(B.TRIANGLES);else if(q.isLine){let gn=H.linewidth;gn===void 0&&(gn=1),me.setLineWidth(gn*ut()),q.isLineSegments?Tt.setMode(B.LINES):q.isLineLoop?Tt.setMode(B.LINE_LOOP):Tt.setMode(B.LINE_STRIP)}else q.isPoints?Tt.setMode(B.POINTS):q.isSprite&&Tt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let gn=q._multiDrawStarts,Oe=q._multiDrawCounts,En=q._multiDrawCount,vt=Pe?b.get(Pe).bytesPerElement:1,cr=He.get(H).currentProgram.getUniforms();for(let vn=0;vn<En;vn++)cr.setValue(B,"_gl_DrawID",vn),Tt.render(gn[vn]/vt,Oe[vn])}else if(q.isInstancedMesh)Tt.renderInstances(Fe,qt,q.count);else if(Z.isInstancedBufferGeometry){let gn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Oe=Math.min(Z.instanceCount,gn);Tt.renderInstances(Fe,qt,Oe)}else Tt.render(Fe,qt)};function Bg(w,O,Z,H){D!==null&&w.isNodeMaterial&&D.setObject(H,w),ue===!0&&ee.setState(w,Z,!1),w.transparent===!0&&w.side===Ln&&w.forceSinglePass===!1?(w.side=Sn,w.needsUpdate=!0,Qo(w,O,H),w.side=ys,w.needsUpdate=!0,Qo(w,O,H),w.side=Ln):Qo(w,O,H)}this.compile=function(w,O,Z=null){Z===null&&(Z=w),D!==null&&D.renderStart(w,O,Z),A=$.get(Z),A.init(O),M.push(A),Z.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),w!==Z&&w.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),A.setupLights(),D!==null&&D.updateLights(A.state.lightsArray),Ee=this.localClippingEnabled,ue=ee.init(this.clippingPlanes,Ee),ue===!0&&ee.setGlobalState(this.clippingPlanes,O),D!==null&&_e.render(A.state.shadowsArray,Z,O);let H=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let we=q.material;if(we)if(Array.isArray(we))for(let Ue=0;Ue<we.length;Ue++){let Se=we[Ue];Bg(Se,Z,O,q),H.add(Se)}else Bg(we,Z,O,q),H.add(we)}),A=M.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(w,O,Z=null){let H=this.compile(w,O,Z);return new Promise(q=>{function we(){if(H.forEach(function(Ue){let Pe=He.get(Ue).currentProgram;(Pe===void 0||Pe.isReady())&&H.delete(Ue)}),H.size===0){q(w);return}setTimeout(we,10)}tt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let qd=null;function Uy(w){qd&&qd(w)}function zg(){lr.stop()}function kg(){lr.start()}let lr=new l_;lr.setAnimationLoop(Uy),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(w){qd=w,de.setAnimationLoop(w),w===null?lr.stop():lr.start()},de.addEventListener("sessionstart",zg),de.addEventListener("sessionend",kg),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(w,O);let Z=de.enabled===!0&&de.isPresenting===!0,H=R!==null&&(re===null||Z)&&R.begin(E,re);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(O),O=de.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,O,re),A=$.get(w,M.length),A.init(O),A.state.textureUnits=qe.getTextureUnits(),M.push(A),Me.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ce.setFromArrayCamera(O):j.setFromProjectionMatrix(Me,Bn,O.reversedDepth),Ee=this.localClippingEnabled,ue=ee.init(this.clippingPlanes,Ee),T=be.get(w,_.length),T.init(),_.push(T),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ue=E.xr.getDepthSensingMesh();Ue!==null&&Yd(Ue,O,-1/0,E.sortObjects)}Yd(w,O,0,E.sortObjects),T.finish(),D!==null&&D.updateLights(A.state.lightsArray),E.sortObjects===!0&&T.sort(xe,Je),at=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,at&&N.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ue===!0&&ee.beginShadows();let q=A.state.shadowsArray;if(_e.render(q,w,O),ue===!0&&ee.endShadows(),(H&&R.hasRenderPass())===!1){let Ue=T.opaque,Se=T.transmissive;if(A.setupLights(),O.isArrayCamera){let Pe=O.cameras;if(Se.length>0)for(let ze=0,et=Pe.length;ze<et;ze++){let ct=Pe[ze];Vg(Ue,Se,w,ct)}at&&N.render(w);for(let ze=0,et=Pe.length;ze<et;ze++){let ct=Pe[ze];Gg(T,w,ct,ct.viewport)}}else Se.length>0&&Vg(Ue,Se,w,O),at&&N.render(w),Gg(T,w,O)}re!==null&&k===0&&(qe.updateMultisampleRenderTarget(re),qe.updateRenderTargetMipmap(re)),H&&R.end(E),w.isScene===!0&&w.onAfterRender(E,w,O),ve.resetDefaultState(),V=-1,Y=null,M.pop(),M.length>0?(A=M[M.length-1],qe.setTextureUnits(A.state.textureUnits),ue===!0&&ee.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,D!==null&&D.renderEnd()};function Yd(w,O,Z,H){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let Ue=O.isArrayCamera?ce:j;if(!w.frustumCulled||w.intersectsFrustum(Ue)){H&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Me);let Se=he.update(w),Pe=w.material;Pe.visible&&T.push(w,Se,Pe,Z,Ne.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Ue=O.isArrayCamera?ce:j;if(!w.frustumCulled||w.intersectsFrustum(Ue)){let Se=he.update(w),Pe=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ne.copy(Se.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(Me)),Array.isArray(Pe)){let ze=Se.groups;for(let et=0,ct=ze.length;et<ct;et++){let Fe=ze[et],ht=Pe[Fe.materialIndex];ht&&ht.visible&&T.push(w,Se,ht,Z,Ne.z,Fe,O)}}else Pe.visible&&T.push(w,Se,Pe,Z,Ne.z,null,O)}}}let we=w.children;for(let Ue=0,Se=we.length;Ue<Se;Ue++)Yd(we[Ue],O,Z,H)}function Gg(w,O,Z,H){let{opaque:q,transmissive:we,transparent:Ue}=w;A.setupLightsView(Z),ue===!0&&ee.setGlobalState(E.clippingPlanes,Z),H&&me.viewport(te.copy(H)),q.length>0&&Zh(q,O,Z),we.length>0&&Zh(we,O,Z),Ue.length>0&&Zh(Ue,O,Z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Vg(w,O,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let Fe=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new an(1,1,{generateMipmaps:!0,type:Fe?Gn:pn,minFilter:ri,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let we=A.state.transmissionRenderTarget[H.id],Ue=H.viewport||te;we.setSize(Ue.z*E.transmissionResolutionScale,Ue.w*E.transmissionResolutionScale);let Se=E.getRenderTarget(),Pe=E.getActiveCubeFace(),ze=E.getActiveMipmapLevel();E.setRenderTarget(we),E.getClearColor(F),J=E.getClearAlpha(),J<1&&E.setClearColor(16777215,.5),E.clear(),at&&N.render(Z);let et=E.toneMapping;E.toneMapping=Ei;let ct=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),ue===!0&&ee.setGlobalState(E.clippingPlanes,H),Zh(w,Z,H),qe.updateMultisampleRenderTarget(we),qe.updateRenderTargetMipmap(we),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ht=0,qt=O.length;ht<qt;ht++){let Et=O[ht],{object:Tt,geometry:gn,material:Oe,group:En}=Et;if(Oe.side===Ln&&Tt.layers.test(H.layers)){let vt=Oe.side;Oe.side=Sn,Oe.needsUpdate=!0,Hg(Tt,Z,H,gn,Oe,En),Oe.side=vt,Oe.needsUpdate=!0,Fe=!0}}Fe===!0&&(qe.updateMultisampleRenderTarget(we),qe.updateRenderTargetMipmap(we))}E.setRenderTarget(Se,Pe,ze),E.setClearColor(F,J),ct!==void 0&&(H.viewport=ct),E.toneMapping=et}function Zh(w,O,Z){let H=O.isScene===!0?O.overrideMaterial:null;for(let q=0,we=w.length;q<we;q++){let Ue=w[q],{object:Se,geometry:Pe,group:ze}=Ue,et=Ue.material;et.allowOverride===!0&&H!==null&&(et=H),Se.layers.test(Z.layers)&&Hg(Se,O,Z,Pe,et,ze)}}function Hg(w,O,Z,H,q,we){D!==null&&q.isNodeMaterial&&D.setObject(w,q),w.onBeforeRender(E,O,Z,H,q,we),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(E,O,Z,H,w,we),q.transparent===!0&&q.side===Ln&&q.forceSinglePass===!1?(q.side=Sn,q.needsUpdate=!0,E.renderBufferDirect(Z,O,H,q,w,we),q.side=ys,q.needsUpdate=!0,E.renderBufferDirect(Z,O,H,q,w,we),q.side=Ln):E.renderBufferDirect(Z,O,H,q,w,we),w.onAfterRender(E,O,Z,H,q,we)}function Wg(w){let O=0;for(let Z of w)Z.texture!==null&&O++;return O}function Qo(w,O,Z){O.isScene!==!0&&(O=rt);let H=He.get(w),q=A.state.lights,we=A.state.shadowsArray,Ue=q.state.version,Se=se.getParameters(w,q.state,we,O,Z,A.state.lightProbeGridArray),Pe=se.getProgramCacheKey(Se),ze=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let et=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=C.get(w.envMap||H.environment,et),H.envMapRotation=H.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",wt),ze=new Map,H.programs=ze,H.programVariants=new Map);let ct=ze.get(Pe);if(ct!==void 0){if(H.currentProgram===ct&&H.lightsStateVersion===Ue)return qg(w,Se),ct}else Se.uniforms=se.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,Z,Se),w.onBeforeCompile(Se,E),ct=se.acquireProgram(Se,Pe),ze.set(Pe,ct),H.uniforms=Se.uniforms;let Fe=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Fe.clippingPlanes=ee.uniform),qg(w,Se),H.needsLights=zy(w),H.lightsStateVersion=Ue,H.needsLights&&(Fe.ambientLightColor.value=q.state.ambient,Fe.lightProbe.value=q.state.probe,Fe.sunLights.value=q.state.sun,Fe.sunLightShadows.value=q.state.sunShadow,Fe.directionalLights.value=q.state.directional,Fe.directionalLightShadows.value=q.state.directionalShadow,Fe.spotLights.value=q.state.spot,Fe.spotLightShadows.value=q.state.spotShadow,Fe.rectAreaLights.value=q.state.rectArea,Fe.ltc_1.value=q.state.rectAreaLTC1,Fe.ltc_2.value=q.state.rectAreaLTC2,Fe.pointLights.value=q.state.point,Fe.pointLightShadows.value=q.state.pointShadow,Fe.hemisphereLights.value=q.state.hemi,Fe.sunShadowMatrix.value=q.state.sunShadowMatrix,Fe.sunShadowCascade.value=q.state.sunShadowCascade,Fe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Fe.spotLightMatrix.value=q.state.spotLightMatrix,Fe.spotLightMap.value=q.state.spotLightMap,Fe.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=Wg(A.state.lightProbeGridArray),H.currentProgram=ct,H.uniformsList=null,ct}function Fy(w,O,Z,H,q){let we=He.get(w),Ue=we.currentProgram.id+","+H+","+q,Se=we.programVariants.get(Ue);return Se===void 0?(Se=Qo(w,O,Z),we.programVariants.set(Ue,Se)):(we.currentProgram=Se,we.uniformsList=null,we.outputColorSpace=H,we.toneMapping=q),Se}function Xg(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=To.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function qg(w,O){let Z=He.get(w);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Oy(w,O,Z,H,q){O.isScene!==!0&&(O=rt),qe.resetTextureUnits();let we=O.fog,Ue=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,Se=re===null?E.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:lt.workingColorSpace,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ze=C.get(H.envMap||Ue,Pe),et=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ct=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Fe=!!Z.morphAttributes.position,ht=!!Z.morphAttributes.normal,qt=!!Z.morphAttributes.color,Et=Ei;H.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Et=E.toneMapping);let Tt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gn=Tt!==void 0?Tt.length:0,Oe=He.get(H),En=A.state.lights;if(ue===!0&&(Ee===!0||w!==Y)){let Ut=w===Y&&H.id===V;ee.setState(H,w,Ut)}let vt=!1,cr=!1;H.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==En.state.version||q.isBatchedMesh&&Oe.batching===!1||!q.isBatchedMesh&&Oe.batching===!0||q.isBatchedMesh&&Oe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Oe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Oe.instancing===!1||!q.isInstancedMesh&&Oe.instancing===!0||q.isSkinnedMesh&&Oe.skinning===!1||!q.isSkinnedMesh&&Oe.skinning===!0||q.isInstancedMesh&&Oe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Oe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Oe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Oe.instancingMorph===!1&&q.morphTexture!==null||Oe.envMap!==ze||H.fog===!0&&Oe.fog!==we||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ee.numPlanes||Oe.numIntersection!==ee.numIntersection)||Oe.vertexAlphas!==et||Oe.vertexTangents!==ct||Oe.morphTargets!==Fe||Oe.morphNormals!==ht||Oe.morphColors!==qt||Oe.morphTargetsCount!==gn||Oe.numLightProbeGrids!==Wg(A.state.lightProbeGridArray)?vt=!0:(Oe.outputColorSpace!==Se||Oe.toneMapping!==Et)&&(cr=!0):(vt=!0,Oe.__version=H.version);let vn=Oe.currentProgram;(vt===!0||cr===!0)&&(vn=cr===!0?Fy(H,O,q,Se,Et):Qo(H,O,q),D&&H.isNodeMaterial&&D.onUpdateProgram(H,vn,Oe));let Jh=!1,Is=!1,hr=!1,mt=vn.getUniforms(),cn=Oe.uniforms;if(me.useProgram(vn.program)&&(Jh=!0,Is=!0,hr=!0),H.id!==V&&(V=H.id,Is=!0),Jh||Y!==w){me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(B,"projectionMatrix",w.projectionMatrix),mt.setValue(B,"viewMatrix",w.matrixWorldInverse);let en=mt.map.cameraPosition;en!==void 0&&en.setValue(B,Qe.setFromMatrixPosition(w.matrixWorld)),pt.logarithmicDepthBuffer&&mt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&mt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,Is=!0,hr=!0)}if(Oe.needsLights&&(En.state.sunShadowMap.length>0&&mt.setValue(B,"sunShadowMap",En.state.sunShadowMap,qe),En.state.directionalShadowMap.length>0&&mt.setValue(B,"directionalShadowMap",En.state.directionalShadowMap,qe),En.state.spotShadowMap.length>0&&mt.setValue(B,"spotShadowMap",En.state.spotShadowMap,qe),En.state.pointShadowMap.length>0&&mt.setValue(B,"pointShadowMap",En.state.pointShadowMap,qe)),q.isSkinnedMesh){mt.setOptional(B,q,"bindMatrix"),mt.setOptional(B,q,"bindMatrixInverse");let Ut=q.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),mt.setValue(B,"boneTexture",Ut.boneTexture,qe))}q.isBatchedMesh&&(mt.setOptional(B,q,"batchingTexture"),mt.setValue(B,"batchingTexture",q._matricesTexture,qe),mt.setOptional(B,q,"batchingIdTexture"),mt.setValue(B,"batchingIdTexture",q._indirectTexture,qe),mt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&mt.setValue(B,"batchingColorTexture",q._colorsTexture,qe));let gi=Z.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&ne.update(q,Z,vn),(Is||Oe.receiveShadow!==q.receiveShadow)&&(Oe.receiveShadow=q.receiveShadow,mt.setValue(B,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(cn.envMapIntensity.value=O.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=GT()),Is){if(mt.setValue(B,"toneMappingExposure",E.toneMappingExposure),Oe.needsLights&&By(cn,hr),we&&H.fog===!0&&ge.refreshFogUniforms(cn,we),ge.refreshMaterialUniforms(cn,H,le,oe,A.state.transmissionRenderTarget[w.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Ut=y,en=0;for(let ss of A.state.lightProbeGridArray)ss.texture!==null&&(Ut.textures[en]=ss.texture,Ut.min[en]=ss.boundingBox.min,Ut.max[en]=ss.boundingBox.max,Ut.resolution[en]=ss.resolution,en++);for(let ss in Ut)Ut[ss].length=en;cn.probesSH.value=Ut.textures,cn.probesMin.value=Ut.min,cn.probesMax.value=Ut.max,cn.probesResolution.value=Ut.resolution}To.upload(B,Xg(Oe),cn,qe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(To.upload(B,Xg(Oe),cn,qe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&mt.setValue(B,"center",q.center),mt.setValue(B,"modelViewMatrix",q.modelViewMatrix),mt.setValue(B,"normalMatrix",q.normalMatrix),mt.setValue(B,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let Ut=H.uniformsGroups;for(let en=0,ss=Ut.length;en<ss;en++){let Zg=Ut[en];Ge.update(Zg,vn),Ge.bind(Zg,vn)}}return vn}function By(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function zy(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(w,O,Z){let H=He.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),He.get(w.texture).__webglTexture=O,He.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Z=He.get(w);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Z=0){re=w,G=O,k=Z;let H=null,q=!1,we=!1;if(w){let Se=He.get(w);if(Se.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(B.FRAMEBUFFER,Se.__webglFramebuffer),te.copy(w.viewport),X.copy(w.scissor),ie=w.scissorTest,me.viewport(te),me.scissor(X),me.setScissorTest(ie),V=-1;return}else if(Se.__webglFramebuffer===void 0)qe.setupRenderTarget(w);else if(Se.__hasExternalTextures)qe.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let et=w.depthTexture;if(Se.__boundDepthTexture!==et){if(et!==null&&He.has(et)&&(w.width!==et.image.width||w.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(w)}}let Pe=w.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(we=!0);let ze=He.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?H=ze[O][Z]:H=ze[O],q=!0):w.samples>0&&qe.useMultisampledRTT(w)===!1?H=He.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?H=ze[Z]:H=ze,te.copy(w.viewport),X.copy(w.scissor),ie=w.scissorTest}else te.copy(Le).multiplyScalar(le).floor(),X.copy(We).multiplyScalar(le).floor(),ie=Ve;if(Z!==0&&(H=U),me.bindFramebuffer(B.FRAMEBUFFER,H)&&me.drawBuffers(w,H),me.viewport(te),me.scissor(X),me.setScissorTest(ie),q){let Se=He.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,Z)}else if(we){let Se=O;for(let Pe=0;Pe<w.textures.length;Pe++){let ze=He.get(w.textures[Pe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pe,ze.__webglTexture,Z,Se)}}else if(w!==null&&Z!==0){let Se=He.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,Z)}V=-1};function Yg(w){let O=He.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=pt.textureFormatReadable(w.format),O.__typeReadable=pt.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Z,H,q,we,Ue,Se=0){if(!(w&&w.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){me.bindFramebuffer(B.FRAMEBUFFER,Pe);try{let ze=w.textures[Se],et=ze.format,ct=ze.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let Fe=Yg(ze);if(Fe.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-H&&Z>=0&&Z<=w.height-q&&B.readPixels(O,Z,H,q,pe.convert(et),pe.convert(ct),we)}finally{let ze=re!==null?He.get(re).__webglFramebuffer:null;me.bindFramebuffer(B.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(w,O,Z,H,q,we,Ue,Se=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(O>=0&&O<=w.width-H&&Z>=0&&Z<=w.height-q){me.bindFramebuffer(B.FRAMEBUFFER,Pe);let ze=w.textures[Se],et=ze.format,ct=ze.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let Fe=Yg(ze);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ht),B.bufferData(B.PIXEL_PACK_BUFFER,we.byteLength,B.STREAM_READ),B.readPixels(O,Z,H,q,pe.convert(et),pe.convert(ct),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let qt=re!==null?He.get(re).__webglFramebuffer:null;me.bindFramebuffer(B.FRAMEBUFFER,qt);let Et=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Rx(B,Et,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ht),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,we),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ht),B.deleteSync(Et),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Z=0){let H=Math.pow(2,-Z),q=Math.floor(w.image.width*H),we=Math.floor(w.image.height*H),Ue=O!==null?O.x:0,Se=O!==null?O.y:0;qe.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Ue,Se,q,we),me.unbindTexture()},this.copyTextureToTexture=function(w,O,Z=null,H=null,q=0,we=0){let Ue,Se,Pe,ze,et,ct,Fe,ht,qt,Et=w.isCompressedTexture?w.mipmaps[we]:w.image;if(Z!==null)Ue=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Pe=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,et=Z.min.y,ct=Z.isBox3?Z.min.z:0;else{let mt=Math.pow(2,-q);Ue=Math.floor(Et.width*mt),Se=Math.floor(Et.height*mt),w.isDataArrayTexture?Pe=Et.depth:w.isData3DTexture?Pe=Math.floor(Et.depth*mt):Pe=1,ze=0,et=0,ct=0}H!==null?(Fe=H.x,ht=H.y,qt=H.z):(Fe=0,ht=0,qt=0);let Tt=pe.convert(O.format),gn=pe.convert(O.type),Oe;O.isData3DTexture?(qe.setTexture3D(O,0),Oe=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qe.setTexture2DArray(O,0),Oe=B.TEXTURE_2D_ARRAY):(qe.setTexture2D(O,0),Oe=B.TEXTURE_2D),me.activeTexture(B.TEXTURE0),me.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),me.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),me.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let En=me.getParameter(B.UNPACK_ROW_LENGTH),vt=me.getParameter(B.UNPACK_IMAGE_HEIGHT),cr=me.getParameter(B.UNPACK_SKIP_PIXELS),vn=me.getParameter(B.UNPACK_SKIP_ROWS),Jh=me.getParameter(B.UNPACK_SKIP_IMAGES);me.pixelStorei(B.UNPACK_ROW_LENGTH,Et.width),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et.height),me.pixelStorei(B.UNPACK_SKIP_PIXELS,ze),me.pixelStorei(B.UNPACK_SKIP_ROWS,et),me.pixelStorei(B.UNPACK_SKIP_IMAGES,ct);let Is=w.isDataArrayTexture||w.isData3DTexture,hr=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let mt=He.get(w),cn=He.get(O),gi=He.get(mt.__renderTarget),Ut=He.get(cn.__renderTarget);me.bindFramebuffer(B.READ_FRAMEBUFFER,gi.__webglFramebuffer),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let en=0;en<Pe;en++)Is&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(w).__webglTexture,q,ct+en),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(O).__webglTexture,we,qt+en)),B.blitFramebuffer(ze,et,ze+Ue,et+Se,Fe,ht,Fe+Ue,ht+Se,B.DEPTH_BUFFER_BIT,B.NEAREST);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||He.has(w)){let mt=He.get(w),cn=He.get(O);me.bindFramebuffer(B.READ_FRAMEBUFFER,P),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let gi=0;gi<Pe;gi++)Is?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mt.__webglTexture,q,ct+gi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,q),hr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,cn.__webglTexture,we,qt+gi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,cn.__webglTexture,we),q!==0?B.blitFramebuffer(ze,et,ze+Ue,et+Se,Fe,ht,Fe+Ue,ht+Se,B.COLOR_BUFFER_BIT,B.NEAREST):hr?B.copyTexSubImage3D(Oe,we,Fe,ht,qt+gi,ze,et,Ue,Se):B.copyTexSubImage2D(Oe,we,Fe,ht,ze,et,Ue,Se);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else hr?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Oe,we,Fe,ht,qt,Ue,Se,Pe,Tt,gn,Et.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Oe,we,Fe,ht,qt,Ue,Se,Pe,Tt,Et.data):B.texSubImage3D(Oe,we,Fe,ht,qt,Ue,Se,Pe,Tt,gn,Et):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,we,Fe,ht,Ue,Se,Tt,gn,Et.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,we,Fe,ht,Et.width,Et.height,Tt,Et.data):B.texSubImage2D(B.TEXTURE_2D,we,Fe,ht,Ue,Se,Tt,gn,Et);me.pixelStorei(B.UNPACK_ROW_LENGTH,En),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt),me.pixelStorei(B.UNPACK_SKIP_PIXELS,cr),me.pixelStorei(B.UNPACK_SKIP_ROWS,vn),me.pixelStorei(B.UNPACK_SKIP_IMAGES,Jh),we===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Oe),me.unbindTexture()},this.initRenderTarget=function(w){He.get(w).__webglFramebuffer===void 0&&qe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?qe.setTextureCube(w,0):w.isData3DTexture?qe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?qe.setTexture2DArray(w,0):qe.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){G=0,k=0,re=null,me.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var ag={};Zd(ag,{bedPose:()=>Cd,createBedRoute:()=>ZT,onBed:()=>P_,sidePose:()=>Yr});var Ad=i=>Math.max(0,Math.min(1,i)),Eh=(i,e,t)=>(t=Ad((t-i)/(e-i)),t*t*(3-2*t));function Td(i,e){let t=e.length,n=e[0].map((s,r)=>{let a=[],o=[],l=[],c=[];for(let h=0;h<t;h++){let f=h?i[h]-i[h-1]:0,u=h<t-1?i[h+1]-i[h]:0;if(a[h]=f,o[h]=2*(f+u),l[h]=u,c[h]=6*((u?(e[h+1][r]-e[h][r])/u:0)-(f?(e[h][r]-e[h-1][r])/f:0)),h){let d=f/o[h-1];o[h]-=d*l[h-1],c[h]-=d*c[h-1]}}for(let h=t-1;h>=0;h--)c[h]=(c[h]-(h<t-1?l[h]*c[h+1]:0))/o[h];return c});return s=>{if(s<=i[0])return[...e[0]];if(s>=i[t-1])return[...e[t-1]];let r=i.findIndex(h=>h>s),a=r-1,o=i[r]-i[a],l=(s-i[a])/o,c=1-l;return e[a].map((h,f)=>c*h+l*e[r][f]+(c*(c*c-1)*n[f][a]+l*(l*l-1)*n[f][r])*o*o/6)}}function Qm(i,e=!1){i=Ad(i);let t=(p,v)=>Eh(p,v,i),n=Number(e),s=t(.055+.011*n,.292+.018*n),r=t(.58-.04*n,.916+.018*n),a=t(.207,.431)*(1-t(.498,.738)),o=t(.156,.329)*(1-t(.597,.811)),l=s*(1-r),c=l*a,h=(l-c)*o,f=l-c-h,u=(t(.2,.5)-t(.61,.928))*.81,d=-1.23*(t(0,.196)-t(.196,.471))+.92*(t(.24,.537)-t(.53,.756))-.715*(t(.53,.747)-t(.751,.99));return{open:l,low:f,high:h,folded:c,drift:u,roll:d}}function y_(i,e,t,n,s){return r=>{let a=Ad(r)*n;if(i){let{phase:o,style:l}=i.body(a/i.length);return Qm(o,l)}return Qm(t?(a-(e?.length||0))/s:0)}}function M_(i,e,t,n,s){return{length:Math.max(1.06,i.total/1.61+.47,Math.abs(s)*.0191+.32,Math.abs(t[3]-e[3])*.016+.2),w:i,sample(a){a=Ad(a);let o=Eh(0,1,a),[l,c]=i.at(o),h=Eh(0,1,a),f=i.total*o,u=Math.min(1,i.total)*Math.sin(Math.PI*o),d=i.seated?Eh(0,.32,a):i.seating?Eh(.667,1,a):o,p=e[2]+(t[2]-e[2])*d+.008*u*Math.sin(f*8.96+.5),v=e[4]+s*h+.139*u*Math.sin(4.5*f),m=e[3]+(t[3]-e[3])*o-(n?2.2:.94)*u+.164*u*Math.sin(f*8.96-.76);return[l,c,p,m,((v+540)%360+360)%360-180,e[5]+(t[5]-e[5])*o]}}}var sg={};Zd(sg,{barBounds:()=>A_,barPlaces:()=>Ii,barSeatAt:()=>qr,barView:()=>ig,createRoute:()=>Rh,ok:()=>VT,path:()=>R_,places:()=>Po,routeWithSeats:()=>C_,viable:()=>li});var Ii={bar:[1.235,1.665,1.431,-16.45,18.7,76],barRight:[2.015,1.665,1.431,-18.3,-20.9,76]},ng=Object.keys(Ii),eg=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function ig(i,e){if(!ng.includes(i))return null;let t=[...Ii[i]];if(!Number.isFinite(e)||e<=0)return t;let n=i==="bar"?-6.2:-.55-4.15*eg(.435,.56,e);return t[4]+=(n-t[4])*(1-eg(.51,1.018,e)),t[5]+=1-eg(1,1.38,e),t}var w_=1.6537,A_=[[.85,2.012,2.428,2.423],...ng.map(i=>[Ii[i][0]-.18,w_,Ii[i][0]+.18,1.9943])];function qr(i,e=.16){return!Number.isFinite(i?.[0])||!Number.isFinite(i[1])||i[1]<=w_-e||i[1]>1.75?null:ng.find(t=>Math.abs(i[0]-Ii[t][0])<.024)??null}var Po={...Ii,window:[.086,-2.876,1.445,-.46,-.66,51.35],deck:[.047,2.044,1.538,-4,-.12,48.6],room:[-1.94,-.844,1.352,-4.41,129.66,57],seat:[-.055,1.115,1.297,8.37,-.463,43.74],table:[-1.757,1.87,1.383,-23,135,57.6],turn:[.347,1.964,1.433,-7.55,181,57]},T_=[...A_,[-3.549,-1.834,-2.944,-.485],[-3.04,-1.394,-2.587,-.916],[3.128,-5.37,3.58,-3.63],[-3.78,-.192,-2.47,.42],[2.47,-.192,3.78,.42],[-.034,-5.63,2.039,-3.48],[.142,-3.536,1.843,-3.068],[-3.612,-5.4,-3.044,-1.959],[-2.078,-5.86,-.901,-5.66],[-.672,-5.87,2.612,-5.656],[2.702,-2.89,3.51,-1.118],[2.059,-2.676,2.45,-1.56],[2.937,-3.45,3.49,-2.991],[3.043,-1.1,3.43,-.703],[-.57,-5.74,-.018,-5.257],[2,-5.74,2.56,-5.25],[-2.63,-.57,-1.637,-.13],[1.626,-.57,2.63,-.13],[-2.64,-.06,-.651,.087],[.949,-.059,2.64,.086],[-.709,-.211,-.693,.179],[-.356,.642,.284,1.438],[-1.303,.8,-.636,1.484]];function li(i,e,t=.16){if(i<-3.372||i>3.372||e<-5.606||e>2.239||e>=-.14&&Math.abs(i)>2.38)return!1;for(let[n,s,r,a]of T_){if(i<=n-t||i>=r+t||e<=s-t||e>=a+t)continue;let o=Math.max(n-i,0,i-r),l=Math.max(s-e,0,e-a);if(o*o+l*l<t*t)return!1}return!0}function VT(i,e,t){return!(!li(i,e)||e<.179&&e>-.211&&i<1.012-1.704*t+.154)}var Co=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]);function tg(i,e){let t=i[0],n=i[1],s=e[0],r=e[1],a=s-t,o=r-n;if(!li(t,n)||!li(s,r))return!1;let l=a*a+o*o;if(l<1e-20)return!0;let c=(h,f)=>{let u=Math.min(1,Math.max(0,((h-t)*a+(f-n)*o)/l));return(t+a*u-h)**2+(n+o*u-f)**2<.16**2-1e-14};for(let[h,f,u,d]of T_){if(Math.max(t,s)<=h-.16||Math.min(t,s)>=u+.16||Math.max(n,r)<=f-.16||Math.min(n,r)>=d+.16)continue;if(c(h,f)||c(u,f)||c(h,d)||c(u,d))return!1;let p=0,v=1;if(a===0){if(t<h||t>u)continue}else{let m=(h-t)/a,g=(u-t)/a;p=Math.max(p,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}if(o===0){if(n<f||n>d)continue}else{let m=(f-n)/o,g=(d-n)/o;p=Math.max(p,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}if(p<=v)return!1}return!0}var Ci=87,HT=98,Io=Array.from({length:Ci*HT},(i,e)=>[e%Ci===78?2.836:(e%Ci-43)*.082,(Math.floor(e/Ci)-69)*.082]),E_=Io.map(([i,e])=>li(i,e,.203));function S_(i){let e=1/0,t=-1;for(let n=0;n<Io.length;n++)if(E_[n]){let s=Co(i,Io[n]);s<e&&tg(i,Io[n])&&(e=s,t=n)}return t}function R_(i,e){if(tg(i,e))return[i,e];let t=S_(i),n=S_(e);if(t<0||n<0)return[];let s=Io.length,r=new Int16Array(s).fill(-1),a=[t],o=new Float32Array(s).fill(1/0);o[t]=0;for(let f=0;f<a.length;f++){let u=a[f];for(let d of[1,-1,Ci,-Ci,Ci-1,-Ci+1,Ci+1,-Ci-1]){let p=u+d;if(!E_[p])continue;let v=o[u]+(d===1||d===-1||Math.abs(d)===Ci?1:1.4143);v+.001<o[p]&&(o[p]=v,r[p]=u,a.push(p))}}if(!isFinite(o[n]))return[];let l=[e],c=n;for(;c>=0;c=r[c])l.push(Io[c]);l.push(i);let h=[i];for(;l.length>1;){let f=0,u=h.at(-1);for(;f<l.length-2&&!tg(u,l[f]);f++);h.push(l[f]),l.length=f+1}return h}function Rh(i,e){return C_(i,e,Po,li,R_)}function b_(i,e){let t=i[e-1],n=i[e],s=i[e+1],r=Co(t,n),a=Co(s,n),o=Math.min(.122,.45*r,.45*a);if(o<.001)return;let l=[(t[0]-n[0])/r,(t[1]-n[1])/r],c=[(s[0]-n[0])/a,(s[1]-n[1])/a],h=l[0]*c[0]+l[1]*c[1];if(Math.abs(h)>.9999)return;let f=Math.sqrt((1-h)/2),u=4*f/(3*(1+f)),d=[];for(let p=0;p<=12;p++){let v=p/12,m=1-v,g=m*m*(m+3*v*(1-u)),x=v*v*(v+3*m*(1-u));d.push([n[0]+o*(l[0]*g+c[0]*x),n[1]+o*(l[1]*g+c[1]*x)])}i.splice(e,1,...d)}function C_(i,e,t,n,s){i=[...i];let r=[.339,1.764],a=qr(i),o=qr(e),l=!n(i[0],i[1])&&(!!a||Co(i,t.seat)<.817),c=!!o||Co(e,t.seat)<1e-6;if(!l&&!n(i[0],i[1]))return null;let h=1.363,f=g=>g?[Ii[g][0],h]:r,u=(g,x)=>g&&Math.abs(x[0]-Ii[g][0])<.024&&x[1]>=h&&x[1]<=1.75,d;if(u(o,i)||u(a,e))d=[i,e];else{if(d=s(l?f(a):i,c?f(o):e),!d.length)return null;l&&d.unshift(i),c&&d.push(e),o&&b_(d,d.length-2),l&&a&&b_(d,1)}let p=[0];for(let g=1;g<d.length;g++)p[g]=p[g-1]+Co(d[g-1],d[g]);let v=p.at(-1),m=i[1]*e[1]<0;return{pts:d,acc:p,total:v,cross:m,seating:c,seated:l,init:[...i],target:e,at:g=>{let x=g*v,S=p.findIndex((_,M)=>M&&_>=x);S=S<0?p.length-1:S;let y=(x-p[S-1])/Math.max(1e-5,p[S]-p[S-1]);y=Math.max(0,Math.min(1,y));let T=d[S-1],A=d[S];return[T[0]+y*(A[0]-T[0]),T[1]+y*(A[1]-T[1])]}}}var Yr=Object.freeze([-.491,-4.253,1.497,-33.3,104.5,59.7]),Cd=Object.freeze([.401,-4.939,.974,-3.29,-.94,58]),No=i=>Math.max(0,Math.min(1,i)),I_=(i,e,t)=>i+(e-i)*t,Ch=i=>((i+180)%360+360)%360-180,Ed=i=>(i=No(i),i*i*(3-2*i)),Rd=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]),Do=1e-6;function P_(i){return!!i&&i[0]>-.265&&i[0]<.58&&i[1]>-5.06&&i[1]<-4.025&&i[2]<1.485&&(!li(i[0],i[1])||i[0]>-.245&&i[2]<1.443)}var Lo=3.86,Ih=Td([0,.114,.228,.323,.435,.5,.627,.79,.922,.958,1],[Yr,[-.404,-4.302,1.414,-44.6,113.53,60.33],[-.346,-4.354,1.323,-41.72,110.18,61.32],[-.253,-4.399,1.312,-34.1,91.83,61.53],[-.009,-4.392,1.23,-29.3,61.14,61.03],[.113,-4.391,1.24,-27.6,44.65,60.86],[.252,-4.497,1.222,-24.8,22.45,59.82],[.366,-4.803,1.053,-13.5,5.41,58.65],[.397,-4.932,.973,-3.94,-.69,58.04],[.401,-4.939,.97,-3.21,-.99,58],Cd]);function WT(i){if(Rd(i,Cd)<Do)return 1;let e=0,t=1;for(let n=0;n<22;n++){let s=(t-e)/3;Rd(Ih(e+s),i)<Rd(Ih(t-s),i)?t-=s:e+=s}return(e+t)*.5}function XT(i,e){let t=e?.phase??WT(i),n=Ih(t),s=i.map((p,v)=>v===4?Ch(p-n[v]):p-n[v]),r=Math.max(Math.abs(s[4]),Math.abs(s[3])),a=Math.abs(s[4])>26,o=Ch(Yr[4]-i[4]),l=Math.max(.777,r*.017,a?Math.abs(o)*.016:0),c=e?.218:0,h=e?Math.max(-t/c,e.speed):0,f=Math.max((Lo-.25)*(t+h*c*.5)+c*.5,l+.18,.88),u=(t+h*c*.5)/(f-c*.5);function d(p){let v=No(p)*f,m=c?No(v/c):1,g=m<1?t+h*v-(h+u)*c*m*m*m*(1-m*.5):(f-v)*u,x=I_(h,-u,Ed(m)),S=e?I_(e.style,1,Ed(v/.44)):1;return{phase:No(g),speed:x,style:S}}return{start:t,length:f,body:d,sample(p){let v=Ih(d(p).phase),m=1-Ed(p*f/l);for(let g=0;g<6;g++)v[g]+=s[g]*m;return v[4]=Ch(a?i[4]+o*Ed(p):v[4]),v}}}function rg(i){if(!i)return!1;let e=Math.ceil(i.total/.005),t=.16015;for(let n=1;n<e;n++){let[s,r]=i.at(n/e);if(li(s,r,t))continue;let a=qr([s,r],t);if(a&&(i.seated&&a===qr(i.init)&&n/e*i.total<.26||i.seating&&a===qr(i.target)&&(1-n/e)*i.total<.26))continue;if(!(i.seated&&n/e*i.total<.794||i.seating&&(1-n/e)*i.total<.794)||Math.hypot(s-Po.seat[0],r-Po.seat[1])>.79)return!1}return!0}function qT(i,e){let t=Rh(i,e);if(rg(t))return t;let s=[[-.491,-2.79],[-.731,-2.64],[1.82,-2.71],[-1.125,-4.86],[.48,.38],[-.34,.39],[.501,1.718],[-1.63,.54],[-1.657,1.717],[-.47,1.78]].filter(r=>r[1]<0||i[1]>=0||e[1]>=0);if(!li(i[0],i[1],.19)&&li(i[0],i[1])){let r=[];for(let o=0;o<16;o++){let l=Math.PI*o/8,c=[i[0]+.215*Math.cos(l),i[1]+.215*Math.sin(l)];li(c[0],c[1],.2)&&c[1]*i[1]>=0&&r.push(c)}let a=o=>Math.hypot(o[0]-e[0],o[1]-e[1]);s.unshift(...r.sort((o,l)=>a(o)-a(l)))}for(let r of s){let a=Rh(i,r);if(!rg(a))continue;let o=Rh(r,e);if(!rg(o))continue;let l=a.total+o.total;return{total:l,cross:a.cross||o.cross,seated:a.seated,seating:o.seating,at(c){let h=c*l;return h<a.total?a.at(h/a.total):o.at((h-a.total)/Math.max(Do,o.total))}}}return null}function YT(i,e){if(Rd(i,e)<Do&&Math.abs(Ch(i[4]-e[4]))<Do&&Math.abs(i[3]-e[3])<Do&&Math.abs(i[5]-e[5])<Do)return null;let t=qT(i,e);if(!t)return!1;let n=Ch(e[4]-i[4]);return M_(t,i,e,e===Yr,n)}function ZT(i,e="bed",t,n=null){if(!i||i.length<6||!i.slice(0,6).every(Number.isFinite))return null;let s=[...i].slice(0,6),r=!!n||P_(s),a=e==="bed"&&!r;e==="bed"&&r&&(e="stand");let o=a?Cd:e==="stand"?Yr:ig(e,t)??Po[e];if(!Array.isArray(o))return null;let l=r?XT(s,n):null,c=YT(r?Yr:s,a?Yr:o);if(c===!1)return null;let h=[];l&&h.push(l),c&&h.push(c),a&&h.push({length:Lo,sample:Ih});let f=Math.max(.07,h.reduce((p,v)=>p+v.length,0)),u=p=>{if(p<=0)return[...s];if(p>=1)return[...o];let v=p*f;for(let m of h){if(v<=m.length)return m.sample(v/m.length);v-=m.length}return[...o]};return{id:e,body:p=>{let v=No(p)*f;return l&&v<l.length?l.body(v/l.length):a&&v>f-Lo&&v<f?{phase:No(1+(v-f)/Lo),speed:1/Lo,style:0}:null},time:0,duration:f,drape:y_(l,c,a,f,Lo),sample:u,at:p=>u(p).slice(0,2),init:s,target:[...o],total:(c?.w.total||0)+(r||a?1.42:0),cross:!!c?.w.cross||Math.abs(s[1])<.24,seated:!!c?.w.seated||r,seating:!!c?.w.seating,lying:a,fromBed:r,endClosed:a||["stand","window","room"].includes(e)}}var Uo=[["","\u6249\u9875"],["blue","\u591C\u8272"],["spring","\u6625\u6653"],["summer","\u76DB\u590F"],["autumn","\u79CB\u66AE"],["winter","\u51AC\u6674"]],Id=i=>Math.max(0,Math.min(1,i)),JT=i=>(i=Id(i),i*i*(3-2*i)),Ph=[.001,.005,.012,.024,.042,.063,.083,.103,.125,.142,.155],og=[.009,.012,.0155,.0187,.0205,.0204,.0195,.0178,.016,.0148,.014];function KT(i){let e=1;for(;i>Ph[e]&&e<Ph.length-1;)e++;let t=Id((i-Ph[e-1])/(Ph[e]-Ph[e-1]));return og[e-1]+t*(og[e]-og[e-1])}function $T(i,e,t){let n=.0012+.1533*i,s=.754+KT(n)+88e-5,r=Math.sin(Math.PI*t),a=Math.PI*Id(t+r*(.135*(1-i)-.038*(e-.5))),o=.219*(.5-e)+.004*r*i*(e-.5),l=n*Math.cos(a),c=s+n*Math.sin(a)*(.946+.041*e);return[-3.168+.9963897*o+.0848977*l,-1.155+.9963897*l-.0848977*o,c]}function L_(i,e,t,n){let a=new i.PlaneGeometry(1,1,48,7),o={photo:{value:null},fold:{value:0},panels:t.panels,lightGain:t.lightGain,lamps:t.lamps,cabinets:t.cabinets,insideOnly:t.insideOnly,glassBoundary:t.glassBoundary},l=new i.ShaderMaterial({side:i.DoubleSide,uniforms:o,vertexShader:`varying vec2 st; varying vec3 p;
  void main(){st=uv;p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 st;varying vec3 p;
  uniform float insideOnly,glassBoundary,fold,lightGain;
  uniform sampler2D photo;
  uniform vec4 panels,lamps,cabinets;
  void main(){
   if(insideOnly*(p.y-glassBoundary)>.0005)discard;
   vec2 xy=vec2(1.-st.x,st.y);
   float turn=sin(fold*3.14159);
   vec3 tint=mix(vec3(.452,.355,.246),vec3(.466,.299,.177),clamp(lightGain+panels.x*.84,0.,1.));
   float shine=1.-.26*exp(-st.x*13.)-.062*st.x+.08*st.y;
   float grain=fract(sin(dot(floor(xy*vec2(280.,394.)),vec2(13.63,65.11)))*32681.);
   vec3 col=tint*(shine+.013*(grain-.5));
   vec2 a=(xy-vec2(.080,.126))/vec2(.816,.762);
   float edge=min(min(a.x,1.-a.x),min(a.y,1.-a.y));
   if(edge>-.012)col=vec3(.338,.226,.143);
   if(edge>-.008)col=vec3(.634,.495,.35);
   // \u7F51\u683C\u53F3\u7FFB\u5DE6\u3002\u6B63\u9762\u662F\u8584\u9875\u80CC\u7EB8\uFF0C\u7FFB\u8FC7\u4E66\u810A\u624D\u9732\u51FA\u76F8\u7247\u3002
   if(!gl_FrontFacing){
    if(edge>=0.)col=texture2D(photo,clamp(a,0.,1.)).rgb*vec3(.82,.742,.645)+vec3(.009,.006,.003);
    float gloss=pow(max(0.,1.-abs(st.x+.26*st.y-.43-.498*turn)),7.);
    col+=vec3(.038,.032,.025)*gloss*(.48+.52*turn);
   }else col=tint*(.94+.09*st.y);
   float light=.58+.42*lamps.w;
   float shade=mix(.96,.72,turn)-.21*exp(-st.x*24.);
   gl_FragColor=vec4(col*shade*light,1.);
  }`}),c=new i.Mesh(a,l);c.frustumCulled=!1,c.visible=!1,e.add(c);let h=a.attributes.uv,f=a.attributes.position;f.setUsage(i.DynamicDrawUsage);function u(d,p=1){if(c.visible=d!==0,!!d){o.photo.value=n["center_"+Uo[d][0]],o.fold.value=p;for(let v=0;v<f.count;v++){let[m,g,x]=$T(h.getX(v),h.getY(v),p);f.setXYZ(v,m,g,x)}f.needsUpdate=!0}}return u}function D_(i,e,t,n,s){let r=0,a=null,o=null,l=null,c=0,h=Uo.map(()=>"");function f(d){if(a||r===d)return;o||(o=L_(i,e,t,n),l=L_(i,e,t,n)),h[r]=s.writing;let p=d!==0&&(r===0||d>r);c=d,a={from:r,t:0,forward:p},o(p?r:d),l(p?d:r,p?0:1)}function u(d,p){if(!a)return!1;a.t=p?1:Id(a.t+d/.84);let v=JT(a.t);if(a.t===1)r=c,a=null,o(r),l(0),s.write(h[r]);else{let{forward:m}=a;l(m?c:r,m?v:1-v)}return!0}return{get page(){return r},get heading(){return Uo[r][1]},get day(){return Uo[r][0]},get turning(){return!!a},step(d){f((r+d+Uo.length)%Uo.length)},tick:u,restore(){a&&u(1,!0)}}}var Pi={sofa:{point:[2.97,-2.1,.463],approach:[2.444,-1.244,1.514,-26,-128,66],seated:[2.979,-2.098,1.174,-20,-57.5,69]},bench:{point:[.865,-3.266,.46],approach:[.922,-2.78,1.514,-13.5,-17,57],seated:[.865,-3.232,1.175,-1.8,-3.2,54]},desk:{point:[-2.78,-1.155,.456],approach:[-2.322,-1.524,1.514,-24,-54,68],seated:[-2.72,-1.18,1.224,-37,-85.75,72]}};function lg(i,e,t,n){return{duration:e,sample:Td([0,...t,1],[i.approach,...n,i.seated])}}var N_={sofa:lg(Pi.sofa,2.42,[.17,.31,.49,.62,.76,.88],[[2.572,-1.328,1.503,-30,-118,66.4],[2.628,-1.542,1.51,-32,-105,67],[2.632,-1.879,1.492,-30,-90,67.8],[2.64,-2.024,1.437,-32,-80,68.3],[2.786,-2.095,1.24,-27,-69,68.7],[2.944,-2.103,1.163,-21.5,-60.2,68.95]]),bench:lg(Pi.bench,1.56,[.22,.42,.64,.83],[[.862,-2.866,1.489,-16.6,-14,56.7],[.825,-2.963,1.386,-17.8,-9,55.8],[.851,-3.134,1.211,-9.7,-5,54.8],[.867,-3.218,1.165,-3.7,-3.4,54.1]]),desk:lg(Pi.desk,1.97,[.19,.38,.52,.7,.86],[[-2.453,-1.568,1.51,-27,-57,68.4],[-2.647,-1.562,1.493,-31,-63,69.4],[-2.723,-1.475,1.431,-35,-71,70.3],[-2.739,-1.279,1.293,-39,-80,71.4],[-2.725,-1.189,1.214,-38,-85,71.95]])};function U_(i,e=!1){if(!Object.hasOwn(N_,i))return null;let{duration:t,sample:n}=N_[i];return{duration:t,sample:e?s=>n(1-s):n}}var z_=i=>Math.min(1,Math.max(0,i)),Ss=(i,e,t)=>{let n=z_((t-i)/(e-i));return n*n*(3-2*n)},ci=["lampL","lampR","floor","deskLamp","shelf","minibar"],jT={sofa:"\u5750\u6C99\u53D1",bench:"\u5750\u5E8A\u5C3E",desk:"\u5750\u4E66\u6848",tea:"\u5012\u8336",note:"\u5199\u624B\u8BB0",library:"\u770B\u85CF\u4E66"},Lh={closet:[-1.535,-4.836,1.34,-11.7,-90,68],library:[2.226,-3.439,1.345,-5.8,135,72]};function Pd(i=0,e=8){return{at:i,v:0,to:i,set(t,n=!1){this.to=+!!t,n&&(this.at=this.to,this.v=0)},step(t,n=!1){if(this.at===this.to&&!this.v)return!1;let s=this.at-this.to,r=this.v+e*s,a=Math.exp(-e*t);return this.at=z_(this.to+(s+r*t)*a),this.v=(this.v-r*e*t)*a,(n||Math.abs(this.at-this.to)<18e-5&&Math.abs(this.v)<.002)&&(this.at=this.to,this.v=0),!0}}}function Dh(i,e){return i>=-2.322||e>=-4.01||e<=-5.666}var cg=[2.2525,-2.101,.385],F_=.041+.069*.65/Math.hypot(.74,.65),O_=.057+.069*.74/Math.hypot(.74,.65);function k_(i,e=1){let t=Ss(.064,.348,i)*(1-Ss(.731,.94,i)),n=-1.014*Ss(.261,.427,i)*(1-Ss(.622,.768,i)),s=Ss(0,.241,i)*(1-Ss(.844,1,i)),r=.0065*Math.sin(2*Math.PI*i)*s,a=O_*Math.cos(n)-F_*Math.sin(n),o=[cg[0]+e*.061*t,cg[1]+(.215-a)*t,cg[2]+.218*s+r],l=[o[0],o[1]+a,o[2]+O_*Math.sin(n)+F_*Math.cos(n)];return{pos:o,tilt:n,tip:l,stream:Ss(.363,.41,i)*(1-Ss(.643,.683,i)),fill:Ss(.39,.699,i)}}var Ot=(i,e,t,n,s=2.85)=>({id:i,point:e,size:t,sample:n,reach:s}),QT=[Ot("lampL",[-.294,-5.364,1.221],[.133,.145,.126],[-.86,-4.14,1.49]),Ot("lampR",[2.271,-5.364,1.221],[.133,.145,.126],[2.51,-4.07,1.51]),Ot("floor",[3.236,-.907,1.474],[.201,.202,.169],[2.02,-1.201,1.49]),Ot("deskLamp",[-3.348,-1.606,1.096],[.172,.166,.143],[-2.232,-1.3,1.46]),Ot("shelf",[3.34,-4.782,1.467],[.19,.247,.257],[2.304,-4.226,1.51]),Ot("minibar",[-3.284,-2.884,1.566],[.227,.8,.107],[-1.761,-2.93,1.5]),Ot("closet",[-3.035,-4.839,1.013],[.109,.497,.784],[-1.85,-4.81,1.43],3.62),Ot("curtain",[1.987,-.409,1.44],[.155,.095,1.26],[1.459,-1.94,1.51]),Ot("sheer",[1.772,-.221,1.415],[.098,.07,1.26],[.984,-1.927,1.45]),Ot("tea",[2.2525,-2.101,.472],[.109,.105,.095],[2.979,-2.098,1.174],2.64),Ot("note",[-3.168,-1.155,.775],[.13,.172,.032],[-2.72,-1.18,1.224],2.42),Ot("sofa",[2.968,-2.087,.575],[.285,.736,.281],[1.34,-1.069,1.505],3.95),Ot("bench",[.863,-3.249,.484],[.81,.212,.144],[.678,-2.284,1.488],3.55),Ot("desk",[-2.756,-1.155,.457],[.181,.238,.18],[-2.011,-1.135,1.488],3.26),Ot("curtain",[-1.987,-.409,1.44],[.155,.094,1.26],[-1.44,-2,1.5]),Ot("sheer",[-1.772,-.221,1.415],[.099,.07,1.26],[-.867,-2,1.45]),Ot("lampL",[-.294,-5.675,.737],[.105,.041,.059],[-.862,-4.14,1.48]),Ot("lampR",[2.279,-5.678,.737],[.105,.041,.059],[2.59,-4.14,1.48]),Ot("curtain",[3.552,-.77,1.185],[.035,.069,.067],[2.347,-1.56,1.511]),Ot("minibar",[-3.549,-3.419,1.023],[.054,.14,.09],[-1.709,-3.39,1.43]),Ot("tea",[2.2525,-1.876,.423],[.121,.064,.049],[2.979,-2.098,1.174]),Ot("library",[3.257,-4.147,1.32],[.135,.253,.184],[2.304,-4.181,1.415],2.52)],B_=Array.from(QT);function e2(i,e){let t=e*102*Math.PI/180;return[-3.079+Math.sin(t)*.465+.041*Math.cos(t),-4.839+i*(.528-.465*Math.cos(t)+.041*Math.sin(t)),1.018]}function t2(i){let e=i.closet>.075?B_.filter(n=>n.id!=="closet"):B_,t=[];for(let n of e)if((n.id==="curtain"||n.id==="sheer")&&Math.abs(n.point[0])<2.5){if(n.id==="sheer"&&i.curtain>.1)continue;let s=i[n.id]||0,r=n.id==="curtain"?.623:.85,a=2.51-r-(2.48-r)*s,o=Math.sign(n.point[0]);t.push({...n,point:[o*(a+.098),n.point[1],1.407],size:[.179,n.size[1],1.29]})}else t.push(n);if(i.closet>.075)for(let n of[-1,1])t.push(Ot("closet",e2(n,i.closet),[.12,.112,.55],null,3.62));return t}function n2(i,e,t,n,s){let r=.022,a=4.9;for(let o=0;o<3;o++){let l=t[o]-i[o],c=n[o]+s;if(Math.abs(e[o])<1e-7){if(Math.abs(l)>c)return!1;continue}let h=(l-c)/e[o],f=(l+c)/e[o];if(r=Math.max(r,Math.min(h,f)),a=Math.min(a,Math.max(h,f)),r>a)return!1}return r}function G_(i,e,t={},n=!1){if(i[1]>=-.233)return null;let s=null,r=1/0;for(let a of t2(t)){if(t.sitting&&(a.id===t.sitting||["sofa","bench","desk"].includes(a.id))||t.lying&&!ci.includes(a.id)&&a.id!=="curtain"&&a.id!=="sheer")continue;let o=a.point[0]-i[0],l=a.point[1]-i[1],c=a.point[2]-i[2],h=e[0]*o+e[1]*l+e[2]*c,f=Math.hypot(o,l,c);if(f>a.reach||h<.13)continue;let u=n?Math.min(.164,f*.09):.015,d=n2(i,e,a.point,a.size,u);if(!d)continue;let p=(1-h/f)*10+d*.32+(a.id==="sofa"||a.id==="desk"?.074:0);p<r&&(r=p,s=a)}return s}function V_(){let i={};for(let e of ci)i[e]=Pd(1,18.6);return i.closet=Pd(0,6.91),i.curtain=Pd(0,4.24),i.sheer=Pd(0,4.87),i}function H_(i,e,t=""){return ci.includes(i)?(e[i].to?"\u5173":"\u5F00")+{lampL:"\u5E8A\u5934\u706F",lampR:"\u5E8A\u5934\u706F",floor:"\u843D\u5730\u706F",deskLamp:"\u4E66\u6848\u706F",shelf:"\u4E66\u67B6\u706F",minibar:"\u8336\u67DC\u706F"}[i]:i==="curtain"?e.curtain.to?"\u5F00\u906E\u5149\u5E18":"\u62C9\u906E\u5149\u5E18":i==="sheer"?e.sheer.to?"\u5F00\u7EB1\u5E18":"\u62C9\u7EB1\u5E18":i==="closet"?e.closet.to?"\u5173\u8863\u67DC":"\u5F00\u8863\u67DC":i===t?"\u8D77\u8EAB":jT[i]}function i2(i,e,t,n){if(e<=.22||t>=-6)return null;let s=null,r=.825;for(let[a,o]of Object.entries(Ii)){let l=o[0],c=Math.hypot(l-i,1.824-e);if(c>1.46)continue;let h=Math.max(n(l,1.824,.725),n(l,2.185,1.074))-.027*c;h>r&&(s=a,r=h)}return s?["KeyE","\u5750\u5427\u53F0",s]:null}var Ld=Math.PI/180;function W_(i,{opened:e=!1,opening:t=e?1:0,lying:n=!1,stool:s=!1}={}){if(n)return["KeyB","\u4E0B\u5E8A","bed"];if(s)return["KeyE","\u8D77\u8EAB","seat"];let[r,a,o,l,c]=i,h=Math.cos(l*Ld),f=(d,p,v)=>((d-r)*Math.sin(c*Ld)*h+(p-a)*Math.cos(c*Ld)*h+(v-o)*Math.sin(l*Ld))/Math.max(.01,Math.hypot(d-r,p-a,v-o)),u=i2(r,a,l,f);return u||(o0(r,a,l,f,e,t)?["KeyE","\u5750\u4E0B","seat"]:a<-2.01&&Math.hypot(r-.427,a+3.946)<1.65&&f(.475,-3.95,.77)>.815&&l<-9?["KeyB","\u4E0A\u5E8A","bed"]:Math.abs(a)>.32&&Math.abs(a)<1.39&&Math.abs(r)<1.6&&Math.max(f(-.653,0,1.23),f(.15,0,1.23))>.67?["KeyE",e?"\u5173\u95E8":"\u5F00\u95E8","door"]:null)}var X_=i=>Math.max(0,Math.min(1,i)),Zr=(i,e,t)=>{let n=X_((t-i)/(e-i));return n*n*(3-2*n)},s2=3.25,q_=[-43.5,-80,61],hg=[-46.5,-88,42];function r2(i,e){let t=Zr(0,.459,i)*(1-Zr(.607,1,i)),n=Zr(0,.4,i)*(1-Zr(.65,1,i)),s=.596*Zr(.303,.545,i)*(1-Zr(.599,.739,i)),r=2.2525+.061*e;return{tilt:s,pos:[r+(2.851-r)*t,-1.876-.19*t+.025*Math.sin(Math.PI*i),.389+.539*n+.056*Math.sin(Math.PI*i)],fill:1-Zr(.437,.62,i)}}var a2=new Set(["shade","gauze"]),o2=new Set(["closetLeft","closetRight"]);function ug(i){return a2.has(i)?i==="shade"?{DRAPE:1}:{DRAPE:1,SHEER:1}:o2.has(i)?{HINGE:1}:i==="closetInner"?{LOCKER:1}:i==="paper"?{PAPER:1}:i==="pot"||i.startsWith("tea")?{TEASET:1}:i.startsWith("cup")?{TEASET:1,CHINA:1}:null}function l2(i,e,t){let n={value:new i.Vector4(1,0,.031,0)},s=e.geometry;e.geometry=new i.PlaneGeometry(.12,.102),e.material=new i.ShaderMaterial({uniforms:{vessel:n,insideOnly:t.insideOnly,glassBoundary:t.glassBoundary,lightGain:t.lightGain,panels:t.panels,cabinets:t.cabinets},vertexShader:`varying vec2 offset;varying vec3 pos;
  void main(){offset=position.xy;pos=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:`varying vec2 offset;varying vec3 pos;
  uniform float insideOnly,glassBoundary,lightGain;
  uniform vec4 vessel,panels,cabinets;
  void main(){
   if(insideOnly*(pos.y-glassBoundary)>.0005)discard;
   vec3 d=vec3(offset.x*vessel.x-vessel.z*vessel.y,offset.y,offset.x*vessel.y+vessel.z*vessel.x);
   float z=d.z;
   float wall=.018+.005*clamp((z-.009)/.002,0.,1.)+.008*clamp((z-.011)/.015,0.,1.)+
     .002*clamp((z-.026)/.014,0.,1.)+.002*clamp((z-.040)/.005,0.,1.);
   float r=length(d.xy);
   float edge=min(wall-r,z-.009);
   if(edge<-.00028||z>.045)discard;
   vec3 v=normalize(cameraPosition-pos);
   float vertical=max(.0,dot(v,vec3(.0,.0,1.)));
   float highlight=pow(max(.0,dot(v,normalize(vec3(1.,-.26,.89)))),39.);
   float curve=1.-smoothstep(-.0004,.0016,edge);
   float wave=vessel.w*sin(860.*r-93.*vessel.z)*exp(-r*42.);
   vec3 base=mix(vec3(.063,.012,.002),vec3(.24,.070,.009),clamp(z*18.+.13,0.,1.));
   base*=.76+.23*smoothstep(.0,.014,edge)+wave*.13;
   base+=vec3(.95,.77,.48)*(.03+.53*highlight)*curve;
   base+=vec3(.66,.74,.81)*(.008+.073*highlight+.031*wave+.118*pow(1.-vertical,3.));
   gl_FragColor=vec4(base*mix(1.-.42*(1.-lightGain),.84,panels.x)*(.83+.17*cabinets.x),1.);
  }`}),e.visible=!1,s.dispose()}function c2(i,e,t,n,s=!1){let r=Math.sin(t),a=Math.cos(t),o=.009*a-.018*r,l=.045*a-.035*r-.001,c=Math.min(l,o+(.0216+.004*r)*Math.pow(n,.71));i.material.uniforms.vessel.value.set(a,r,c,s?Math.sin(Math.PI*n):0),i.position.set(e[0],e[1],e[2]+c)}function h2(i,e,t){let n=new i.BufferGeometry,s=new Float32Array(312),r=[];n.setAttribute("position",new i.BufferAttribute(s,3).setUsage(i.DynamicDrawUsage));for(let l=1;l<13;l++)for(let c=0;c<8;c++){let h=(l-1)*8+c,f=(l-1)*8+(c+1)%8;r.push(h,f,h+8,h+8,f,f+8)}n.setIndex(r),n.setAttribute("normal",new i.BufferAttribute(new Float32Array(s.length),3));let a=new i.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{insideOnly:t.insideOnly,glassBoundary:t.glassBoundary,lightGain:t.lightGain},vertexShader:"varying vec3 pos,axis;void main(){pos=position;axis=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 pos,axis;uniform float insideOnly,glassBoundary,lightGain;
   void main(){if(insideOnly*(pos.y-glassBoundary)>.0005)discard;
   vec3 eye=normalize(cameraPosition-pos);vec3 N=normalize(axis);
   float glint=pow(abs(dot(reflect(-eye,N),normalize(vec3(.35,1.,.42)))),14.);
   vec3 amber=vec3(.21,.076,.018)+vec3(.56,.441,.222)*glint;
   gl_FragColor=vec4(amber*(1.15-.43*lightGain),.79);}`}),o=new i.Mesh(n,a);return o.visible=!1,o.frustumCulled=!1,o.renderOrder=2,e.add(o),(l,c)=>{if(!l||l.stream<.015){o.visible=!1;return}o.visible=!0;let[h,f,u]=l.tip;for(let d=0;d<13;d++)for(let p=0;p<8;p++){let v=d/12,m=p*Math.PI*.25,g=l.stream*(.0036-.00172*v+42e-5*Math.sin(v*11+l.fill*17)),x=3*(d*8+p);s[x]=h+Math.sin(m)*g,s[x+1]=f+.011*v+Math.cos(m)*g,s[x+2]=u+(.396+l.fill*.022-u)*(.29*v+.71*v*v)}n.attributes.position.needsUpdate=!0,n.computeVertexNormals()}}function Y_(i,e,t){let n=()=>({value:new i.Vector4});t.lamps=n(),t.cabinets=n(),t.panels=n(),t.teaShade=n(),t.teaShade.value.set(0,0,0,0),t.lightIndoor={value:null},t.vertIndoor={value:null},t.pen={value:null},t.inked={value:0},t.lamps.value.set(1,1,1,1),t.cabinets.value.set(1,1,0,0);let s=V_(),r={},a={left:0,right:0},o=null,l=null,c="",h=null;function f(M){ug(M.name)&&(r[M.name]=M,M.name.startsWith("tea")&&l2(i,M,t))}function u(M,R,E,I,D,U=1){M&&(M.rotation.set(0,0,0),M.rotation[I]=D,M.scale.set(U,U,1),d.fromArray(R).multiply(M.scale).applyQuaternion(M.quaternion),M.position.fromArray(E).sub(d))}let d=new i.Vector3;function p(){for(let M of[-1,1]){let R=[-3.079,-4.839+M*.528,.971];u(r[M<0?"closetLeft":"closetRight"],R,R,"z",M*s.closet.at*102*Math.PI/180)}}function v(M,R,E=null){let I=M>0?"Right":"Left",D=r["tea"+I],U=r["cup"+I];if(!D||!U)return;let P=[2.2525+M*.061,-1.876,.389],z=E?.pos||P,G=E?.tilt||0;u(U,P,z,"y",G),D.visible=R>.01,D.visible&&c2(D,z,G,R,!E)}function m(M){let R=o;if(!R)return!1;R.t=X_(R.t+M/(R.pick?2.83:s2));let E=R.side===1?"right":"left";if(R.pick){let I=r2(R.t,R.side);t.teaShade.value.w=(I.pos[2]-.389)*R.side,a[E]=I.fill,v(R.side,I.fill,I)}else{let I=k_(R.t,R.side);t.teaShade.value.set(I.pos[0]-2.2525,I.pos[1]+2.101,Math.max(0,I.pos[2]-.385),0),u(r.pot,[2.2525,-2.101,.385],I.pos,"x",I.tilt),a[E]=I.fill,v(R.side,I.fill),l||(l=h2(i,e,t)),l(I,R.side)}return R.t>=1&&(o=null),!0}function g(M,R){let E=!1;for(let I of Object.values(s))E=I.step(M,R)||E;if(E){let I=ci.map(D=>s[D].at);t.lamps.value.set(...I.slice(0,4)),t.cabinets.value.set(I[4],I[5],s.closet.at,1-Math.min(...I)),t.panels.value.set(s.curtain.at,s.sheer.at,s.curtain.v,s.sheer.v),p()}return m(R?4:M)||E}function x(M,R){return M==="tea"?o?o.pick?"\u54C1\u8336\u4E2D":"\u5012\u8336\u4E2D":a.right>.9&&a.left>.9?"\u559D\u8336":a.right>.9||a.left>.9?"\u518D\u5012\u4E00\u676F":"\u5012\u8336":M==="allLights"?ci.some(E=>s[E].to)?"\u5168\u90E8\u7184\u706D":"\u5168\u90E8\u70B9\u4EAE":H_(M,s,R)}function S(M=0,R="tea"){if(o)return;let E=a.right>.9,I=a.left>.9,D=M?M>0?E:I:R==="taste"||R==="tea"&&E&&I;if(D&&!E&&!I||!D&&E&&I)return;o={t:0,pick:D,side:M||(D?E?1:-1:E?-1:1)}}function y(M,R){if(M==="tea"||M==="taste"||M==="pour")S(0,M);else if(M==="allLights"){let E=!ci.some(I=>s[I].to);for(let I of ci)s[I].set(E)}else if(s[M]){let E=s[M];E.set(R??!E.to)}}function T(M){if(c=M.trim(),t.inked.value=c?1:0,!c){t.pen.value=null;return}if(!h){let U=document.createElement("canvas");U.width=768,U.height=1112,h=new i.CanvasTexture(U),h.anisotropy=4}let R=h.image.getContext("2d");R.clearRect(0,0,768,1112);let E=Array.from(c),I=[],D=58;for(;D>=15;D--){R.font=D+'px "Kaiti SC","STKaiti","Songti SC",serif',I=[];let U="";for(let P of E){if(P===`
`){I.push(U),U="";continue}R.measureText(U+P).width>636&&(I.push(U),U=""),U+=P}if(I.push(U),D*1.56*I.length<978)break}R.fillStyle="#302720",I.forEach((U,P)=>R.fillText(U,68,65+D+D*1.56*P)),t.pen.value=h,h.needsUpdate=!0}function A(M,R,E,I,D=!1){return G_(M,R,{sitting:E,lying:I,curtain:s.curtain.at,sheer:s.sheer.at,closet:s.closet.at},D)}function _(M,R){return(s.closet.at>.001||s.closet.to)&&!Dh(M,R)?!1:Math.abs(M)>2.54||R<-.7||R>.05?!0:!((s.curtain.at>.005||s.curtain.to)&&R>-.69||(s.sheer.at>.005||s.sheer.to)&&R>-.48)}return{m:s,register:f,tick:g,set:y,serve:S,text:x,test:A,allows:_,write:T,get writing(){return c},get tea(){return o},get fill(){return{...a}},get meshes(){return r},reset(){o&&m(6);for(let M of["curtain","sheer","closet"])s[M].set(0,!0);for(let M of ci)s[M].set(1,!0);t.lamps.value.set(1,1,1,1),t.cabinets.value.set(1,1,0,0),t.panels.value.set(0,0,0,0),p()}}}function Z_(i,e,t,n){let s=[],r=[],a=[],o=[],l=[],c=new i.Matrix4,h=new i.Matrix4,f=new i.Frustum,u=new i.Box3,d=new i.Vector4,p=new i.Vector4,v=new i.Vector3,m,g=null,x=!1,S=!1,y=0;function T(X){let ie=X.geometry;return ie.boundingBox||ie.computeBoundingBox(),{mesh:X,box:ie.boundingBox.clone()}}n.traverse(X=>{if(!X.isMesh)return;let{index:ie,attributes:F}=X.geometry,J=X.name==="glass",Q=X.name==="guard";if((J||Q)&&ie){let oe=Q?r:s,le=new i.Vector3,xe=null;for(let Je=0;Je<ie.count;Je+=3){let Le=new i.Box3;for(let We=0;We<3;We++)Le.expandByPoint(le.fromBufferAttribute(F.position,ie.getX(Je+We)));xe?.equals(Le)||oe.push({mesh:X,box:Le}),xe=Le}}else{let oe=T(X);Q||s.push(oe),!J&&X.name!=="motion_glass"&&r.push(oe)}});let A=s.filter(X=>X.mesh.name!=="motion_glass"),_=s.filter(X=>X.mesh.name==="motion_glass"),M=X=>X?.uniforms?.insideOnly&&X.uniforms.glassBoundary;t.traverse(X=>{if(!X.isMesh||X.isInstancedMesh||X.isSkinnedMesh||X.morphTargetInfluences)return;let ie=X.geometry,F=X.material;if(ie.isInstancedBufferGeometry||!ie.attributes.position||(Array.isArray(F)?!ie.groups.length||!ie.groups.every(Q=>M(F[Q.materialIndex])):!M(F)))return;let J=T(X);ie.attributes.lift&&J.box.expandByScalar(.81),ie.attributes.closed&&J.box.expandByVector(new i.Vector3(2.17,.14,.06)),a.push(J)});let R=t.getObjectByName("deck"),E=t.getObjectByName("frame"),I=t.getObjectByName("walls");function D(X,ie){return ie+(X-v.y)*y<v.z-.005}function U(X){let ie=X.geometry,F=X.material.uniforms,J=ie.attributes,Q=J.position,oe=F.roots.value,le=F.axial.value,xe=F.tint.value,Je=new Float32Array(oe.length),Le=new Float32Array(le.length),We=new Float32Array(xe.length),Ve=X.onBeforeRender,j=-1/0,ce=0,ue=0,Ee=-1;for(let Ne=0;Ne<Q.count;Ne++)ce=Math.max(ce,Math.abs(Q.getX(Ne))),ue=Math.max(ue,Math.abs(Q.getY(Ne))),j=Math.max(j,Q.getZ(Ne)+Math.max(0,-J.spray.getW(Ne)));function Me(Ne,rt,at,ut,B,Gt){if(Ve.call(this,Ne,rt,at,ut,B,Gt),at!==m||!X.matrixWorld.equals(c))return;let tt=ie.instanceCount,pt=0;for(let me=0;me<tt;me++){let St=me*4,He=me*3,qe=oe[St+1]+Math.abs(le[St+1])*ce+Math.abs(le[St+3])*ue;if(!D(qe,oe[St+2]+oe[St+3]*j)){for(let C=0;C<4;C++)Je[4*pt+C]=oe[St+C],Le[4*pt+C]=le[St+C];for(let C=0;C<3;C++)We[3*pt+C]=xe[He+C];pt++}}Ee=tt,ie.instanceCount=pt,F.roots.value=Je,F.axial.value=Le,F.tint.value=We,X.material.uniformsNeedUpdate=!0}function Qe(){X.onBeforeRender===Me&&(X.onBeforeRender=Ve),!(Ee<0)&&(ie.instanceCount=Ee,Ee=-1,F.roots.value=oe,F.axial.value=le,F.tint.value=xe)}return{mesh:X,original:Ve,filter:Me,reset:Qe}}for(let X of e.children)if(X.isGroup)for(let ie of X.children){if(!ie.isMesh)continue;let F=ie.geometry,J=ie.material.uniforms;F.isInstancedBufferGeometry&&F.attributes.spray&&J?.roots&&J.axial&&J.tint?l.push(U(ie)):F.attributes.shift?.array instanceof Int8Array&&J?.gain&&J.weights&&o.push(T(ie))}let P=new Array(a.length+o.length+l.length),z=0;function G(X){X.visible&&(P[z++]=X,X.visible=!1)}function k(){for(;z;)P[--z].visible=!0;if(S){for(let X=0;X<l.length;X++)l[X].reset();S=!1}g&&(g.scissor.copy(p),g.scissorTest=x,g=null)}function re(X){k(),m=X,X.updateWorldMatrix(!0,!1),n.updateWorldMatrix(!0,!0),t.updateWorldMatrix(!0,!0),v.setFromMatrixPosition(X.matrixWorld),h.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),f.setFromProjectionMatrix(h)}function V(X,ie){let F=1/0,J=1/0,Q=-1/0,oe=-1/0,le=X.width,xe=X.height;for(let Je=0;Je<ie.length;Je++){let{mesh:Le,box:We}=ie[Je];if(!Le.visible||(u.copy(We).applyMatrix4(Le.matrixWorld).expandByScalar(5e-4),!f.intersectsBox(u)))continue;let Ve=u.min,j=u.max;for(let ce=0;ce<8;ce++){if(d.set(ce&1?j.x:Ve.x,ce&2?j.y:Ve.y,ce&4?j.z:Ve.z,1).applyMatrix4(h),d.w<=m.near+1e-4)return X.scissorTest=!1,!0;let ue=(.5-.5*d.x/d.w)*le,Ee=(.5+.5*d.y/d.w)*xe;F=Math.min(F,ue),Q=Math.max(Q,ue),J=Math.min(J,Ee),oe=Math.max(oe,Ee)}}return F=Math.max(0,Math.floor(F)-3),J=Math.max(0,Math.floor(J)-3),Q=Math.min(le,Math.ceil(Q)+3),oe=Math.min(xe,Math.ceil(oe)+3),Q<=F||oe<=J?!1:(X.scissor.set(F,J,Q-F,oe-J),X.scissorTest=Q-F<le||oe-J<xe,!0)}function Y(X,ie,F=!1,J=null){if(k(),p.copy(ie.scissor),x=ie.scissorTest,g=ie,!V(ie,F?r:J===null?s:J?_:A))return k(),!1;for(let Q=0;Q<a.length;Q++){let{mesh:oe,box:le}=a[Q];u.copy(le).applyMatrix4(oe.matrixWorld),(v.y<X?u.min.y>X+.001:u.max.y<X-.001)&&G(oe)}return!0}function te(){if(k(),!(v.y>=-.14||v.y<-5.7||Math.abs(v.x)>2.4||v.z<.45||v.z>2.65)&&!(!t.visible||!R?.visible||!I?.visible||!E?.visible||!R.matrixWorld.equals(c)||!I.matrixWorld.equals(c)||!E.matrixWorld.equals(c))){y=(v.z+.14)/(2.55-v.y),e.updateWorldMatrix(!0,!0);for(let X=0;X<o.length;X++){let{mesh:ie,box:F}=o[X];u.copy(F).expandByScalar(128*Math.abs(ie.material.uniforms.gain.value)).applyMatrix4(ie.matrixWorld),D(u.max.y,u.max.z)&&G(ie)}S=!0;for(let X=0;X<l.length;X++){let ie=l[X],F=ie.mesh;if(!F.visible||F.onBeforeRender!==ie.original||!F.matrixWorld.equals(c))continue;let J=F.geometry.boundingBox;J&&D(J.max.y,J.max.z)?G(F):F.onBeforeRender=ie.filter}}}return{begin:re,mirror:Y,main:te,restore:k}}var Fo=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function u2(i){let[e,t,n]=i;return n>1.477||t>-4.05||t<-5.12||e<-.147||e>.723?0:Math.max(Fo(-.12,.241,e)*.49*Fo(1.424,1.261,n),Fo(-4.2,-4.835,t)*Fo(-.16,.162,e)*Fo(1.397,1.277,n))}function J_(){let i=0,e=0,t=0,n=-.02;return{get at(){return i},reset(){i=0,e=0,n=0,t=0},tick(s,r,a=!1,o=u2(s)){r=Math.min(.12,Math.max(0,r));let l=o<i?9.45:17.2,c=i-o,h=e+l*c,f=Math.exp(-l*r),u=i;i=Math.max(0,Math.min(1,o+f*(c+h*r))),e=f*(e-l*h*r),Math.abs(i-o)<29e-5&&Math.abs(e)<.003&&(i=o,e=0),i<1e-4?t=0:t+=r;let d=t*1.3963+.094*Math.sin(.534*t),p=.0037*(Math.sin(d)-.164*Math.sin(d*2-.38))+52e-5*Math.sin(.785*d-.51),v=a?0:p*Fo(.77,1,i),m=Math.abs(u-i)>1e-6||Math.abs(v-n)>22e-5;return m&&(n=v),{dirty:m,at:i,breath:v}}}}var K_=i=>Math.min(1,Math.max(0,i)),ir=(i,e,t)=>i+t*(e-i),wn=(i,e,t)=>{let n=K_((t-i)/(e-i));return n*n*(3-2*n)},Nd=(i,e,t)=>i.map((n,s)=>ir(n,e[s],t)),Oo=i=>Math.min(3,Math.max(0,i)),fg={w:[0,1,0,0,0],night:1,blossom:0,valleyLight:[1,1,1],leaf:0,ice:0,frost:0,wave:-.36,shadow:0,clock:9.86,star:.909,reveal:1},$_=["night","leaf","ice","frost","wave","shadow","clock","star","reveal","blossom"];function nr(i){if(i<0)return{...fg};i=Oo(i);let e=wn(0,1,i),t=wn(1,2,i),n=wn(2,3,i),s=wn(.88,1.98,i)*(1-wn(2,2.81,i)),r=wn(0,.94,i),a=wn(1.93,2.97,i),o=wn(.77,2.24,i),l=wn(2.25,3,i),c=wn(2.035,2.91,i),h=[.58+.42*r+.174*s-.175*a,.644+.356*r-.08*s-.076*a,.78+.22*r-.27*s-.012*a];return{w:[e*(1-t),0,1-e,t*(1-n),n],blossom:1-wn(.038,.675,i),night:0,valleyLight:h,leaf:o,ice:l,frost:c,wave:1.23-.49*i,shadow:wn(0,.65,i)*(1-wn(1.96,2.78,i)),clock:13.9+i*1.6,star:1.27,reveal:1}}function j_(i,e=i,t=0){let n=ir(i.t,e.t,t),s=ir(i.skyTime??i.t,e.skyTime??e.t,t),r={w:Nd(i.w,e.w,t),blossom:ir(i.blossom??i.w[2],e.blossom??e.w[2],t),valleyLight:Nd(i.valleyLight,e.valleyLight,t),clock:s,star:1.42*(.629+.27*K_(s-9.9)),reveal:wn(5.5,6.5,n)};for(let a of $_.slice(0,6))r[a]=ir(i[a],e[a],t);return r}function Dd(i,e,t){let n={w:Nd(i.w,e.w,t),valleyLight:Nd(i.valleyLight,e.valleyLight,t)};for(let s of $_)n[s]=ir(i[s],e[s],t);return n}function f2(i,e,t,n,s){let r=i-t,a=e+n*r,o=Math.exp(-n*s);return[t+o*(r+a*s),o*(e-n*a*s)]}function Q_(){let i=nr(-1),e=0,t=0,n=0,s=0,r=i,a=0,o=1,l="rest",c=!1,h=-1,f=!0,u=!0;return{get goal(){return n},get selection(){return f?-1:l==="ease"?n:e},get cursor(){return e},get state(){return i},get moving(){return l!=="rest"},get held(){return c},get dark(){return f},freeze(d,p=null){i=d,u=!1,l="rest",t=0,c=!1,h=null,f=d.w[1]>.5;let v=d.w[0]+d.w[2]+d.w[3]+d.w[4];p!=null?e=Oo(p):v>.001?e=Oo((d.w[0]+2*d.w[3]+3*d.w[4])/v):e=0,n=e},choose(d){d=d<0?-1:Oo(d),!(l==="rest"&&h===d||l==="ease"&&d===(f?-1:n))&&(r=i,s=e,n=d<0?e:d,f=d<0,l="ease",a=0,o=f?1.72:u&&r.w[1]<.01?1.02+.637*Math.abs(s-n):1.65,h=null,t=0,c=!1)},dragTo(d){c||(h=null,c=!0,r=i,a=0,l="drag",f=!1,t=0),n=Oo(d)},release(){if(!c)return;c=!1;let d=Math.round(n);Math.abs(n-d)<.086&&(n=d)},step(d){if(l==="rest"||l==="drag"&&c&&e===n&&t===0&&a>=(r.w[1]>.01?.82:.173))return!1;if(d=Math.max(0,Math.min(.125,d)),a+=d,l==="ease"){let p=wn(0,o,a);e=ir(s,n,p);let v=ir(r.w[1],f?1:0,p);i=u?v>0?Dd(nr(e),fg,v):nr(e):Dd(r,nr(f?-1:n),p),p>=1&&(h=f?-1:n,i=nr(h),u=!0,l="rest")}else{[e,t]=f2(e,t,n,c?30:21,d),e=Oo(e);let p=wn(0,r.w[1]>.01?.82:.173,a);Math.abs(e-n)<33e-5&&Math.abs(t)<.003&&p>=1&&(e=n,t=0,c||(l="rest",h=n)),p===1&&(u=!0),i=p===1?nr(e):u?Dd(nr(e),fg,r.w[1]*(1-p)):Dd(r,nr(e),p)}return!0}}}var Ud=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},ey=["summer","blue","spring","autumn","winter"];function d2(i,e=null){let t=i.w||i,n=Math.max(1e-12,t.reduce((d,p)=>d+p,0)),[s,r,a,o,l]=Array.from(t,d=>d/n),c=i.leaf??o,h=i.frost??l,f=i.ice??l;e==null&&(e=i.t==null?1:Ud(330,390,i.t*60)),e=Math.max(0,Math.min(1,e));let u=[];for(let d=0;d<13;d++){let p=.2*((d+5)%6),v=[s,r,a,o,l],m=1;if(d>6)m=Ud(.057+.215*p,.798+.186*p,.73*h+.27*f),v.fill(0),v[4]=1;else if(d){let g=s/Math.max(1e-12,s+a),x=g+(.475-.95*p)*g*(1-g);v[0]=(s+a)*x,v[2]=(s+a)*(1-x),g=o/Math.max(1e-12,o+v[0]),i.leaf!=null&&(g=g*.73+c*.27);let S=g+(.682-1.364*p)*g*(1-g),y=v[0]+o;v[0]=y*(1-S),v[3]=y*S,m=s+r*.91+a*(.441+.249*p)+(o+l)*(.926-.142*p),m*=1-Ud(.021+.216*p,.648+.219*p,.8*h+.2*l)}d&&(m*=Ud(0,.822,e)),u.push({size:m,colors:v,amount:e})}return u}var p2=`
attribute vec3 shift;
attribute vec3 tone0,tone1,tone2,tone3,tone4;
uniform float gain;
uniform vec4 weights;
uniform float cold;
varying vec3 vLight;
vec3 linearize(vec3 c){
 return mix(c/12.92,pow(max((c+.055)/1.055,vec3(0.)),vec3(2.4)),step(vec3(.04045),c));
}
void main(){
 vLight = linearize(tone0)*weights.x+linearize(tone1)*weights.y+linearize(tone2)*weights.z
         +linearize(tone3)*weights.w+linearize(tone4)*cold;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position+gain*shift,1.);
}`,m2=`
varying vec3 vLight;
uniform float reveal;
void main(){
 gl_FragColor=vec4(vLight,reveal);
}`;function ty(i,e,[t,n]){let s=t.center,r=t.steps,a=new i.Group;a.name="\u6B27\u6D32\u843D\u53F6\u677E \xB7 \u9732\u53F0\u4E0B\u65B9",e.add(a);let o=[];for(let f of t.parts){let u=new i.BufferGeometry,d=f.id,p=n[d+"p"],v=new Float32Array(p.length),m=n[d+"v"]||new Int8Array(p.length),g=new Int16Array(3);for(let E=0;E<v.length;E++){let I=E%3;g[I]+=p[E],v[E]=s[I]+g[I]/r[I]}let x=(E,I,D=!1)=>u.setAttribute(E,new i.BufferAttribute(I,3,D));x("position",v),x("shift",m);let S=new i.BufferAttribute(n[d+"c4"],3,!0);u.setAttribute("tone4",S);for(let E=0;E<4;E++)f.group>6?u.setAttribute("tone"+E,S):x("tone"+E,n[d+"c"+E],!0);let y=n[d+"f"],T=new Uint32Array(y.length),A=0;for(let E=0;E<y.length;E++)T[E]=A+=y[E];u.setIndex(new i.BufferAttribute(T,1)),u.computeBoundingSphere(),u.boundingSphere.radius+=.278;let _={gain:{value:1/f.unit},weights:{value:new i.Vector4(0,1,0,0)},cold:{value:0},reveal:{value:1}},M=new i.ShaderMaterial({vertexShader:p2,fragmentShader:m2,uniforms:_,depthTest:!0,depthWrite:!0,transparent:!0,forceSinglePass:!0,side:i.DoubleSide,blending:i.CustomBlending,blendSrc:i.SrcAlphaFactor,blendDst:i.OneMinusSrcAlphaFactor,blendSrcAlpha:i.ZeroFactor,blendDstAlpha:i.OneMinusSrcAlphaFactor}),R=new i.Mesh(u,M);R.name=(f.base?"\u6797\u4E0B":"\u6811\u51A0")+(f.group===0?"\u679D\u67B6":f.group<7?"\u9488\u675F":"\u8986\u96EA")+f.group,R.renderOrder=2.5,a.add(R),o.push({mesh:R,uniforms:_,group:f.group,unit:f.unit})}function l(f,u=null){let d=d2(f,u);a.visible=d[0].amount>1e-4;for(let{mesh:p,uniforms:v,group:m,unit:g}of o){let{colors:x,size:S,amount:y}=d[m];p.visible=S>1e-4&&y>1e-4,v.gain.value=S/g,v.reveal.value=y,v.weights.value.fromArray(x),v.cold.value=x[4]}}function c(f,u,d){let p=ey.indexOf(f),v=ey.indexOf(u);if(p<0||v<0)throw new Error("\u672A\u77E5\u5B63\u8282");let m=[0,0,0,0,0];m[p]+=1-d,m[v]+=d,l({w:m})}function h(){e.remove(a);for(let{mesh:f}of o)f.geometry.dispose(),f.material.dispose()}return c("blue","blue",1),{tree:a,update:l,style:c,dispose:h}}var ny=`attribute vec2 irradiance;
uniform vec4 panels,cabinets;
uniform sampler2D vertIndoor;
varying float sheltered;
#ifdef DRAPE
attribute vec3 closed,closedNormal;
#endif
#ifdef TURN
attribute vec3 palm,reach,fold,palmN,reachN,foldN;
attribute float grip;
uniform vec4 grasp;
varying vec2 facing;
#endif
#ifdef DUVET
attribute vec4 lift;
attribute vec4 fall;
uniform float sleeping,inhale;
uniform ivec3 repose;
varying vec4 folds;
#endif
varying vec2 textile;
varying vec3 wp;
varying vec3 n;
varying vec3 vl, vlBack;
uniform ivec3 cloth;
varying vec2 lm;
uniform sampler2D vert0,vert1,vert2,vert3,vert4;
uniform vec4 weights;
uniform float cold;
vec3 decodeLight(vec3 s){return (exp(s*4.)-1.)/14.;}
vec3 lightAt(ivec2 a){
 vec3 v=vec3(0.);
 if(weights.x>.00001)v+=weights.x*decodeLight(texelFetch(vert0,a,0).rgb);
 if(weights.y>.00001)v+=weights.y*decodeLight(texelFetch(vert1,a,0).rgb);
 if(weights.z>.00001)v+=weights.z*decodeLight(texelFetch(vert2,a,0).rgb);
 if(weights.w>.00001)v+=weights.w*decodeLight(texelFetch(vert3,a,0).rgb);
 if(cold>.00001)v+=cold*decodeLight(texelFetch(vert4,a,0).rgb);
 if(sheltered>.001)v=mix(v,decodeLight(texelFetch(vertIndoor,a,0).rgb),sheltered);
 return v;
}
void main(){
 vec3 local=position,axis=normal;
 #ifdef DUVET
 float a=.31*lift.w;
 float deform=smoothstep(a,a+.67,sleeping);
 local+=deform*lift.xyz*.45;
 local.z+=inhale*fall.z;
 vec2 slope=fall.xy*(2.6*deform);
 axis.xy-=slope*axis.z;
 folds=vec4(slope,fall.w*deform,deform*smoothstep(.0,.25,lift.z));
 #endif
 #ifdef TURN
 float amount=grasp.x+grasp.y+grasp.z;
 vec3 offset=grasp.x*palm+grasp.y*reach+grasp.z*fold;
 facing=vec2(grip,clamp(length(offset)*2.85,0.,1.));
 if(grip>.5&&amount>.00002){
  // \u6309\u4F4F\u88AB\u89D2\u65F6\uFF0C\u8170\u817F\u627F\u6258\u53EA\u4F5C\u7528\u5728\u4ECD\u8D34\u7740\u8EAB\u4F53\u7684\u533A\u57DF\u3002
  float freeEnd=smoothstep(.035,.24,length(offset));
  local-=freeEnd*deform*lift.xyz*.45;
  local+=offset;
  float wave=grasp.w*freeEnd*(.0037*sin(33.*position.y-12.4*position.x)+.0026*cos(51.*position.x+7.*position.y));
  local.z+=wave;
  vec3 tilt=(1.-amount)*axis+grasp.x*palmN+grasp.y*reachN+grasp.z*foldN;
  if(dot(tilt,tilt)>.00001)axis=normalize(tilt);
 }
 #endif
 #ifdef DRAPE
 #ifdef SHEER
 float slide=panels.y,velocity=panels.w;
 #else
 float slide=panels.x,velocity=panels.z;
 #endif
 float hem=smoothstep(.10,.99,uv.y/2.08);
 // \u8F68\u9053\u7AEF\u5148\u8D70\uFF0C\u4E0B\u6446\u6EDE\u540E\u3002\u8D8A\u63A5\u8FD1\u7EC8\u70B9\u60EF\u6027\u8D8A\u5C0F\uFF0C\u538B\u8FB9\u59CB\u7EC8\u5728\u5E18\u76D2\u5185\u3002
 float follow=clamp(slide-.084*hem*velocity,0.,1.);
 local+=closed*vec3(2.16,.12,.05)*follow;
 local.y+=.0065*velocity*hem*sin(7.4*uv.x+2.42*uv.y);
 axis=normalize(mix(normal,closedNormal,follow));
 #endif
 vec4 p=modelMatrix*vec4(local,1.);
 #if defined(HINGE) || defined(LOCKER)
 sheltered=smoothstep(.005,.94,cabinets.z);
 #else
 // \u4F4E\u5149\u7167\u662F\u5173\u7A97\u5E18\u540E\u5355\u72EC\u91C7\u6837\u7684\u5BA4\u5185\u8F90\u7167\u5EA6\u3002\u73BB\u7483\u5916\u9732\u53F0\u4ECD\u8DDF\u968F\u5B63\u8282\u3002
 sheltered=(1.-smoothstep(-.18,.015,p.y))*smoothstep(.02,.997,panels.x);
 #ifdef DRAPE
 sheltered=panels.x;
 #endif
 #endif
 wp=p.xyz;
 n=normalize(mat3(modelMatrix)*axis);
 textile=uv;
 // \u5149\u7167\u56FE\u5750\u6807\u53EF\u4EE5\u63D2\u503C\uFF0C\u9876\u70B9\u67E5\u8868\u7F16\u53F7\u53EA\u5728\u9876\u70B9\u4F7F\u7528\u3002\u9762\u5185\u7ED9\u51FA\u4E00\u81F4\u7684\u8D1F\u6807\u8BB0\uFF0C
 // \u9632\u6B62\u591A\u91CD\u91C7\u6837\u5728\u4E9A\u50CF\u7D20\u4E09\u89D2\u5F62\u5916\u63A8\u65F6\u8DE8\u8FC7\u96F6\uFF0C\u8BEF\u8BFB\u5149\u7167\u56FE\u7684\u5DE6\u8FB9\u7F18\u3002
 lm=irradiance.x<0.?vec2(-1.,0.):irradiance/32767.;
 if(irradiance.x<0.){
   ivec2 a=ivec2(-irradiance.x-1.,irradiance.y);
   vl=lightAt(a);
   int id=a.y*1024+a.x;
   #ifdef DUVET
   if(id>=repose.x&&id<=repose.y&&sleeping>.001){
     int newID=id+repose.z;
     vec3 after=lightAt(ivec2(newID%1024,newID/1024));
     float response=mix(smoothstep(.12,.96,sleeping),deform,.64);
     vl=mix(vl,after,response);
   }
   #endif
   vlBack=vl;
   if(id>=cloth.x&&id<=cloth.y){
    int opposite=id+cloth.z;
    ivec2 b=ivec2(opposite%1024,opposite/1024);
    vlBack=lightAt(b);
   }
 }else{vl=vlBack=vec3(0.);}
 gl_Position=projectionMatrix*viewMatrix*p;
}
`;var dg=`varying vec2 textile,lm;
varying float sheltered;
uniform sampler2D lightIndoor;
uniform vec4 lamps,cabinets,panels,teaShade;
#ifdef PAPER
uniform sampler2D pen;
uniform float inked;
#endif
#ifdef TURN
varying vec2 facing;
uniform vec4 grasp;
#endif
#ifdef DUVET
varying vec4 folds;
uniform ivec3 repose;
#endif
varying vec3 wp,n,vl,vlBack;
uniform sampler2D light0,light1,light2,light3,light4,albedoMap,bumpMap,shadeMap;
uniform vec4 weights;
uniform float cold,lightGain,insideOnly,glassBoundary,bumpStrength,rough,metal,sheen,alpha,lum;
uniform int hasAlbedo,hasBump,hasShade;
uniform vec3 sunPath,sunHue,zenith,base,gain,addC,emission;
vec3 decodeLight(vec3 c){return (exp(c*4.)-1.)/14.;}
vec3 adjust(vec3 N,vec2 uv,vec3 tex){
 vec3 p1=dFdx(wp),p2=dFdy(wp);
 vec2 q1=dFdx(uv),q2=dFdy(uv);
 vec3 e=cross(p2,N),f=cross(N,p1);
 vec3 tangent=e*q1.x+f*q2.x;
 vec3 bitangent=e*q1.y+f*q2.y;
 float u=max(dot(tangent,tangent),dot(bitangent,bitangent));
 if(u<1e-18)return N;
 return normalize(N*max(tex.z,.35)+(tangent*tex.x+bitangent*tex.y)*inversesqrt(u)*bumpStrength);
}
#ifdef STONE_TOP
// \u6240\u6709\u957F\u5EA6\u4EE5\u7C73\u8BA1\u3002\u7A7A\u95F4\u4EC5\u6709\u6F2B\u5C04\u5929\u7A7A\u5149\u65F6\u4FDD\u7559\u8F6E\u5ED3\u77ED\u9634\u5F71\uFF0C\u6668\u5149\u3001\u5915\u9633\u968F\u65B9\u4F4D\u63A0\u8FC7\u53F0\u9762\u3002
float capsuleShadow(vec2 sampleP,vec2 axis,float r){
 float k=clamp(dot(sampleP,axis)/max(.000001,dot(axis,axis)),0.,1.);
 float penumbra=.009+k*.031;
 return 1.-smoothstep(r-penumbra,r+penumbra,length(sampleP-k*axis));
}
float foot(vec2 pos,vec2 center,float radius,float height,vec2 axis){
 vec2 p=pos-center;
 float sd=max(0.,length(p)-radius*.863);
 float touch=.51*exp(-161.*sd)+.26*exp(-35.*sd);
 vec2 drop=axis*height;
 float shaft=capsuleShadow(p,drop*.673,radius);
 float neck=capsuleShadow(p-drop*.588,drop*.413,radius*.43);
 float key=.203*(1.-weights.y)*max(.81*shaft,.586*neck);
 float contact=1.-touch-key*(1.-touch);
 return max(.147,contact);
}
float bevel(vec2 p,vec2 halfBounds){
 vec2 q=abs(p)-halfBounds+.012;
 return length(max(q,0.))+min(max(q.x,q.y),0.)-.012;
}
vec3 onStone(vec2 p){
 vec2 axis=-sunPath.xy/max(.54,sunPath.z);
 float A=foot(p,vec2(1.744,2.273),.0406,.231,axis);
 float B=foot(p,vec2(1.875,2.225),.040,.263,axis);
 float C=foot(p,vec2(1.991,2.189),.027,.128,axis);
 float D=foot(p,vec2(2.142,2.123),.037,.092,axis);
 // \u7B14\u8BB0\u672C\u7684\u8F6F\u80F6\u811A\u4F7F\u638C\u6258\u79BB\u684C\u9762\u7EA6\u4E24\u6BEB\u7C73\u3002\u5F00\u76D6\u5F62\u6210\u66F4\u5BBD\u3001\u66F4\u6D45\u7684\u9634\u5F71\u3002
 vec2 uv=p-vec2(1.174,2.172);
 vec2 q=mat2(.997564,-.069756,.069756,.997564)*uv;
 float d=max(0.,bevel(q,vec2(.158,.109)));
 float cover=1.-.59*exp(-d*275.)-.234*exp(-d*36.);
 float back=clamp((.106-q.y)/.197,0.,1.);
 float edge=abs(q.x-axis.x*back*.134);
 float panel=(1.-smoothstep(.132,.187,edge))*smoothstep(-.076,.114,q.y)*(1.-smoothstep(.098,.16,q.y));
 cover*=1.-panel*(.28-.161*weights.y);
 float joint=1.-.29*exp(-46.*abs(p.y-2.406));
 float shade=A*B*C*cover*joint;
 vec3 crystal=mix(vec3(.469,.573,.59),vec3(1.),D);
 float ring=abs(length(p-vec2(2.142,2.123))-.035);
 float caustic=.091*exp(-247.*ring)*(1.-weights.y);
 return (shade+caustic)*crystal;
}
#endif
// \u6BCF\u4E2A\u706F\u533A\u72EC\u7ACB\u7B97\u534A\u5F71\u8870\u51CF\u3002\u706F\u7F69\u5173\u95ED\u540E\u4ECD\u7136\u53D7\u73AF\u5883\u5149\uFF0C\u5468\u56F4\u6728\u9762\u4FDD\u7559\u5176\u4F59\u5149\u6E90\u3002
float fallOff(vec3 pt,vec3 size){
 vec3 t=(wp-pt)*size;
 return exp(-dot(t,t));
}
float pool(vec3 pt,vec3 dims,float radius){
 vec3 edge=max(abs(wp-pt)-dims,vec3(.0));
 return 1.-smoothstep(.0,radius,length(edge));
}
float fittedLight(){
 if(cabinets.w<=.0001||wp.y>.0)return 0.;
 float a=(1.-lamps.x)*fallOff(vec3(-.294,-5.364,1.221),vec3(1.28,1.45,1.03));
 float b=(1.-lamps.y)*fallOff(vec3(2.271,-5.364,1.221),vec3(1.28,1.45,1.03));
 float c=(1.-lamps.z)*fallOff(vec3(3.236,-.907,1.474),vec3(1.01,.945,.921));
 float e=(1.-lamps.w)*fallOff(vec3(-3.348,-1.606,1.096),vec3(1.3,1.7,1.47));
 float f=(1.-cabinets.x)*pool(vec3(3.35,-4.50,1.527),vec3(.19,.79,.755),.244);
 float g=(1.-cabinets.y)*pool(vec3(-3.30,-2.886,1.435),vec3(.30,.781,.194),.72);
 return min(1.,a+b+c+e+f+g);
}
vec3 onChart(vec2 lm){
 vec3 I=vec3(0.);
  if(weights.x>.00001)I+=weights.x*decodeLight(texture2D(light0,lm).rgb);
  if(weights.y>.00001)I+=weights.y*decodeLight(texture2D(light1,lm).rgb);
  if(weights.z>.00001)I+=weights.z*decodeLight(texture2D(light2,lm).rgb);
  if(weights.w>.00001)I+=weights.w*decodeLight(texture2D(light3,lm).rgb);
  if(cold>.00001)I+=cold*decodeLight(texture2D(light4,lm).rgb);
  if(sheltered>.001)I=mix(I,decodeLight(texture2D(lightIndoor,lm).rgb),sheltered);
 return I;
}
void main(){
 if(insideOnly*(wp.y-glassBoundary)>.0005)discard;
 #ifdef STEREO
 gl_FragColor=vec4(stereoPixel(shadeMap,textile),1.);
 return;
 #endif
 vec3 I=gl_FrontFacing?vl:vlBack;
 if(lm.x>=0.){
  I=onChart(lm);
 }
 vec3 N=normalize(n);N*=gl_FrontFacing?1.:-1.;
 vec3 V=normalize(cameraPosition-wp);
 #ifdef DUVET
 vec3 point=normalize(vec3(.789,-3.303,1.119)-wp);
 vec3 daylight=normalize(vec3(-.24,1.,.493));
 vec3 diffuseDir=normalize(mix(daylight,point,clamp(lightGain*.95,0.,1.)));
 vec3 restN=normalize(vec3(N.xy+folds.xy*N.z,N.z));
 float shape=clamp((.533+max(0.,dot(N,diffuseDir)))/(.533+max(0.,dot(restN,diffuseDir))),.36,1.62);
 // \u53D7\u529B\u533A\u6539\u53D8\u53D7\u5149\u6CD5\u7EBF\u548C\u81EA\u906E\u853D\u3002\u8D34\u5411\u6795\u5934\u7684\u533A\u57DF\u5438\u6536\u66F4\u591A\u6F2B\u53CD\u5C04\u5149\u3002
 if(repose.z==0||lm.x>=0.){
  I*=mix(1.,shape,folds.w*.85)*(1.-.36*folds.z);
  I+=zenith*.035*folds.w*(.15+max(0.,dot(N,daylight)));
 }
 #endif
 #ifdef TURN
 // \u6298\u9762\u4E0B\u65B9\u539F\u672C\u53D7\u68C9\u88AB\u906E\u853D\u3002\u4EC5\u5728\u88AB\u89D2\u79BB\u5F00\u4E4B\u540E\uFF0C\u7ED9\u65B0\u9732\u51FA\u7684\u5E8A\u7B20\u548C\u88AB\u91CC\u8865\u4E0A\u67D4\u548C\u7684\u6563\u5C04\u5149\u3002
 float hold=grasp.x+grasp.y+grasp.z;
 if(hold>.00002&&abs(facing.x)>.1){
  vec3 sunward=normalize(vec3(-.24,1.,.63));
  vec3 ambient=mix(vec3(.103,.092,.079)+zenith*.168,vec3(.212,.148,.096),weights.y);
  vec3 broad=ambient*(.48+.85*max(.0,dot(N,sunward))+.435*max(.0,N.z));
  if(facing.x<0.){
   #ifdef TWIN
   vec2 p=vec2(-2.537-wp.y,1.67-wp.x);
   float lip=.057,sideSun=sunward.y;
   #else
   vec2 p=vec2(wp.x,wp.y+4.939);
   float lip=.090,sideSun=-sunward.x;
   #endif
   float pool=1.-smoothstep(.32,.986,length((p-vec2(.04,.36))*vec2(1.68,1.61)));
   // \u4E24\u5C42\u68C9\u5E03\u53E0\u5728\u7A84\u5012\u89D2\u4E0A\u3002\u6CBF\u5B9E\u9645\u5305\u8FB9\u9AD8\u5EA6\u79EF\u5206\u7A97\u5149\u548C\u5730\u6BEF\u7684\u6696\u53CD\u5C04\uFF0C
   // \u8BA9\u8F6E\u5ED3\u4FDD\u6301\u539F\u6837\uFF0C\u9762\u5149\u4E0D\u8DDF\u968F\u6BCF\u4E00\u6392\u4E09\u89D2\u5F62\u7684\u786C\u6CD5\u7EBF\u9010\u7EA7\u8DF3\u53D8\u3002
   float collar=(1.-smoothstep(.015,.079,abs(p.x-lip)))*smoothstep(.30,.359,wp.z);
   float roundTop=smoothstep(.475,.574,wp.z);
   float falloff=.73+.27*smoothstep(.323,.476,wp.z);
   float seam=1.-.045*exp(-abs(wp.z-.510)*226.);
   vec3 returnLight=ambient*vec3(1.065,.97,.884)*falloff*seam;
   vec3 cuff=returnLight*(.938+.29*sideSun+.385*roundTop);
   I=max(I,mix(broad,cuff,collar)*(.11+.60*pool)*hold);
  }else{
   // \u5782\u8FB9\u7FFB\u8D77\u540E\uFF0C\u5E8A\u9762\u548C\u4E0A\u65B9\u7A97\u5149\u4F1A\u7167\u4EAE\u539F\u5148\u671D\u5730\u7684\u68C9\u5E03\u3002\u80CC\u5149\u9762\u7531\u90BB\u8FD1\u7684\u5E8A\u5355\u53CD\u5149\u6258\u4EAE\u3002
   float turnUp=smoothstep(.66,1.04,wp.z);
   float ceiling=.5+.5*N.z;
   vec3 bounce=mix(vec3(.155,.121,.099),vec3(.081,.054,.027),weights.y);
   vec3 lining=broad*(1.12+.58*ceiling)+bounce*(.5+.94*turnUp);
   I=mix(I,max(I*.62,lining),facing.y);
  }
 }
 #endif
 #if defined(TEA_TRAY)
 // \u6728\u76D8\u53D7\u63D0\u58F6\u906E\u6321\u7684\u4F4D\u7F6E\uFF0C\u6CBF\u6C34\u5E73\u76D8\u9762\u627E\u4E24\u4FA7\u88F8\u9732\u7684\u5B9E\u6D4B\u7167\u5EA6\u3002
 // \u7531\u5F53\u524D\u9762\u7684\u5BFC\u6570\u6062\u590D\u5149\u7167\u5750\u6807\u3002\u5C55\u5F00\u56FE\u91CD\u65B0\u6392\u5E03\u65F6\u4ECD\u53D6\u76F8\u540C\u7684\u4F4D\u7F6E\u3002
 mat2 deriv=mat2(dFdx(wp.xy),dFdy(wp.xy));
 mat2 chart=mat2(dFdx(lm),dFdy(lm));
 vec2 q=wp.xy-vec2(2.2525,-2.101);
 if(teaShade.z>.0001&&abs(wp.z-.385)<.001&&lm.x>=.0&&N.z>.82&&length(q)<.127&&abs(determinant(deriv))>1.e-13){
  mat2 projection=chart*inverse(deriv);
  vec2 center=lm-projection*q;
  vec3 clear=(onChart(center+projection*vec2(.097,.017))+onChart(center+projection*vec2(-.097,.017))+
              onChart(center+projection*vec2(.035,-.099))+onChart(center+projection*vec2(-.035,.094)))*.25;
  float height=teaShade.z;
  vec2 drop=(q-teaShade.xy*.65+sunPath.xy*height*.19)/(.060+.31*height);
  float shade=1.-(.84*exp(-19.*height)+.18)*exp(-dot(drop,drop));
  float mixIn=(1.-smoothstep(.055,.118,length(q)))*smoothstep(.0005,.043,height);
  I=mix(I,max(I,clear*clamp(shade,.015,1.)),mixIn);
 }
 #endif
 #if defined(CUP_BASE)
 // \u7AEF\u676F\u65F6\u9010\u6E10\u9732\u51FA\u6258\u789F\u4E2D\u5FC3\uFF0C\u6B64\u5904\u539F\u672C\u88AB\u74F7\u5668\u906E\u6321\u3002
 if(abs(teaShade.w)>.0001&&abs(wp.z-.389)<.007&&N.z>.42){
  float radius=distance(wp.xy,vec2(2.2525+sign(teaShade.w)*.061,-1.876));
  vec3 china=mix(vec3(.355,.295,.24),vec3(.554,.419,.302),lightGain);
  I=mix(I,max(I,china),smoothstep(.0005,.05,abs(teaShade.w))*(1.-smoothstep(.014,.046,radius)));
 }
 #endif
 #if defined(CHINA)
 float lightCup=.22+.25*max(.0,N.z)+.12*max(.0,dot(normalize(vec3(.47,.81,.34)),N));
 I=max(I,mix(vec3(.83,.82,.8),vec3(.94,.751,.574),lightGain)*lightCup);
 #endif
 float localDim=fittedLight();
 float restLight=(lamps.x+lamps.y+lamps.z+lamps.w+cabinets.x+cabinets.y)/3.;
 float night=clamp(weights.y+sheltered,0.,1.);
 float indoors=1.-smoothstep(-.33,-.04,wp.y);
 // \u7EB1\u5E18\u53EA\u6563\u5C04\u76F4\u5C04\u65E5\u5149\uFF0C\u906E\u5149\u5E18\u5408\u62E2\u540E\u8FC7\u6E21\u81F3\u6696\u8272\u7684\u5BA4\u5185\u4E8C\u6B21\u53CD\u5C04\u3002
 I*=1.-.245*panels.y*(1.-night)*indoors;
 I*=mix(vec3(1.),mix(vec3(.34,.398,.489),vec3(.13,.185,.279),night),localDim);
 I*=1.-(1.-clamp(restLight*.5,0.,1.))*(.094+.49*night)*indoors;
 #ifdef LOCKER
 I+=sheltered*vec3(.022,.015,.009);
 #endif
 #ifdef HINGE
 I+=cabinets.z*vec3(.036,.026,.016);
 #endif
 #ifdef DRAPE
 float hem=smoothstep(0.,.115,wp.z);
 I=max(I,(.62+.38*hem)*mix(zenith*.55,vec3(.094,.064,.043),night));
 #endif
 // \u5173\u706F\u65F6\u524A\u5F31\u5899\u9762\u4E0A\u5DF2\u8BB0\u5F55\u7684\u706F\u69FD\u53CD\u5C04\u3002\u767D\u5929\u4FDD\u7559\u7A97\u5916\u7167\u5165\u7684\u5149\uFF0C
 // \u591C\u665A\u4FDD\u7559\u80FD\u8FA8\u8BA4\u5E8A\u5C3E\u548C\u8FC7\u9053\u7684\u4F4E\u7167\u5EA6\u3002\u4F7F\u7528\u5E73\u6ED1\u7684\u8870\u51CF\uFF0C\u907F\u514D\u5728\u5929\u82B1\u677F\u753B\u51FA\u786C\u8FB9\u3002
 if(cabinets.w>.0001&&indoors>.0001){
  float off=1.-smoothstep(.0,.36,restLight);
  float head=1.-smoothstep(.0,.32,max(abs(wp.x-.99)-1.53,.0));
  float ribbon=head*(1.-smoothstep(.0,.185,wp.y+5.85))*exp(-abs(wp.z-2.292)*6.08);
  float bounce=1.-max(lamps.x,lamps.y);
  I*=1.-clamp(.789*ribbon*bounce,0.,.81);
  I*=mix(vec3(1.),vec3(.182,.239,.32),off*night*indoors);
 }
 vec3 color=base;
 if(hasAlbedo==1)color=gain*texture2D(albedoMap,textile).rgb+addC;
 #ifdef PAPER
 vec2 delta=wp.xy-vec2(-3.168,-1.155);
 vec2 page=mat2(.9963899,.0848977,-.0848977,.9963899)*delta;
 vec2 inkUV=vec2((page.y-.004)/.151,.50-page.x/.214);
 if(inked>.5&&N.z>.54&&inkUV.x>.0&&inkUV.x<1.&&inkUV.y>.0&&inkUV.y<1.){
  float ink=texture2D(pen,inkUV).a;
  color=mix(color,vec3(.042,.029,.022),ink*.94);
 }
 #endif
 vec3 ng=N;
 if(hasBump==1)N=adjust(N,textile,texture2D(bumpMap,textile).xyz*2.-1.);
 float cosNV=clamp(dot(N,V),.006,1.);
 float graze=pow(1.-cosNV,5.);
 vec3 d=reflect(-V,N);
 vec3 f0=mix(vec3(.038),color,metal);
 vec3 fr=mix(f0,vec3(1.),graze*(1.-.72*rough));
 // \u95F4\u63A5\u5149\u6765\u81EA\u540C\u4E00\u5957\u623F\u7684\u6F2B\u53CD\u5C04\u91C7\u6837\uFF0C\u4FDD\u7559\u8868\u9762\u5FAE\u6CD5\u7EBF\u4E0E\u8F6E\u5ED3\u9AD8\u5149\u3002
 float access=smoothstep(-.5,.8,d.y)*smoothstep(-1.45,1.8,wp.y);
 vec3 env=mix(I*.74+zenith*.014,zenith*(.55+.47*d.z),access*(.40+.6*metal));
 float angle=pow(max(0.,dot(normalize(sunPath+V),N)),min(800.,1.65/pow(max(.20,rough),3.7)));
 float roughLight=abs(dot(ng-N,normalize(mix(sunPath,vec3(.5,1.,.6),.65))));
 float woven=1.+(dot(N,sunPath)-dot(ng,sunPath))*.74+roughLight*.1;
 color=color*I*max(.39,woven)*(1.-metal*.82);
 color+=fr*(env*(1.-rough*.52)+angle*sunHue*I*1.37);
 color+=sheen*sqrt(max(vec3(.0),base))*(.01+pow(1.-cosNV,3.))*I*.51;
 if(lum>0.){
  vec3 s=hasShade==1?texture2D(shadeMap,textile).rgb*vec3(1.,1.785,2.84):emission;
  float live=wp.y<-.04?smoothstep(.006,.12,1.-localDim)*(1.-localDim):1.;
  vec3 radiance=lum*mix(lightGain,.962,sheltered)*s*live;
  if(insideOnly==0.&&hasShade==1){
   // \u8FD1\u770B\u65F6\u8BB0\u5F55\u706F\u7F69\u7684\u7EB8\u7EB9\u3002\u53CD\u5C04\u901A\u9053\u4FDD\u7559\u7A97\u73BB\u7483\u5185\u7684\u539F\u59CB\u9AD8\u5149\u5F3A\u5EA6\u3002
   float peak=max(.00001,max(radiance.r,max(radiance.g,radiance.b)));
   radiance*=min(1.,(.56+.39*(1.-exp(-peak*.212)))/peak);
   color=mix(color,color/(1.+color*2.6)*.43,live)+radiance;
  }else color+=radiance;
 }
 #ifdef STONE_TOP
 if(ng.z>.52&&abs(wp.z-1.018)<.005){
  float obscurity=smoothstep(.52,.978,ng.z);
  color*=mix(vec3(1.),onStone(wp.xy),obscurity);
 }
 #endif
 #ifdef DRINK
 // \u5F27\u5F62\u74F6\u8EAB\u53CD\u5C04\u95E8\u6247\u3001\u5C71\u810A\u548C\u4F4E\u77EE\u680F\u6746\u3002\u9AD8\u5149\u968F\u5B9E\u9645\u8868\u9762\u6CD5\u7EBF\u79FB\u52A8\u3002
 vec3 skyRay=reflect(-V,N);
 float pane=1.-smoothstep(.018,.09,abs(abs(skyRay.x+.197)-.719));
 float mullion=1.-smoothstep(.014,.079,abs(abs(skyRay.x-.202)-.534));
 float topLight=smoothstep(.13,.57,skyRay.z)*smoothstep(-.75,.31,-skyRay.y);
 float outside=smoothstep(-.125,.068,skyRay.y);
 float strip=(1.-smoothstep(.021,.085,abs(skyRay.z+.165)))*outside;
 float upper=smoothstep(-.18,.198,skyRay.z)*outside;
 vec3 light=zenith*(3.36*upper+.376*outside+2.22*pane+.707*strip+.92*mullion+1.39*topLight);
 light+=vec3(.091,.047,.026)*max(0.,1.-skyRay.y)*lightGain;
 vec3 glint=light*fr*(1.-rough*.8);
 #ifdef CRYSTAL
 float edge=pow(1.-cosNV,2.13);
 gl_FragColor=vec4(glint*(1.52+1.17*edge)+color*.253+light*.224,clamp(.091+.54*edge+.122*pane+.18*strip,.07,.82));
 return;
 #else
 color+=glint;
 color+=.126*abs(N.z)*vec3(.055,.049,.043)+vec3(.009,.008,.007)*pane;
 color*=.53+.47*smoothstep(1.018,1.037,wp.z);
 #endif
 #endif
 gl_FragColor=vec4(max(color,vec3(0.)),alpha);
}
`;var iy=`varying vec3 p;
void main(){
 vec4 w=modelMatrix*vec4(position,1.);
 p=w.xyz-vec3(0,2.60,1.46);
 gl_Position=projectionMatrix*viewMatrix*w;
}
`;var sy=`varying vec3 p;
uniform sampler2D n0,n1,n2,n3,n4,stars;
uniform vec3 skyL,skyR,valleyLight;
uniform vec4 weights;
uniform float photoHold;
uniform float cold,night,sidereal,starlight,gain,leaf,ice,wave,shadow,wind,cloud;
uniform vec3 glow;
float noise2(vec2 a){
 vec2 k=floor(a),t=fract(a);t=t*t*(3.-2.*t);
 vec4 h=dot(k,vec2(1.,157.))+vec4(0.,1.,157.,158.);
 h=fract(h*.1031);h*=h+33.33;h=fract((h+h)*h);
 return mix(mix(h.x,h.y,t.x),mix(h.z,h.w,t.x),t.y);
}
float mist(vec2 a){
 float q=0.;
 for(int j=0;j<3;j++){
  float z=float(j)-1.,d=6320.+z*268.;
  vec2 c=(a*d+vec2(wind,-1395.))/vec2(604.,347.)+vec2(z*.27,z*.25);
  vec2 v=c+vec2(47.,81.);
  float n=.519*noise2(v)+.275*noise2(2.07*v)+.132*noise2(4.17*v)+.074*noise2(8.23*v);
  float rho=n-.467-.164*abs(c.y)-.016*z*z;
  q+=smoothstep(.022,.25,rho)*smoothstep(d-135.,d+135.,p.y);
 }
 return 1.-exp(-q*1.248);
}
vec3 town(vec3 base,vec3 under,vec3 nightColor,vec3 original,vec2 loc,float weight){
 float r=max(base.r,base.b),L=dot(base,vec3(.2126,.7152,.0722));
 float rich=leaf*smoothstep(.0008,.069,base.g-r);
 vec3 tone=base*mix(vec3(1.),vec3(2.11,.697,.405),rich)+rich*vec3(.123,.024,.001);
 float roof=smoothstep(.047,.238,(base.b-base.r)/(base.b+.06));
 float iced=ice*smoothstep(.033,.149,L)*roof;
 float fall=smoothstep(.0004,.019,base.g-r*.89);
 vec3 rim=L*vec3(.91,1.037,1.20)+fall*vec3(.017,.024,.037);
 tone=mix(tone,rim,(fall*.787+.187)*ice)*mix(vec3(1.),vec3(.86,.954,1.16),ice);
 vec3 snow=(base+vec3(.72,.79,.98))*vec3(.52,.558,.613);
 vec3 ground=mix(tone,snow,iced*.916)*valleyLight;
 float shade=(1.-smoothstep(.028,.47,abs(loc.x+loc.y*.85-wave)))*shadow;
 vec3 shadowTint=mix(vec3(1.),vec3(.635,.693,.786),shade);
 float atTown=1.-smoothstep(.293,.37,loc.y);
 // \u540C\u4E00\u5EA7\u5C0F\u9547\u7684\u65E5\u5149\u8D34\u56FE\u56FA\u5B9A\u5728\u623F\u5C4B\u4E0A\u3002\u5165\u51AC\u65F6\u6A90\u4E0A\u5148\u6302\u971C\uFF0C\u518D\u5F80\u8349\u5730\u6C89\u79EF\u3002
 vec3 surface=mix(ground*shadowTint,nightColor,weights.y);
 float cover=ice*(1.-smoothstep(.012,.19,abs(base.g-r)))*.117;
 surface+=cover*(under-surface);
 vec3 result=mix(original,surface,atTown*weight);
 return result*mix(vec3(1.),shadowTint,(1.-smoothstep(.524,.694,loc.y))*(1.-atTown));
}
vec3 nocturne(float v){
 vec3 g=mix(vec3(.68,.67,.63),vec3(.71,.67,.62),smoothstep(0.,.295,v));
 g=mix(g,vec3(.55,.58,.60),smoothstep(.295,.433,v));
 g=mix(g,vec3(.43,.45,.51),smoothstep(.433,.613,v));
 g=mix(g,vec3(.174,.182,.238),smoothstep(.613,.765,v));
 g=mix(g,vec3(.053,.064,.094),smoothstep(.765,.883,v));
 return mix(g,vec3(.042,.048,.072),smoothstep(.883,1.,v));
}
// \u540C\u4E00\u4E2A\u65B9\u4F4D\u4F7F\u7528\u540C\u4E00\u4E2A\u5B9E\u6D4B\u5C71\u810A\u89D2\u4E0E\u5CA9\u9762\u660E\u6697\u3002\u56DB\u5B63\u53EA\u6539\u53D8\u592A\u9633\u3001\u6F2B\u5C04\u5149\u548C\u79EF\u96EA\u53CD\u5C04\u7387\u3002
uniform sampler2D crestLine;
float altitude(float u){
 float q=clamp(3240.*u-.5,0.,3238.999);
 int x=int(q);
 return mix(texelFetch(crestLine,ivec2(x,0),0).r,texelFetch(crestLine,ivec2(x+1,0),0).r,fract(q));
}
vec3 mountain(vec2 uv, vec3 dusk,vec3 viewColor,float coverage){
 float level=altitude(uv.x);
 float d=level-uv.y;
 float pixel=clamp(.6*fwidth(d),.00023,.0029);
 float rock=smoothstep(-pixel,pixel,d);
 float h=smoothstep(.596,.678,uv.y)*(1.-smoothstep(.144,.245,abs(uv.x-.493)));
 float across=1.-smoothstep(.006,.032,-d);
 float affect=across*mix(1.-smoothstep(.009,.051,d),1.,h)*coverage;
 // \u5730\u5E73\u7EBF\u4E0A\u65B9\u7684\u5929\u7A7A\u672C\u6765\u5728\u5404\u5B63\u7684\u7167\u7247\u4E2D\u7565\u6709\u51FA\u5165\uFF0C\u7ED9\u51B0\u96EA\u98CE\u5C3E\u7559\u51FA\u4F59\u5730\u3002
 vec2 skyuv=vec2(uv.x,uv.y+.0098);
 vec3 air=vec3(0.);
 if(d<.003){
  if(weights.x>0.)air+=weights.x*texture2D(n0,skyuv).rgb;
  if(weights.z>0.)air+=weights.z*texture2D(n2,skyuv).rgb;
  if(weights.w>0.)air+=weights.w*texture2D(n3,skyuv).rgb;
  if(cold>0.)air+=cold*texture2D(n4,skyuv).rgb;
 }
 vec3 color=texture2D(n1,vec2(uv.x,min(uv.y,level-.00083))).rgb;
 float lum=dot(color,vec3(.2126,.7152,.0722));
 float lumA=sqrt(max(.001,lum));
 // \u9876\u5CF0\u5206\u6C34\u7EBF\uFF0C\u6CBF\u7ED3\u6676\u9762\u8D70\u5411\u800C\u4E0B\u3002\u5CF0\u9876\u4E24\u9762\u53D7\u5149\u65F6\u95F4\u4E0D\u540C\u3002
 float t=clamp((.767-uv.y)/.128,0.,1.);
 float az=.4847+.0212*smoothstep(0.,.18,t)-.0172*smoothstep(.18,.48,t)+.007*smoothstep(.51,.68,t)-.031*smoothstep(.67,1.,t);
 float bright=smoothstep(az-.005,az+.005,uv.x);
 float sideHue=smoothstep(.038,.367,color.r/(color.b+.0035));
 float flank=mix(bright,sideHue,.68);
 float westernStone=smoothstep(.122,.488,lumA);
 float easternStone=smoothstep(.137,.862,lumA);
 float grain=mix(westernStone,easternStone,flank);
 float basalt=.062+grain*.845;
 float cover=smoothstep(.085,.775,grain);
 float white=min(1.,basalt+.291*cover+.11);
 vec3 western=mix(vec3(.232,.312,.532),vec3(1.41,.812,.382),flank);
 vec3 rose=mix(vec3(.293,.323,.526),vec3(1.32,.594,.427),flank);
 vec3 sun=mix(vec3(1.05,1.022,.977),vec3(.177,.327,.56),flank);
 vec3 freeze=mix(vec3(1.03,1.039,1.108),vec3(.294,.435,.745),flank);
 // \u96EA\u8986\u76D6\u5728\u7EDF\u4E00\u7684\u5CA9\u5C42\u4E0A\uFF0C\u660E\u6697\u8FC7\u6E21\u4E0D\u642C\u52A8\u5CA9\u77F3\u7EB9\u7406\u3002
 vec3 snow=mix(white,basalt,.29)*rose*weights.z+basalt*sun*weights.x;
 snow+=mix(white,basalt,.48)*western*weights.w+white*freeze*cold;
 float day=1.-weights.y;
 float edgeWear=smoothstep(.00014,.0026,d);
 vec3 warm=weights.x*vec3(.032,.054,.088)+cold*vec3(.014,.027,.055);
 snow+=warm;
 vec3 slab=texture2D(n0,uv).rgb;
 float structure=smoothstep(.0038,.009,d);
 snow=mix(snow,snow+slab*(weights.x+cold*1.31)-snow*((weights.x+cold)/max(.001,day)),.29*structure);
 vec3 stepRock=mix(snow*.42+day*vec3(.014,.022,.043),snow,edgeWear);
 float side=(1.-h)*smoothstep(.0,.009,d);
 vec3 ridge=mix(air,stepRock,rock);
 vec3 kept=mix(ridge+dusk*weights.y,viewColor,side);
 return mix(viewColor,kept,affect);
}

// \u4E24\u4FA7\u5404\u7528\u4E24\u6B21\u4E0D\u540C\u65B9\u4F4D\u62CD\u6444\u5C3A\u5EA6\u7684\u5C71\u5761\u3002\u5B83\u4EEC\u8DDF\u968F\u56FA\u5B9A\u4E16\u754C\u65B9\u5411\uFF0C\u4E0D\u968F\u955C\u5934\u7126\u8DDD\u66F4\u6362\u3002
uniform sampler2D dayL,snowL,dayR,snowR,outerL,iceL,outerR,iceR;
vec3 sideSeason(vec3 summer, vec3 winter, float h, vec3 high, float skyward, float outside,float side){
 // \u590F\u5B63\u7684\u84DD\u5929\u5B9A\u4F4D\u5929\u9645\u7EBF\uFF0C\u5C71\u811A\u8349\u7538\u548C\u5CA9\u9762\u5404\u81EA\u53CD\u5C04\u65E5\u5149\u3002
 float blueEdge=smoothstep(.05,.21,summer.b-max(summer.r,summer.g)) * smoothstep(.27,.58,summer.b);
 float cloudWhite=smoothstep(.35,.61,summer.r)*smoothstep(.485,.764,summer.b)*smoothstep(.087,.153,h);
 float air=clamp(max(blueEdge,cloudWhite)+skyward,0.,1.);
 float yl=dot(summer,vec3(.2126,.7152,.0722));
 float greens=smoothstep(.001,.061,summer.g-max(summer.r*.88,summer.b));
 float canopy=smoothstep(.001,.043,summer.g-max(summer.r*.74,summer.b*.93));
 float glowLine=smoothstep(-.126,.087,h);
 float glazing=smoothstep(.108,.285,h);
 vec3 springShade=mix(vec3(.23,.449,.64),vec3(.51,.71,.76),side);
 vec3 morning=mix(vec3(yl),summer,.65)*mix(springShade,vec3(1.27,.72,.629),glazing);
 morning+=vec3(.0003,.004,.012)+vec3(.002,.005,.023)*smoothstep(-.083,.072,h);
 morning+=.21*smoothstep(.16,.299,h)*winter;
 // \u9634\u5761\u4EE5\u6DF1\u7EFF\u548C\u84DD\u7070\u4E3A\u5E95\uFF0C\u843D\u53F6\u677E\u53D8\u91D1\u9EC4\u3002\u53EA\u7ED9\u671D\u9633\u7684\u5CA9\u77F3\u7559\u4E00\u70B9\u6696\u8272\u3002
 vec3 autumnRock=mix(vec3(yl),summer,.52)*mix(vec3(.425,.412,.39),vec3(1.12,.84,.574),glazing);
 vec3 autumnNeedles=vec3(yl)*mix(vec3(.743,.458,.12),vec3(1.27,.705,.169),glazing);
 vec3 late=mix(autumnRock,autumnNeedles,canopy*(.53+.26*greens));
 late+=vec3(.002,.004,.006)+vec3(.033,.032,.029)*smoothstep(.174,.338,h);
 vec3 blueHue=mix(vec3(.0018,.144,.305),vec3(.0047,.084,.146),side);
 blueHue*=mix(vec3(.92,.878,.84),vec3(1.04,1.05,1.19),glowLine);
 // \u5728\u56DB\u4E2A\u5B63\u8282\u4E4B\u95F4\u8FDE\u7EED\u53D6\u6837\uFF0C\u6697\u90E8\u4FDD\u7559\u5404\u81EA\u7684\u6811\u5F71\uFF0C\u671D\u9633\u53EA\u67D3\u5230\u4E0A\u65B9\u810A\u7EBF\u3002
 vec3 twilit=blueHue*(.84*yl+vec3(.060,.069,.077));
 vec3 slope=weights.x*summer+weights.z*morning+weights.y*twilit+weights.w*late+cold*winter;
 slope+=vec3(.003,.006,.011)*outside*(1.-weights.y);
 vec3 daylight=mix(vec3(.376,.589,.895),vec3(.064,.264,.677),smoothstep(.052,.46,h));
 vec3 tinted=mix(daylight,high,smoothstep(.062,.42,h)*.89);
 // \u5730\u5E73\u7EBF\u671D\u971E\u5728\u539F\u7247\u4E4B\u5916\u7EE7\u7EED\uFF0C\u6625\u79CB\u4E24\u5B63\u7684\u971E\u5149\u9AD8\u5EA6\u548C\u8272\u6E29\u4E0D\u540C\u3002
 vec3 springSky=mix(vec3(.914,.538,.492),vec3(.635,.587,.663),smoothstep(.104,.181,h));
 springSky=mix(springSky,vec3(.386,.473,.688),smoothstep(.161,.272,h));
 vec3 gilded=mix(vec3(.713,.472,.372),vec3(.492,.548,.65),smoothstep(.059,.177,h));
 gilded=mix(gilded,vec3(.348,.43,.638),smoothstep(.166,.288,h));
 vec3 sunset=mix(gilded,springSky,weights.z/max(.00001,weights.w+weights.z));
 sunset=mix(sunset,high,smoothstep(mix(.235,.217,weights.z),mix(.381,.349,weights.z),h));
 vec3 azure=mix(mix(vec3(.153,.399,.713),vec3(.403,.592,.819),side),high,smoothstep(.033,.421,h));
 vec3 sky=mix(tinted,sunset,weights.w+weights.z);
 sky=mix(sky,azure,weights.y);
 float cloudMark=smoothstep(.265,.927,summer.r)*smoothstep(.356,.971,summer.b)*air;
 vec3 sheen=vec3(.71,.726,.781)*cloudMark;
 sky=mix(sky,max(sky,sheen),(.44*weights.x+.095*cold+.029*weights.w+.044*weights.z)*(1.-skyward));
 vec3 color=mix(slope,sky,air);
 return color*mix(vec3(1.),nocturne(.5+tan(h)/.7722187),night*weights.y);
}
vec3 lateralAlps(float a,float alt,vec3 high){
 float aa=abs(a),rt=step(0.,a);
 // \u5411\u4F4E\u5904\u9010\u6B65\u8BA9\u51FA\u66F4\u591A\u89C6\u57DF\uFF0C\u8FB9\u754C\u9644\u8FD1\u6BCF\u4E2A\u65B9\u5411\u4ECD\u53D6\u552F\u4E00\u7684\u4E00\u5217\u6811\u3002
 float dx=aa-.143;
 float heightA=mix(.705,.787,rt),heightB=mix(.703,.772,rt);
 float au=dx/(1.5*heightA);
 float bu=(aa-mix(.973,1.068,rt))/(1.5*heightB);
 float k1=mix(.313,.42,rt),k2=mix(.322,.427,rt);
 float av=1.+(alt-k1)/heightA;
 float bv=1.+(alt-k2)/heightB;
 float seam=mix(1.107,1.194,rt)+.032*sin(alt*19.7+.694)+.010*sin(alt*48.9);
 float q=smoothstep(seam-.051,seam+.051,aa);
 vec2 uv1=clamp(vec2(mix(1.-au,au,rt),av),vec2(.0005),vec2(.9995));
 vec2 uv2=clamp(vec2(mix(1.-bu,bu,rt),bv),vec2(.0005),vec2(.9995));
 vec3 colA=vec3(0.),colB=vec3(0.);
 float white=cold+weights.z;
 vec2 dx1=dFdx(uv1),dy1=dFdy(uv1),dx2=dFdx(uv2),dy2=dFdy(uv2);
 if(q<1.){
  vec3 day=rt>.5?textureGrad(dayR,uv1,dx1,dy1).rgb:textureGrad(dayL,uv1,dx1,dy1).rgb;
  vec3 snow=white>.001?(rt>.5?textureGrad(snowR,uv1,dx1,dy1).rgb:textureGrad(snowL,uv1,dx1,dy1).rgb):day;
  colA=sideSeason(day,snow,alt,high,smoothstep(.993,1.,av),0.,rt);
 }
 if(q>0.){
  vec3 day=rt>.5?textureGrad(outerR,uv2,dx2,dy2).rgb:textureGrad(outerL,uv2,dx2,dy2).rgb;
  vec3 snow=white>.001?(rt>.5?textureGrad(iceR,uv2,dx2,dy2).rgb:textureGrad(iceL,uv2,dx2,dy2).rgb):day;
  colB=sideSeason(day,snow,alt,high,smoothstep(.993,1.,bv),1.,rt);
 }
 // \u5F53\u89C6\u7EBF\u8D8A\u8FC7\u5761\u811A\uFF0C\u8FC7\u6E21\u5230\u4E0B\u65B9\u80CC\u9634\u8C37\u5E95\u3002\u8FD1\u5761\u7F51\u683C\u8986\u76D6\u6B64\u5904\u3002
 float foot=mix(av,bv,q);
 vec3 vale=mix(vec3(.012,.032,.012),vec3(.107,.161,.25),ice);
 vale*=1.-.93*weights.y;
 float shade=(1.-smoothstep(.213,.467,aa))*(1.-smoothstep(-.145,.054,alt));
 vec3 falloff=mix(vec3(1.),vec3(.46,.57,.692),shade*(.62*cold+.47*weights.x+.34*weights.z+.49*weights.w));
 float shoulder=(1.-rt)*(1.-smoothstep(.149,.48,aa))*(1.-smoothstep(-.028,.123,alt));
 falloff*=mix(vec3(1.),vec3(1.31,1.02,.618),shoulder*(1.-weights.y-.48*cold));
 return mix(vale,mix(colA,colB,q)*falloff,smoothstep(.001,.033,foot));
}

void main(){
 vec3 d=normalize(p);d.y=max(.0001,d.y);
 float a=atan(d.x,d.y),r=length(d.xy);
 float u=.5+(d.x/d.y)/.579164;
 float raw=.5+(d.z/d.y)/(.579164*4./3.);
 float rise=.5+d.z/max(.958*r,d.y)/(.579164*4./3.);
 // \u4E2D\u5FC3\u9AD8\u6E05\u56FE\u5728\u4E16\u754C\u5750\u6807\u4E2D\u56FA\u5B9A\u3002\u5BF9\u9F50\u5C71\u810A\uFF0C\u53EA\u5728\u62CD\u6444\u8303\u56F4\u7684\u4E24\u7AEF\u63A5\u5165\u4FA7\u9762\u666F\u7269\u3002
 float leftside=step(.5,u),horizon=mix(.628,.767,leftside);
 float inSky=smoothstep(horizon+.005,horizon+.095,raw);
 float v=raw>.91?.91+.08992*tanh((raw-.91)*11.12):raw;
 vec2 narrow=vec2(clamp(u,.0006,.9994),clamp(v,.0004,.9996));
 float sh=smoothstep(.891,1.023,rise);
 float lng=.5+.5*tanh((u-.5)*1.98);
 vec3 noon=texture2D(n0,narrow).rgb;
 // \u6C9F\u8C37\u4E24\u4FA7\u7684\u754C\u7EBF\u4ECE\u5C71\u810A\u5411\u5761\u811A\u6536\u62E2\uFF0C\u4FDD\u7559\u5C4B\u9876\u548C\u9488\u53F6\u7684\u8F6E\u5ED3\u3002
 float toe=1.-smoothstep(.244,.512,raw);
 float houses=1.-smoothstep(.354,.439,raw);
 float t=raw+leftside*.294;
 float verge=.45-toe*mix(.13,.139,leftside)+.110*(1.-smoothstep(.126,.272,raw))
   +.027*sin(t*38.+.19)+.013*sin(t*67.+.34)+.006*sin(t*113.+2.);
 vec2 root=vec2(u,raw)*vec2(286.,419.);
 float needles=noise2(root)*.0055+noise2(root*.31)*.009;
 float live=smoothstep(.017,.083,dot(noon,vec3(.386,.31,.304)))*
   (1.-smoothstep(.002,.037,noon.g-max(noon.b,noon.r)));
 verge+=houses*((live-.45)*.028+needles-.006);
 float halfFade=mix(.049,.017,houses);
 float edge=abs(u-.5);
 float transfer=1.-smoothstep(verge-halfFade,min(.497,verge+halfFade),edge);
 float skyBlend=1.-smoothstep(.289,.494,edge);
 float alpha=mix(transfer,skyBlend,inSky)*smoothstep(-.012,.023,raw);
 vec3 dusk=vec3(0.),under=vec3(0.);
 vec3 A=vec3(0.);
 if(weights.x>.00001)A+=weights.x*noon;
 if(weights.y>.00001){
  dusk=texture2D(n1,narrow).rgb;
  vec3 pole=vec3(.56333505,-.33990024,.75307466);
  float c=cos(sidereal);
  vec3 vstar=p*c+cross(pole,p)*sin(sidereal)+pole*(dot(pole,p)*(1.-c));
  vec2 uvS=(vstar.xz/max(vstar.y,1.)/vec2(.579164,.7722186667)+vec2(.75,-.194))/vec2(1.5,.591);
  vec3 flecks=texture2D(stars,clamp(uvS,0.,1.)).rgb*starlight*step(14400.,length(p));
  dusk+=night*(dusk*(nocturne(v)-1.)+flecks);
  A+=weights.y*dusk;
 }
 if(weights.z>.00001)A+=weights.z*texture2D(n2,narrow).rgb;
 if(weights.w>.00001)A+=weights.w*texture2D(n3,narrow).rgb;
 if(cold>.00001||ice>.00001){
  under=texture2D(n4,narrow).rgb;
  A+=cold*under;
 }
 A=mountain(narrow,dusk,A,1.);
 A=town(noon,under,dusk,A,vec2(u,v),1.);
 vec3 zenith=mix(skyL,skyR,lng)*mix(vec3(1.),nocturne(v),night*weights.y);
 A=mix(A,zenith,sh);
 float alt=atan(d.z,max(.0001,r));
 vec3 panel=lateralAlps(a,alt,mix(skyL,skyR,lng));
 // \u5728\u7167\u7247\u548C\u4FA7\u5761\u5C71\u810A\u76F8\u4EA4\u5904\u6CBF\u540C\u4E00\u4E2A\u4E16\u754C\u65B9\u4F4D\u6536\u7A84\u906E\u7F69\u3002
 // \u9633\u5761\u4E0E\u5929\u7A7A\u4FDD\u7559\u5BBD\u8FC7\u6E21\uFF0C\u8F6E\u5ED3\u9644\u8FD1\u7684\u91C7\u6837\u8DDD\u79BB\u6309\u4E24\u5E45\u5C71\u810A\u7684\u659C\u7387\u6269\u5927\u3002
 float hinge=mix(.04366,.94171,leftside);
 float height=abs(raw-mix(.6257,.7585,leftside));
 float feather=mix(.0082,.00196,leftside)+height*mix(1.8,.49,leftside);
 float hingeWeight=smoothstep(-feather,feather,(u-hinge)*(1.-2.*leftside));
 float edgeBand=(1.-smoothstep(.015,.043,height))*smoothstep(.319,.392,edge);
 alpha=mix(alpha,hingeWeight,edgeBand);
 float photograph=(1.-smoothstep(.48,.499,edge))*smoothstep(-.03,0.,raw);
 alpha=mix(alpha,photograph,photoHold);
 A=mix(panel,A,alpha);
 if(cloud>.001&&p.y>5775.&&rise>.545&&rise<1.13){
  float amount=mist(p.xz/p.y);
  vec3 tone=glow*(.935-.209*amount);
  A=mix(A,tone,amount*cloud);
 }
 float bright=1.-.65*smoothstep(.989,1.859,rise);
 gl_FragColor=vec4(A*bright*gain,1.);
}
`;var fe=i=>document.getElementById(i),mi=(i,e,t)=>Math.max(e,Math.min(i,t)),An=(i,e,t)=>i+(e-i)*t,As=Math.PI/180,ry=i=>new Ie("#"+i),Nh=i=>new L(...i),Ze=i=>({value:i}),yy=(i,e,t)=>i.map((n,s)=>An(n,e[s],t)),Fi=window.alps,yg=Fi.files,Hh=i=>document.getElementById("alps-"+i).textContent.trim(),ar=!!Fi.assets,Vd=document.body.classList.contains("standalone"),or=document.body.classList.contains("touch")||Vd&&(navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches);Vd&&(document.body.classList.toggle("touch",or),fe("full").hidden=!(document.documentElement.requestFullscreen&&document.fullscreenEnabled!==!1||document.documentElement.webkitRequestFullscreen&&document.webkitFullscreenEnabled!==!1));var ea=or||ar&&(matchMedia("(max-width: 760px)").matches||navigator.deviceMemory>0&&navigator.deviceMemory<=4),Bh=ar?fe("folio"):null,ui=ar?a0(Fi,ea,(i,e)=>{fe("progress").style.transform="scaleX("+(.04+.86*i/Math.max(1,e))+")",fe("loadNote").textContent=i===e?"\u6B63\u5728\u70B9\u4EAE\u623F\u95F4":"\u6B63\u5728\u52A0\u8F7D\u5C71\u8C37\u4E0E\u623F\u95F4\u3000"+Math.floor(90*i/Math.max(1,e))+"%"}):null,{createBedRoute:y2,onBed:zd}=ag,{places:zh,viable:My,ok:ay,createRoute:M2,barSeatAt:es,barView:Cg}=sg,S2=W_,Sy={summer:{left:"498ed4",right:"4286d0",sun:[-6,8,6.5],hue:[1,.871,.705],sky:[.257,.32,.415],gain:1.075,power:3.95,lamp:.025,forest:[0,.99,1,.83,.0018,.0038,.004]},blue:{left:"0179c4",right:"549bdb",sun:[-6,8,5.8],hue:[.46,.68,1],sky:[.0372,.067,.122],gain:.81,power:.079,lamp:1,forest:[0,.019,.047,.127,54e-5,.0023,.0042]},spring:{left:"4886c6",right:"598dc8",sun:[-8,8,2.48],hue:[1,.53,.304],sky:[.227,.26,.35],gain:1.04,power:1.98,lamp:.25,forest:[.105,.53,.58,.72,.013,.018,.031]},autumn:{left:"7b96bf",right:"7894bf",sun:[8,9,3.8],hue:[1,.629,.326],sky:[.234,.253,.3],gain:1.02,power:2.76,lamp:.13,forest:[0,1.136,.68,.363,.016,.013,.009]},winter:{left:"498ed5",right:"2575c4",sun:[-7,7,5.3],hue:[1,.928,.822],sky:[.287,.377,.486],gain:1.12,power:3.67,lamp:.04,forest:[1,.976,1.01,1.04,.012,.017,.026]}},by=Object.keys(Sy),Bt=fe("valley"),Ig=new Vs,Lt=new Ht(51,1,.021,24500),bs=new Ht(51,1,.022,24500),Nn,ta=new In,jo=new In,Pg=new In,Yo=new In,Lg=new In,b2=[],zo,kd,Hd,Wh,Xh,oy;Ig.add(ta,jo,Yo);jo.add(Pg);Yo.add(Lg);var kt=Q_(),Wd=["spring","summer","autumn","winter"],pg=["\u6625","\u590F","\u79CB","\u51AC"],mn={},Ct={cloth:Ze(new Int32Array(Fi.cloth.slice(0,3))),repose:Ze(new Int32Array(Fi.cloth.length>3?Fi.cloth.slice(3):[0,-1,0])),weights:Ze(new ft(0,1,0,0)),cold:Ze(0),lightGain:Ze(1),sunPath:Ze(new L),sunHue:Ze(new L),zenith:Ze(new L),insideOnly:Ze(0),glassBoundary:Ze(0)},dt=Y_(tr,jo,Ct),ln=D_(tr,jo,Ct,mn,dt),ly=J_(),$r=matchMedia("(prefers-reduced-motion: reduce)");Ct.sleeping=Ze(0);Ct.inhale=Ze(0);Ct.grasp=Ze(new ft);var Jr=Ct.grasp.value,ws=new ft,Mg=null,Fh=null,ko=0,Nt={photoHold:Ze(0),weights:Ct.weights,cold:Ct.cold,stars:Ze(null),night:Ze(1),sidereal:Ze(0),starlight:Ze(.89)};for(let i of["dayL","snowL","dayR","snowR","outerL","iceL","outerR","iceR"])Nt[i]=Ze(null);for(let i of["skyL","skyR","valleyLight","glow"])Nt[i]=Ze(new L);for(let i of["ice","leaf","wave","shadow","wind","gain","cloud"])Nt[i]=Ze(0);for(let i=0;i<5;i++){Nt["n"+i]=Ze(null);for(let e of["light","vert"])Ct[e+i]=Ze(null)}var Go={envelope:Ze(1),mid:Ze(0),color:Ze(new L),offset:Ze(new L),green:Ze(null),snow:Ze(null)},wy=new ae,w2="varying vec2 pUv;void main(){pUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",A2="varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",T2=`
 varying vec3 p;
 uniform sampler2D roomMap;
 uniform float gain;
 uniform vec3 tint;
 uniform vec2 pixel;
 void main(){
  vec3 V=normalize(cameraPosition-p);
  float dotNV=max(.01,abs(V.y));
  float cosb=sqrt(1.-(1.-dotNV*dotNV)/(1.51*1.51));
  float r1=(dotNV-1.51*cosb)/(dotNV+1.51*cosb);
  float r2=(1.51*dotNV-cosb)/(1.51*dotNV+cosb);
  float fr=clamp(gain*.5*(r1*r1+r2*r2),.01,.982);
  vec2 uv=gl_FragCoord.xy/pixel;
  uv.x=1.-uv.x;
  vec3 light=texture2D(roomMap,uv).rgb;
  float ak=clamp(fr+.021,.03,1.);
  gl_FragColor=vec4(light*tint*(fr/ak),ak);
 }`,E2=`
 varying vec2 pUv;uniform sampler2D frame;
 uniform vec2 inverseSize;uniform float adapt;
 void main(){
  vec4 center=texture2D(frame,pUv);
  vec2 u=inverseSize;
  vec4 neighbors=(texture2D(frame,pUv+vec2(u.x,0))+texture2D(frame,pUv-vec2(u.x,0))+texture2D(frame,pUv+vec2(0,u.y))+texture2D(frame,pUv-vec2(0,u.y)))*.25;
  // \u5229\u7528\u539F\u6709\u4E94\u4E2A\u53D6\u6837\u3002\u53EA\u7ED9\u6709\u9488\u53F6\u8986\u76D6\u7684\u50CF\u7D20\u52A0\u6297\u952F\u9F7F\uFF0C\u9547\u4E0A\u7684\u5C4B\u9876\u4FDD\u6301\u9510\u5229\u3002
  float needles=smoothstep(.035,.72,1.-min(center.a,neighbors.a));
  vec3 delta=center.rgb-neighbors.rgb;
  vec3 detail=mix(clamp(delta,-.037,.037)*.22,-delta*.235,needles);
  vec3 c=max(vec3(0.),center.rgb+detail)*adapt;
  // \u5BA4\u5185\u63D0\u4EAE\u65F6\u4FDD\u7559\u6D45\u8272\u5E8A\u54C1\u7684\u7EC6\u5FAE\u8D77\u4F0F\u3002\u7A97\u5916\u3001\u6697\u90E8\u548C\u6728\u4F5C\u4E2D\u95F4\u8C03\u6CBF\u7528\u539F\u6709\u4EAE\u5EA6\u3002
  vec3 hi=max(c-.913,vec3(0.));
  vec3 sky=min(c,vec3(.913))+vec3(.087)*(1.-exp(-hi*11.495));
  vec3 whites=max(c-.575,vec3(0.));
  vec3 room=c-whites+whites/(1.+whites/.425);
  c=mix(sky,room,smoothstep(1.008,1.24,adapt));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`;function R2(){Nn=new Ah({canvas:Bt,alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),Nn.setClearColor(1645861,1),Nn.outputColorSpace=nn,oy=Nn.extensions.has("EXT_color_buffer_float");let i=(t=0)=>new an(2,2,{minFilter:At,magFilter:At,format:un,type:oy?Gn:pn,depthBuffer:!0,stencilBuffer:!1,samples:t});kd=i(Math.min(Nn.capabilities.maxSamples,ea?2:4)),Hd=i(),Wh=i(),Xh=i();let e=new fn({vertexShader:w2,fragmentShader:E2,uniforms:{frame:Ze(kd.texture),adapt:Ze(1),inverseSize:Ze(new ae)},depthWrite:!1,depthTest:!1});zo={scene:new Vs,cam:new _s(-1,1,1,-1,0,1),mat:e},zo.scene.add(new Rt(new vs(2,2),e)),Nn.debug.onShaderError=(t,n,s,r)=>{throw new Error([t.getProgramInfoLog(n),t.getShaderInfoLog(s),t.getShaderInfoLog(r)].join("/"))}}async function C2(i){if(ui)return ui.data(i);let e=atob(Hh(i)),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return(await Qd(t)).buffer}async function cy(i){let e=await C2(i),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s={},r={"<i2":Int16Array,"<i4":Int32Array,"<u2":Uint16Array,"<u4":Uint32Array,"|i1":Int8Array,"|u1":Uint8Array,"<f4":Float32Array};for(let[a,[o,l,c]]of Object.entries(n.fields))s[a]=new r[c](e,4+t+o,l);return[n,s]}var pi=new Set,Ay=()=>pi.size&&kt.moving&&!kt.dark&&Array.from(pi).some(i=>Kh(i,kt));async function hy(){for(;Bh?.open;)await new Promise(i=>window.addEventListener("alps:exploring",i,{once:!0}))}var mg=!1,jn=!1,Ni=!1;async function Ty(i=!1){let e=new lo,t=0,n=Object.entries(yg);ui&&(i?n=n.filter(([a])=>pi.has(a)):n=n.filter(([a])=>ep(a)?(mn[a]=new Dt,pi.add(a),!1):!0));let s=async([a,o])=>{let l=ui?await ui.texture(e,o,i):await e.loadAsync("data:image/"+(o.endsWith("webp")?"webp":"png")+";base64,"+Hh(o)),c=a.endsWith("_v"),h=a.endsWith("_h"),f=a.includes("_nor_gl")||a.endsWith("_n.png");if(l.colorSpace=c||h||f||a==="stars"?ai:nn,(c||h)&&(l.generateMipmaps=!1,l.magFilter=l.minFilter=c?It:At),a.includes("/")&&(l.wrapS=l.wrapT=zs),!c&&!h&&(l.anisotropy=Math.min(6,Nn.capabilities.getMaxAnisotropy())),i){await new Promise(requestAnimationFrame),await hy(),mn[a].copy(l),Nn.initTexture(mn[a]),pi.delete(a),(jn||Ni)&&Dg();return}mn[a]=l,t++,ar||(fe("progress").style.transform="scaleX("+(.08+t/Object.keys(yg).length*.8)+")")},r=async()=>{for(;n.length&&!ui?.stopped;){if(!i){await s(n.shift());continue}if(await hy(),!n.length)break;let a=Ni?n.findIndex(([l])=>Kh(l,kt)):-1;a<0&&(a=n.findIndex(([l])=>l.startsWith("center_")));let[o]=n.splice(Math.max(0,a),1);try{await s(o)}catch(l){if(navigator.onLine===!1)break;console.warn("\u5B63\u8282\u8D44\u6E90\u7A0D\u540E\u8865\u53D6",o[0],l)}}};await Promise.all(Array.from({length:i?2:ea?3:4},r))}function Dg(){let i=jn?pi.size:Array.from(pi).filter(e=>Kh(e,kt)).length;i&&Tn("\u6B63\u5728\u51C6\u5907\u56DB\u5B63\uFF0C\u8FD8\u5269 "+i+" \u9879\uFF0C\u53EF\u7EE7\u7EED\u8D70\u52A8",4500)}async function kh(){if(!(mg||!pi.size||ui.stopped)){mg=!0;try{await Ty(!0)}finally{mg=!1}if(pi.size){(jn||Ni&&Ay())&&(Tn("\u56DB\u5B63\u52A0\u8F7D\u672A\u5B8C\u6210\uFF0C\u8BF7\u518D\u70B9\u4E00\u6B21\u91CD\u8BD5\u3002\u623F\u95F4\u4ECD\u53EF\u63A2\u7D22\u3002"),Ni&&(Ko(),kt.freeze(kt.state),Rg=-2,Yh())),jn=Ni=!1;return}ot=2,(Ni||jn)&&Tn("",0),Ni=!1,jn&&!document.hidden&&!Bh?.open&&Ly(),jn=!1}}function Fd(i,e=!1,t=!1,n={}){if(i.kind==="glass"){let c=i.n.includes("\u680F\u6746");return new fn({vertexShader:A2,fragmentShader:T2,uniforms:{roomMap:Ze((c?Xh:n.sliding?Wh:Hd).texture),gain:Ze(c?.86:1.98),tint:Ze(Nh(c?[.975,.991,.987]:[.954,.974,.989])),pixel:Ze(wy)},side:Ln,depthWrite:!1,transparent:!0,forceSinglePass:!0})}let s=np(i),r=i.n.startsWith("\u8C03\u9152\u53F0\uFF5C")&&/玻璃|烟晶|镍银|罐盖|苏打/.test(i.n),a=i.n==="\u8C03\u9152\u53F0\uFF5C\u70DF\u6676\u5207\u9762",o=a?.285:i.alpha,l={...Ct,base:Ze(Nh(i.color)),gain:Ze(Nh(i.gain)),addC:Ze(Nh(i.add)),emission:Ze(Nh(i.emission)),rough:Ze(i.r),lum:Ze(i.e),metal:Ze(i.metal),sheen:Ze(i.s),bumpStrength:Ze(i.normalStrength),alpha:Ze(o)};s&&Object.assign(l,ts.uniforms);for(let[c,h]of[["albedo","colorMap"],["bump","normalMap"],["shade","emissiveMap"]])l[c+"Map"]=Ze(mn[i[h]]||mn["chair/pbr/alloy.png"]),l["has"+c[0].toUpperCase()+c.slice(1)]=Ze(i[h]?1:0);return new fn({defines:{...i.n.endsWith(" \xB7 \u6A80\u6728")?{TEA_TRAY:1}:{},...i.n.endsWith(" \xB7 \u8C61\u7259\u74F7")?{CUP_BASE:1}:{},...s?{STEREO:1}:{},...i.n==="\u8C03\u9152\u53F0\uFF5C\u6696\u767D\u54D1\u5149\u7EC6\u77F3"?{STONE_TOP:1}:{},...r?{DRINK:1}:{},...a?{CRYSTAL:1}:{},...e?{DUVET:1}:{},...t?{TURN:1}:{},...n},vertexShader:ny,fragmentShader:s?u0+`
`+dg:dg,uniforms:l,side:Ln,depthWrite:o===1,transparent:o<1,forceSinglePass:!0})}var Ey=i=>{let e=0;for(let t=0;t<i.length;t++)i[t]=e+=i[t];return new yt(new Uint32Array(i.buffer,i.byteOffset,i.length),1)},Li=(i,e,t,n,s=!1)=>i.setAttribute(e,new yt(t,n,s));function I2([i,e]){let t=i.mats.map(r=>Fd(r)),n=i.mats.map(r=>Fd(r,!0)),s=i.mats.map(r=>Fd(r,!0,!0));for(let r of i.groups){let a=new je,o=0,l=String(r.id),c=e[l+"p"],h=e[l+"t"],f=new Float32Array(c.length),u=new Float32Array(h.length);for(let x=0;x<f.length;x++)f[x]=c[x]/32766*r.r[x%3]+r.center[x%3];for(let x=0;x<h.length;x++)u[x]=h[x]*r.uv[x%2]/32765;Li(a,"position",f,3),Li(a,"normal",e[l+"n"],3,!0),Li(a,"uv",u,2),Li(a,"irradiance",e[l+"l"],2),a.setIndex(Ey(e[l+"f"]));for(let[x,S]of r.batches)a.addGroup(o,S,x),o+=S;a.computeBoundingSphere(),e[l+"close"]&&(Li(a,"closed",e[l+"close"],3,!0),Li(a,"closedNormal",e[l+"closeN"],3,!0),a.boundingSphere.radius+=2.17);let d=!!e[l+"lift"];d&&(Li(a,"lift",e[l+"lift"],4,!0),Li(a,"fall",e[l+"fall"],4,!0),a.boundingSphere.radius+=.36);let p=!!e[l+"grip"];if(p){for(let x of["palm","reach","fold","palmN","reachN","foldN"])Li(a,x,e[l+x],3,!0);Li(a,"grip",e[l+"grip"],1,!0),a.boundingSphere.radius+=.74}let v=r.name==="motion_glass"?{sliding:!0}:ug(r.name),m=v&&t.slice();if(v)for(let[x]of r.batches)m[x]=Fd(i.mats[x],!1,!1,v);let g=new Rt(a,m||(p?s:d?n:t));g.name=r.name,dt.register(g),ts.register(g,i.mats),r.name==="moving"?Pg.add(g):r.name==="motion_glass"?(Lg.add(g),g.renderOrder=5):r.name==="glass"||r.name==="guard"?(Yo.add(g),g.renderOrder=r.name==="guard"?3:4):(jo.add(g),r.name==="gauze"&&(g.renderOrder=6)),["motion_glass","glass","guard"].includes(r.name)&&b2.push(g)}}function P2([i,e]){let t=new Float32Array(e.p.length),n=[0,2.6,1.46],s=[0,0,0];for(let f=0;f<e.p.length;f++)s[f%3]+=e.p[f],t[f]=s[f%3]/20+n[f%3];let r=new je;Li(r,"position",t,3),r.setIndex(Ey(e.f)),Nt.stars.value=mn.stars;let a=new Float32Array(Uint8Array.from(atob(Hh("horizon")),f=>f.charCodeAt(0)).buffer);if(a.length!==3240)throw new Error("\u5929\u9645\u7EBF\u6D4B\u91CF\u6570\u636E\u4E0D\u5B8C\u6574");let o=new hn(a,a.length,1,Wr,rn);o.minFilter=o.magFilter=It,o.generateMipmaps=!1,o.needsUpdate=!0,Nt.crestLine=Ze(o);let l=new fn({vertexShader:iy,fragmentShader:sy,uniforms:Nt,side:Ln}),c=new Rt(r,l);c.name="\u5C71\u4F53\u4E0E\u5C4B\u9876";let h=new Rt(new Zs(16750,144,80),l);h.position.set(0,2.6,1.46),h.name="\u5929\u7A7A",h.renderOrder=1,ta.add(c,h)}var L2=by.map(i=>{let e=Sy[i];return{...e,skyL:ry(e.left).toArray(),skyR:ry(e.right).toArray()}});function D2(){Ct.lightIndoor.value=mn.covered_h||mn.blue_h,Ct.vertIndoor.value=mn.covered_v||mn.blue_v;for(let i of["dayL","snowL","dayR","snowR","outerL","iceL","outerR","iceR"])Nt[i].value=mn[i];for(let[i,e]of by.entries())Nt["n"+i].value=mn["center_"+e],Ct["light"+i].value=mn[e+"_h"],Ct["vert"+i].value=mn[e+"_v"]}function Ng(i){let{w:e,night:t,leaf:n,ice:s,wave:r,shadow:a,clock:o,star:l}=i,c=(f,u=null)=>L2.reduce((d,p,v)=>d+e[v]*(u==null?p[f]:p[f][u]),0),h=(f,u,d=0)=>u.set(c(f,d),c(f,d+1),c(f,d+2));Ct.weights.value.fromArray(e),Ct.cold.value=e[4],Ct.lightGain.value=Fi.lodge?.461*e[0]+.985*e[1]+.654*e[2]+.621*e[3]+.49*e[4]:c("lamp"),Nt.night.value=t,Nt.sidereal.value=mi(o-9.29,-.5,3.78)*.0258,Nt.starlight.value=l,Nt.gain.value=c("gain")+(.14*(1-t)+.05*Math.max(0,1-(o-5.5)*2.1))*e[1],h("skyL",Nt.skyL.value),h("skyR",Nt.skyR.value),Nt.valleyLight.value.fromArray(i.valleyLight),Nt.leaf.value=n,Nt.ice.value=s,Nt.wave.value=r,Nt.shadow.value=a,Nt.wind.value=-697.6-16*(o-18.7),Nt.cloud.value=e[0]*.75+e[2]*.319+e[3]*.194+e[4]*.093,Nt.glow.value.set(1,1-.24*e[2]-.18*e[3],1-.36*e[2]-.32*e[3]),h("sun",Ct.sunPath.value).normalize(),h("hue",Ct.sunHue.value).multiplyScalar(c("power")/3.65),h("sky",Ct.zenith.value),Mg&&Mg.update(i,i.reveal),Go.mid.value=c("forest",0),h("forest",Go.color.value,1),h("forest",Go.offset.value,4)}var fi=!1,Mt=null,rr=null,Te=[...zh.window],Vo=0,Wn=0,Un=!1,N2=Te[5],ot=2,di=!1,ji=new L,na=g0(),Od=0,Be=null,Qn=!1,uy=0,Wt=null,U2=!1,Sg=1,Dn=new Set,jr=[0,0],hi=[0,0],$i=[0,0],Ui=fe("hint"),gg=fe("door"),ia=fe("tour"),fy,Vn=i=>(i=mi(i,0,1),i*i*(3-2*i)),Ts=i=>((i+540)%360+360)%360-180,Tn=(i,e=3800)=>{Ui.textContent=i,Ui.classList.toggle("wait",!!i),clearTimeout(fy),fy=setTimeout(()=>Ui.classList.remove("wait"),e)},ts=h0(tr,Bt,Lt,Hh,Tn,ui?.url("blue")),Ho=Object.hasOwn(yg,"notebook/player.png"),Oh=document.querySelector('[data-loc="bar"]');!Ho&&Oh&&(Oh.hidden=!0);var Xd=()=>{ot=2,na.home(),hi.fill(0),$i.fill(0)},Wo=null,sa=null,Zo=!1;function Uh(){Wo=sa=null,Zo=!1}function Ry(){if(!Wo||Be||!Qn||es(Te)!==Wo)return;let i=Cg(Wo,Lt.aspect);if(sa?.end[4]===i[4]&&sa?.end[5]===i[5])return;let e=Math.max(Math.abs(Te[4]-i[4]),Math.abs(Te[5]-i[5]));sa=e<1e-5?null:{start:Te.slice(4,6),end:i,elapsed:0,duration:.22+e*.011}}function F2(i){if(!sa||!Wo||!Qn||Be)return;let e=sa;e.elapsed+=i;let t=$r.matches?1:Vn(e.elapsed/e.duration);Te[4]=t===1?e.end[4]:An(e.start[0],e.end[4],t),Te[5]=t===1?e.end[5]:An(e.start[1],e.end[5],t),t===1&&(sa=null),ot=2}function Xo(){let i=Bt.clientWidth,e=Bt.clientHeight;if(!di||!i||!e)return;if($n=null,ar||Vd){let a=i<560&&document.querySelector(".tools").getBoundingClientRect().bottom+Oi.offsetHeight+18>e*.185;Oi.classList.toggle("docked",a)}let t=Math.min(devicePixelRatio||1,ea?2:2.15,Math.sqrt((ea?126e4:22e5)/i/e))*Sg,n=Math.max(2,2*Math.round(i*t/2)),s=Math.max(2,2*Math.round(e*t/2));Nn.setSize(n,s,!1),wy.set(n,s),kd.setSize(n,s);let r=ea?.42:.55;Hd.setSize(Math.max(1,Math.floor(n*r)),Math.max(1,Math.floor(s*r))),Wh.setSize(Math.max(1,Math.floor(n*.66)),Math.max(1,Math.floor(s*.66))),Xh.setSize(Math.max(1,Math.floor(n*.333)),Math.max(1,Math.floor(s*.333))),Lt.aspect=i/e,Ry(),Zo&&Mt==="desk"&&!Be&&(Te[5]=Gh()[2]),zo.mat.uniforms.inverseSize.value.set(1/n,1/s),ot=3}function vg(i,e){if(!Fh.mirror(i,e,e===Xh,e===Wh))return;let t=Lt.position.y<i?1:-1;bs.copy(Lt,!1),bs.position.y=2*i-Lt.position.y,bs.up.set(0,0,1),bs.lookAt(bs.position.x+ji.x,bs.position.y-ji.y,bs.position.z+ji.z),bs.rotateZ(-Vo*As),Ct.insideOnly.value=t,Ct.glassBoundary.value=i,ta.visible=t<0,Nn.setRenderTarget(e),Nn.render(Ig,bs)}function Cy(){if(!di)return;let[i,e,t,n,s,r]=Te,a=s*As,o=n*As;ji.set(Math.sin(a)*Math.cos(o),Math.cos(a)*Math.cos(o),Math.sin(o)),Lt.position.set(i,e,t),Lt.up.set(0,0,1),Lt.lookAt(i+ji.x,e+ji.y,t+ji.z),Lt.rotateZ(Vo*As);let l=Lt.aspect,c=r+3*(1-Vn((l-.435)/.155))-3.5*Vn((l-1.66)/.44);Lt.fov=mi(2*Math.atan(Math.tan(As*c*.5)*na.value)/As,24,77),Lt.updateProjectionMatrix();let h=Vn((1.92-e)/2.72),f=Vn((.63-ji.y)/1.34),u=Vn((-.093-ji.z)/.72),d=(1-Ct.lightGain.value)*(1-dt.m.curtain.at*.92);zo.mat.uniforms.adapt.value=1+d*h*(1.53*f+(.98-.74*f)*u),Go.envelope.value=Wt===null?1:Vn((Wt-.44)/.54);let p=2*Math.tan(Lt.fov*As*.5)*l/.579164;Nt.photoHold.value=(1-Go.envelope.value)*(1-Vn((p-.75)/.235)),Pg.position.x=Lg.position.x=-1.704*Wn,Fh.begin(Lt),Yo.visible=!1,vg(.036,Hd),vg(-.027,Wh),vg(2.451,Xh),Ct.insideOnly.value=0,ta.visible=!0,Yo.visible=!0,Fh.main(),Nn.setRenderTarget(kd),Nn.render(Ig,Lt),Fh.restore(),Nn.setRenderTarget(null),Nn.render(zo.scene,zo.cam),ot--}function Ug(i){for(let e of document.querySelectorAll("[data-sky]"))e.setAttribute("aria-pressed",e.dataset.sky===i?"true":"false")}function is(){let i=Un?"\u5173\u95E8":"\u5F00\u95E8";gg.textContent!==i&&(gg.textContent=i),gg.setAttribute("aria-label",i)}function Hn(){if(jn=!1,Wt===null)return;fe("sound").pause(),Wt=null,ia.setAttribute("aria-label","\u955C\u5934\u6F2B\u6E38"),ia.querySelector("span").textContent="\u955C\u5934\u6F2B\u6E38",ia.classList.remove("on"),zt.classList.remove("held");let{loc:i,stool:e}=m0(Te,{places:zh,viable:My});Te[0]=i[0],Te[1]=i[1],ns(e),Oi.classList.contains("shown")&&(Es=performance.now()+8100),N2=Te[5],ko=0,Un=Wn>.42||Math.abs(Te[1])<.265,is(),ot=2,kt.freeze(kt.state,kt.cursor),Yh(),Ny(performance.now())}function Jo(i){let e=document.querySelector('[data-loc="bed"]');i&&!fi&&(Vh=performance.now()+270),fi=i,e&&(e.textContent=i?"\u4E0B\u5E8A":"\u4E0A\u5E8A",e.setAttribute("aria-pressed",String(i)))}function qo(){if(Mt||Be?.interior)return;let i=Be?.swapping;if(Be&&(rr=Be.body?.(Be.time/Be.duration)??null),Be=null,U2=!1,i&&ns(!1),rr||zd(Te)){Jo(!0),ns(!1);return}Jo(!1),!Qn&&!My(Te[0],Te[1])&&(es(Te)||Math.hypot(Te[0]-zh.seat[0],Te[1]-zh.seat[1])<.87?ns(!0):(Te[0]=.38,Te[1]=1.78,Te[2]=1.485))}function Ko(){if(Qr===null)return;let i=Qr;Qr=null,zt.classList.remove("held"),kt.release(),Es=performance.now()+8400,zt.hasPointerCapture(i)&&zt.releasePointerCapture(i)}function Bd(i){Ko(),Hn(),kt.choose(Wd.indexOf(i)),Ug(i),Rs(i!=="blue"),ot=2}function Gh(){let i=Math.atan(.202/(.627*Math.max(.38,Lt.aspect)))*2/As;return[hg[0],hg[1],mi(i+2,30.4,75)]}var dy="",qh=!1;function O2(){let i=!!Be||Wt!==null,e=!i&&Mt==="desk",t=!i&&Mt==="sofa",n=!i&&qh&&Math.hypot(Te[0]-Lh.library[0],Te[1]-Lh.library[1])<.195,s=!!dt.tea,r=dt.fill,a=+(r.right>.9)+ +(r.left>.9),o=[e,t,n,s,a,ln.page,ln.turning].join();o!==dy&&(dy=o,fe("leafMenu").hidden=!e,fe("teaMenu").hidden=!t,fe("shelfMenu").hidden=!n,fe("leafIndex").textContent=ln.page?ln.heading+"  "+ln.page+"/5":"\u7FFB\u76F8\u518C",fe("leafBack").disabled=fe("leafNext").disabled=fe("leafWrite").disabled=fe("leafGo").disabled=ln.turning,fe("pour").disabled=s||a===2,fe("taste").disabled=s||!a,fe("pour").textContent=s&&!dt.tea.pick?"\u5012\u8336\u4E2D":a===1?"\u518D\u5012\u4E00\u676F":a?"\u4E24\u676F\u5DF2\u6EE1":"\u5012\u8336",fe("taste").textContent=s&&dt.tea.pick?"\u54C1\u8336\u4E2D":"\u7AEF\u676F")}function bg(i){if(ln.turning||Be||Mt!=="desk")return;let e=(ln.page+i+6)%6;if(e&&pi.has("center_"+["","blue",...Wd][e])){Tn("\u76F8\u7247\u6B63\u5728\u52A0\u8F7D\uFF0C\u8BF7\u7A0D\u540E\u518D\u7FFB\u9875\u3002"),kh();return}wg(Gh(),()=>ln.step(i))}function Iy(i){Zo=!1,Mt=i;let e=document.querySelector('[data-loc="seat"]');e&&(e.textContent=Mt||Qn?"\u8D77\u8EAB":"\u5750\u4E0B",e.setAttribute("aria-pressed",String(!!Mt||Qn))),Vh=performance.now()+240}function $o(){for(let i of["curtain","sheer"])dt.set(i,!1)}function py(i,e){return dt.allows(i,e)?!0:(Dh(i,e)?$o():dt.set("closet",!1),!1)}function my(i,e,t){Zo=!1,Xd();let{sample:n,duration:s}=U_(i,e),r=[...Te],a=Pi[i],o=e?Math.max(1,Math.abs(Ts(r[4]-a.seated[4]))/(s*71)):1;Be={id:i,interior:!0,time:0,duration:s*o,after:t,sample(l){let c=n(l);if(e){let h=1-Vn(l/.73);for(let f=3;f<6;f++)c[f]+=h*(f===4?Ts(r[f]-a.seated[f]):r[f]-a.seated[f])}return c},done(){Te=[...e?a.approach:a.seated],Iy(e?null:i),!e&&!t&&!document.body.classList.contains("quiet")&&Tn((i==="sofa"?"\u70B9\u8336\u58F6\u5012\u8336":i==="desk"?"\u70B9\u4E66\u9875\u5199\u624B\u8BB0":"\u62D6\u52A8\u770B\u7A97\u5916")+"\uFF0C"+(or?"\u70B9\u300C\u8D77\u8EAB\u300D\u79BB\u5EA7\u3002":"\u6309 E \u8D77\u8EAB\u3002"),2350)}}}function wg(i,e){Zo=Mt==="desk";let t=[...Te],n=Ts(i[1]-t[4]),s=Math.max(Math.abs(i[0]-t[3]),Math.abs(n),Math.abs(i[2]-t[5]));if(Xd(),s<.07){e();return}Be={interior:!0,time:0,duration:$r.matches?.07:Math.min(2.28,.49+s/77),sample(r){let a=Vn(r);return[...t.slice(0,3),An(t[3],i[0],a),Ts(t[4]+n*a),An(t[5],Zo?Gh()[2]:i[2],a)]},after:e}}function sr(i,e){if(e!==!!i.open){if(typeof i.showModal=="function"){e?i.showModal():i.close();return}i.classList.toggle("fallback",e),i.toggleAttribute("open",e)}}function Py(){fe("leftOnPage").textContent=fe("ink").value.length+" / 72"}function B2(){let i=fe("ink");i.value=dt.writing,Py(),fe("leafTitle").textContent=ln.page?ln.heading+" \xB7 \u7A97\u8FB9\u624B\u8BB0":"\u7A97\u8FB9\u624B\u8BB0",Dn.clear(),jr.fill(0),sr(fe("letter"),!0),i.focus()}function z2(){for(let i of document.querySelectorAll("[data-act]")){let e=i.dataset.act;ci.includes(e)||(i.textContent=dt.text(e,Mt)),(dt.m[e]||Pi[e])&&i.setAttribute("aria-pressed",String(dt.m[e]?!!dt.m[e].to:e===Mt)),e==="tea"&&(i.disabled=!!dt.tea)}}function Qi(i,e=!1,t=0){if(!di)return;if(Hn(),ci.includes(i)||i==="allLights"){dt.set(i);return}if(Be?.interior){Be.after=()=>Qi(i,e,t);return}if(Pi[i]){Pt(Mt===i?"seat":i);return}if(i==="curtain"||i==="sheer"){let o=!dt.m[i].to,l=()=>{o&&(Un=!1,is()),dt.set(i,o)};if(o&&(Te[1]>-.72||Be?.cross)){Pt("window",l);return}l();return}if(i==="closet"){if(dt.m.closet.to){dt.set("closet",!1);return}if(!Dh(...Te)||e){Pt(i,()=>dt.set("closet",!0));return}dt.set(i,!0);return}if(i==="library"){Pt(i,()=>{qh=!0,Tn("\u70B9\u4E66\u810A\uFF0C\u5728\u4E66\u6848\u524D\u7FFB\u770B\u56DB\u5B63\u7167\u7247\u3002",2300)});return}if(i==="album"){let o=()=>wg(Gh(),()=>{ln.page||ln.step(1)});Mt==="desk"?o():Pt("desk",o);return}if(ln.turning&&i==="note")return;let n=["tea","pour","taste"].includes(i);if(!n&&i!=="note"||n&&dt.tea)return;let s=n?"sofa":"desk",r=()=>dt.serve(t,i),a=()=>wg(n?q_:Gh(),n?r:B2);Mt===s?a():Pt(s,a)}var Kr=new fo;function k2(i,e){if(Be||Qn||Wt!==null)return!1;let t=Bt.getBoundingClientRect();Lt.updateMatrixWorld(!0),Kr.setFromCamera({x:2*(i-t.left)/t.width-1,y:1-2*(e-t.top)/t.height},Lt);let n=dt.test(Te,Kr.ray.direction.toArray(),Mt,fi);if(!n)return!1;if(n.id==="tea"&&n.point[1]>-2&&Kr.ray.direction.z<-.07){let s=Kr.ray.at((.426-Te[2])/Kr.ray.direction.z,new L),r=Math.sign(s.x-2.2525)||1;if(Math.hypot(s.x-2.2525-.061*r,s.y+1.876)<.071)return Qi("tea",!1,r),!0}if(n.id==="note"&&Mt==="desk"){let s=Kr.ray.at((.773-Te[2])/Kr.ray.direction.z,new L);if(.0849*(s.x+3.168)+.99639*(s.y+1.155)<-.008)return bg(1),!0}return Qi(n.id==="library"?"album":n.id),!0}function Pt(i,e=null){if(qh=!1,Be?.interior){i!==Be.id&&(Be.after=()=>Pt(i,e));return}if(Mt){my(Mt,!0,i==="seat"||i===Mt?e:()=>Pt(i,e));return}if(i==="seat"&&Be?.id==="seat"||i==="bar"&&(Be?.id==="bar"||Be?.id==="barRight"||Be?.swapping)||i==="bed"&&Be?.lying&&!fi)return;Hn();let t=Qn,n=t&&es(Te)==="bar";if(qo(),Xd(),fi&&(Pi[i]||Lh[i])){Pt("stand",()=>Pt(i,e));return}if(i==="bar"&&n&&(i="barRight"),i==="bar"||i==="barRight"){if(!Ho)return;Rs(!1)}if(i==="seat"&&t&&(i="deck"),fi||i==="bed"||i==="stand"){let a=y2(Te,i,Lt.aspect,rr);if(!a){Tn("\u5E8A\u8FB9\u901A\u9053\u6682\u65F6\u65E0\u6CD5\u901A\u8FC7\u3002");return}a.after=e,a.cross&&($o(),Un=!0,is()),rr=null,Be=a,ns(!1),Jo(zd(Te)),ot=2;return}let s=Pi[i]?.approach??Lh[i]??Cg(i,Lt.aspect)??zh[i];if(!s)return;let r=M2(Te,s);r&&(r.time=0,r.duration=Math.max(1.12,Math.min(6.2,r.total/1.85+.53),Math.abs(Ts(s[4]-Te[4]))/100+.42),r.id=i,r.initialFov=Te[5],r.after=Pi[i]?()=>my(i,!1,e):e,r.swapping=!!(r.seated&&r.seating&&es(Te)&&es(s)&&es(Te)!==es(s)),r.swapping&&(r.duration=Math.max(1.78,r.duration)),(r.cross||Math.abs(s[1])<.21)&&($o(),Un=!0,is()),r.endClosed=i==="window"||i==="room",Be=r,ns(!1),i==="seat"&&Tn(or?"\u5750\u4E0B\u540E\u62D6\u52A8\u6ED1\u6746\u770B\u56DB\u5B63\uFF0C\u8F7B\u70B9\u300C\u8D77\u8EAB\u300D\u79BB\u5EA7\u3002":"\u5750\u4E0B\u540E\u62D6\u52A8\u6ED1\u6746\u770B\u56DB\u5B63\uFF0C\u6309 E \u6216 W \u8D77\u8EAB\u3002",2050))}function ns(i,e=!1){let t=i&&es(Te);if(Uh(),t){let s=Cg(t,Lt.aspect);(e||Te.slice(3,6).every((r,a)=>Math.abs(r-s[a+3])<1e-5))&&(Wo=t)}i&&!Qn&&(t?(Rs(!1),document.body.classList.contains("quiet")||Tn(or?"\u8F7B\u70B9\u7535\u8111\u5C4F\u5E55\u63A7\u5236\u97F3\u4E50\uFF0C\u70B9\u300C\u6362\u5EA7\u300D\u770B\u53E6\u4E00\u4FA7\u3002":t==="bar"?"\u70B9\u7535\u8111\u5C4F\u5E55\u64AD\u653E\u97F3\u4E50\uFF0C\u6309 E \u8D77\u8EAB\u3002":"\u6309 M \u64AD\u653E\u6216\u6682\u505C\u97F3\u4E50\uFF0C\u6309 E \u8D77\u8EAB\u3002",2650)):Rs(!0,11500),Vh=performance.now()+280),Oh&&(Oh.textContent=t||Be?.swapping?"\u6362\u5EA7":"\u5427\u53F0",Oh.setAttribute("aria-pressed",String(!!t))),Qn=i,Ry();let n=document.querySelector('[data-loc="seat"]');n&&(n.textContent=i||Mt?"\u8D77\u8EAB":"\u5750\u4E0B",n.setAttribute("aria-pressed",String(!!Mt||i)))}function Ag(){if(Hn(),Un&&Math.abs(Te[1])<.319){Tn("\u4F60\u7AD9\u5728\u95E8\u8F68\u4E0A\uFF0C\u5F80\u524D\u6216\u5F80\u540E\u8D70\u4E00\u6B65\u518D\u5173\u95E8\u3002");return}Be?.cross&&qo(),Un||$o(),Un=!Un,is(),ot=2}var Fg=0;function Ly(){if(Wt!==null){Hn();return}if(!di)return;if(pi.size){jn=!jn,jn?(Dg(),kh()):Tn("\u5DF2\u53D6\u6D88\u955C\u5934\u6F2B\u6E38");return}Be=null,rr=null,qh=!1,Iy(null),ln.restore(),dt.reset(),Ko(),ts.pause(),Rs(!1),qo(),Xd(),ns(!1),Jo(!1),na.home(!0),ko=0,Wt=0,Fg=performance.now(),ia.setAttribute("aria-label","\u81EA\u7531\u8D70\u52A8"),ia.querySelector("span").textContent="\u81EA\u7531\u8D70\u52A8",ia.classList.add("on");let i=fe("sound");i.currentTime=5.5,i.volume=.8,i.play().catch(()=>{}),Tn(or?"\u62D6\u52A8\u753B\u9762\u5373\u53EF\u63A5\u624B\u955C\u5934\u3002":"\u62D6\u52A8\u753B\u9762\u6216\u6309\u65B9\u5411\u952E\uFF0C\u968F\u65F6\u63A5\u624B\u955C\u5934\u3002",2600)}function G2(i){let e=Fi.animation;Wt=(i-Fg)/1e3;let t=mi(Wt*20,0,e.length-1),n=e[Math.floor(t)],s=e[Math.min(e.length-1,Math.floor(t)+1)],r=t%1,a=yy(n.cam,s.cam,r);Te=a.slice(0,6),Vo=a[6],Wn=-An(n.door,s.door,r)/1.704,Un=Wn>.5,is();let o=j_(n,s,r);if(kt.freeze(o,Fi.track?An(n.progress,s.progress,r):null),Ng(o),Yh(),Fi.track){let l=Gd().slider;Oi.classList.contains("shown")!==l&&Rs(l,0),zt.classList.toggle("held",l&&n.pressed)}ot=1,Wt>=(e.length-1)/20-.006&&(Hn(),ns(!1))}function V2(i){let e=Be,t=Math.min(e.time+i,e.duration),n=t/e.duration,s=Vn(n);if(e.interior){e.time=t,Te=e.sample(n),ot=2,n>=1&&(Be=null,e.done?.(),e.after?.());return}if(e.sample){let d=e.sample(n);if(!py(d[0],d[1])||e.cross&&Math.abs(d[1])<.25&&Wn<.975)return;if(e.look){let p=1-Math.exp(-i*30);for(let m=0;m<2;m++)e.look[m]+=hi[m]*p,hi[m]*=1-p;let v=mi(d[3]+e.look[1],-77,75);e.look[1]=v-d[3],d[3]=v,d[4]=Ts(d[4]+e.look[0])}if(Te=d,e.time=t,e.drape){let p=e.drape(n);ws.set(p.low,p.high,p.folded,p.drift),ko=$r.matches?0:p.roll}zd(Te)!==fi&&Jo(zd(Te)),e.endClosed&&Te[1]<-.86&&n>.3&&(Un=!1,is()),n>=1&&(Be=null,Te=e.look?d:[...e.target],ns(e.seating,!0),Jo(e.lying),e.after?.()),ot=2;return}let[r,a]=e.at(s);if(!py(r,a)||e.cross&&Math.abs(a)<.25&&Wn<.975)return;e.time=t;let o=e.init,l=e.target,c=Vn(n*1.06),h=Ts(l[4]-o[4]);Te[0]=r,Te[1]=a;let f=Vn(n/.3),u=Vn((n-.66)/.34);Te[2]=e.seated&&e.seating&&e.total>.32?An(An(o[2],1.514,f),l[2],u):An(o[2],l[2],e.seating?u:e.seated?f:s),Te[2]+=Math.min(.015,e.total*.006)*Math.sin(n*Math.PI)*Math.sin(e.total*s*8.9),Te[3]=An(o[3],l[3],c),Te[4]=Ts(o[4]+h*c),Te[5]=An(o[5],l[5],c),e.endClosed&&a<-.86&&n>.3&&(Un=!1,is()),n>=1&&(Be=null,Te=[...l],ns(e.seating,!0),e.after?.()),ot=2}function H2(i){F2(i);let e=Dn.has("KeyA")||Dn.has("ArrowLeft"),t=Dn.has("KeyD")||Dn.has("ArrowRight"),n=Dn.has("KeyW")||Dn.has("ArrowUp"),s=Dn.has("KeyS")||Dn.has("ArrowDown"),r=Number(t)-Number(e)+jr[0],a=Number(n)-Number(s)+jr[1],o=Math.hypot(r,a);if(Mt&&o>.01){Pt("seat");return}if(fi&&o>.01){Pt("stand");return}if(rr&&(rr.speed*=Math.exp(-i*21)),Qn&&o>.01){Pt("deck");return}let l=1-Math.exp(-i*21);if(o>.04||Math.abs($i[0])+Math.abs($i[1])>.004){o>1&&(r/=o,a/=o);let c=Te[4]*As,h=r*Math.cos(c)+a*Math.sin(c),f=a*Math.cos(c)-r*Math.sin(c),u=Dn.has("ShiftLeft")||Dn.has("ShiftRight")?2.3:1.35;$i[0]=An($i[0],u*h,l),$i[1]=An($i[1],u*f,l);let[d,p]=Te;Math.abs(p)<1.04&&d>-.62&&d<.89&&f*p<0&&($o(),Un=!0,is());let v=d+i*$i[0],m=p+i*$i[1];ay(v,p,Wn)&&dt.allows(v,p)&&(Te[0]=v),ay(Te[0],m,Wn)&&dt.allows(Te[0],m)&&(Te[1]=m),uy+=Math.hypot(Te[0]-d,Te[1]-p),Te[2]=An(Te[2],1.514+.0108*Math.sin(uy*9.6)*Math.min(o,1),l),ot=2}if(Math.abs(hi[0])+Math.abs(hi[1])>.001){let c=1-Math.exp(-i*30);Te[4]=Ts(Te[4]+c*hi[0]),Te[3]=mi(Te[3]+c*hi[1],-77,75),hi[0]*=1-c,hi[1]*=1-c,ot=2}}var Tg=Jg();function Eg(i){if(Bh?.open){Tg(i,!1),Od=i,requestAnimationFrame(Eg);return}let e=mi((i-Od)/1e3,1e-4,.08);if(Od=i,Wt!==null)G2(i);else{di&&dt.tick(e,$r.matches)&&(ot=2),di&&ln.tick(e,$r.matches)&&(ot=2),na.step(e,$r.matches)&&(ot=2),Be?V2(e):H2(e),Ay()?Ni||(Ni=!0,Dg(),kh()):(Ni&&!jn&&Tn("",0),Ni=!1,kt.step(e)&&(Ng(kt.state),Yh(),ot=2));let n=Un?1:0;if(Wn!==n){let s=Math.sign(n-Wn),r=.275+1.46*Math.sin(Math.PI*(.08+.84*Wn));Wn=mi(Wn+e*s*r,0,1),ot=2}}if(di){if(!Be?.drape&&!rr&&(ws.set(0,0,0,0),ko=0),!ws.equals(Jr)){let s=1-Math.exp(-e*(Be?.drape?34:12.9));Jr.lerp(ws,s),Math.max(Math.abs(Jr.x-ws.x),Math.abs(Jr.y-ws.y),Math.abs(Jr.z-ws.z),Math.abs(Jr.w-ws.w))<15e-5&&Jr.copy(ws),ot=Math.max(1,ot)}Wt===null&&Math.abs(Vo-ko)>4e-5&&(Vo=An(Vo,ko,1-Math.exp(-e*16.7)),ot=Math.max(1,ot));let n=Wt===null?ly.tick(Te,e,$r.matches):ly.tick(Te,e,!0,0);n.dirty&&(Ct.sleeping.value=n.at,Ct.inhale.value=n.breath,ot=Math.max(1,ot))}di&&ts.update(i)&&(ot=Math.max(1,ot));let t=Tg(i,ot>0&&!document.hidden,!document.hidden);t!==Sg&&(Sg=t,Xo()),ot>0&&Cy(),Ny(i),requestAnimationFrame(Eg)}var Oi=fe("calendar"),zt=fe("slider"),Dy=[...document.querySelectorAll("[data-day]")],gy=[[255,166,196],[255,211,95],[255,155,84],[132,217,255]],Rg=-2,Qr=null,Es=0;function Yh(){let i=kt.cursor,e=Math.floor(i),t=i-e,n=pg[Math.round(i)];t>.035&&t<.965&&(n=pg[e]+"\u5230"+pg[e+1]+" "+Math.round(t*100)+"%"),Oi.style.setProperty("--position",100*i/3+"%"),Oi.style.setProperty("--season","rgb("+yy(gy[e],gy[Math.min(3,e+1)],t).map(Math.round).join(",")+")"),zt.setAttribute("aria-valuenow",Number(i.toFixed(3))),zt.setAttribute("aria-valuetext",n);let s=Math.round(kt.selection);if(Rg!==s){Rg=s;for(let r of Dy){let a=+r.dataset.day===Math.max(0,s);r.classList.toggle("act",a),r.setAttribute("aria-pressed",String(a))}Ug(s<0?"blue":Wd[s])}}function Rs(i,e=8e3){Oi.classList.toggle("shown",i),Es=i&&e>0?performance.now()+e:0,i&&(Yh(),e>0&&Ui.classList.remove("wait"))}function W2(){for(let t of Dy)t.onclick=()=>{Bd(Wd[+t.dataset.day]),Rs(!0)};let i=t=>{if(t.pointerId!==Qr)return;let n=zt.querySelector(".rail").getBoundingClientRect();kt.dragTo(3*mi((t.clientX-n.left)/n.width,0,1)),Es=0,ot=2};zt.onpointerdown=t=>{t.button!==0||Qr!==null||(t.preventDefault(),Hn(),Qr=t.pointerId,zt.setPointerCapture(t.pointerId),zt.classList.add("held"),i(t))},zt.onpointermove=i;let e=t=>{t.pointerId===Qr&&(t.type==="pointerup"&&i(t),Ko())};zt.onpointerup=zt.onlostpointercapture=zt.onpointercancel=e,zt.onkeydown=t=>{let n=kt.cursor,s=t.shiftKey?.01:.1,r={ArrowLeft:n-s,ArrowRight:n+s,ArrowDown:n-s,ArrowUp:n+s,Home:0,End:3,PageUp:Math.min(3,Math.floor(n+.01)+1),PageDown:Math.ceil(n-.01)-1};if(!Object.hasOwn(r,t.code))return;t.stopPropagation(),t.preventDefault(),Ko(),Hn();let a=Number(zt.dataset.goal??n);["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.code)?a+=r[t.code]-n:a=r[t.code],a=mi(a,0,3),zt.dataset.goal=String(a),kt.dragTo(a),kt.release(),Es=performance.now()+6800,ot=2},zt.onblur=()=>{delete zt.dataset.goal}}var Di=fe("near"),X2=fe("keys"),q2=[...document.querySelectorAll("[data-cap]")],Y2={ArrowUp:"KeyW",ArrowLeft:"KeyA",ArrowDown:"KeyS",ArrowRight:"KeyD"},xg="",$n=null;function Z2(i,e){if(i&&Di.classList.add("moored"),!i)return xg="",$n=null,!1;let t=Bt.clientWidth,n=Bt.clientHeight,s=[t,n,Oi.classList.contains("shown"),Ui.classList.contains("wait"),document.body.classList.contains("quiet")].join();if($n?.stamp!==s){let d=fe("help").getBoundingClientRect(),p=fe("sky").getBoundingClientRect(),v=document.querySelector(".places")?.getBoundingClientRect?.(),m=Oi.classList.contains("shown")?Oi.getBoundingClientRect():null,g=Ui.classList.contains("wait")?Ui.getBoundingClientRect():null,x=fe("stick").getBoundingClientRect(),S=ar||Vd?getComputedStyle(document.querySelector(".bottom")):null,y=S?Math.max(0,parseFloat(S.paddingLeft)-8):0,T=S?Math.max(0,parseFloat(S.paddingRight)-8):0,A=Math.min(p.top||n-57,v?.top||n);$n={stamp:s,left:y,right:T,head:Math.max(14,d.bottom||50)+6,foot:n-A+6,cal:m,notice:g,stick:x}}Lt.updateMatrixWorld(!0);let r=c0(l0(Lt,t,n,e),t,n,$n.head,$n.foot,$n.left,$n.right);if(!r)return!1;let{x:a,y:o,down:l,shift:c}=r,h=d=>{let p=o+(d?27:-74),v=o+(d?74:-27);if(p<$n.head||v>n-$n.foot)return!1;for(let m of[$n.cal,$n.notice,$n.stick])if(m?.width>0&&a+c+50>m.left&&a+c-50<m.right&&Math.min(p,o-6)<m.bottom+4&&Math.max(v,o+6)>m.top-4)return!1;return!0},f=h(l)?l:!l;if(f!==l&&!h(f))return!1;let u=[a.toFixed(2),o.toFixed(2),c.toFixed(2),f].join();if(xg!==u){let d=Di.style;xg=u,d.setProperty("--pin-x",a.toFixed(2)+"px"),d.setProperty("--pin-y",o.toFixed(2)+"px"),d.setProperty("--slot",c.toFixed(2)+"px"),Di.classList.toggle("below",f)}return!0}var Bo=null,vy="",Vh=0,_g=0,xy="";function _y(i){i==="door"?Ag():Pi[i]||dt.m[i]||["library","tea","note"].includes(i)?Qi(i):Pt(i)}function Ny(i){O2(),Es&&i>=Es&&!kt.held&&document.activeElement!==zt&&(or||!Oi.matches(":hover"))&&Rs(!1);let e=Wt===null&&!Be,t=e?Mt?["KeyE","\u8D77\u8EAB","seat"]:S2(Te,{lying:fi,stool:Qn,opened:Un,opening:Wn}):null,n=e&&!Qn&&Te[1]<-.232?dt.test(Te,ji.toArray(),Mt,fi,!0):null;(n?.id==="tea"&&Mt==="sofa"||n?.id==="note"&&Mt==="desk"||qh&&n?.id==="library")&&(n=null),n&&(t=[n.id==="tea"?"KeyT":n.id==="note"?"KeyN":"KeyE",dt.text(n.id,Mt),n.id]),!Ho&&t?.[2]?.startsWith("bar")&&(t=null);let s=Wt!==null?Gd():null;s?.cue&&(t=["KeyE","\u5750\u4E0B","seat"]);let r=!!n||t?.[1]==="\u5750\u4E0B",a=Z2(r,n?.point);Di.classList.toggle("indoor",!!n),r&&!a&&(t=Mt?["KeyE","\u8D77\u8EAB","seat"]:fi?["KeyB","\u4E0B\u5E8A","bed"]:null),Bo=t;let o=t?.[1]||"";o+t?.[0]!==vy&&(vy=o+t?.[0],o&&(Di.querySelector("kbd").textContent=s?.cue?"E":t[0].slice(-1),Di.querySelector("span").textContent=o,Di.setAttribute("aria-label","\u5C31\u8FD1"+o)));let l=o&&(s?.cue||!Be&&i>Vh&&(n&&a||!fi&&!Qn&&!Mt||!es(Te)&&i<Vh+2100&&!r));l&&!r&&Di.classList.remove("moored","below"),Di.classList.toggle("visible",!!l),Di.classList.toggle("hit",!!s?.hit);let c=s?.caps??[...Dn].map(f=>Y2[f]||f).filter(f=>["KeyW","KeyA","KeyS","KeyD"].includes(f));c.length&&(_g=i);let h=c.join();if(xy!==h){xy=h;for(let f of q2)f.classList.toggle("hit",c.includes(f.dataset.cap))}X2.classList.toggle("active",s?s.visible:_g>0&&i-_g<1160)}function Gd(){return p0(Fi.track,Wt)}function J2(){W2(),Di.onclick=()=>{!Be&&Bo&&(Wt===null||Gd()?.cue)&&_y(Bo[2])};let i=null,e=null,t=0,n=new Map,s=0,r=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];document.querySelectorAll("[data-sky]").forEach(u=>u.onclick=()=>Bd(u.dataset.sky)),document.querySelectorAll("[data-loc]").forEach(u=>u.onclick=()=>Pt(u.dataset.loc)),fe("door").onclick=Ag,ia.onclick=Ly,fe("hide").onclick=()=>{document.body.classList.toggle("quiet"),fe("hide").setAttribute("aria-label",document.body.classList.contains("quiet")?"\u663E\u793A\u63A7\u5236":"\u9690\u53BB\u63A7\u5236")},fe("help").onclick=()=>{a(),z2(),sr(fe("guide"),!fe("guide").open)},fe("close").onclick=()=>sr(fe("guide"),!1);for(let u of document.querySelectorAll("[data-act]"))u.onclick=()=>{a(),sr(fe("guide"),!1),Qi(u.dataset.act,!0)};fe("leafNext").onclick=()=>bg(1),fe("leafBack").onclick=()=>bg(-1),fe("leafWrite").onclick=()=>Qi("note"),fe("leafGo").onclick=()=>{ln.day&&Bd(ln.day),$o(),Pt("window")},fe("readBook").onclick=()=>Qi("album"),fe("pour").onclick=()=>Qi("pour"),fe("taste").onclick=()=>Qi("taste"),fe("dismissLetter").onclick=()=>sr(fe("letter"),!1),fe("ink").oninput=Py,fe("setInk").onclick=()=>{dt.write(fe("ink").value),sr(fe("letter"),!1),ot=2};for(let u of["guide","letter"])fe(u).addEventListener("click",d=>{if(d.target!==fe(u))return;let p=fe(u).getBoundingClientRect();(d.clientX<p.left||d.clientX>p.right||d.clientY<p.top||d.clientY>p.bottom)&&sr(fe(u),!1)});fe("full").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.webkitFullscreenElement)document.webkitExitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();else throw Error()}catch{document.body.classList.add("quiet"),Tn("\u8F7B\u70B9\u53F3\u4E0A\u89D2\u5373\u53EF\u6062\u590D\u63A7\u5236\u3002")}};function a(){Ko(),s=0,t=-1/0,Bt.classList.remove("drag"),Dn.clear(),jr.fill(0),$i.fill(0),hi.fill(0),i=null,e=null,n.clear(),fe("nub").style.transform=""}if(window.addEventListener("blur",a),Bh){let u=0,d=!1;window.addEventListener("alps:reading",()=>{jn=!1,a(),ts.pause(),u=performance.now(),d=Wt!==null&&!fe("sound").paused,fe("sound").pause(),Ui.classList.remove("wait")}),window.addEventListener("alps:exploring",()=>{let p=performance.now();u&&Wt!==null&&(Fg+=p-u,d&&fe("sound").play().catch(()=>{})),u&&Es&&(Es+=p-u),u=0,Od=p,ot=2,Xo()})}document.addEventListener("visibilitychange",()=>{Tg(performance.now(),!1),document.hidden?(a(),ts.pause(),Hn()):(Xo(),ot=2)}),window.addEventListener("keydown",u=>{if(!(u.altKey||u.metaKey||u.ctrlKey||Bh?.open)){if(fe("letter").open||fe("guide").open){(u.code==="Escape"||u.code==="KeyI"&&fe("guide").open)&&(u.preventDefault(),sr(fe("letter").open?fe("letter"):fe("guide"),!1));return}if(r.includes(u.code)||["ShiftLeft","ShiftRight"].includes(u.code)){if(r.includes(u.code)){if(u.preventDefault(),Hn(),Be?.seated||Be?.interior)return;if(Mt){Pt("seat");return}Be?.body?.(Be.time/Be.duration)?Pt("stand"):qo(),Ui.classList.remove("wait")}Dn.add(u.code);return}if(!u.repeat){if(u.code==="KeyI"){fe("help").click();return}if(u.code==="KeyT"||u.code==="KeyN"){Qi(u.code==="KeyT"?"tea":"note");return}if(u.code==="KeyE"&&(Be?.seating||Be?.interior)){u.preventDefault();return}if(Bo&&u.code===Bo[0]&&(Wt===null||Gd()?.cue)&&!Be){u.preventDefault(),_y(Bo[2]);return}if(u.code==="KeyE"&&Mt){Be||Pt("seat");return}["KeyE","Space"].includes(u.code)&&!(u.code==="Space"&&document.activeElement?.tagName==="BUTTON")?(u.preventDefault(),Ag()):u.code==="KeyB"?Pt("bed"):u.code==="KeyC"?Pt("seat"):u.code==="KeyR"?Pt("window"):u.code==="KeyG"&&Ho?Pt("bar"):u.code==="KeyM"&&Ho&&Wt===null?ts.toggle():u.code==="KeyH"?fe("hide").click():u.code==="Escape"?(Hn(),Rs(!1),document.body.classList.remove("quiet")):/^Digit[1-5]$/.test(u.code)&&Bd(["blue","spring","summer","autumn","winter"][Number(u.code.at(-1))-1])}}}),window.addEventListener("keyup",u=>Dn.delete(u.code)),Bt.addEventListener("pointerdown",u=>{if(di&&!(u.pointerType==="mouse"&&u.button!==0)){if(Bt.setPointerCapture(u.pointerId),document.activeElement===zt&&zt.blur(),Ui.classList.remove("wait"),Hn(),Be?.body?.(Be.time/Be.duration)?(Be.id!=="bed"&&Be.id!=="stand"&&Pt("stand"),Be&&(Be.after=null,Be.look??=[0,0])):qo(),i=[u.clientX,u.clientY,u.pointerId,0,performance.now()],n.set(u.pointerId,[u.clientX,u.clientY]),n.size===2){t=-1/0,i=null;let[d,p]=Array.from(n.values());s=Math.hypot(d[0]-p[0],d[1]-p[1])}Bt.classList.add("drag")}}),Bt.addEventListener("pointermove",u=>{if(!n.has(u.pointerId))return;if(n.set(u.pointerId,[u.clientX,u.clientY]),n.size>=2){let[g,x]=Array.from(n.values()),S=Math.hypot(g[0]-x[0],g[1]-x[1]);s>0&&S>.5&&(Uh(),na.pinch(s/S)),ot=2,s=S,i=null;return}if(!i||i[2]!==u.pointerId)return;let d=u.clientX-i[0],p=u.clientY-i[1],v=mi(1.38*Lt.fov/Bt.clientHeight,.018,.26),m=u.pointerType==="mouse"?1:-1;Math.abs(d)+Math.abs(p)>.001&&Uh(),hi[0]+=m*d*v,hi[1]-=m*p*v,i[0]=u.clientX,i[1]=u.clientY,i[3]+=Math.hypot(d,p)});function o(u){if(n.has(u.pointerId)){if(n.delete(u.pointerId),s=0,n.size===1&&u.type==="pointerup"){let[[d,[p,v]]]=n;i=[p,v,d,6,performance.now()]}if(i&&i[2]===u.pointerId){if(i[3]<5&&performance.now()-i[4]<400){let d=performance.now();u.type==="pointerup"&&Ho&&es(Te)&&ts.hit(u.clientX,u.clientY)?(t=-1/0,ts.toggle()):u.type==="pointerup"&&k2(u.clientX,u.clientY)?t=-1/0:u.type==="pointerup"&&(d-t<330&&(Uh(),na.tap(),ot=2),t=d)}i=null}n.size||Bt.classList.remove("drag")}}for(let u of["pointercancel","pointerup","lostpointercapture"])Bt.addEventListener(u,o);Bt.addEventListener("wheel",u=>{u.preventDefault(),Hn(),Uh(),na.wheel(u.deltaY,u.deltaMode,u.ctrlKey),ot=2},{passive:!1});let l=fe("stick"),c=u=>{if(u.pointerId!==e)return;let d=l.getBoundingClientRect(),p=(u.clientX-(d.x+d.width*.5))/(d.width*.37),v=(u.clientY-(d.y+d.height*.5))/(d.height*.37),m=Math.max(1,Math.hypot(p,v));jr[0]=p/m,jr[1]=-v/m,fe("nub").style.transform="translate("+p*25/m+"px,"+v*25/m+"px)"};l.onpointerdown=u=>{e===null&&(Hn(),Be?.body?.(Be.time/Be.duration)?Pt("stand"):qo(),l.setPointerCapture(u.pointerId),e=u.pointerId,Ui.classList.remove("wait"),c(u))},l.onpointermove=c,l.onpointerup=l.onpointercancel=l.onlostpointercapture=u=>{u.pointerId===e&&(e=null,jr.fill(0),fe("nub").style.transform="")};let h=Bt.clientWidth>Bt.clientHeight,f=()=>{let u=Bt.clientWidth>Bt.clientHeight;u!==h&&(a(),h=u),Xo()};addEventListener("resize",f),new ResizeObserver(f).observe(Bt)}function Og(i){if(ui?.cancel(i),console.error(i),fe("loading").classList.remove("gone"),fe("loadTitle").textContent="\u4E09\u7EF4\u753B\u9762\u6682\u672A\u542F\u52A8",ar){fe("loadNote").textContent="\u53EF\u4EE5\u91CD\u65B0\u52A0\u8F7D\uFF0C\u6216\u5148\u770B\u5236\u4F5C\u8FC7\u7A0B\u3002",fe("retry").hidden=!1;return}fe("loadNote").textContent="\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u6253\u5F00\u672C\u5730\u6587\u4EF6\u3002"+(i?.message||String(i)).slice(0,200)}window.addEventListener("error",i=>Og(i.error??i.message));window.addEventListener("unhandledrejection",i=>Og(i.reason));async function K2(){ar&&(Bt.addEventListener("webglcontextlost",a=>{a.preventDefault(),fe("sound").pause(),ts.pause(),di||ui.cancel(Error("\u8BBE\u5907\u521D\u59CB\u5316\u65F6\u505C\u6B62\u7ED8\u5236")),fe("loading").classList.remove("gone"),fe("loadTitle").textContent="\u753B\u9762\u5DF2\u6682\u505C",fe("loadNote").textContent="\u8BBE\u5907\u6B63\u5728\u91CA\u653E\u56FE\u5F62\u5185\u5B58\uFF0C\u53EF\u4EE5\u5148\u770B\u5236\u4F5C\u8FC7\u7A0B\u3002",fe("retry").hidden=!1}),Bt.addEventListener("webglcontextrestored",()=>{di&&(Xo(),ot=3,fe("loading").classList.add("gone"),fe("retry").hidden=!0)})),R2();let i=["room","earth","larch","banks"],e=async()=>{if(!ea)return Promise.all(i.map(cy));let a=[];for(let o of i)a.push(await cy(o));return a},[[t,n,s,r]]=await Promise.all([e(),Ty()]);I2(t),P2(n),d0(tr,ta,r,Go,mn),Mg=ty(tr,ta,s),Fh=Z_(tr,ta,jo,Yo),D2(),Ng(kt.state),Ug("blue"),di=!0,Xo(),is(),J2(),fe("progress").style.transform="scaleX(.96)",fe("sound").src=ui?ui.url("mix"):"data:audio/mp4;base64,"+Hh("mix"),await new Promise(requestAnimationFrame),Cy(),fe("progress").style.transform="scaleX(1)",fe("loading").classList.add("gone"),Tn(or||matchMedia("(pointer: coarse)").matches?"\u62D6\u52A8\u73AF\u987E \xB7 \u5DE6\u4E0B\u89D2\u6447\u6746\u884C\u8D70 \xB7 \u53CC\u6307\u7F29\u653E":"\u62D6\u52A8\u73AF\u987E\u3000W A S D \u884C\u8D70\u3000\u6EDA\u8F6E\u7F29\u653E",5500),requestAnimationFrame(Eg),pi.size&&(window.addEventListener("online",kh),setTimeout(kh,350))}K2().catch(Og);})();
