(()=>{var by=Object.defineProperty;var Gd=(i,e)=>{for(var t in e)by(i,t,{get:e[t],enumerable:!0})};/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.3
*/var Wn=Uint8Array,sa=Uint16Array,wy=Int32Array,Og=new Wn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Bg=new Wn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ay=new Wn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),zg=function(i,e){for(var t=new sa(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new wy(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},kg=zg(Og,2),Gg=kg.b,Ty=kg.r;Gg[28]=258,Ty[258]=28;var Vg=zg(Bg,0),Ey=Vg.b,U2=Vg.r,Wd=new sa(32768);for(xt=0;xt<32768;++xt)ns=(xt&43690)>>1|(xt&21845)<<1,ns=(ns&52428)>>2|(ns&13107)<<2,ns=(ns&61680)>>4|(ns&3855)<<4,Wd[xt]=((ns&65280)>>8|(ns&255)<<8)>>1;var ns,xt,$o=(function(i,e,t){for(var n=i.length,s=0,r=new sa(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new sa(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new sa(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[Wd[f]>>l]=c}else for(o=new sa(n),s=0;s<n;++s)i[s]&&(o[s]=Wd[a[i[s]-1]++]>>15-i[s]);return o}),jo=new Wn(288);for(xt=0;xt<144;++xt)jo[xt]=8;var xt;for(xt=144;xt<256;++xt)jo[xt]=9;var xt;for(xt=256;xt<280;++xt)jo[xt]=7;var xt;for(xt=280;xt<288;++xt)jo[xt]=8;var xt,Hg=new Wn(32);for(xt=0;xt<32;++xt)Hg[xt]=5;var xt;var Ry=$o(jo,9,1);var Cy=$o(Hg,5,1),Vd=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},di=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Hd=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Iy=function(i){return(i+7)/8|0},Py=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Wn(i.subarray(e,t))};var Ly=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],pi=function(i,e,t){var n=new Error(e||Ly[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,pi),!t)throw n;return n},Dy=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Wn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Wn(s*3));var c=function(Ne){var We=t.length;if(Ne>We){var Ze=new Wn(Math.max(We*2,Ne));Ze.set(t),t=Ze}},h=e.f||0,f=e.p||0,u=e.b||0,d=e.l,p=e.d,v=e.m,m=e.n,g=s*8;do{if(!d){h=di(i,f,1);var x=di(i,f+1,3);if(f+=3,x)if(x==1)d=Ry,p=Cy,v=9,m=5;else if(x==2){var A=di(i,f,31)+257,_=di(i,f+10,15)+4,M=A+di(i,f+5,31)+1;f+=14;for(var R=new Wn(M),E=new Wn(19),I=0;I<_;++I)E[Ay[I]]=di(i,f+I*3,7);f+=_*3;for(var N=Vd(E),B=(1<<N)-1,L=$o(E,N,1),I=0;I<M;){var G=L[di(i,f,B)];f+=G&15;var S=G>>4;if(S<16)R[I++]=S;else{var X=0,z=0;for(S==16?(z=3+di(i,f,3),f+=2,X=R[I-1]):S==17?(z=3+di(i,f,7),f+=3):S==18&&(z=11+di(i,f,127),f+=7);z--;)R[I++]=X}}var ae=R.subarray(0,A),W=R.subarray(A);v=Vd(ae),m=Vd(W),d=$o(ae,v,1),p=$o(W,m,1)}else pi(1);else{var S=Iy(f)+4,y=i[S-4]|i[S-3]<<8,T=S+y;if(T>s){l&&pi(0);break}o&&c(u+y),t.set(i.subarray(S,T),u),e.b=u+=y,e.p=f=T*8,e.f=h;continue}if(f>g){l&&pi(0);break}}o&&c(u+131072);for(var ee=(1<<v)-1,ie=(1<<m)-1,Y=f;;Y=f){var X=d[Hd(i,f)&ee],re=X>>4;if(f+=X&15,f>g){l&&pi(0);break}if(X||pi(2),re<256)t[u++]=re;else if(re==256){Y=f,d=null;break}else{var O=re-254;if(re>264){var I=re-257,J=Og[I];O=di(i,f,(1<<J)-1)+Gg[I],f+=J}var te=p[Hd(i,f)&ie],oe=te>>4;te||pi(3),f+=te&15;var W=Ey[oe];if(oe>3){var J=Bg[oe];W+=Hd(i,f)&(1<<J)-1,f+=J}if(f>g){l&&pi(0);break}o&&c(u+131072);var le=u+O;if(u<W){var Te=r-W,je=Math.min(W,le);for(Te+u<0&&pi(3);u<je;++u)t[u]=n[Te+u]}for(;u<le;++u)t[u]=t[u-W]}}e.l=d,e.p=Y,e.b=u,e.f=h,d&&(h=1,e.m=v,e.d=p,e.n=m)}while(!h);return u!=t.length&&a?Py(t,0,u):t.subarray(0,u)};var Ny=new Wn(0);var Uy=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&pi(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Fy=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Wg(i,e){var t=Uy(i);return t+8>i.length&&pi(6,"invalid gzip data"),Dy(i.subarray(t,-8),{i:2},e&&e.out||new Wn(Fy(i)),e&&e.dictionary)}var Oy=typeof TextDecoder<"u"&&new TextDecoder,By=0;try{Oy.decode(Ny,{stream:!0}),By=1}catch{}async function Xd(i){if(i[0]!==31||i[1]!==139)return i;if(typeof DecompressionStream=="function")try{let e=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}catch{}return Wg(i)}function Xg(i,e,t){let n={...i.assets,...e?i.lite:{}},s=new Set(Object.values(i.files));for(let m of["room","earth","banks","larch","orchard"])n[m]&&s.add(m);let r=m=>i.sizes[n[m]]||0,a=new Set,o=null;function l(m){if(!o){o=m||Error("\u5DF2\u505C\u6B62\u672C\u6B21\u52A0\u8F7D");for(let g of a)g.abort()}}function c(){if(o)throw o}let h=0,f=0;for(let m of s)h+=r(m);function u(m){c(),s.delete(m)&&(f+=r(m),t(f,h))}let d=async m=>{if(c(),!n[m])throw Error("\u6B64\u7248\u672C\u7F3A\u5C11\u623F\u95F4\u6570\u636E");let g=new AbortController;a.add(g);let x;function S(y=48e3){clearTimeout(x),x=setTimeout(()=>g.abort(),y)}S();try{let y=await fetch(n[m],{signal:g.signal,credentials:"same-origin"});if(!y.ok)throw Error("\u53D6\u666F\u6587\u4EF6\u672A\u80FD\u4E0B\u8F7D\uFF08"+y.status+"\uFF09");let T=y;y.body?.pipeThrough&&typeof TransformStream=="function"?T=new Response(y.body.pipeThrough(new TransformStream({transform(_,M){_.byteLength&&S(),M.enqueue(_)}}))):S(48e3+Math.ceil(r(m)/16));let A=new Uint8Array(await T.arrayBuffer());if(c(),!A.length||A[0]===60&&A[1]===33)throw Error("\u623F\u95F4\u6570\u636E\u4E0D\u5B8C\u6574");return A}finally{clearTimeout(x),a.delete(g)}};async function p(m){let g;for(let x=0;x<2;x++)try{if(g=await Xd(await d(m)),g.length<12||g[4]!==123)throw Error("\u6CA1\u6709\u8BFB\u5230\u6709\u6548\u7684\u6A21\u578B");break}catch(S){if(x||o)throw l(S),o;await new Promise(y=>setTimeout(y,750))}return u(m),g.byteLength===g.buffer.byteLength?g.buffer:g.slice().buffer}async function v(m,g){for(let x=0;x<2;x++){let S,y;try{let T=await d(g);S=URL.createObjectURL(new Blob([T],{type:n[g].endsWith(".webp")?"image/webp":"image/png"}));let A=await Promise.race([m.loadAsync(S),new Promise((_,M)=>{y=setTimeout(()=>M(Error("\u8D34\u56FE\u89E3\u7801\u8D85\u65F6")),24e3)})]);return u(g),A}catch(T){if(x||o)throw l(T),o;await new Promise(A=>setTimeout(A,620))}finally{y&&clearTimeout(y),S&&URL.revokeObjectURL(S)}}}return{url:m=>n[m],data:p,texture:v,cancel:l,get stopped(){return!!o}}}var cr=Object.freeze([.11554073,.76394385,.992]);function qg(i,e,t,n,s,r){if(t>=-9)return!1;if(e>.088)return Math.hypot(i+.053,e-1.087)<1.45&&Math.max(n(-.053,1.087,.723),n(...cr))>.812;if(e<-.56||!s||r<.86)return!1;let a=i+(cr[0]-i)*-e/(cr[1]-e);return a>-.61&&a<.9&&Math.hypot(i-cr[0],e-cr[1])<1.445&&n(...cr)>.855}var qd;function Yg(i,e,t,n=cr){qd||(qd=i.position.clone());let s=qd.fromArray(n).project(i);return s.z>=-1&&s.z<=1&&Math.abs(s.x)<1&&Math.abs(s.y)<1?{x:(1+s.x)*e*.5,y:(1-s.y)*t*.5}:null}function Zg(i,e,t,n=56,s=67,r=0,a=0){if(!i||e-r-a<112||i.x<Math.max(20,r+7)||i.x>e-Math.max(20,a+7)||i.y<n+9||i.y>t-s-7)return null;let o=i.y<n+78;if(o&&i.y+78>t-s)return null;let l=Math.max(r+55-i.x,Math.min(0,e-a-55-i.x));return{x:i.x,y:i.y,shift:l,down:o}}var Yd=i=>i?.n==="\u5531\u7247\u673A\uFF5C\u5531\u7247"||i?.emissiveMap==="notebook/player.png";function Jg(i,e,t,n,s=()=>{},r=null){let a=new i.Vector4(1,0,0,0),o={stereoState:{value:a}},l=[],c=[],h=[],f=new i.Vector3,u=new i.Vector2,d=new i.Raycaster,p=new i.Frustum,v=new i.Matrix4,m=new i.Ray,g=new i.Matrix4,x=new i.Sphere,S=new i.Box3,y=new i.Vector3,T=new i.Vector3,A=new i.Vector3,_=null,M=null,R=0,E=!1,I=-1,N=-1/0,B=!1,L=-1,G=-1;function X(O,J){if(!O?.isMesh)return!1;let te=O.geometry;if(["motion_glass","glass","guard","gauze"].includes(O.name))return!1;if(l.includes(O))return O===_;te.boundingBox||te.computeBoundingBox(),l.push(O);for(let oe of te.groups){if(!Yd(J?.[oe.materialIndex]))continue;let le=Te=>new i.Vector3().fromBufferAttribute(te.attributes.position,te.index?te.index.getX(Te):Te);_=O;for(let Te=oe.start;Te<oe.start+oe.count;Te+=3){let je=new i.Triangle(le(Te),le(Te+1),le(Te+2));h.push(je),S.expandByPoint(je.a).expandByPoint(je.b).expandByPoint(je.c)}}return O===_}function z(){return!_||!_.visible||!h.length||(_.updateWorldMatrix(!0,!1),t.updateWorldMatrix(!0,!1),S.getBoundingSphere(x).applyMatrix4(_.matrixWorld),y.copy(x.center),h[0].getNormal(T).transformDirection(_.matrixWorld),A.setFromMatrixPosition(t.matrixWorld).sub(y).dot(T)<=0)?!1:(p.setFromProjectionMatrix(v.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),p.intersectsSphere(x))}function ae(O,J){if(typeof O=="object"&&O&&(J=O.clientY,O=O.clientX),!Number.isFinite(O)||!Number.isFinite(J)||!z())return!1;let te=e.getBoundingClientRect();if(!(te.width>0&&te.height>0)||(u.set(2*(O-te.left)/te.width-1,1-2*(J-te.top)/te.height),Math.max(Math.abs(u.x),Math.abs(u.y))>1)||(d.setFromCamera(u,t),m.copy(d.ray).applyMatrix4(g.copy(_.matrixWorld).invert()),!h.some(oe=>m.intersectTriangle(oe.a,oe.b,oe.c,!0,f)))||(d.near=t.near,d.far=f.applyMatrix4(_.matrixWorld).distanceTo(d.ray.origin)-45e-6,d.far<=d.near||d.far>t.far))return!1;c.length=0;for(let oe of l)if(oe.visible&&(oe.updateWorldMatrix(!0,!1),!!m.copy(d.ray).applyMatrix4(g.copy(oe.matrixWorld).invert()).intersectsBox(oe.geometry.boundingBox)&&(d.intersectObject(oe,!1,c),c.length)))return!1;return!0}function W(O){R!==O||I===O||(I=O,E=!1,M?.pause(),L=-1,M?.error&&(M=null),s("\u97F3\u4E50\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\uFF0C\u70B9\u7535\u8111\u5C4F\u5E55\u6216\u6309 M \u91CD\u8BD5\u3002",2500))}function ee(){++R,E=!1,M&&(M.pause(),L=-1)}function ie(){if(!_)return!1;if(E||M&&!M.paused&&!M.ended)return ee(),s("\u97F3\u4E50\u5DF2\u6682\u505C",1200),!0;let O=++R;try{if(!M){let J=r||n("blue");if(!J)throw Error("\u97F3\u8F68\u4E3A\u7A7A");let te=new Audio;te.preload="none",te.volume=.65,te.addEventListener("error",()=>{te===M&&W(R)}),te.addEventListener("ended",()=>{te===M&&(E=!1,L=-1)}),M=te,te.src=r||"data:audio/mp4;base64,"+J}(M.ended||M.currentTime>=Y()-.001)&&(M.currentTime=0),E=!0,Promise.resolve(M.play()).then(()=>{R===O&&(E=!1,M?.paused||(L=-1,s("\u6B63\u5728\u64AD\u653E\u300A\u84DD\u8C03\u65F6\u523B\u300B",1400)))},()=>W(O))}catch{W(O)}return!0}function Y(){return Number.isFinite(M?.duration)&&M.duration>0?M.duration:45}function re(O=performance.now()){if(!M)return a.w===0?!1:(a.w=0,z());let J=!M.paused&&!M.ended&&!E,te=Y(),oe=M.ended?te:Math.max(0,Math.min(te,Number(M.currentTime)||0));if(!J&&a.w===0&&oe===L||J&&a.w===1&&L>=0&&G===oe)return!1;let le=oe*(2*Math.PI/1.8),Te=L<0||a.w!==Number(J);if(a.set(Math.cos(le),Math.sin(le),oe/te,Number(J)),L=oe,!z())return B=!1,!1;let je=A.lengthSq()>4?1e3/30-.6:1e3/60-.6;return J&&B&&!Te&&O>=N&&O-N<je?!1:(B=!0,N=O,G=oe,!0)}return{toggle:ie,hit:ae,pause:ee,register:X,uniforms:o,update:re}}var Kg=`// \u4E0E notebook/player.mjs \u5171\u7528 1512 \xD7 945 \u753B\u5E03\u3002\u7EB9\u7406\u6309 sRGB \u89E3\u7801\uFF0C\u8FD4\u56DE\u7EBF\u6027\u989C\u8272\u3002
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

`;var $g=`varying vec2 pUv;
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
`;var Gy="varying vec2 pUv;attribute float fade;varying float alpha;void main(){alpha=fade;pUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function jg(i,e,[t,n],s,r){for(let a of t.scene){let o=new i.BufferGeometry,l=[];o.setAttribute("position",new i.BufferAttribute(n[a.key+"p"],3)),o.setAttribute("uv",new i.BufferAttribute(n[a.key+"t"],2,!0)),o.setAttribute("fade",new i.BufferAttribute(n[a.key+"a"],1,!0));for(let f=0;f<a.ny-1;f++)for(let u=0;u<a.nx-1;u++){let d=f*a.nx+u;l.push(d,d+1,d+a.nx+1,d,d+a.nx+1,d+a.nx)}o.setIndex(l),o.computeBoundingBox(),o.computeBoundingSphere();let c=new i.ShaderMaterial({uniforms:{...s,bank:{value:+a.key},green:{value:r[a.day]},snow:{value:r[a.ice]}},vertexShader:Gy,fragmentShader:$g,transparent:!0,forceSinglePass:!0,depthWrite:!1,side:i.DoubleSide}),h=new i.Mesh(o,c);h.name=a.name,h.renderOrder=1.22+.118*[0,2,1,3,4,5][+a.key],e.add(h)}}function Qg(i,e){if(!i)return null;let t=330+Math.floor(e*60+1e-6),n=([a,o])=>t>=a&&t<o,s=new Set,r=n(i.ranges.keys);if(r){for(let a of i.key_intervals)if(t>=a.start&&t<a.end_exclusive)for(let o of a.keys)s.add("Key"+o)}return{visible:r,caps:[...s],cue:n(i.ranges.seat),hit:n(i.hit),slider:n(i.ranges.slider)}}function e0(i,{places:e,viable:t}){let[n,s,r]=i;if(r<1.471&&Math.hypot(n-e.seat[0],s-e.seat[1])<.525)return{loc:[n,s],stool:!0};if(t(n,s))return{loc:[n,s],stool:!1};for(let a=1;a<=87;a++){let o=a*.014;for(let l=0;l<48;l++){let c=Math.PI*l/24,h=n+o*Math.sin(c),f=s-o*Math.cos(c);if(t(h,f))return{loc:[h,f],stool:!1}}}return{loc:s>0?e.deck:e.window,stool:!1}}var Vy=Math.log(.46),Hy=Math.log(1.39);function t0(){let i=0,e=0,t=0,n=23;function s(r,a){t=Math.max(Vy,Math.min(r,Hy)),n=a,(t-i)*e<0&&(e*=.18)}return{get value(){return Math.exp(i)},home(r=!1){s(0,20),r&&(i=0,e=0)},wheel(r,a,o){let l=r*(a===1?18:a===2?284:1);s(t+Math.max(-.47,Math.min(.47,l*(o?.0055:.00164))),o?33:23)},pinch(r){s(t+Math.log(Math.max(.05,r)),38)},tap(){s(Math.abs(t)<.07?Math.log(.71):0,21)},step(r,a=!1){if(t===i&&e===0)return!1;let o=i-t,l=a?47:n,c=e+l*o,h=Math.exp(-l*r);return i=t+(o+r*c)*h,e=(e-l*r*c)*h,((i-t)*o<0||Math.abs(t-i)<47e-6&&Math.abs(e)<.001)&&(i=t,e=0),!0}}}var js={};Gd(js,{ACESFilmicToneMapping:()=>Kf,AddEquation:()=>Js,AddOperation:()=>fm,AdditiveAnimationBlendMode:()=>od,AdditiveBlending:()=>Vf,AgXToneMapping:()=>jf,AlphaFormat:()=>rd,AlwaysCompare:()=>hd,AlwaysDepth:()=>xl,AlwaysStencilFunc:()=>_m,AmbientLight:()=>Mc,AnimationAction:()=>Pc,AnimationClip:()=>qs,AnimationLoader:()=>tf,AnimationMixer:()=>pf,AnimationObjectGroup:()=>df,AnimationUtils:()=>ef,ArcCurve:()=>Gl,ArrayCamera:()=>Ec,ArrowHelper:()=>Ff,AttachedBindMode:()=>Du,Audio:()=>Cc,AudioAnalyser:()=>ff,AudioContext:()=>ho,AudioListener:()=>hf,AudioLoader:()=>lf,AxesHelper:()=>Of,BackSide:()=>yn,BasicDepthPacking:()=>vm,BasicShadowMap:()=>_v,BatchedMesh:()=>Dl,BezierInterpolant:()=>mc,Bone:()=>za,BooleanKeyframeTrack:()=>ki,Box2:()=>Lc,Box3:()=>Jt,Box3Helper:()=>Nf,BoxGeometry:()=>Vs,BoxHelper:()=>Df,BufferAttribute:()=>yt,BufferGeometry:()=>$e,BufferGeometryLoader:()=>Tc,ByteType:()=>td,Cache:()=>yi,Camera:()=>Fr,CameraHelper:()=>Lf,CanvasTexture:()=>$u,CapsuleGeometry:()=>Ol,CatmullRomCurve3:()=>Vl,CineonToneMapping:()=>Jf,CircleGeometry:()=>Bl,ClampToEdgeWrapping:()=>En,Clock:()=>yf,Color:()=>Ie,ColorKeyframeTrack:()=>so,ColorManagement:()=>ot,Compatibility:()=>ox,CompressedArrayTexture:()=>Ju,CompressedCubeTexture:()=>Ku,CompressedTexture:()=>Ir,CompressedTextureLoader:()=>nf,ConeGeometry:()=>Xa,ConstantAlphaFactor:()=>cm,ConstantColorFactor:()=>om,Controls:()=>zf,CubeCamera:()=>Or,CubeDepthTexture:()=>Va,CubeReflectionMapping:()=>Vi,CubeRefractionMapping:()=>Ks,CubeTexture:()=>Gs,CubeTextureLoader:()=>sf,CubicBezierCurve:()=>qa,CubicBezierCurve3:()=>Hl,CubicInterpolant:()=>dc,CullFaceBack:()=>Gf,CullFaceFront:()=>Xp,CullFaceFrontBack:()=>xv,CullFaceNone:()=>Wp,Curve:()=>On,CurvePath:()=>Xl,CustomBlending:()=>Yp,CustomToneMapping:()=>$f,CylinderGeometry:()=>Wa,Cylindrical:()=>Sf,Data3DTexture:()=>Tr,DataArrayTexture:()=>Ar,DataTexture:()=>ln,DataTextureLoader:()=>rf,DataUtils:()=>Bu,DecrementStencilOp:()=>Bv,DecrementWrapStencilOp:()=>kv,DefaultLoadingManager:()=>Pm,DepthFormat:()=>Fi,DepthStencilFormat:()=>Hi,DepthTexture:()=>zi,DetachedBindMode:()=>dm,DirectionalLight:()=>yc,DirectionalLightHelper:()=>Pf,DiscreteInterpolant:()=>pc,DodecahedronGeometry:()=>zl,DoubleSide:()=>In,DstAlphaFactor:()=>nm,DstColorFactor:()=>sm,DynamicCopyUsage:()=>tx,DynamicDrawUsage:()=>Jv,DynamicReadUsage:()=>jv,EdgesGeometry:()=>kl,EllipseCurve:()=>Pr,EqualCompare:()=>Sm,EqualDepth:()=>yl,EqualStencilFunc:()=>Wv,EquirectangularReflectionMapping:()=>mo,EquirectangularRefractionMapping:()=>go,Euler:()=>ti,EventDispatcher:()=>Fn,ExternalTexture:()=>Ha,ExtrudeGeometry:()=>Jl,FileLoader:()=>ni,Float16BufferAttribute:()=>Wu,Float32BufferAttribute:()=>Le,FloatType:()=>sn,Fog:()=>El,FogExp2:()=>Tl,FramebufferTexture:()=>Zu,FrontSide:()=>vs,Frustum:()=>Bi,FrustumArray:()=>ka,GLBufferAttribute:()=>_f,GLSL1:()=>ix,GLSL3:()=>ud,GreaterCompare:()=>bm,GreaterDepth:()=>Sl,GreaterEqualCompare:()=>cd,GreaterEqualDepth:()=>Ml,GreaterEqualStencilFunc:()=>Zv,GreaterStencilFunc:()=>qv,GridHelper:()=>Cf,Group:()=>Rn,HTMLTexture:()=>ju,HalfFloatType:()=>Bn,HemisphereLight:()=>vc,HemisphereLightHelper:()=>Rf,IcosahedronGeometry:()=>Kl,ImageBitmapLoader:()=>of,ImageLoader:()=>Ys,ImageUtils:()=>Al,IncrementStencilOp:()=>Ov,IncrementWrapStencilOp:()=>zv,InstancedBufferAttribute:()=>fs,InstancedBufferGeometry:()=>Ac,InstancedInterleavedBuffer:()=>xf,InstancedMesh:()=>Ll,Int16BufferAttribute:()=>Vu,Int32BufferAttribute:()=>Hu,Int8BufferAttribute:()=>zu,IntType:()=>Nc,InterleavedBuffer:()=>Cr,InterleavedBufferAttribute:()=>ks,Interpolant:()=>ms,InterpolateBezier:()=>Nu,InterpolateDiscrete:()=>Ca,InterpolateLinear:()=>wl,InterpolateSmooth:()=>fl,InterpolationSamplingMode:()=>ax,InterpolationSamplingType:()=>rx,InvertStencilOp:()=>Gv,KeepStencilOp:()=>dl,KeyframeTrack:()=>Cn,LOD:()=>Cl,LatheGeometry:()=>$l,Layers:()=>Er,LessCompare:()=>Mm,LessDepth:()=>_l,LessEqualCompare:()=>ld,LessEqualDepth:()=>br,LessEqualStencilFunc:()=>Xv,LessStencilFunc:()=>Hv,Light:()=>Si,LightProbe:()=>bc,LightShadow:()=>Ur,Line:()=>Mi,Line3:()=>wf,LineBasicMaterial:()=>an,LineCurve:()=>Ya,LineCurve3:()=>Wl,LineDashedMaterial:()=>fc,LineLoop:()=>Nl,LineSegments:()=>Zn,LinearFilter:()=>At,LinearInterpolant:()=>io,LinearMipMapLinearFilter:()=>wv,LinearMipMapNearestFilter:()=>bv,LinearMipmapLinearFilter:()=>ii,LinearMipmapNearestFilter:()=>vo,LinearSRGBColorSpace:()=>Pa,LinearToneMapping:()=>Yf,LinearTransfer:()=>La,Loader:()=>un,LoaderUtils:()=>co,LoadingManager:()=>ao,LoopOnce:()=>pm,LoopPingPong:()=>gm,LoopRepeat:()=>mm,MOUSE:()=>gv,Material:()=>Zt,MaterialBlending:()=>yv,MaterialLoader:()=>wc,MathUtils:()=>mx,Matrix2:()=>bf,Matrix3:()=>Ke,Matrix4:()=>Je,MaxEquation:()=>$p,Mesh:()=>Rt,MeshBasicMaterial:()=>Oi,MeshDepthMaterial:()=>to,MeshDistanceMaterial:()=>no,MeshLambertMaterial:()=>hc,MeshMatcapMaterial:()=>uc,MeshNormalMaterial:()=>cc,MeshPhongMaterial:()=>oc,MeshPhysicalMaterial:()=>ac,MeshStandardMaterial:()=>eo,MeshToonMaterial:()=>lc,MinEquation:()=>Kp,MirroredRepeatWrapping:()=>Ra,MixOperation:()=>um,MultiplyBlending:()=>Wf,MultiplyOperation:()=>po,NearestFilter:()=>It,NearestMipMapLinearFilter:()=>Sv,NearestMipMapNearestFilter:()=>Mv,NearestMipmapLinearFilter:()=>kr,NearestMipmapNearestFilter:()=>ed,NeutralToneMapping:()=>Qf,NeverCompare:()=>ym,NeverDepth:()=>vl,NeverStencilFunc:()=>Vv,NoBlending:()=>Zs,NoColorSpace:()=>si,NoNormalPacking:()=>Lv,NoToneMapping:()=>bi,NormalAnimationBlendMode:()=>mh,NormalBlending:()=>zr,NormalGAPacking:()=>Nv,NormalRGPacking:()=>Dv,NotEqualCompare:()=>wm,NotEqualDepth:()=>bl,NotEqualStencilFunc:()=>Yv,NumberKeyframeTrack:()=>Dr,Object3D:()=>gt,ObjectLoader:()=>af,ObjectSpaceNormalMap:()=>xm,OctahedronGeometry:()=>ja,OneFactor:()=>Qp,OneMinusConstantAlphaFactor:()=>hm,OneMinusConstantColorFactor:()=>lm,OneMinusDstAlphaFactor:()=>im,OneMinusDstColorFactor:()=>rm,OneMinusSrcAlphaFactor:()=>qf,OneMinusSrcColorFactor:()=>tm,OrthographicCamera:()=>gs,PCFShadowMap:()=>fo,PCFSoftShadowMap:()=>qp,PMREMGenerator:()=>_h,Path:()=>Hs,PerspectiveCamera:()=>Vt,Plane:()=>Qn,PlaneGeometry:()=>ps,PlaneHelper:()=>Uf,PointLight:()=>_c,PointLightHelper:()=>Ef,Points:()=>Ul,PointsMaterial:()=>Ga,PolarGridHelper:()=>If,PolyhedronGeometry:()=>ds,PositionalAudio:()=>uf,PropertyBinding:()=>bt,PropertyMixer:()=>Ic,QuadraticBezierCurve:()=>Za,QuadraticBezierCurve3:()=>Ja,Quaternion:()=>nn,QuaternionKeyframeTrack:()=>Nr,QuaternionLinearInterpolant:()=>gc,R11_EAC_Format:()=>qc,RED_GREEN_RGTC2_Format:()=>wo,RED_RGTC1_Format:()=>fh,REVISION:()=>Hp,RG11_EAC_Format:()=>bo,RGBADepthPacking:()=>Cv,RGBAFormat:()=>cn,RGBAIntegerFormat:()=>Bc,RGBA_ASTC_10x10_Format:()=>ah,RGBA_ASTC_10x5_Format:()=>ih,RGBA_ASTC_10x6_Format:()=>sh,RGBA_ASTC_10x8_Format:()=>rh,RGBA_ASTC_12x10_Format:()=>oh,RGBA_ASTC_12x12_Format:()=>lh,RGBA_ASTC_4x4_Format:()=>Jc,RGBA_ASTC_5x4_Format:()=>Kc,RGBA_ASTC_5x5_Format:()=>$c,RGBA_ASTC_6x5_Format:()=>jc,RGBA_ASTC_6x6_Format:()=>Qc,RGBA_ASTC_8x5_Format:()=>eh,RGBA_ASTC_8x6_Format:()=>th,RGBA_ASTC_8x8_Format:()=>nh,RGBA_BPTC_Format:()=>ch,RGBA_ETC2_EAC_Format:()=>Xc,RGBA_PVRTC_2BPPV1_Format:()=>Vc,RGBA_PVRTC_4BPPV1_Format:()=>Gc,RGBA_S3TC_DXT1_Format:()=>yo,RGBA_S3TC_DXT3_Format:()=>Mo,RGBA_S3TC_DXT5_Format:()=>So,RGBDepthPacking:()=>Iv,RGBFormat:()=>ad,RGBIntegerFormat:()=>Av,RGB_BPTC_SIGNED_Format:()=>hh,RGB_BPTC_UNSIGNED_Format:()=>uh,RGB_ETC1_Format:()=>Hc,RGB_ETC2_Format:()=>Wc,RGB_PVRTC_2BPPV1_Format:()=>kc,RGB_PVRTC_4BPPV1_Format:()=>zc,RGB_S3TC_DXT1_Format:()=>_o,RGDepthPacking:()=>Pv,RGFormat:()=>xs,RGIntegerFormat:()=>Oc,RawShaderMaterial:()=>Qa,Ray:()=>us,Raycaster:()=>uo,RectAreaLight:()=>Sc,RedFormat:()=>Vr,RedIntegerFormat:()=>xo,ReinhardToneMapping:()=>Zf,RenderObjectRefreshType:()=>lx,RenderTarget:()=>Ua,RenderTarget3D:()=>mf,RepeatWrapping:()=>Fs,ReplaceStencilOp:()=>Fv,ReverseSubtractEquation:()=>Jp,RingGeometry:()=>jl,SIGNED_R11_EAC_Format:()=>Yc,SIGNED_RED_GREEN_RGTC2_Format:()=>ph,SIGNED_RED_RGTC1_Format:()=>dh,SIGNED_RG11_EAC_Format:()=>Zc,SRGBColorSpace:()=>tn,SRGBTransfer:()=>_t,Scene:()=>zs,ShaderChunk:()=>it,ShaderLib:()=>wi,ShaderMaterial:()=>hn,ShadowMaterial:()=>rc,Shape:()=>Ws,ShapeGeometry:()=>Ql,ShapePath:()=>Bf,ShapeUtils:()=>ei,ShortType:()=>nd,Skeleton:()=>Pl,SkeletonHelper:()=>Tf,SkinnedMesh:()=>Il,Source:()=>Uu,Sphere:()=>Yt,SphereGeometry:()=>Xs,Spherical:()=>Mf,SphericalHarmonics3:()=>lo,SplineCurve:()=>Ka,SpotLight:()=>xc,SpotLightHelper:()=>Af,Sprite:()=>Rl,SpriteMaterial:()=>Ba,SrcAlphaFactor:()=>Xf,SrcAlphaSaturateFactor:()=>am,SrcColorFactor:()=>em,StaticCopyUsage:()=>ex,StaticDrawUsage:()=>gh,StaticReadUsage:()=>$v,StereoCamera:()=>cf,StreamCopyUsage:()=>nx,StreamDrawUsage:()=>Kv,StreamReadUsage:()=>Qv,StringKeyframeTrack:()=>Gi,SubtractEquation:()=>Zp,SubtractiveBlending:()=>Hf,TOUCH:()=>vv,TangentSpaceNormalMap:()=>Wi,TetrahedronGeometry:()=>ec,Texture:()=>Ht,TextureLoader:()=>oo,TextureSource:()=>Yn,TextureUtils:()=>kf,Timer:()=>Rc,TimestampQuery:()=>sx,TorusGeometry:()=>tc,TorusKnotGeometry:()=>nc,Triangle:()=>_i,TriangleFanDrawMode:()=>Rv,TriangleStripDrawMode:()=>Ev,TrianglesDrawMode:()=>Tv,TubeGeometry:()=>ic,UVMapping:()=>Dc,Uint16BufferAttribute:()=>Fa,Uint32BufferAttribute:()=>Oa,Uint8BufferAttribute:()=>ku,Uint8ClampedBufferAttribute:()=>Gu,Uniform:()=>gf,UniformsGroup:()=>vf,UniformsLib:()=>Re,UniformsUtils:()=>Im,UnsignedByteType:()=>fn,UnsignedInt101111Type:()=>sd,UnsignedInt248Type:()=>$s,UnsignedInt5999Type:()=>id,UnsignedIntType:()=>Jn,UnsignedShort4444Type:()=>Uc,UnsignedShort5551Type:()=>Fc,UnsignedShortType:()=>Gr,VSMShadowMap:()=>Br,Vector2:()=>se,Vector3:()=>P,Vector4:()=>ft,VectorKeyframeTrack:()=>ro,VideoFrameTexture:()=>Yu,VideoTexture:()=>Fl,WebGL3DRenderTarget:()=>Ou,WebGLArrayRenderTarget:()=>Fu,WebGLCoordinateSystem:()=>Un,WebGLCubeRenderTarget:()=>To,WebGLRenderTarget:()=>rn,WebGLRenderer:()=>yh,WebGLUtils:()=>i_,WebGPUCoordinateSystem:()=>Os,WebXRController:()=>Rr,WireframeGeometry:()=>sc,WrapAroundEnding:()=>Ia,ZeroCurvatureEnding:()=>Ns,ZeroFactor:()=>jp,ZeroSlopeEnding:()=>Us,ZeroStencilOp:()=>Uv,createCanvasElement:()=>Am,error:()=>ke,getConsoleFunction:()=>ux,log:()=>Na,setConsoleFunction:()=>hx,warn:()=>we,warnOnce:()=>Ui});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Hp="187",gv={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vv={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wp=0,Gf=1,Xp=2,xv=3,_v=0,fo=1,qp=2,Br=3,vs=0,yn=1,In=2,Zs=0,zr=1,Vf=2,Hf=3,Wf=4,Yp=5,yv=6,Js=100,Zp=101,Jp=102,Kp=103,$p=104,jp=200,Qp=201,em=202,tm=203,Xf=204,qf=205,nm=206,im=207,sm=208,rm=209,am=210,om=211,lm=212,cm=213,hm=214,vl=0,xl=1,_l=2,br=3,yl=4,Ml=5,Sl=6,bl=7,po=0,um=1,fm=2,bi=0,Yf=1,Zf=2,Jf=3,Kf=4,$f=5,jf=6,Qf=7,Du="attached",dm="detached",Dc=300,Vi=301,Ks=302,mo=303,go=304,Fs=1e3,En=1001,Ra=1002,It=1003,ed=1004,Mv=1004,kr=1005,Sv=1005,At=1006,vo=1007,bv=1007,ii=1008,wv=1008,fn=1009,td=1010,nd=1011,Gr=1012,Nc=1013,Jn=1014,sn=1015,Bn=1016,Uc=1017,Fc=1018,$s=1020,id=35902,sd=35899,rd=1021,ad=1022,cn=1023,Fi=1026,Hi=1027,Vr=1028,xo=1029,xs=1030,Oc=1031,Av=1032,Bc=1033,_o=33776,yo=33777,Mo=33778,So=33779,zc=35840,kc=35841,Gc=35842,Vc=35843,Hc=36196,Wc=37492,Xc=37496,qc=37488,Yc=37489,bo=37490,Zc=37491,Jc=37808,Kc=37809,$c=37810,jc=37811,Qc=37812,eh=37813,th=37814,nh=37815,ih=37816,sh=37817,rh=37818,ah=37819,oh=37820,lh=37821,ch=36492,hh=36494,uh=36495,fh=36283,dh=36284,wo=36285,ph=36286,pm=2200,mm=2201,gm=2202,Ca=2300,wl=2301,fl=2302,Nu=2303,Ns=2400,Us=2401,Ia=2402,mh=2500,od=2501,Tv=0,Ev=1,Rv=2,vm=3200,Cv=3201,Iv=3202,Pv=3203,Wi=0,xm=1,si="",tn="srgb",Pa="srgb-linear",La="linear",_t="srgb",Lv="",Dv="rg",Nv="ga",Uv=0,dl=7680,Fv=7681,Ov=7682,Bv=7683,zv=34055,kv=34056,Gv=5386,Vv=512,Hv=513,Wv=514,Xv=515,qv=516,Yv=517,Zv=518,_m=519,ym=512,Mm=513,Sm=514,ld=515,bm=516,wm=517,cd=518,hd=519,gh=35044,Jv=35048,Kv=35040,$v=35045,jv=35049,Qv=35041,ex=35046,tx=35050,nx=35042,ix="100",ud="300 es",Un=2e3,Os=2001,sx={COMPUTE:"compute",RENDER:"render"},rx={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},ax={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},ox={TEXTURE_COMPARE:"depthTextureCompare"},lx={NONE:0,SHARED:1,FULL:2};function Wy(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Xy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Aa(i,e){return new Xy[i](e)}function cx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Am(){let i=Da("canvas");return i.style.display="block",i}var n0={},Bs=null;function hx(i){Bs=i}function ux(){return Bs}function Na(...i){let e="THREE."+i.shift();Bs?Bs("log",e,...i):console.log(e,...i)}function fx(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function we(...i){i=fx(i);let e="THREE."+i.shift();if(Bs)Bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=fx(i);let e="THREE."+i.shift();if(Bs)Bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ui(...i){let e=i.join(" ");e in n0||(n0[e]=!0,we(...i))}function dx(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var px={[vl]:vl,[_l]:Sl,[yl]:yl,[br]:Ml,[xl]:xl,[Sl]:_l,[bl]:bl,[Ml]:br},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],i0=1234567,Sr=Math.PI/180,wr=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Tm(i,e){return(i%e+e)%e}function qy(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Yy(i,e,t){return i!==e?(t-i)/(e-i):0}function pl(i,e,t){return(1-t)*i+t*e}function Zy(i,e,t,n){return pl(i,e,1-Math.exp(-t*n))}function Jy(i,e=1){return e-Math.abs(Tm(i,e*2)-e)}function Ky(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $y(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jy(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Qy(i,e){return i+Math.random()*(e-i)}function e1(i){return i*(.5-Math.random())}function t1(i){i!==void 0&&(i0=i);let e=i0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n1(i){return i*Sr}function i1(i){return i*wr}function s1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function r1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Em(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function a1(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:we("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mr(i,e){if(e.constructor===Float32Array)return i;let t=fd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _n(i,e){if(e.constructor===Float32Array)return i;let t=fd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var mx={DEG2RAD:Sr,RAD2DEG:wr,generateUUID:ri,clamp:qe,euclideanModulo:Tm,mapLinear:qy,inverseLerp:Yy,lerp:pl,damp:Zy,pingpong:Jy,smoothstep:Ky,smootherstep:$y,randInt:jy,randFloat:Qy,randFloatSpread:e1,seededRandom:t1,degToRad:n1,radToDeg:i1,isPowerOfTwo:s1,ceilPowerOfTwo:r1,floorPowerOfTwo:Em,setQuaternionFromProperEuler:a1,normalize:_n,denormalize:Mr},se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*v;m<0&&(u=-u,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);g=Math.sin(g*x)/S,o=Math.sin(o*x)/S,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+v*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(s0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(s0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zd.copy(this).projectOnVector(e),this.sub(Zd)}reflect(e){return this.sub(Zd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zd=new P,s0=new nn,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],x=s[1],S=s[4],y=s[7],T=s[2],A=s[5],_=s[8];return r[0]=a*v+o*x+l*T,r[3]=a*m+o*S+l*A,r[6]=a*g+o*y+l*_,r[1]=c*v+h*x+f*T,r[4]=c*m+h*S+f*A,r[7]=c*g+h*y+f*_,r[2]=u*v+d*x+p*T,r[5]=u*m+d*S+p*A,r[8]=u*g+d*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jd.makeScale(e,t)),this}rotate(e){return Ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jd.makeRotation(-e)),this}translate(e,t){return Ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jd=new Ke,r0=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),a0=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o1(){let i={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Ea(s.r),s.g=Ea(s.g),s.b=Ea(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pa]:{primaries:e,whitePoint:n,transfer:La,toXYZ:r0,fromXYZ:a0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:r0,fromXYZ:a0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var ot=o1();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ea(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ra,Al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ra===void 0&&(ra=Da("canvas")),ra.width=e.width,ra.height=e.height;let s=ra.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ra}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},l1=0,Yn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kd(s[a].image)):r.push(Kd(s[a]))}else r=Kd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}var Uu=class extends Yn{constructor(e=null){Ui('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},c1=0,$d=new P,Ht=class i extends Fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=En,s=En,r=At,a=ii,o=cn,l=fn,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=ri(),this.name="",this.source=new Yn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($d).x}get height(){return this.source.getSize($d).y}get depth(){return this.source.getSize($d).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){we(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){we(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fs:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fs:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Dc;Ht.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,T=(g+1)/2,A=(h+u)/4,_=(f+v)/4,M=(p+m)/4;return S>y&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=_/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=M/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yn(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ar=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Fu=class extends rn{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ar(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Tr=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ou=class extends rn{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Tr(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,v,m)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/aa.setFromMatrixColumn(e,0).length(),r=1/aa.setFromMatrixColumn(e,1).length(),a=1/aa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,v=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;t[0]=u+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;t[0]=u-v*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,v=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(h1,e,u1)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Rs.crossVectors(n,Xn),Rs.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Rs.crossVectors(n,Xn)),Rs.normalize(),Wh.crossVectors(Xn,Rs),s[0]=Rs.x,s[4]=Wh.x,s[8]=Xn.x,s[1]=Rs.y,s[5]=Wh.y,s[9]=Xn.y,s[2]=Rs.z,s[6]=Wh.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],S=n[7],y=n[11],T=n[15],A=s[0],_=s[4],M=s[8],R=s[12],E=s[1],I=s[5],N=s[9],B=s[13],L=s[2],G=s[6],X=s[10],z=s[14],ae=s[3],W=s[7],ee=s[11],ie=s[15];return r[0]=a*A+o*E+l*L+c*ae,r[4]=a*_+o*I+l*G+c*W,r[8]=a*M+o*N+l*X+c*ee,r[12]=a*R+o*B+l*z+c*ie,r[1]=h*A+f*E+u*L+d*ae,r[5]=h*_+f*I+u*G+d*W,r[9]=h*M+f*N+u*X+d*ee,r[13]=h*R+f*B+u*z+d*ie,r[2]=p*A+v*E+m*L+g*ae,r[6]=p*_+v*I+m*G+g*W,r[10]=p*M+v*N+m*X+g*ee,r[14]=p*R+v*B+m*z+g*ie,r[3]=x*A+S*E+y*L+T*ae,r[7]=x*_+S*I+y*G+T*W,r[11]=x*M+S*N+y*X+T*ee,r[15]=x*R+S*B+y*z+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],x=l*d-c*u,S=o*d-c*f,y=o*u-l*f,T=a*d-c*h,A=a*u-l*h,_=a*f-o*h;return t*(v*x-m*S+g*y)-n*(p*x-m*T+g*A)+s*(p*S-v*T+g*_)-r*(p*y-v*A+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],x=t*o-n*a,S=t*l-s*a,y=t*c-r*a,T=n*l-s*o,A=n*c-r*o,_=s*c-r*l,M=h*v-f*p,R=h*m-u*p,E=h*g-d*p,I=f*m-u*v,N=f*g-d*v,B=u*g-d*m,L=x*B-S*N+y*I+T*E-A*R+_*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return e[0]=(o*B-l*N+c*I)*G,e[1]=(s*N-n*B-r*I)*G,e[2]=(v*_-m*A+g*T)*G,e[3]=(u*A-f*_-d*T)*G,e[4]=(l*E-a*B-c*R)*G,e[5]=(t*B-s*E+r*R)*G,e[6]=(m*y-p*_-g*S)*G,e[7]=(h*_-u*y+d*S)*G,e[8]=(a*N-o*E+c*M)*G,e[9]=(n*E-t*N-r*M)*G,e[10]=(p*A-v*y+g*x)*G,e[11]=(f*y-h*A-d*x)*G,e[12]=(o*R-a*I-l*M)*G,e[13]=(t*I-n*R+s*M)*G,e[14]=(v*S-p*T-m*x)*G,e[15]=(h*T-f*S+u*x)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,v=a*h,m=a*f,g=o*f,x=l*c,S=l*h,y=l*f,T=n.x,A=n.y,_=n.z;return s[0]=(1-(v+g))*T,s[1]=(d+y)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(u+g))*A,s[6]=(m+x)*A,s[7]=0,s[8]=(p+S)*_,s[9]=(m-x)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=aa.set(s[0],s[1],s[2]).length(),o=aa.set(s[4],s[5],s[6]).length(),l=aa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,h=1/o,f=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Un)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Os)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Un)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Os)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},aa=new P,mi=new Je,h1=new P(0,0,0),u1=new P(1,1,1),Rs=new P,Wh=new P,Xn=new P,o0=new Je,l0=new nn,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return o0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(o0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return l0.setFromEuler(this),this.setFromQuaternion(l0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},f1=0,c0=new P,oa=new nn,is=new Je,Xh=new P,Qo=new P,d1=new P,p1=new nn,h0=new P(1,0,0),u0=new P(0,1,0),f0=new P(0,0,1),d0={type:"added"},m1={type:"removed"},la={type:"childadded",child:null},jd={type:"childremoved",child:null},gt=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new ti,n=new nn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ke}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.multiply(oa),this}rotateOnWorldAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.premultiply(oa),this}rotateX(e){return this.rotateOnAxis(h0,e)}rotateY(e){return this.rotateOnAxis(u0,e)}rotateZ(e){return this.rotateOnAxis(f0,e)}translateOnAxis(e,t){return c0.copy(e).applyQuaternion(this.quaternion),this.position.add(c0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(h0,e)}translateY(e){return this.translateOnAxis(u0,e)}translateZ(e){return this.translateOnAxis(f0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xh.copy(e):Xh.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Qo,Xh,this.up):is.lookAt(Xh,Qo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),oa.setFromRotationMatrix(is),this.quaternion.premultiply(oa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d0),la.child=e,this.dispatchEvent(la),la.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m1),jd.child=e,this.dispatchEvent(jd),jd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d0),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,e,d1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,p1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gt.DEFAULT_UP=new P(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},g1={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(g1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},qh={h:0,s:0,l:0};function Qd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Tm(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Qd(a,r,e+1/3),this.g=Qd(a,r,e),this.b=Qd(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&we("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:we("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);we("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=gx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):we("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return ot.workingToColorSpace(vn.copy(this),e),Math.round(qe(vn.r*255,0,255))*65536+Math.round(qe(vn.g*255,0,255))*256+Math.round(qe(vn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=tn){ot.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+t,Cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cs),e.getHSL(qh);let n=pl(Cs.h,qh.h,t),s=pl(Cs.s,qh.s,t),r=pl(Cs.l,qh.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ie;Ie.NAMES=gx;var Tl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},El=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zs=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new P,ss=new P,ep=new P,rs=new P,ca=new P,ha=new P,p0=new P,tp=new P,np=new P,ip=new P,sp=new ft,rp=new ft,ap=new ft,_i=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gi.subVectors(s,t),ss.subVectors(n,t),ep.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(ss),l=gi.dot(ep),c=ss.dot(ss),h=ss.dot(ep),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(a,rs.y),l.addScaledVector(o,rs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return sp.setScalar(0),rp.setScalar(0),ap.setScalar(0),sp.fromBufferAttribute(e,t),rp.fromBufferAttribute(e,n),ap.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sp,r.x),a.addScaledVector(rp,r.y),a.addScaledVector(ap,r.z),a}static isFrontFacing(e,t,n,s){return gi.subVectors(n,t),ss.subVectors(e,t),gi.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),gi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ca.subVectors(s,n),ha.subVectors(r,n),tp.subVectors(e,n);let l=ca.dot(tp),c=ha.dot(tp);if(l<=0&&c<=0)return t.copy(n);np.subVectors(e,s);let h=ca.dot(np),f=ha.dot(np);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ca,a);ip.subVectors(e,r);let d=ca.dot(ip),p=ha.dot(ip);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ha,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return p0.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(p0,o);let g=1/(m+v+u);return a=v*g,o=u*g,t.copy(n).addScaledVector(ca,a).addScaledVector(ha,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yh.copy(n.boundingBox)),Yh.applyMatrix4(e.matrixWorld),this.union(Yh)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(el),Zh.subVectors(this.max,el),ua.subVectors(e.a,el),fa.subVectors(e.b,el),da.subVectors(e.c,el),Is.subVectors(fa,ua),Ps.subVectors(da,fa),hr.subVectors(ua,da);let t=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-hr.z,hr.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,hr.z,0,-hr.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-hr.y,hr.x,0];return!op(t,ua,fa,da,Zh)||(t=[1,0,0,0,1,0,0,0,1],!op(t,ua,fa,da,Zh))?!1:(Jh.crossVectors(Is,Ps),t=[Jh.x,Jh.y,Jh.z],op(t,ua,fa,da,Zh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new P,new P,new P,new P,new P,new P,new P,new P],vi=new P,Yh=new Jt,ua=new P,fa=new P,da=new P,Is=new P,Ps=new P,hr=new P,el=new P,Zh=new P,Jh=new P,ur=new P;function op(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ur.fromArray(i,r);let o=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=e.dot(ur),c=t.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cs=v1();function v1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Nn(i){Math.abs(i)>65504&&we("DataUtils.toHalfFloat(): Value out of range."),i=qe(i,-65504,65504),cs.floatView[0]=i;let e=cs.uint32View[0],t=e>>23&511;return cs.baseTable[t]+((e&8388607)>>cs.shiftTable[t])}function hl(i){let e=i>>10;return cs.uint32View[0]=cs.mantissaTable[cs.offsetTable[e]+(i&1023)]+cs.exponentTable[e],cs.floatView[0]}var Bu=class{static toHalfFloat(e){return Nn(e)}static fromHalfFloat(e){return hl(e)}},qt=new P,Kh=new se,x1=0,yt=class extends Fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?fd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kh.fromBufferAttribute(this,t),Kh.applyMatrix3(e),this.setXY(t,Kh.x,Kh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mr(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_n(e,this.array)}},zu=class extends yt{constructor(e,t,n){super(new Int8Array(e),t,n)}},ku=class extends yt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Gu=class extends yt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Vu=class extends yt{constructor(e,t,n){super(new Int16Array(e),t,n)}},Fa=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Hu=class extends yt{constructor(e,t,n){super(new Int32Array(e),t,n)}},Oa=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Wu=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=hl(this.array[e*this.itemSize]);return this.normalized&&(t=Mr(t,this.array)),t}setX(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize]=Nn(t),this}getY(e){let t=hl(this.array[e*this.itemSize+1]);return this.normalized&&(t=Mr(t,this.array)),t}setY(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+1]=Nn(t),this}getZ(e){let t=hl(this.array[e*this.itemSize+2]);return this.normalized&&(t=Mr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+2]=Nn(t),this}getW(e){let t=hl(this.array[e*this.itemSize+3]);return this.normalized&&(t=Mr(t,this.array)),t}setW(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+3]=Nn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array)),this.array[e+0]=Nn(t),this.array[e+1]=Nn(n),this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),s=_n(s,this.array)),this.array[e+0]=Nn(t),this.array[e+1]=Nn(n),this.array[e+2]=Nn(s),this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[e+0]=Nn(t),this.array[e+1]=Nn(n),this.array[e+2]=Nn(s),this.array[e+3]=Nn(r),this}},Le=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},_1=new Jt,tl=new P,lp=new P,Yt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tl.subVectors(e,this.center);let t=tl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(tl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tl.copy(e.center).add(lp)),this.expandByPoint(tl.copy(e.center).sub(lp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},y1=0,jn=new Je,cp=new gt,pa=new P,qn=new Jt,nl=new Jt,en=new P,$e=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wy(e)?Oa:Fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return cp.lookAt(e),cp.updateMatrix(),this.applyMatrix4(cp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];nl.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(qn.min,nl.min),qn.expandByPoint(en),en.addVectors(qn.max,nl.max),qn.expandByPoint(en)):(qn.expandByPoint(nl.min),qn.expandByPoint(nl.max))}qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(pa.fromBufferAttribute(e,c),en.add(pa)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new P,l[R]=new P;let h=new P,f=new P,u=new P,d=new se,p=new se,v=new se,m=new P,g=new P;function x(R,E,I){c[R]=c[E]=c[I]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),v.fromBufferAttribute(r,I),f.sub(h),u.sub(h),p.sub(d),v.sub(d);let N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(N),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(N),o[R].add(m),o[E].add(m),o[I].add(m),l[R].add(g),l[E].add(g),l[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,E=S.length;R<E;++R){let I=S[R],N=I.start,B=I.count;for(let L=N,G=N+B;L<G;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new P,T=new P,A=new P,_=new P;function M(R){A.fromBufferAttribute(s,R),_.copy(A);let E=o[R];y.copy(E),y.sub(A.multiplyScalar(A.dot(E))).normalize(),T.crossVectors(_,E);let N=T.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,N)}for(let R=0,E=n.count;R<E;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,f=new P;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new yt(u,h,f)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=m0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=m0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function m0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new P,ks=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?fd(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mr(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_n(e,this.data.array)}},hp=new P,M1=new P,S1=new Ke,Qn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hp.subVectors(n,t).cross(M1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(hp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||S1.getNormalMatrix(e),s=this.coplanarPoint(hp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},b1=0,Zt=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=zr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xf,this.blendDst=qf,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_m,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){we(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){we(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ba=class extends Zt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ma,il=new P,ga=new P,va=new P,xa=new se,sl=new se,vx=new Je,$h=new P,rl=new P,jh=new P,g0=new se,up=new se,v0=new se,Rl=class extends gt{constructor(e=new Ba){if(super(),this.isSprite=!0,this.type="Sprite",ma===void 0){ma=new $e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cr(t,5);ma.setIndex([0,1,2,0,2,3]),ma.setAttribute("position",new ks(n,3,0,!1)),ma.setAttribute("uv",new ks(n,2,3,!1))}this.geometry=ma,this.material=e,this.center=new se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ga.setFromMatrixScale(this.matrixWorld),vx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),va.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ga.multiplyScalar(-va.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Qh($h.set(-.5,-.5,0),va,a,ga,s,r),Qh(rl.set(.5,-.5,0),va,a,ga,s,r),Qh(jh.set(.5,.5,0),va,a,ga,s,r),g0.set(0,0),up.set(1,0),v0.set(1,1);let o=e.ray.intersectTriangle($h,rl,jh,!1,il);if(o===null&&(Qh(rl.set(-.5,.5,0),va,a,ga,s,r),up.set(0,1),o=e.ray.intersectTriangle($h,jh,rl,!1,il),o===null))return;let l=e.ray.origin.distanceTo(il);l<e.near||l>e.far||t.push({distance:l,point:il.clone(),uv:_i.getInterpolation(il,$h,rl,jh,g0,up,v0,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Qh(i,e,t,n,s,r){xa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(sl.x=r*xa.x-s*xa.y,sl.y=s*xa.x+r*xa.y):sl.copy(xa),i.copy(e),i.x+=sl.x,i.y+=sl.y,i.applyMatrix4(vx)}var eu=new P,x0=new P,Cl=class extends gt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){eu.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(eu);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){eu.setFromMatrixPosition(e.matrixWorld),x0.setFromMatrixPosition(this.matrixWorld);let n=eu.distanceTo(x0)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},os=new P,fp=new P,tu=new P,nu=new P,us=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fp.copy(e).add(t).multiplyScalar(.5),tu.copy(t).sub(e).normalize(),nu.copy(this.origin).sub(fp);let r=e.distanceTo(t)*.5,a=-this.direction.dot(tu),o=nu.dot(this.direction),l=-nu.dot(tu),c=nu.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fp).addScaledVector(tu,u),d}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=n.x-a.x,x=n.y-a.y,S=n.z-a.z,y=Math.abs(l),T=Math.abs(c),A=Math.abs(h),_,M,R,E,I,N,B,L,G,X,z,ae;if(y>=T&&y>=A?(R=l,N=f,G=p,ae=g,l>=0?(_=c,M=h,E=u,I=d,B=v,L=m,X=x,z=S):(_=h,M=c,E=d,I=u,B=m,L=v,X=S,z=x)):T>=A?(R=c,N=u,G=v,ae=x,c>=0?(_=h,M=l,E=d,I=f,B=m,L=p,X=S,z=g):(_=l,M=h,E=f,I=d,B=p,L=m,X=g,z=S)):(R=h,N=d,G=m,ae=S,h>=0?(_=l,M=c,E=f,I=u,B=p,L=v,X=g,z=x):(_=c,M=l,E=u,I=f,B=v,L=p,X=x,z=g)),R===0)return null;let W=_/R,ee=M/R,ie=1/R,Y=E-W*N,re=I-ee*N,O=B-W*G,J=L-ee*G,te=X-W*ae,oe=z-ee*ae,le=te*J-oe*O,Te=Y*oe-re*te,je=O*re-J*Y;if(s){if(le<0||Te<0||je<0)return null}else if((le<0||Te<0||je<0)&&(le>0||Te>0||je>0))return null;let Ne=le+Te+je;if(Ne===0)return null;let We=ie*(le*N+Te*G+je*ae);return(Ne>0?We<0:We>0)?null:this.at(We/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oi=class extends Zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_0=new Je,fr=new us,iu=new Yt,y0=new P,su=new P,ru=new P,au=new P,dp=new P,ou=new P,M0=new P,lu=new P,Rt=class extends gt{constructor(e=new $e,t=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ou.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(dp.fromBufferAttribute(f,e),a?ou.addScaledVector(dp,h):ou.addScaledVector(dp.sub(t),h))}t.add(ou)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),iu.copy(n.boundingSphere),iu.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(iu.containsPoint(fr.origin)===!1&&(fr.intersectSphere(iu,y0)===null||fr.origin.distanceToSquared(y0)>(e.far-e.near)**2))&&(_0.copy(r).invert(),fr.copy(e.ray).applyMatrix4(_0),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,T=S;y<T;y+=3){let A=o.getX(y),_=o.getX(y+1),M=o.getX(y+2);s=cu(this,g,e,n,c,h,f,A,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let x=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=cu(this,a,e,n,c,h,f,x,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,T=S;y<T;y+=3){let A=y,_=y+1,M=y+2;s=cu(this,g,e,n,c,h,f,A,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let x=m,S=m+1,y=m+2;s=cu(this,a,e,n,c,h,f,x,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function w1(i,e,t,n,s,r,a,o){let l;if(e.side===yn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===vs,o),l===null)return null;lu.copy(o),lu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(lu);return c<t.near||c>t.far?null:{distance:c,point:lu.clone(),object:i}}function cu(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,su),i.getVertexPosition(l,ru),i.getVertexPosition(c,au);let h=w1(i,e,t,n,su,ru,au,M0);if(h){let f=new P;_i.getBarycoord(M0,su,ru,au,f),s&&(h.uv=_i.getInterpolatedAttribute(s,o,l,c,f,new se)),r&&(h.uv1=_i.getInterpolatedAttribute(r,o,l,c,f,new se)),a&&(h.normal=_i.getInterpolatedAttribute(a,o,l,c,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};_i.getNormal(su,ru,au,u.normal),h.face=u,h.barycoord=f}return h}var al=new ft,S0=new ft,b0=new ft,A1=new ft,w0=new Je,hu=new P,pp=new Yt,A0=new Je,mp=new us,Il=class extends Rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Du,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,hu),this.boundingBox.expandByPoint(hu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,hu),this.boundingSphere.expandByPoint(hu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pp.copy(this.boundingSphere),pp.applyMatrix4(s),e.ray.intersectsSphere(pp)!==!1&&(A0.copy(s).invert(),mp.copy(e.ray).applyMatrix4(A0),!(this.boundingBox!==null&&mp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mp)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dm?this.bindMatrixInverse.copy(this.bindMatrix).invert():we("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;S0.fromBufferAttribute(s.attributes.skinIndex,e),b0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(al.copy(t),t.set(0,0,0,0)):(al.set(t.x,t.y,t.z,1),t.set(0,0,0)),al.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=b0.getComponent(r);if(a!==0){let o=S0.getComponent(r);w0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(A1.copy(al).applyMatrix4(w0),a)}}return t.isVector4&&(t.w=al.w),t.applyMatrix4(this.bindMatrixInverse)}},za=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ln=class extends Ht{constructor(e=null,t=1,n=1,s,r,a,o,l,c=It,h=It,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},T0=new Je,T1=new Je,Pl=class i{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){we("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:T1;T0.multiplyMatrices(o,t[r]),T0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ln(t,e,e,cn,sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(we("Skeleton: No bone found with UUID:",r),a=new za),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},fs=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_a=new Je,E0=new Je,uu=[],R0=new Jt,E1=new Je,ol=new Rt,ll=new Yt,Ll=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,E1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_a),R0.copy(e.boundingBox).applyMatrix4(_a),this.boundingBox.union(R0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_a),ll.copy(e.boundingSphere).applyMatrix4(_a),this.boundingSphere.union(ll)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ol.geometry=this.geometry,ol.material=this.material,ol.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(n),e.ray.intersectsSphere(ll)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_a),E0.multiplyMatrices(n,_a),ol.matrixWorld=E0,ol.raycast(e,uu);for(let a=0,o=uu.length;a<o;a++){let l=uu[a];l.instanceId=r,l.object=this,t.push(l)}uu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ln(new Float32Array(s*this.count),s,this.count,Vr,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dr=new Yt,R1=new se(.5,.5),fu=new P,Bi=class{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],S=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,g-p,T-x).normalize(),s[1].setComponents(c+a,d+h,g+p,T+x).normalize(),s[2].setComponents(c+o,d+f,g+v,T+S).normalize(),s[3].setComponents(c-o,d-f,g-v,T-S).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,g-m,T-y).normalize();else if(s[4].setComponents(c-l,d-u,g-m,T-y).normalize(),t===Un)s[5].setComponents(c+l,d+u,g+m,T+y).normalize();else if(t===Os)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=R1.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fu.x=s.normal.x>0?e.max.x:e.min.x,fu.y=s.normal.y>0?e.max.y:e.min.y,fu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},C0=new Je,ka=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];C0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(C0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};function gp(i,e){return i-e}function C1(i,e){return i.z-e.z}function I1(i,e){return e.z-i.z}var Pp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},Dn=new Je,P1=new Ie(1,1,1),L1=new Bi,D1=new ka,du=new Jt,pr=new Yt,vp=new P,I0=new P,P0=new P,N1=new P,xp=new Pp,xn=new Rt,pu=[];function U1(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,i.getComponent(r,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Di(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var Dl=class extends Rt{constructor(e,t,n=t*2,s){super(new $e,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new ln(t,e,e,cn,sn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new ln(t,e,e,xo,Jn);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new ln(t,e,e,cn,sn);n.colorSpace=ot.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),f=new yt(h,l,c);t.setAttribute(r,f)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new yt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Dn),this.getBoundingBoxAt(r,du).applyMatrix4(Dn),e.union(du)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Dn),this.getBoundingSphereAt(r,pr).applyMatrix4(Dn),e.union(pr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(gp),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Dn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(P1.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(gp),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let f=t.getAttribute(h),u=n.getAttribute(h);U1(f,u,l);let d=f.itemSize;for(let p=f.count,v=c;p<v;p++){let m=l+p;for(let g=0;g<d;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(l*d,c*d)}if(s){let h=o.indexStart,f=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,d=f;u<d;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,d=r.index,p=d.array,v=e-f;for(let m=h;m<h+u;m++)p[m]=p[m]+v;d.array.copyWithin(t,h,h+u),d.addUpdateRange(t,u),d.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:f}=c,u=r.attributes;for(let d in u){let p=u[d],{array:v,itemSize:m}=p;v.copyWithin(e*m,h*m,(h+f)*m),p.addUpdateRange(e*m,f*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new Jt,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(vp.fromBufferAttribute(o,h))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new Yt;this.getBoundingBoxAt(e,du),du.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let f=c;a&&(f=a.getX(f)),vp.fromBufferAttribute(o,f),l=Math.max(l,r.center.distanceToSquared(vp))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(gp);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);Di(this._multiDrawCounts,s),Di(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);Di(this._mergedDrawCounts,a),Di(this._mergedDrawStarts,o),Di(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._initIndirectTexture(),Di(c.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),Di(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),Di(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new $e,this._initializeGeometry(r));let a=this.geometry;r.index&&Di(r.index.array,a.index.array);for(let o in r.attributes)Di(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;xn.material=this.material,xn.geometry.index=a.index,xn.geometry.attributes=a.attributes,xn.geometry.boundingBox===null&&(xn.geometry.boundingBox=new Jt),xn.geometry.boundingSphere===null&&(xn.geometry.boundingSphere=new Yt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];xn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,xn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,xn.geometry.boundingBox),this.getBoundingSphereAt(c,xn.geometry.boundingSphere),xn.raycast(e,pu);for(let f=0,u=pu.length;f<u;f++){let d=pu[f];d.object=this,d.batchId=o,t.push(d)}pu.length=0}xn.material=null,xn.geometry.index=null,xn.geometry.attributes={},xn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,n,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=t.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,o=1;n.wireframe&&(o=2,a=t.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,f=this._mergedDrawStarts,u=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,p=this._geometryInfo,v=this.perObjectFrustumCulled,m=this._indirectTexture,g=m.image.data,x=e.isArrayCamera?D1:L1;v&&(e.isArrayCamera?x.setFromArrayCamera(e):(Dn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),x.setFromProjectionMatrix(Dn,e.coordinateSystem,e.reversedDepth)));let S=0,y=0;if(this.sortObjects){Dn.copy(this.matrixWorld).invert(),I0.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Dn),P0.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Dn);for(let _=0,M=l.length;_<M;_++)if(l[_].visible&&l[_].active){let R=l[_].geometryIndex;this.getMatrixAt(_,Dn),this.getBoundingSphereAt(R,pr).applyMatrix4(Dn);let E=!1;if(v&&(E=!x.intersectsSphere(pr)),!E){let I=p[R],N=N1.subVectors(pr.center,I0).dot(P0);xp.push(I.start,I.count,N,_)}}let T=xp.list,A=this.customSort;A===null?T.sort(n.transparent?I1:C1):A.call(this,T,e);for(let _=0,M=T.length;_<M;_++){let R=T[_],E=R.start*a*o,I=R.count*o;s==="merged"?y>0&&f[y-1]===E&&u[y-1]===I?d[y-1]++:(f[y]=E,u[y]=I,d[y]=1,y++):(c[S]=E,h[S]=I),g[S]=R.index,S++}xp.reset()}else for(let T=0,A=l.length;T<A;T++)if(l[T].visible&&l[T].active){let _=l[T].geometryIndex,M=!1;if(v&&(this.getMatrixAt(T,Dn),this.getBoundingSphereAt(_,pr).applyMatrix4(Dn),M=!x.intersectsSphere(pr)),!M){let R=p[_],E=R.start*a*o,I=R.count*o;s==="merged"?y>0&&f[y-1]===E&&u[y-1]===I?d[y-1]++:(f[y]=E,u[y]=I,d[y]=1,y++):(c[S]=E,h[S]=I),g[S]=T,S++}}m.needsUpdate=!0,this._multiDrawCount=S,this._mergedDrawCount=y,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,n,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(e,t,n,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},an=class extends Zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xu=new P,qu=new P,L0=new Je,cl=new us,mu=new Yt,_p=new P,D0=new P,Mi=class extends gt{constructor(e=new $e,t=new an){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xu.fromBufferAttribute(t,s-1),qu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xu.distanceTo(qu);e.setAttribute("lineDistance",new Le(n,1))}else we("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mu.copy(n.boundingSphere),mu.applyMatrix4(s),mu.radius+=r,e.ray.intersectsSphere(mu)===!1)return;L0.copy(s).invert(),cl.copy(e.ray).applyMatrix4(L0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=h.getX(v),x=h.getX(v+1),S=gu(this,e,cl,l,g,x,v);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),g=gu(this,e,cl,l,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=gu(this,e,cl,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=gu(this,e,cl,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gu(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Xu.fromBufferAttribute(o,s),qu.fromBufferAttribute(o,r),t.distanceSqToSegment(Xu,qu,_p,D0)>n)return;_p.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_p);if(!(c<e.near||c>e.far))return{distance:c,point:D0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var N0=new P,U0=new P,Zn=class extends Mi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)N0.fromBufferAttribute(t,s),U0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+N0.distanceTo(U0);e.setAttribute("lineDistance",new Le(n,1))}else we("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Nl=class extends Mi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ga=class extends Zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},F0=new Je,Lp=new us,vu=new Yt,xu=new P,Ul=class extends gt{constructor(e=new $e,t=new Ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vu.copy(n.boundingSphere),vu.applyMatrix4(s),vu.radius+=r,e.ray.intersectsSphere(vu)===!1)return;F0.copy(s).invert(),Lp.copy(e.ray).applyMatrix4(F0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,v=d;p<v;p++){let m=c.getX(p);xu.fromBufferAttribute(f,m),O0(xu,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,v=d;p<v;p++)xu.fromBufferAttribute(f,p),O0(xu,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function O0(i,e,t,n,s,r,a){let o=Lp.distanceSqToPoint(i);if(o<t){let l=new P;Lp.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Fl=class extends Ht{constructor(e,t,n,s,r=At,a=At,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Yu=class extends Fl{constructor(e,t,n,s,r,a,o,l){super({},e,t,n,s,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Zu=class extends Ht{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=It,this.minFilter=It,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Yn(Object.assign({},e.image)),this}},Ir=class extends Ht{constructor(e=[],t,n,s,r,a,o,l,c,h,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Ju=class extends Ir{constructor(e,t,n,s,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=En,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ku=class extends Ir{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Vi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Gs=class extends Ht{constructor(e=[],t=Vi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$u=class extends Ht{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ju=class extends Ht{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},zi=class extends Ht{constructor(e,t,n=Jn,s,r,a,o=It,l=It,c,h=Fi,f=1){if(h!==Fi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Va=class extends zi{constructor(e,t=Jn,n=Vi,s,r,a=It,o=It,l,c=Fi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ha=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vs=class i extends $e{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(f,2));function p(v,m,g,x,S,y,T,A,_,M,R){let E=y/_,I=T/M,N=y/2,B=T/2,L=A/2,G=_+1,X=M+1,z=0,ae=0,W=new P;for(let ee=0;ee<X;ee++){let ie=ee*I-B;for(let Y=0;Y<G;Y++){let re=Y*E-N;W[v]=re*x,W[m]=ie*S,W[g]=L,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=A>0?1:-1,h.push(W.x,W.y,W.z),f.push(Y/_),f.push(1-ee/M),z+=1}}for(let ee=0;ee<M;ee++)for(let ie=0;ie<_;ie++){let Y=u+ie+G*ee,re=u+ie+G*(ee+1),O=u+(ie+1)+G*(ee+1),J=u+(ie+1)+G*ee;l.push(Y,re,J),l.push(re,O,J),ae+=6}o.addGroup(d,ae,R),d+=ae,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ol=class i extends $e{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=n*2+r,v=s+1,m=new P,g=new P;for(let x=0;x<=p;x++){let S=0,y=0,T=0,A=0;if(x<=n){let R=x/n,E=R*Math.PI/2;y=-h-e*Math.cos(E),T=e*Math.sin(E),A=-e*Math.cos(E),S=R*f}else if(x<=n+r){let R=(x-n)/r;y=-h+R*t,T=e,A=0,S=f+R*u}else{let R=(x-n-r)/n,E=R*Math.PI/2;y=h+e*Math.sin(E),T=e*Math.cos(E),A=e*Math.sin(E),S=f+u+R*f}let _=Math.max(0,Math.min(1,S/d)),M=0;x===0?M=.5/s:x===p&&(M=-.5/s);for(let R=0;R<=s;R++){let E=R/s,I=E*Math.PI*2,N=Math.sin(I),B=Math.cos(I);g.x=-T*B,g.y=y,g.z=T*N,o.push(g.x,g.y,g.z),m.set(-T*B,A,T*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+M,_)}if(x>0){let R=(x-1)*v;for(let E=0;E<s;E++){let I=R+E,N=R+E+1,B=x*v+E,L=x*v+E+1;a.push(I,N,B),a.push(N,L,B)}}}this.setIndex(a),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Bl=class i extends $e{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wa=class i extends $e{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],m=n/2,g=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(d,2));function x(){let y=new P,T=new P,A=0,_=(t-e)/n;for(let M=0;M<=r;M++){let R=[],E=M/r,I=E*(t-e)+e;for(let N=0;N<=s;N++){let B=N/s,L=B*l+o,G=Math.sin(L),X=Math.cos(L);T.x=I*G,T.y=-E*n+m,T.z=I*X,f.push(T.x,T.y,T.z),y.set(G,_,X).normalize(),u.push(y.x,y.y,y.z),d.push(B,1-E),R.push(p++)}v.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let E=v[R][M],I=v[R+1][M],N=v[R+1][M+1],B=v[R][M+1];(e>0||R!==0)&&(h.push(E,I,B),A+=3),(t>0||R!==r-1)&&(h.push(I,N,B),A+=3)}c.addGroup(g,A,0),g+=A}function S(y){let T=p,A=new se,_=new P,M=0,R=y===!0?e:t,E=y===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*E,0),u.push(0,E,0),d.push(.5,.5),p++;let I=p;for(let N=0;N<=s;N++){let L=N/s*l+o,G=Math.cos(L),X=Math.sin(L);_.x=R*X,_.y=m*E,_.z=R*G,f.push(_.x,_.y,_.z),u.push(0,E,0),A.x=G*.5+.5,A.y=X*.5*E+.5,d.push(A.x,A.y),p++}for(let N=0;N<s;N++){let B=T+N,L=I+N;y===!0?h.push(L,L+1,B):h.push(L+1,L,B),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xa=class i extends Wa{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ds=class i extends $e{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(r.slice(),3)),this.setAttribute("uv",new Le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new P,y=new P,T=new P;for(let A=0;A<t.length;A+=3)d(t[A+0],S),d(t[A+1],y),d(t[A+2],T),l(S,y,T,x)}function l(x,S,y,T){let A=T+1,_=[];for(let M=0;M<=A;M++){_[M]=[];let R=x.clone().lerp(y,M/A),E=S.clone().lerp(y,M/A),I=A-M;for(let N=0;N<=I;N++)N===0&&M===A?_[M][N]=R:_[M][N]=R.clone().lerp(E,N/I)}for(let M=0;M<A;M++)for(let R=0;R<2*(A-M)-1;R++){let E=Math.floor(R/2);R%2===0?(u(_[M][E+1]),u(_[M+1][E]),u(_[M][E])):(u(_[M][E+1]),u(_[M+1][E+1]),u(_[M+1][E]))}}function c(x){let S=new P;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let x=new P;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=m(x)/2/Math.PI+.5,T=g(x)/Math.PI+.5;a.push(y,1-T)}p(),f()}function f(){for(let x=0;x<a.length;x+=6){let S=a[x+0],y=a[x+2],T=a[x+4],A=Math.max(S,y,T),_=Math.min(S,y,T);A>.9&&_<.1&&(S<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,S){let y=x*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function p(){let x=new P,S=new P,y=new P,T=new P,A=new se,_=new se,M=new se;for(let R=0,E=0;R<r.length;R+=9,E+=6){x.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),A.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),T.copy(x).add(S).add(y).divideScalar(3);let I=m(T);v(A,E+0,x,I),v(_,E+2,S,I),v(M,E+4,y,I)}}function v(x,S,y,T){T<0&&x.x===1&&(a[S]=x.x-1),y.x===0&&y.z===0&&(a[S]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},zl=class i extends ds{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},_u=new P,yu=new P,yp=new P,Mu=new _i,kl=class extends $e{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Sr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=Mu;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Mu.getNormal(yp),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let x=0;x<3;x++){let S=(x+1)%3,y=f[x],T=f[S],A=Mu[h[x]],_=Mu[h[S]],M=`${y}_${T}`,R=`${T}_${y}`,E=u.get(R);E?(yp.dot(E.normal)<=r&&(d.push(A.x,A.y,A.z),d.push(_.x,_.y,_.z)),u.set(R,null)):u.has(M)||u.set(M,{index0:c[x],index1:c[S],normal:yp.clone()})}}for(let p of u.values())if(p){let{index0:v,index1:m}=p;_u.fromBufferAttribute(o,v),yu.fromBufferAttribute(o,m),d.push(_u.x,_u.y,_u.z),d.push(yu.x,yu.y,yu.z)}this.setAttribute("position",new Le(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){we("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new se:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Je;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Pr=class extends On{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gl=class extends Pr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rm(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var B0=new P,z0=new P,Mp=new Rm,Sp=new Rm,bp=new Rm,Vl=class extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(z0.subVectors(s[0],s[1]).add(s[0]),c=z0);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(B0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=B0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Mp.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,m),Sp.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,m),bp.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Mp.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Sp.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),bp.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Mp.calc(l),Sp.calc(l),bp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function k0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function F1(i,e){let t=1-i;return t*t*e}function O1(i,e){return 2*(1-i)*i*e}function B1(i,e){return i*i*e}function ml(i,e,t,n){return F1(i,e)+O1(i,t)+B1(i,n)}function z1(i,e){let t=1-i;return t*t*t*e}function k1(i,e){let t=1-i;return 3*t*t*i*e}function G1(i,e){return 3*(1-i)*i*i*e}function V1(i,e){return i*i*i*e}function gl(i,e,t,n,s){return z1(i,e)+k1(i,t)+G1(i,n)+V1(i,s)}var qa=class extends On{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gl(e,s.x,r.x,a.x,o.x),gl(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends On{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gl(e,s.x,r.x,a.x,o.x),gl(e,s.y,r.y,a.y,o.y),gl(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends On{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends On{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends On{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ml(e,s.x,r.x,a.x),ml(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends On{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ml(e,s.x,r.x,a.x),ml(e,s.y,r.y,a.y),ml(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(k0(o,l.x,c.x,h.x,f.x),k0(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Qu=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:Vl,CubicBezierCurve:qa,CubicBezierCurve3:Hl,EllipseCurve:Pr,LineCurve:Ya,LineCurve3:Wl,QuadraticBezierCurve:Za,QuadraticBezierCurve3:Ja,SplineCurve:Ka}),Xl=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Qu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hs=class extends Xl{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ya(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Za(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new qa(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ka(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Pr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ws=class extends Hs{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Hs().fromJSON(s))}return this}};function H1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=xx(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Z1(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ql(r,a,t,o,l,c,0),a}function xx(i,e,t,n,s){let r;if(s===rM(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=G0(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=G0(a/n|0,i[a],i[a+1],r);return r&&$a(r,r.next)&&(Zl(r),r=r.next),r}function Lr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($a(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Zl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ql(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Q1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?X1(i,n,s,r):W1(i)){e.push(l.i,i.i,c.i),Zl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=q1(Lr(i),e),ql(i,e,t,n,s,r,2)):a===2&&Y1(i,e,t,n,s,r):ql(Lr(i),e,t,n,s,r,1);break}}}function W1(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&ul(s,o,r,l,a,c,p.x,p.y)&&Ut(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function X1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ut(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),v=Math.max(o,l,c),m=Math.max(h,f,u),g=Dp(d,p,e,t,n),x=Dp(v,m,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=g&&y&&y.z<=x;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&ul(o,h,l,f,c,u,S.x,S.y)&&Ut(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ul(o,h,l,f,c,u,y.x,y.y)&&Ut(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&ul(o,h,l,f,c,u,S.x,S.y)&&Ut(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ul(o,h,l,f,c,u,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function q1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!$a(n,s)&&yx(n,t,t.next,s)&&Yl(n,s)&&Yl(s,n)&&(e.push(n.i,t.i,s.i),Zl(t),Zl(t.next),t=i=s),t=t.next}while(t!==i);return Lr(t)}function Y1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nM(a,o)){let l=Mx(a,o);a=Lr(a,a.next),l=Lr(l,l.next),ql(a,e,t,n,s,r,0),ql(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Z1(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=xx(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(tM(c))}s.sort(J1);for(let r=0;r<s.length;r++)t=K1(s[r],t);return t}function J1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function K1(i,e){let t=$1(i,e);if(!t)return e;let n=Mx(t,i);return Lr(n,n.next),Lr(t,t.next)}function $1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if($a(i,t))return t;do{if($a(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&_x(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Yl(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&j1(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function j1(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function Q1(i,e,t,n){let s=i;do s.z===0&&(s.z=Dp(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,eM(s)}function eM(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Dp(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _x(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ul(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&_x(i,e,t,n,s,r,a,o)}function nM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!iM(i,e)&&(Yl(i,e)&&Yl(e,i)&&sM(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||$a(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $a(i,e){return i.x===e.x&&i.y===e.y}function yx(i,e,t,n){let s=bu(Ut(i,e,t)),r=bu(Ut(i,e,n)),a=bu(Ut(t,n,i)),o=bu(Ut(t,n,e));return!!(s!==r&&a!==o||s===0&&Su(i,t,e)||r===0&&Su(i,n,e)||a===0&&Su(t,i,n)||o===0&&Su(t,e,n))}function Su(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function bu(i){return i>0?1:i<0?-1:0}function iM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&yx(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yl(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function sM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mx(i,e){let t=Np(i.i,i.x,i.y),n=Np(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function G0(i,e,t,n){let s=Np(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Np(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rM(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Up=class{static triangulate(e,t,n=2){return H1(e,t,n)}},ei=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];V0(e),H0(n,e);let a=e.length;t.forEach(V0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,H0(n,t[l]);let o=Up.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function V0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function H0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jl=class i extends $e{constructor(e=new Ws([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:aM,S,y=!1,T,A,_,M;if(g){S=g.getSpacedPoints(h),y=!0,u=!1;let j=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,j),A=new P,_=new P,M=new P}u||(m=0,d=0,p=0,v=0);let R=o.extractPoints(c),E=R.shape,I=R.holes;if(!ei.isClockWise(E)){E=E.reverse();for(let j=0,he=I.length;j<he;j++){let de=I[j];ei.isClockWise(de)&&(I[j]=de.reverse())}}function B(j){let de=10000000000000001e-36,Ee=j[0];for(let ye=1;ye<=j.length;ye++){let Qe=ye%j.length,De=j[Qe],rt=De.x-Ee.x,at=De.y-Ee.y,ut=rt*rt+at*at,F=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(Ee.x),Math.abs(Ee.y)),kt=de*F*F;if(ut<=kt){j.splice(Qe,1),ye--;continue}Ee=De}}B(E),I.forEach(B);let L=I.length,G=E;for(let j=0;j<L;j++){let he=I[j];E=E.concat(he)}function X(j,he,de){return he||ke("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(he,de)}let z=E.length;function ae(j,he,de){let Ee,ye,Qe,De=j.x-he.x,rt=j.y-he.y,at=de.x-j.x,ut=de.y-j.y,F=De*De+rt*rt,kt=De*ut-rt*at;if(Math.abs(kt)>Number.EPSILON){let tt=Math.sqrt(F),pt=Math.sqrt(at*at+ut*ut),me=he.x-rt/tt,St=he.y+De/tt,Ve=de.x-ut/pt,Xe=de.y+at/pt,C=((Ve-me)*ut-(Xe-St)*at)/(De*ut-rt*at);Ee=me+De*C-j.x,ye=St+rt*C-j.y;let b=Ee*Ee+ye*ye;if(b<=2)return new se(Ee,ye);Qe=Math.sqrt(b/2)}else{let tt=!1;De>Number.EPSILON?at>Number.EPSILON&&(tt=!0):De<-Number.EPSILON?at<-Number.EPSILON&&(tt=!0):Math.sign(rt)===Math.sign(ut)&&(tt=!0),tt?(Ee=-rt,ye=De,Qe=Math.sqrt(F)):(Ee=De,ye=rt,Qe=Math.sqrt(F/2))}return new se(Ee/Qe,ye/Qe)}let W=[];for(let j=0,he=G.length,de=he-1,Ee=j+1;j<he;j++,de++,Ee++)de===he&&(de=0),Ee===he&&(Ee=0),W[j]=ae(G[j],G[de],G[Ee]);let ee=[],ie,Y=W.concat();for(let j=0,he=L;j<he;j++){let de=I[j];ie=[];for(let Ee=0,ye=de.length,Qe=ye-1,De=Ee+1;Ee<ye;Ee++,Qe++,De++)Qe===ye&&(Qe=0),De===ye&&(De=0),ie[Ee]=ae(de[Ee],de[Qe],de[De]);ee.push(ie),Y=Y.concat(ie)}let re;if(m===0)re=ei.triangulateShape(G,I);else{let j=[],he=[];for(let de=0;de<m;de++){let Ee=de/m,ye=d*Math.cos(Ee*Math.PI/2),Qe=p*Math.sin(Ee*Math.PI/2)+v;for(let De=0,rt=G.length;De<rt;De++){let at=X(G[De],W[De],Qe);Te(at.x,at.y,-ye),Ee===0&&j.push(at)}for(let De=0,rt=L;De<rt;De++){let at=I[De];ie=ee[De];let ut=[];for(let F=0,kt=at.length;F<kt;F++){let tt=X(at[F],ie[F],Qe);Te(tt.x,tt.y,-ye),Ee===0&&ut.push(tt)}Ee===0&&he.push(ut)}}re=ei.triangulateShape(j,he)}let O=re.length,J=p+v;for(let j=0;j<z;j++){let he=u?X(E[j],Y[j],J):E[j];y?(_.copy(T.normals[0]).multiplyScalar(he.x),A.copy(T.binormals[0]).multiplyScalar(he.y),M.copy(S[0]).add(_).add(A),Te(M.x,M.y,M.z)):Te(he.x,he.y,0)}for(let j=1;j<=h;j++)for(let he=0;he<z;he++){let de=u?X(E[he],Y[he],J):E[he];y?(_.copy(T.normals[j]).multiplyScalar(de.x),A.copy(T.binormals[j]).multiplyScalar(de.y),M.copy(S[j]).add(_).add(A),Te(M.x,M.y,M.z)):Te(de.x,de.y,f/h*j)}for(let j=m-1;j>=0;j--){let he=j/m,de=d*Math.cos(he*Math.PI/2),Ee=p*Math.sin(he*Math.PI/2)+v;for(let ye=0,Qe=G.length;ye<Qe;ye++){let De=X(G[ye],W[ye],Ee);Te(De.x,De.y,f+de)}for(let ye=0,Qe=I.length;ye<Qe;ye++){let De=I[ye];ie=ee[ye];for(let rt=0,at=De.length;rt<at;rt++){let ut=X(De[rt],ie[rt],Ee);y?Te(ut.x,ut.y+S[h-1].y,S[h-1].x+de):Te(ut.x,ut.y,f+de)}}}te(),oe();function te(){let j=s.length/3;if(u){let he=0,de=z*he;for(let Ee=0;Ee<O;Ee++){let ye=re[Ee];je(ye[2]+de,ye[1]+de,ye[0]+de)}he=h+m*2,de=z*he;for(let Ee=0;Ee<O;Ee++){let ye=re[Ee];je(ye[0]+de,ye[1]+de,ye[2]+de)}}else{for(let he=0;he<O;he++){let de=re[he];je(de[2],de[1],de[0])}for(let he=0;he<O;he++){let de=re[he];je(de[0]+z*h,de[1]+z*h,de[2]+z*h)}}n.addGroup(j,s.length/3-j,0)}function oe(){let j=s.length/3,he=0;le(G,he),he+=G.length;for(let de=0,Ee=I.length;de<Ee;de++){let ye=I[de];le(ye,he),he+=ye.length}n.addGroup(j,s.length/3-j,1)}function le(j,he){let de=j.length;for(;--de>=0;){let Ee=de,ye=de-1;ye<0&&(ye=j.length-1);for(let Qe=0,De=h+m*2;Qe<De;Qe++){let rt=z*Qe,at=z*(Qe+1),ut=he+Ee+rt,F=he+ye+rt,kt=he+ye+at,tt=he+Ee+at;Ne(ut,F,kt,tt)}}}function Te(j,he,de){l.push(j),l.push(he),l.push(de)}function je(j,he,de){We(j),We(he),We(de);let Ee=s.length/3,ye=x.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);Ze(ye[0]),Ze(ye[1]),Ze(ye[2])}function Ne(j,he,de,Ee){We(j),We(he),We(Ee),We(he),We(de),We(Ee);let ye=s.length/3,Qe=x.generateSideWallUV(n,s,ye-6,ye-3,ye-2,ye-1);Ze(Qe[0]),Ze(Qe[1]),Ze(Qe[3]),Ze(Qe[1]),Ze(Qe[2]),Ze(Qe[3])}function We(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function Ze(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return oM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qu[s.type]().fromJSON(s)),new i(n,e.options)}},aM={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new se(r,a),new se(o,l),new se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new se(a,1-l),new se(c,1-f),new se(u,1-p),new se(v,1-g)]:[new se(o,1-l),new se(h,1-f),new se(d,1-p),new se(m,1-g)]}};function oM(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Kl=class i extends ds{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$l=class i extends $e{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=qe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new P,u=new se,d=new P,p=new P,v=new P,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=t;x++){let S=n+x*h*s,y=Math.sin(S),T=Math.cos(S);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*y,f.y=e[A].y,f.z=e[A].x*T,a.push(f.x,f.y,f.z),u.x=x/t,u.y=A/(e.length-1),o.push(u.x,u.y);let _=l[3*A+0]*y,M=l[3*A+1],R=l[3*A+0]*T;c.push(_,M,R)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){let y=S+x*e.length,T=y,A=y+e.length,_=y+e.length+1,M=y+1;r.push(T,A,M),r.push(_,M,A)}this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},ja=class i extends ds{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ps=class i extends $e{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*u-a;for(let S=0;S<c;S++){let y=S*f-r;p.push(y,-x,0),v.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let S=x+c*g,y=x+c*(g+1),T=x+1+c*(g+1),A=x+1+c*g;d.push(S,y,A),d.push(y,T,A)}this.setIndex(d),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},jl=class i extends $e{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new P,p=new se;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let x=g+m,S=x,y=x+n+1,T=x+n+2,A=x+1;o.push(S,y,A),o.push(y,T,A)}}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ql=class i extends $e{constructor(e=new Ws([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(r,3)),this.setAttribute("uv",new Le(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;ei.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];ei.isClockWise(x)===!0&&(p[m]=x.reverse())}let v=ei.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],S=x[0]+f,y=x[1]+f,T=x[2]+f;n.push(S,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return lM(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function lM(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Xs=class i extends $e{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new P,u=new P,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let x=[],S=g/n,y=a+S*o,T=e*Math.cos(y),A=Math.sqrt(e*e-T*T),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let R=M/t,E=s+R*r;f.x=-A*Math.cos(E),f.y=T,f.z=A*Math.sin(E),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(R+_,1-S),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let S=h[g][x+1],y=h[g][x],T=h[g+1][x],A=h[g+1][x+1];(g!==0||a>0)&&d.push(S,y,A),(g!==n-1||l<Math.PI)&&d.push(y,T,A)}this.setIndex(d),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ec=class i extends ds{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},tc=class i extends $e{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new P,d=new P,p=new P;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,x,y),l.push(x,S,y)}this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},nc=class i extends $e{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],f=new P,u=new P,d=new P,p=new P,v=new P,m=new P,g=new P;for(let S=0;S<=n;++S){let y=S/n*r*Math.PI*2;x(y,r,a,e,d),x(y+.01,r,a,e,p),m.subVectors(p,d),g.addVectors(p,d),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let T=0;T<=s;++T){let A=T/s*Math.PI*2,_=-t*Math.cos(A),M=t*Math.sin(A);f.x=d.x+(_*g.x+M*v.x),f.y=d.y+(_*g.y+M*v.y),f.z=d.z+(_*g.z+M*v.z),l.push(f.x,f.y,f.z),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(S/n),h.push(T/s)}}for(let S=1;S<=n;S++)for(let y=1;y<=s;y++){let T=(s+1)*(S-1)+(y-1),A=(s+1)*S+(y-1),_=(s+1)*S+y,M=(s+1)*(S-1)+y;o.push(T,A,M),o.push(A,_,M)}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2));function x(S,y,T,A,_){let M=Math.cos(S),R=Math.sin(S),E=T/y*S,I=Math.cos(E);_.x=A*(2+I)*.5*M,_.y=A*(2+I)*R*.5,_.z=A*Math.sin(E)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ic=class i extends $e{constructor(e=new Ja(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new se,h=new P,f=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(d,2));function v(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),x(),g()}function m(S){h=e.getPointAt(S/t,h);let y=a.normals[S],T=a.binormals[S];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,M=Math.sin(_),R=-Math.cos(_);l.x=R*y.x+M*T.x,l.y=R*y.y+M*T.y,l.z=R*y.z+M*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let T=(s+1)*(S-1)+(y-1),A=(s+1)*S+(y-1),_=(s+1)*S+y,M=(s+1)*(S-1)+y;p.push(T,A,M),p.push(A,_,M)}}function x(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)c.x=S/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Qu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},sc=class extends $e{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let p=u,v=u+d;p<v;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),x=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,x),W0(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),W0(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Le(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function W0(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var X0=Object.freeze({__proto__:null,BoxGeometry:Vs,CapsuleGeometry:Ol,CircleGeometry:Bl,ConeGeometry:Xa,CylinderGeometry:Wa,DodecahedronGeometry:zl,EdgesGeometry:kl,ExtrudeGeometry:Jl,IcosahedronGeometry:Kl,LatheGeometry:$l,OctahedronGeometry:ja,PlaneGeometry:ps,PolyhedronGeometry:ds,RingGeometry:jl,ShapeGeometry:Ql,SphereGeometry:Xs,TetrahedronGeometry:ec,TorusGeometry:tc,TorusKnotGeometry:nc,TubeGeometry:ic,WireframeGeometry:sc}),rc=class extends Zt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ie(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Hr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(q0(s))s.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(q0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Hr(i[t]);for(let s in n)e[s]=n[s]}return e}function q0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cM(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Im={clone:Hr,merge:Mn},hM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hM,this.fragmentShader=uM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=cM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qa=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},eo=class extends Zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ac=class extends eo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},oc=class extends Zt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=po,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lc=class extends Zt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cc=class extends Zt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},hc=class extends Zt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=po,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},to=class extends Zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},no=class extends Zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},uc=class extends Zt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ie(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},fc=class extends an{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function xi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Sx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Fp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function bx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function fM(i,e,t,n,s=30){let r=i.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),f=[],u=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*s;if(!(p<t||p>=n)){f.push(c.times[d]);for(let v=0;v<h;++v)u.push(c.values[d*h+v])}}f.length!==0&&(c.times=xi(f,c.times.constructor),c.values=xi(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function dM(i,e=0,t=i,n=30){n<=0&&(n=30);let s=t.tracks.length,r=e/n;for(let a=0;a<s;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let p=o.times.length-1,v;if(r<=o.times[0]){let g=h,x=f-h;v=o.values.slice(g,x)}else if(r>=o.times[p]){let g=p*f+h,x=g+f-h;v=o.values.slice(g,x)}else{let g=o.createInterpolant();g.evaluate(r),v=g.resultBuffer.slice()}l==="quaternion"&&new nn().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g){let x=g*d+u;if(l==="quaternion")nn.multiplyQuaternionsFlat(c.values,x,v,0,c.values,x);else{let S=d-u*2;for(let y=0;y<S;++y)c.values[x+y]-=v[y]}}}return i.blendMode=od,i}var ef=class{static convertArray(e,t){return xi(e,t)}static isTypedArray(e){return cx(e)}static hasTangents(e){return Ta(e)}static getKeyframeOrder(e){return Sx(e)}static sortedArray(e,t,n){return Fp(e,t,n)}static flattenJSON(e,t,n,s){bx(e,t,n,s)}static subclip(e,t,n,s,r=30){return fM(e,t,n,s,r)}static makeClipAdditive(e,t=0,n=e,s=30){return dM(e,t,n,s)}},ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ns,endingEnd:Ns}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Us:r=e,o=2*t-n;break;case Ia:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Us:a=e,l=2*n-t;break;case Ia:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,S=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+x*a[c+T]+S*a[l+T]+y*a[f+T];return r}},io=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},pc=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mc=class extends ms{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*u+p*2,x=f[g],S=f[g+1],y=e*u+p*2,T=h[y],A=h[y+1],_=mM(n,t,x,T,s);r[p]=wx(_,v,S,A,m)}return r}};function wx(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function pM(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mM(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=wx(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=pM(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xi(t,this.TimeBufferType),this.values=xi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xi(e.times,Array),values:xi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ta(e.settings)&&(n.settings={inTangents:xi(e.settings.inTangents,Array),outTangents:xi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case wl:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break;case Nu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return we("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return Nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ta(this.settings)&&(Y0(this.settings.inTangents,e),Y0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ta(this.settings)&&(Z0(this.settings.inTangents,e),Z0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&cx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=t[f+p];if(v!==t[u+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Y0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Z0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=wl;var ki=class extends Cn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ca;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};so.prototype.ValueTypeName="color";var Dr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Dr.prototype.ValueTypeName="number";var gc=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Nr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ca;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};ro.prototype.ValueTypeName="vector";var qs=class{constructor(e="",t=-1,n=[],s=mh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(vM(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Cn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Sx(l);l=Fp(l,1,h),c=Fp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Dr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function gM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Dr;case"vector":case"vector2":case"vector3":case"vector4":return ro;case"color":return so;case"quaternion":return Nr;case"bool":case"boolean":return ki;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function vM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=gM(i.type);if(i.times===void 0){let n=[],s=[];bx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ta(i.settings)&&(t.settings={inTangents:xi(i.settings.inTangents,Float32Array),outTangents:xi(i.settings.outTangents,Float32Array)}),t}var yi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(J0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!J0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function J0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ao=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pm=new ao,un=class{constructor(e){this.manager=e!==void 0?e:Pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};un.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls={},Op=class extends Error{constructor(e,t){super(e),this.response=t}},ni=class extends un{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=yi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ls[e]!==void 0){ls[e].push({onLoad:t,onProgress:n,onError:s});return}ls[e]=[],ls[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&we("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ls[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,v=0,m=new ReadableStream({start(g){x();function x(){f.read().then(({done:S,value:y})=>{if(S)g.close();else{v+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let A=0,_=h.length;A<_;A++){let M=h[A];M.onProgress&&M.onProgress(T)}g.enqueue(y),x()}},S=>{g.error(S)})}}});return new Response(m)}else throw new Op(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{yi.add(`file:${e}`,c);let h=ls[e];delete ls[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ls[e];if(h===void 0)throw this.manager.itemError(e),c;delete ls[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},tf=class extends un{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ni(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ke(l),r.manager.itemError(e)}},n,s)}parse(e){let t=[];for(let n=0;n<e.length;n++){let s=qs.parse(e[n]);t.push(s)}return t}},nf=class extends un{constructor(e){super(e)}load(e,t,n,s){let r=this,a=[],o=new Ir,l=new ni(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(f){l.load(e[f],function(u){let d=r.parse(u,!0);a[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=At),o.image=a,o.format=d.format,o.needsUpdate=!0,t&&t(o))},n,s)}if(Array.isArray(e))for(let f=0,u=e.length;f<u;++f)h(f);else l.load(e,function(f){let u=r.parse(f,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let v=0;v<u.mipmapCount;v++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+v]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=At),o.format=u.format,o.needsUpdate=!0,t&&t(o)},n,s);return o}},ya=new WeakMap,Ys=class extends un{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=yi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ya.get(a);f===void 0&&(f=[],ya.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Da("img");function l(){h(),t&&t(this);let f=ya.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}ya.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),yi.remove(`image:${e}`);let u=ya.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}ya.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},sf=class extends un{constructor(e){super(e)}load(e,t,n,s){let r=new Gs;r.colorSpace=tn;let a=new Ys(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,s)}for(let c=0;c<e.length;++c)l(c);return r}},rf=class extends un{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ln,o=new ni(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):ke(h);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){let t=new ln;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:En,e.wrapT=t.wrapT!==void 0?t.wrapT:En,e.magFilter=t.magFilter!==void 0?t.magFilter:At,e.minFilter=t.minFilter!==void 0?t.minFilter:At,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ii),t.mipmapCount===1&&(e.minFilter=At),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},oo=class extends un{constructor(e){super(e)}load(e,t,n,s){let r=new Ht,a=new Ys(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Si=class extends gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vc=class extends Si{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wp=new Je,K0=new P,$0=new P,Ur=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;K0.setFromMatrixPosition(e.matrixWorld),t.position.copy(K0),$0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wu=new P,Au=new nn,Ni=new P,Fr=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wu,Au,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wu,Au,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wu,Au,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wu,Au,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ls=new P,j0=new se,Q0=new se,Vt=class extends Fr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,j0,Q0),t.subVectors(Q0,j0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bp=class extends Ur{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=wr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},xc=class extends Si{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Bp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},zp=class extends Ur{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},_c=class extends Si{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gs=class extends Fr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kp=class extends Ur{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yc=class extends Si{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new kp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Mc=class extends Si{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Sc=class extends Si{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},lo=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new P)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*s),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*s)),t.addScaledVector(a[5],1.092548*(s*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-s*s)),t}getIrradianceAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*s),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*s),t.addScaledVector(a[5],2*.429043*s*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-s*s)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(e,t+s*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(e,t+s*3);return e}static getBasisAt(e,t){let n=e.x,s=e.y,r=e.z;t[0]=.282095,t[1]=.488603*s,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*s,t[5]=1.092548*s*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-s*s)}},bc=class extends Si{constructor(e=new lo,t=1){super(void 0,t),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},ev={},wc=class i extends un{constructor(e){super(e),this.textures={}}load(e,t,n,s){let r=this,a=new ni(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ke(l),r.manager.itemError(e)}},n,s)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return i.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:rc,SpriteMaterial:Ba,RawShaderMaterial:Qa,ShaderMaterial:hn,PointsMaterial:Ga,MeshPhysicalMaterial:ac,MeshStandardMaterial:eo,MeshPhongMaterial:oc,MeshToonMaterial:lc,MeshNormalMaterial:cc,MeshLambertMaterial:hc,MeshDepthMaterial:to,MeshDistanceMaterial:no,MeshBasicMaterial:Oi,MeshMatcapMaterial:uc,LineDashedMaterial:fc,LineBasicMaterial:an,Material:Zt,...ev}[e],s;return n===void 0?(Ui(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),s=new Zt):s=new n,s}static registerMaterial(e,t){ev[e]=t}},co=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ac=class extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Tc=class extends un{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ni(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ke(l),r.manager.itemError(e)}},n,s)}parse(e){let t={},n={};function s(d,p){if(t[p]!==void 0)return t[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),x=Aa(m.type,g),S=new Cr(x,m.stride);return S.uuid=m.uuid,m.usage!==void 0&&S.setUsage(m.usage),t[p]=S,S}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=e.isInstancedBufferGeometry?new Ac:new $e,o=e.data.index;if(o!==void 0){let d=Aa(o.type,o.array);a.setIndex(new yt(d,1))}let l=e.data.attributes;for(let d in l){let p=l[d],v;if(p.isInterleavedBufferAttribute){let m=s(e.data,p.data);v=new ks(m,p.itemSize,p.offset,p.normalized)}else{let m=Aa(p.type,p.array),g=p.isInstancedBufferAttribute?fs:yt;v=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),a.setAttribute(d,v)}let c=e.data.morphAttributes;if(c)for(let d in c){let p=c[d],v=[];for(let m=0,g=p.length;m<g;m++){let x=p[m],S;if(x.isInterleavedBufferAttribute){let y=s(e.data,x.data);S=new ks(y,x.itemSize,x.offset,x.normalized)}else{let y=Aa(x.type,x.array);S=new yt(y,x.itemSize,x.normalized)}x.name!==void 0&&(S.name=x.name),x.usage!==void 0&&S.setUsage(x.usage),x.gpuType!==void 0&&(S.gpuType=x.gpuType),v.push(S)}a.morphAttributes[d]=v}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=e.data.groups||e.data.drawcalls||e.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let v=f[d];a.addGroup(v.start,v.count,v.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new Yt().fromJSON(u)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Ap={},af=class extends un{constructor(e){super(e)}load(e,t,n,s){let r=this,a=this.path===""?co.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new ni(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(f){s!==void 0&&s(f),ke("ObjectLoader: Can't parse "+e+".",f.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+e)),ke("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,s)}async loadAsync(e,t){let n=this,s=this.path===""?co.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||s;let r=new ni(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),s=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,s),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let f=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,s,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){Ap[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,s=e.length;n<s;n++){let r=new Ws().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},s={};if(t.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new Pl().fromJSON(e[r],s);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let s=new Tc;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(l);break;default:l.type in X0?o=X0[l.type].fromJSON(l,t):l.type in Ap?o=Ap[l.type].fromJSON(l,t):we(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},s={};if(e!==void 0){let r=new wc;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let s=e[n],r=qs.parse(s);t[r.uuid]=r}return t}parseImages(e,t){let n=this,s={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Aa(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new ao(t);r=new Ys(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let f=e[c],u=f.url;if(Array.isArray(u)){let d=[];for(let p=0,v=u.length;p<v;p++){let m=u[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new ln(g.data,g.width,g.height)))}s[f.uuid]=new Yn(d)}else{let d=o(f.url);s[f.uuid]=new Yn(d)}}}return s}async parseImagesAsync(e){let t=this,n={},s;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await s.loadAsync(l)}else return a.data?{data:Aa(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){s=new Ys(this.manager),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new ln(p.data,p.width,p.height)))}n[l.uuid]=new Yn(h)}else{let h=await r(l.url);n[l.uuid]=new Yn(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(we("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let s={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&we('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&we("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new Gs,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new ln:h=new Ht,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,xM)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],tv),h.wrapT=n(o.wrap[1],tv)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,nv)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,nv)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),s[o.uuid]=h}return s}parseObject(e,t,n,s,r){let a;function o(u){return t[u]===void 0&&we("ObjectLoader: Undefined geometry",u),t[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,v=u.length;p<v;p++){let m=u[p];n[m]===void 0&&we("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[u]===void 0&&we("ObjectLoader: Undefined material",u),n[u]}}function c(u){return s[u]===void 0&&we("ObjectLoader: Undefined texture",u),s[u]}let h,f;switch(e.type){case"Scene":a=new zs,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new Ie(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new El(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new Tl(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Vt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new gs(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new Mc(e.color,e.intensity);break;case"DirectionalLight":a=new yc(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new _c(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new Sc(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new xc(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new vc(e.color,e.groundColor,e.intensity);break;case"LightProbe":let u=new lo().fromArray(e.sh);a=new bc(u,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),f=l(e.material),a=new Il(h,f),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),f=l(e.material),a=new Rt(h,f);break;case"InstancedMesh":h=o(e.geometry),f=l(e.material);let d=e.count,p=e.instanceMatrix,v=e.instanceColor;a=new Ll(h,f,d),a.instanceMatrix=new fs(new Float32Array(p.array),16),v!==void 0&&(a.instanceColor=new fs(new Float32Array(v.array),v.itemSize));break;case"BatchedMesh":h=o(e.geometry),f=l(e.material),a=new Dl(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,f),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let g=null,x=null;return m.boundingBox!==void 0&&(g=new Jt().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(x=new Yt().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:x}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds,a._availableGeometryIds=e.availableGeometryIds,a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Yt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new Jt().fromJSON(e.boundingBox));break;case"LOD":a=new Cl;break;case"Line":a=new Mi(o(e.geometry),l(e.material));break;case"LineLoop":a=new Nl(o(e.geometry),l(e.material));break;case"LineSegments":a=new Zn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new Ul(o(e.geometry),l(e.material));break;case"Sprite":a=new Rl(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new Rn;break;case"Bone":a=new za;break;default:a=new gt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new P().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let d=0;d<u.length;d++)a.add(this.parseObject(u[d],t,n,s,r))}if(e.animations!==void 0){let u=e.animations;for(let d=0;d<u.length;d++){let p=u[d];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);let u=e.levels;for(let d=0;d<u.length;d++){let p=u[d],v=a.getObjectByProperty("uuid",p.object);v!==void 0&&a.addLevel(v,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=t[n.skeleton];s===void 0?we("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,s=e.getObjectByProperty("uuid",n);s!==void 0?t.target=s:t.target=new gt}})}},xM={UVMapping:Dc,CubeReflectionMapping:Vi,CubeRefractionMapping:Ks,EquirectangularReflectionMapping:mo,EquirectangularRefractionMapping:go},tv={RepeatWrapping:Fs,ClampToEdgeWrapping:En,MirroredRepeatWrapping:Ra},nv={NearestFilter:It,NearestMipmapNearestFilter:ed,NearestMipmapLinearFilter:kr,LinearFilter:At,LinearMipmapNearestFilter:vo,LinearMipmapLinearFilter:ii},Tp=new WeakMap,of=class extends un{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&we("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&we("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=yi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Tp.has(a)===!0?(s&&s(Tp.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return yi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Tp.set(l,c),yi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});yi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Tu,ho=class{static getContext(){return Tu===void 0&&(Tu=new(window.AudioContext||window.webkitAudioContext)),Tu}static setContext(e){Tu=e}},lf=class extends un{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ni(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=ho.getContext(),f=e+"#decode";r.manager.itemStart(f),h.decodeAudioData(c,function(u){t(u),r.manager.itemEnd(f)}).catch(function(u){o(u),r.manager.itemEnd(f)})}catch(c){o(c)}},n,s);function o(l){s?s(l):ke(l),r.manager.itemError(e)}}},iv=new Je,sv=new Je,mr=new Je,cf=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Vt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Vt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,mr.copy(e.projectionMatrix);let s=t.eyeSep/2,r=s*t.near/t.focus,a=t.near*Math.tan(Sr*t.fov*.5)/t.zoom,o,l;sv.elements[12]=-s,iv.elements[12]=s,o=-a*t.aspect+r,l=a*t.aspect+r,mr.elements[0]=2*t.near/(l-o),mr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(mr),o=-a*t.aspect-r,l=a*t.aspect-r,mr.elements[0]=2*t.near/(l-o),mr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(mr)}this.cameraL.matrix.copy(e.matrixWorld).multiply(sv),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(iv),this.cameraR.matrixWorldNeedsUpdate=!0}},Ma=-90,Sa=1,Or=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Ma,Sa,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Ma,Sa,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Ma,Sa,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Ma,Sa,e,t);o.layers=this.layers,this.add(o);let l=new Vt(Ma,Sa,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Ma,Sa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ec=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Rc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_M.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function _M(){this._document.hidden===!1&&this.reset()}var gr=new P,Ep=new nn,yM=new P,vr=new P,xr=new P,hf=class extends gt{constructor(){super(),this.type="AudioListener",this.context=ho.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Rc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(gr,Ep,yM),vr.set(0,0,-1).applyQuaternion(Ep),xr.set(0,1,0).applyQuaternion(Ep),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(gr.x,n),t.positionY.linearRampToValueAtTime(gr.y,n),t.positionZ.linearRampToValueAtTime(gr.z,n),t.forwardX.linearRampToValueAtTime(vr.x,n),t.forwardY.linearRampToValueAtTime(vr.y,n),t.forwardZ.linearRampToValueAtTime(vr.z,n),t.upX.linearRampToValueAtTime(xr.x,n),t.upY.linearRampToValueAtTime(xr.y,n),t.upZ.linearRampToValueAtTime(xr.z,n)}else t.setPosition(gr.x,gr.y,gr.z),t.setOrientation(vr.x,vr.y,vr.z,xr.x,xr.y,xr.z)}},Cc=class extends gt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){we("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){we("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){we("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){we("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){we("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(we("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){we("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(we("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},_r=new P,rv=new nn,MM=new P,yr=new P,uf=class extends Cc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(_r,rv,MM),yr.set(0,0,1).applyQuaternion(rv);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(_r.x,n),t.positionY.linearRampToValueAtTime(_r.y,n),t.positionZ.linearRampToValueAtTime(_r.z,n),t.orientationX.linearRampToValueAtTime(yr.x,n),t.orientationY.linearRampToValueAtTime(yr.y,n),t.orientationZ.linearRampToValueAtTime(yr.z,n)}else t.setPosition(_r.x,_r.y,_r.z),t.setOrientation(yr.x,yr.y,yr.z)}},ff=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Ic=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){nn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;nn.multiplyQuaternionsFlat(e,a,e,t,e,n),nn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Lm="\\[\\]\\.:\\/",SM=new RegExp("["+Lm+"]","g"),Dm="[^"+Lm+"]",bM="[^"+Lm.replace("\\.","")+"]",wM=/((?:WC+[\/:])*)/.source.replace("WC",Dm),AM=/(WCOD+)?/.source.replace("WCOD",bM),TM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dm),EM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dm),RM=new RegExp("^"+wM+AM+TM+EM+"$"),CM=["material","materials","bones","map"],Gp=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(SM,"")}static parseTrackName(e){let t=RM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);CM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){we("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Gp;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var df=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ri(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,s=arguments.length;n!==s;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){let u=arguments[h],d=u.uuid,p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(u);for(let v=0,m=a;v!==m;++v)r[v].push(new bt(u,n[v],s[v]))}else if(p<c){o=e[p];let v=--c,m=e[v];t[m.uuid]=p,e[p]=m,t[d]=v,e[v]=u;for(let g=0,x=a;g!==x;++g){let S=r[g],y=S[v],T=S[p];S[p]=y,T===void 0&&(T=new bt(u,n[g],s[g])),S[v]=T}}else e[p]!==o&&ke("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let f=r++,u=e[f];t[u.uuid]=h,e[h]=u,t[c]=f,e[f]=l;for(let d=0,p=s;d!==p;++d){let v=n[d],m=v[f],g=v[h];v[h]=m,v[f]=g}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,f=t[h];if(f!==void 0)if(delete t[h],f<r){let u=--r,d=e[u],p=--a,v=e[p];f!==u&&(t[d.uuid]=f),e[f]=d,u!==p&&(t[v.uuid]=u),e[u]=v,e.pop();for(let m=0,g=s;m!==g;++m){let x=n[m],S=x[u],y=x[p];x[f]=S,x[u]=y,x.pop()}}else{let u=--a,d=e[u];f!==u&&(t[d.uuid]=f),e[f]=d,e.pop();for(let p=0,v=s;p!==v;++p){let m=n[p];m[f]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,s=n[e],r=this._bindings;if(s!==void 0)return r[s];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,f=new Array(c);s=r.length,n[e]=s,a.push(e),o.push(t),r.push(f);for(let u=h,d=l.length;u!==d;++u){let p=l[u];f[u]=new bt(p,e,t)}return f}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=s[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}},Pc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Ns,endingEnd:Ns};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=mm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case od:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case mh:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===gm;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===pm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Us,s.endingEnd=Us):(e?s.endingStart=this.zeroSlopeAtStart?Us:Ns:s.endingStart=Ia,t?s.endingEnd=this.zeroSlopeAtEnd?Us:Ns:s.endingEnd=Ia)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},IM=new Float32Array(1),pf=class extends Fn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let f=0;f!==r;++f){let u=s[f],d=u.name,p=h[d];if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let v=t&&t._propertyBindings[f].binding.parsedPath;p=new Ic(bt.create(n,d,v),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete f[u],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new io(new Float32Array(2),new Float32Array(2),1,IM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?qs.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=mh),l!==void 0){let f=l.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Pc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?qs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},mf=class extends Ua{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Tr(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(s)}},gf=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},PM=0,vf=class extends Fn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:PM++}),this.name="",this.usage=gh,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,s=t.length;n<s;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},xf=class extends Cr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},_f=class{constructor(e,t,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},av=new Je,uo=class{constructor(e,t,n=0,s=1/0){this.ray=new us(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return av.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(av),this}intersectObject(e,t=!0,n=[]){return Vp(e,this,n,t),n.sort(ov),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Vp(e[s],this,n,t);return n.sort(ov),n}};function ov(i,e){return i.distance-e.distance}function Vp(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Vp(r[a],e,t,!0)}}var yf=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,we("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Mf=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Sf=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},bf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},lv=new se,Lc=class{constructor(e=new se(1/0,1/0),t=new se(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=lv.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lv).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},cv=new P,Eu=new P,ba=new P,wa=new P,Rp=new P,LM=new P,DM=new P,wf=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){cv.subVectors(e,this.start),Eu.subVectors(this.end,this.start);let n=Eu.dot(Eu);if(n===0)return 0;let r=Eu.dot(cv)/n;return t&&(r=qe(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=LM,n=DM){let s=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;ba.subVectors(c,o),wa.subVectors(h,l),Rp.subVectors(o,l);let f=ba.dot(ba),u=wa.dot(wa),d=wa.dot(Rp);if(f<=s&&u<=s)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(f<=s)r=0,a=d/u,a=qe(a,0,1);else{let p=ba.dot(Rp);if(u<=s)a=0,r=qe(-p/f,0,1);else{let v=ba.dot(wa),m=f*u-v*v;m!==0?r=qe((v*d-p*u)/m,0,1):r=0,a=(v*r+d)/u,a<0?(a=0,r=qe(-p/f,0,1)):a>1&&(a=1,r=qe((v-p)/f,0,1))}}return t.copy(o).addScaledVector(ba,r),n.copy(l).addScaledVector(wa,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},hv=new P,Af=class extends gt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new $e,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Le(s,3));let r=new an({fog:!1,toneMapped:!1});this.cone=new Zn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),hv.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(hv),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Ds=new P,Ru=new Je,Cp=new Je,Tf=class extends Zn{constructor(e){let t=Ax(e),n=new $e,s=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Le(s,3)),n.setAttribute("color",new Le(r,3));let a=new an({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new Ie(255),l=new Ie(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");Cp.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(Ru.multiplyMatrices(Cp,o.matrixWorld),Ds.setFromMatrixPosition(Ru),s.setXYZ(a,Ds.x,Ds.y,Ds.z),Ru.multiplyMatrices(Cp,o.parent.matrixWorld),Ds.setFromMatrixPosition(Ru),s.setXYZ(a+1,Ds.x,Ds.y,Ds.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Ax(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...Ax(i.children[t]));return e}var Ef=class extends Rt{constructor(e,t,n){let s=new Xs(t,4,2),r=new Oi({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},NM=new P,uv=new Ie,fv=new Ie,Rf=class extends gt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new ja(t);s.rotateY(Math.PI*.5),this.material=new Oi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new yt(a,3)),this.add(new Rt(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");uv.copy(this.light.color),fv.copy(this.light.groundColor);for(let n=0,s=t.count;n<s;n++){let r=n<s/2?uv:fv;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(NM.setFromMatrixPosition(this.light.matrixWorld).negate())}},Cf=class extends Zn{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ie(n),s=new Ie(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let v=u===r?n:s;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}let h=new $e;h.setAttribute("position",new Le(l,3)),h.setAttribute("color",new Le(c,3));let f=new an({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},If=class extends Zn{constructor(e=10,t=16,n=8,s=64,r=4473924,a=8947848){r=new Ie(r),a=new Ie(a);let o=[],l=[];if(t>1)for(let f=0;f<t;f++){let u=f/t*(Math.PI*2),d=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(d,0,p);let v=f&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let f=0;f<n;f++){let u=f&1?r:a,d=e-e/n*f;for(let p=0;p<s;p++){let v=p/s*(Math.PI*2),m=Math.sin(v)*d,g=Math.cos(v)*d;o.push(m,0,g),l.push(u.r,u.g,u.b),v=(p+1)/s*(Math.PI*2),m=Math.sin(v)*d,g=Math.cos(v)*d,o.push(m,0,g),l.push(u.r,u.g,u.b)}}let c=new $e;c.setAttribute("position",new Le(o,3)),c.setAttribute("color",new Le(l,3));let h=new an({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},dv=new P,Cu=new P,pv=new P,Pf=class extends gt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let s=new $e;s.setAttribute("position",new Le([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new an({fog:!1,toneMapped:!1});this.lightPlane=new Mi(s,r),this.add(this.lightPlane),s=new $e,s.setAttribute("position",new Le([0,0,0,0,0,1],3)),this.targetLine=new Mi(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),dv.setFromMatrixPosition(this.light.matrixWorld),Cu.setFromMatrixPosition(this.light.target.matrixWorld),pv.subVectors(Cu,dv),this.lightPlane.lookAt(Cu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Cu),this.targetLine.scale.z=pv.length()}},Iu=new P,Gt=new Fr,Lf=class extends Zn{constructor(e){let t=new $e,n=new an({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,v){l(p),l(v)}function l(p){s.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(s.length/3-1)}t.setAttribute("position",new Le(s,3)),t.setAttribute("color",new Le(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Ie(16755200),h=new Ie(16711680),f=new Ie(43775),u=new Ie(16777215),d=new Ie(3355443);this.setColors(c,h,f,u,d)}setColors(e,t,n,s,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,s=1,r,a;if(Gt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Un)r=-1,a=1;else if(this.camera.coordinateSystem===Os)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Wt("c",t,e,Gt,0,0,r),Wt("t",t,e,Gt,0,0,a),Wt("n1",t,e,Gt,-n,-s,r),Wt("n2",t,e,Gt,n,-s,r),Wt("n3",t,e,Gt,-n,s,r),Wt("n4",t,e,Gt,n,s,r),Wt("f1",t,e,Gt,-n,-s,a),Wt("f2",t,e,Gt,n,-s,a),Wt("f3",t,e,Gt,-n,s,a),Wt("f4",t,e,Gt,n,s,a),Wt("u1",t,e,Gt,n*.7,s*1.1,r),Wt("u2",t,e,Gt,-n*.7,s*1.1,r),Wt("u3",t,e,Gt,0,s*2,r),Wt("cf1",t,e,Gt,-n,0,a),Wt("cf2",t,e,Gt,n,0,a),Wt("cf3",t,e,Gt,0,-s,a),Wt("cf4",t,e,Gt,0,s,a),Wt("cn1",t,e,Gt,-n,0,r),Wt("cn2",t,e,Gt,n,0,r),Wt("cn3",t,e,Gt,0,-s,r),Wt("cn4",t,e,Gt,0,s,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Wt(i,e,t,n,s,r,a){Iu.set(s,r,a).unproject(n);let o=e[i];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Iu.x,Iu.y,Iu.z)}}var Pu=new Jt,Df=class extends Zn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new $e;r.setIndex(new yt(n,1)),r.setAttribute("position",new yt(s,3)),super(r,new an({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Pu.setFromObject(this.object),Pu.isEmpty())return;let e=Pu.min,t=Pu.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Nf=class extends Zn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new $e;r.setIndex(new yt(n,1)),r.setAttribute("position",new Le(s,3)),super(r,new an({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Uf=class extends Mi{constructor(e,t=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new $e;a.setAttribute("position",new Le(r,3)),a.computeBoundingSphere(),super(a,new an({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new $e;l.setAttribute("position",new Le(o,3)),l.computeBoundingSphere(),this.add(new Rt(l,new Oi({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},mv=new P,Lu,Ip,Ff=class extends gt{constructor(e=new P(0,0,1),t=new P(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Lu===void 0&&(Lu=new $e,Lu.setAttribute("position",new Le([0,0,0,0,1,0],3)),Ip=new Xa(.5,1,5,1),Ip.translate(0,-.5,0)),this.position.copy(t),this.line=new Mi(Lu,new an({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Rt(Ip,new Oi({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{mv.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(mv,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Of=class extends Zn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new $e;s.setAttribute("position",new Le(t,3)),s.setAttribute("color",new Le(n,3));let r=new an({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,n){let s=new Ie,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Bf=class{constructor(){this.type="ShapePath",this.color=new Ie,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Hs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],v=c[d];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new se);if(e(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let v=l[p],m=l[(p+1)%d];if(v.y>f!=m.y>f){let g=v.x+(f-v.y)*(m.x-v.x)/(m.y-v.y);u.push(g)}}return u.length>1&&(u.sort((p,v)=>p-v),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(we('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ei.area(c);if(h===0)continue;let f=new Lc;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ws;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Hs;h.curves=l.subPath.curves,c.holes.push(h)}return a}},zf=class extends Fn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function UM(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function FM(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function OM(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function dd(i,e,t,n){let s=BM(n);switch(t){case rd:return i*e;case Vr:return i*e/s.components*s.byteLength;case xo:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case Oc:return i*e*2/s.components*s.byteLength;case ad:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case Bc:return i*e*4/s.components*s.byteLength;case _o:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:case Vc:return Math.max(i,16)*Math.max(e,8)/4;case zc:case Gc:return Math.max(i,8)*Math.max(e,8)/2;case Hc:case Wc:case qc:case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xc:case bo:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ch:case hh:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fh:case dh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wo:case ph:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function BM(i){switch(i){case fn:case td:return{byteLength:1,components:1};case Gr:case nd:case Bn:return{byteLength:2,components:1};case Uc:case Fc:return{byteLength:2,components:4};case Jn:case Nc:case sn:return{byteLength:4,components:1};case id:case sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var kf=class{static contain(e,t){return UM(e,t)}static cover(e,t){return FM(e,t)}static fill(e){return OM(e)}static getByteLength(e,t,n,s){return dd(e,t,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yx(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zM(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var kM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GM=`#ifdef USE_ALPHAHASH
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
#endif`,VM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,HM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,WM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,XM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qM=`#ifdef USE_AOMAP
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
#endif`,YM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ZM=`#ifdef USE_BATCHING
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
#endif`,JM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$M=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,QM=`#ifdef USE_IRIDESCENCE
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
#endif`,eS=`#ifdef USE_BUMPMAP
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
#endif`,tS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,aS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,oS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cS=`#define PI 3.141592653589793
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
} // validated`,hS=`vec3 transformedNormal = objectNormal;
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
#endif`,uS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mS="gl_FragColor = linearToOutputTexel( gl_FragColor );",gS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vS=`#ifdef USE_ENVMAP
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
#endif`,xS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_S=`#ifdef USE_ENVMAP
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
#endif`,yS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,MS=`#ifdef USE_ENVMAP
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
#endif`,SS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,AS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,TS=`#ifdef USE_GRADIENTMAP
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
}`,ES=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,RS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,CS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,PS=`#ifdef USE_ENVMAP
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
#endif`,LS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,US=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FS=`PhysicalMaterial material;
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
#endif`,OS=`uniform sampler2D dfgLUT;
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
}`,BS=`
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
#endif`,zS=`#if defined( RE_IndirectDiffuse )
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
#endif`,kS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,GS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,VS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,HS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ZS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,JS=`#if defined( USE_POINTS_UV )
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
#endif`,KS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$S=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,QS=`#if defined( USE_MORPHCOLORS )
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
#endif`,eb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tb=`#ifdef USE_MORPHTARGETS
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
#endif`,nb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ib=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ob=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lb=`#ifdef USE_NORMALMAP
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
#endif`,cb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ub=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wb=`float getShadowMask() {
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
}`,Ab=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tb=`#ifdef USE_SKINNING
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
#endif`,Eb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rb=`#ifdef USE_SKINNING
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
#endif`,Cb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Db=`#ifdef USE_TRANSMISSION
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
#endif`,Nb=`#ifdef USE_TRANSMISSION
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
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kb=`uniform sampler2D t2D;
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
}`,Gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vb=`uniform float backgroundBlurriness;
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
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xb=`#include <common>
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
}`,qb=`#if DEPTH_PACKING == 3200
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
}`,Yb=`#define DISTANCE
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
}`,Zb=`#define DISTANCE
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
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$b=`uniform float scale;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Qb=`#include <common>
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
}`,ew=`uniform vec3 diffuse;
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
}`,tw=`#define LAMBERT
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
}`,nw=`#define LAMBERT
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
}`,iw=`#define MATCAP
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
}`,sw=`#define MATCAP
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
}`,rw=`#define NORMAL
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
}`,aw=`#define NORMAL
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
}`,ow=`#define PHONG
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
}`,lw=`#define PHONG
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
}`,cw=`#define STANDARD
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
}`,hw=`#define STANDARD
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
}`,uw=`#define TOON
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
}`,fw=`#define TOON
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
}`,dw=`uniform float size;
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
}`,pw=`uniform vec3 diffuse;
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
}`,mw=`#include <common>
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
}`,gw=`uniform vec3 color;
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
}`,vw=`uniform float rotation;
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
}`,xw=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:kM,alphahash_pars_fragment:GM,alphamap_fragment:VM,alphamap_pars_fragment:HM,alphatest_fragment:WM,alphatest_pars_fragment:XM,aomap_fragment:qM,aomap_pars_fragment:YM,batching_pars_vertex:ZM,batching_vertex:JM,begin_vertex:KM,beginnormal_vertex:$M,bsdfs:jM,iridescence_fragment:QM,bumpmap_pars_fragment:eS,clipping_planes_fragment:tS,clipping_planes_pars_fragment:nS,clipping_planes_pars_vertex:iS,clipping_planes_vertex:sS,color_fragment:rS,color_pars_fragment:aS,color_pars_vertex:oS,color_vertex:lS,common:cS,defaultnormal_vertex:hS,displacementmap_pars_vertex:uS,displacementmap_vertex:fS,emissivemap_fragment:dS,emissivemap_pars_fragment:pS,colorspace_fragment:mS,colorspace_pars_fragment:gS,envmap_fragment:vS,envmap_common_pars_fragment:xS,envmap_pars_fragment:_S,envmap_pars_vertex:yS,envmap_physical_pars_fragment:PS,envmap_vertex:MS,fog_vertex:SS,fog_pars_vertex:bS,fog_fragment:wS,fog_pars_fragment:AS,gradientmap_pars_fragment:TS,lightmap_pars_fragment:ES,lights_lambert_fragment:RS,lights_lambert_pars_fragment:CS,lights_pars_begin:IS,lights_toon_fragment:LS,lights_toon_pars_fragment:DS,lights_phong_fragment:NS,lights_phong_pars_fragment:US,lights_physical_fragment:FS,lights_physical_pars_fragment:OS,lights_fragment_begin:BS,lights_fragment_maps:zS,lights_fragment_end:kS,lightprobes_pars_fragment:GS,logdepthbuf_fragment:VS,logdepthbuf_pars_fragment:HS,logdepthbuf_pars_vertex:WS,logdepthbuf_vertex:XS,map_fragment:qS,map_pars_fragment:YS,map_particle_fragment:ZS,map_particle_pars_fragment:JS,metalnessmap_fragment:KS,metalnessmap_pars_fragment:$S,morphinstance_vertex:jS,morphcolor_vertex:QS,morphnormal_vertex:eb,morphtarget_pars_vertex:tb,morphtarget_vertex:nb,normal_fragment_begin:ib,normal_fragment_maps:sb,normal_pars_fragment:rb,normal_pars_vertex:ab,normal_vertex:ob,normalmap_pars_fragment:lb,clearcoat_normal_fragment_begin:cb,clearcoat_normal_fragment_maps:hb,clearcoat_pars_fragment:ub,iridescence_pars_fragment:fb,opaque_fragment:db,packing:pb,premultiplied_alpha_fragment:mb,project_vertex:gb,dithering_fragment:vb,dithering_pars_fragment:xb,roughnessmap_fragment:_b,roughnessmap_pars_fragment:yb,shadowmap_pars_fragment:Mb,shadowmap_pars_vertex:Sb,shadowmap_vertex:bb,shadowmask_pars_fragment:wb,skinbase_vertex:Ab,skinning_pars_vertex:Tb,skinning_vertex:Eb,skinnormal_vertex:Rb,specularmap_fragment:Cb,specularmap_pars_fragment:Ib,tonemapping_fragment:Pb,tonemapping_pars_fragment:Lb,transmission_fragment:Db,transmission_pars_fragment:Nb,uv_pars_fragment:Ub,uv_pars_vertex:Fb,uv_vertex:Ob,worldpos_vertex:Bb,background_vert:zb,background_frag:kb,backgroundCube_vert:Gb,backgroundCube_frag:Vb,cube_vert:Hb,cube_frag:Wb,depth_vert:Xb,depth_frag:qb,distance_vert:Yb,distance_frag:Zb,equirect_vert:Jb,equirect_frag:Kb,linedashed_vert:$b,linedashed_frag:jb,meshbasic_vert:Qb,meshbasic_frag:ew,meshlambert_vert:tw,meshlambert_frag:nw,meshmatcap_vert:iw,meshmatcap_frag:sw,meshnormal_vert:rw,meshnormal_frag:aw,meshphong_vert:ow,meshphong_frag:lw,meshphysical_vert:cw,meshphysical_frag:hw,meshtoon_vert:uw,meshtoon_frag:fw,points_vert:dw,points_frag:pw,shadow_vert:mw,shadow_frag:gw,sprite_vert:vw,sprite_frag:xw},Re={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},wi={basic:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Mn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Mn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Mn([Re.points,Re.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Mn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Mn([Re.common,Re.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Mn([Re.sprite,Re.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Mn([Re.common,Re.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Mn([Re.lights,Re.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};wi.physical={uniforms:Mn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var pd={r:0,b:0,g:0},_w=new Je,Zx=new Ke;Zx.set(-1,0,0,0,1,0,0,0,1);function yw(i,e,t,n,s,r){let a=new Ie(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let y=x.backgroundBlurriness>0;S=e.get(S,y)}return S}function p(x){let S=!1,y=d(x);y===null?m(a,o):y&&y.isColor&&(m(y,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,S){let y=d(S);y&&y.isCubeTexture?(c===void 0&&(c=new Rt(new Vs(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Hr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_w.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zx),c.material.toneMapped=ot.getTransfer(y.colorSpace)!==_t,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Rt(new ps(2,2),new hn({name:"BackgroundMaterial",uniforms:Hr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,S){x.getRGB(pd,Cm(i)),t.buffers.color.setClear(pd.r,pd.g,pd.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:v,dispose:g}}function Mw(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,N,B,L,G){let X=!1,z=f(I,L,B,N);r!==z&&(r=z,c(r.object)),X=d(I,L,B,G),X&&p(I,L,B,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(I,N,B,L),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,N,B,L){let G=L.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let z=I.isInstancedMesh===!0?I.id:0,ae=X[z];ae===void 0&&(ae={},X[z]=ae);let W=ae[B.id];W===void 0&&(W={},ae[B.id]=W);let ee=W[G];return ee===void 0&&(ee=u(l()),W[G]=ee),ee}function u(I){let N=[],B=[],L=[];for(let G=0;G<t;G++)N[G]=0,B[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:L,object:I,attributes:{},index:null}}function d(I,N,B,L){let G=r.attributes,X=N.attributes,z=0,ae=B.getAttributes();for(let W in ae)if(ae[W].location>=0){let ie=G[W],Y=X[W];if(Y===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),ie===void 0||ie.attribute!==Y||Y&&ie.data!==Y.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function p(I,N,B,L){let G={},X=N.attributes,z=0,ae=B.getAttributes();for(let W in ae)if(ae[W].location>=0){let ie=X[W];ie===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor));let Y={};Y.attribute=ie,ie&&ie.data&&(Y.data=ie.data),G[W]=Y,z++}r.attributes=G,r.attributesNum=z,r.index=L}function v(){let I=r.newAttributes;for(let N=0,B=I.length;N<B;N++)I[N]=0}function m(I){g(I,0)}function g(I,N){let B=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;B[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),G[I]!==N&&(i.vertexAttribDivisor(I,N),G[I]=N)}function x(){let I=r.newAttributes,N=r.enabledAttributes;for(let B=0,L=N.length;B<L;B++)N[B]!==I[B]&&(i.disableVertexAttribArray(B),N[B]=0)}function S(I,N,B,L,G,X,z){z===!0?i.vertexAttribIPointer(I,N,B,G,X):i.vertexAttribPointer(I,N,B,L,G,X)}function y(I,N,B,L){v();let G=L.attributes,X=B.getAttributes(),z=N.defaultAttributeValues;for(let ae in X){let W=X[ae];if(W.location>=0){let ee=G[ae];if(ee===void 0&&(ae==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),ae==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),ee!==void 0){let ie=ee.normalized,Y=ee.itemSize,re=e.get(ee);if(re===void 0)continue;let O=re.buffer,J=re.type,te=re.bytesPerElement,oe=J===i.INT||J===i.UNSIGNED_INT||ee.gpuType===Nc;if(ee.isInterleavedBufferAttribute){let le=ee.data,Te=le.isInterleavedBuffer===!0?le.stride:le.itemSize,je=ee.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Ne=0;Ne<W.locationSize;Ne++)g(W.location+Ne,le.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ne=0;Ne<W.locationSize;Ne++)m(W.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Ne=0;Ne<W.locationSize;Ne++)S(W.location+Ne,Y/W.locationSize,J,ie,Te*te,(je+Y/W.locationSize*Ne)*te,oe)}else{if(ee.isInstancedBufferAttribute){for(let le=0;le<W.locationSize;le++)g(W.location+le,ee.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let le=0;le<W.locationSize;le++)m(W.location+le);i.bindBuffer(i.ARRAY_BUFFER,O);for(let le=0;le<W.locationSize;le++)S(W.location+le,Y/W.locationSize,J,ie,Y*te,Y/W.locationSize*le*te,oe)}}else if(z!==void 0){let ie=z[ae];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(W.location,ie);break;case 3:i.vertexAttrib3fv(W.location,ie);break;case 4:i.vertexAttrib4fv(W.location,ie);break;default:i.vertexAttrib1fv(W.location,ie)}}}}x()}function T(){R();for(let I in n){let N=n[I];for(let B in N){let L=N[B];for(let G in L){let X=L[G];for(let z in X)h(X[z].object),delete X[z];delete L[G]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let B in N){let L=N[B];for(let G in L){let X=L[G];for(let z in X)h(X[z].object),delete X[z];delete L[G]}}delete n[I.id]}function _(I){for(let N in n){let B=n[N];for(let L in B){let G=B[L];if(G[I.id]===void 0)continue;let X=G[I.id];for(let z in X)h(X[z].object),delete X[z];delete G[I.id]}}}function M(I){for(let N in n){let B=n[N],L=I.isInstancedMesh===!0?I.id:0,G=B[L];if(G!==void 0){for(let X in G){let z=G[X];for(let ae in z)h(z[ae].object),delete z[ae];delete G[X]}delete B[L],Object.keys(B).length===0&&delete n[N]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Sw(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bw(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==cn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==fn&&_!==sn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(we("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&we("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&we("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:A}}function ww(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,S=x*4,y=g.clippingState||null;l.value=y,y=h(p,u,S,d);for(let T=0;T!==S;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=d;S!==v;++S,y+=4)a.copy(f[S]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var To=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vs(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Zs});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=At),new Or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Tx=256,Aw=3,Tw=20,Jx=256,Kx=16,Ew=3,Rw=new P,Cw=new Ie,_h=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Or(1,10,null),this._boxMesh=new Rt(new Vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Rw}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Cw));let m=new Or(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tx,Em(e))}_fromTexture(e,t){e.mapping===Vi||e.mapping===Ks?this._setSize(e.image.length===0?Tx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ex(e,!1,!1),n=Math.log2(e)-Aw;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ex(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Vi||e.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Iw(),this._integrationMaterial=Pw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kx);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ew)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Jx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Lw());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ex(i,e,t){return new To(i,{minFilter:ii,generateMipmaps:e,type:Bn,colorSpace:Pa,depthBuffer:t})}function Mh(i,e,t){return new hn({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:yn,blending:Zs,depthTest:!1,depthWrite:!1})}function Iw(){return Mh("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jx}u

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
	`)}function Pw(){return Mh("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kx}},`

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
	`)}function Lw(){return Mh("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tw}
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
	`)}function Rx(){return Mh("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cx(){return Mh("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dw(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===mo||d===go)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new To(p.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===mo||d===go,v=d===Vi||d===Ks;if(p||v){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new _h(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new _h(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===mo?u.mapping=Vi:d===go&&(u.mapping=Ks),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Nw(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ui("WebGLRenderer: "+n+" extension not supported."),s}}}function Uw(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?Oa:Fa,y=new S(Math.ceil(x/3)*6,1),T=y.array;if(v!==null){let _=v.array;g=v.version;for(let M=0,R=0;M<x;M+=3){let E=_[M+0],I=_[M+1],N=_[M+2];T[R++]=E,T[R++]=I,T[R++]=I,T[R++]=N,T[R++]=N,T[R++]=E}}else{g=m.version;for(let _=0,M=0;_<x;_+=3){let R=_+0,E=_+1,I=_+2;T[M++]=R,T[M++]=E,T[M++]=E,T[M++]=I,T[M++]=I,T[M++]=R}}y.version=g;let A=r.get(p);A&&e.remove(A),r.set(p,y)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Fw(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ow(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Bw(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let y=o.attributes.position.count*S,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*T*4*f),_=new Ar(A,y,T,f);_.type=sn,_.needsUpdate=!0;let M=S*4;for(let E=0;E<f;E++){let I=m[E],N=g[E],B=x[E],L=y*T*4*E;for(let G=0;G<I.count;G++){let X=G*M;d===!0&&(s.fromBufferAttribute(I,G),A[L+X+0]=s.x,A[L+X+1]=s.y,A[L+X+2]=s.z,A[L+X+3]=0),p===!0&&(s.fromBufferAttribute(N,G),A[L+X+4]=s.x,A[L+X+5]=s.y,A[L+X+6]=s.z,A[L+X+7]=0),v===!0&&(s.fromBufferAttribute(B,G),A[L+X+8]=s.x,A[L+X+9]=s.y,A[L+X+10]=s.z,A[L+X+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new se(y,T)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function zw(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var kw={[Yf]:"LINEAR_TONE_MAPPING",[Zf]:"REINHARD_TONE_MAPPING",[Jf]:"CINEON_TONE_MAPPING",[Kf]:"ACES_FILMIC_TONE_MAPPING",[jf]:"AGX_TONE_MAPPING",[Qf]:"NEUTRAL_TONE_MAPPING",[$f]:"CUSTOM_TONE_MAPPING"};function Gw(i,e,t,n,s,r){let a=new rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $e;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let f=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Rt(h,f),d=new gs(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,x=null,S=[],y=!1;this.setSize=function(T,A){a.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let _=0;_<S.length;_++){let M=S[_];M.setSize&&M.setSize(T,A)}},this.setEffects=function(T){S=T,y=S.length>0&&S[0].isRenderPass===!0;let A=a.width,_=a.height;S.length>0&&o===null&&(o=new rn(A,_,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(A,_,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(R=>R.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new zi(A,_),r===!0&&(c.format=Hi,c.type=$s)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let R=0;R<S.length;R++){let E=S[R];E.setSize&&E.setSize(A,_),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(T,A){if(m||T.toneMapping===bi&&S.length===0)return!1;if(x=A,A!==null){let _=A.width,M=A.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return y===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=bi,!0},this.hasRenderPass=function(){return y},this.end=function(T,A){T.toneMapping=g,m=!0;let _=a,M=o;for(let R=0;R<S.length;R++){let E=S[R];E.enabled!==!1&&(E.render(T,M,_,A),E.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,f.defines={},ot.getTransfer(p)===_t&&(f.defines.SRGB_TRANSFER="");let R=kw[v];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(x),T.render(u,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var $x=new Ht,jx=new zi(1,1),Qx=new Va(1),e_=new Ar,t_=new Tr,n_=new Gs,Ix=[],Px=[],Lx=new Float32Array(16),Dx=new Float32Array(9),Nx=new Float32Array(4);function Eo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ix[s];if(r===void 0&&(r=new Float32Array(s),Ix[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gd(i,e){let t=Px[e];t===void 0&&(t=new Int32Array(e),Px[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Ww(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Xw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function qw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,n))return;Nx.set(n),i.uniformMatrix2fv(this.addr,!1,Nx),$t(t,n)}}function Yw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,n))return;Dx.set(n),i.uniformMatrix3fv(this.addr,!1,Dx),$t(t,n)}}function Zw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,n))return;Lx.set(n),i.uniformMatrix4fv(this.addr,!1,Lx),$t(t,n)}}function Jw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function $w(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function jw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Qw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function eA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function tA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function nA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function vd(i){return i.version===0&&(i.compareFunction=hd,i.needsUpdate=!0),i}function iA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vd(jx):r=$x,t.setTexture2D(e||r,s)}function sA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||t_,s)}function rA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vd(Qx):r=n_,t.setTextureCube(e||r,s)}function aA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||e_,s)}function oA(i){switch(i){case 5126:return Vw;case 35664:return Hw;case 35665:return Ww;case 35666:return Xw;case 35674:return qw;case 35675:return Yw;case 35676:return Zw;case 5124:case 35670:return Jw;case 35667:case 35671:return Kw;case 35668:case 35672:return $w;case 35669:case 35673:return jw;case 5125:return Qw;case 36294:return eA;case 36295:return tA;case 36296:return nA;case 35678:case 36198:case 36298:case 36306:case 35682:return iA;case 35679:case 36299:case 36307:return sA;case 35680:case 36300:case 36308:case 36293:return rA;case 36289:case 36303:case 36311:case 36292:return aA}}function lA(i,e){i.uniform1fv(this.addr,e)}function cA(i,e){let t=Eo(e,this.size,2);i.uniform2fv(this.addr,t)}function hA(i,e){let t=Eo(e,this.size,3);i.uniform3fv(this.addr,t)}function uA(i,e){let t=Eo(e,this.size,4);i.uniform4fv(this.addr,t)}function fA(i,e){let t=Eo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dA(i,e){let t=Eo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pA(i,e){let t=Eo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mA(i,e){i.uniform1iv(this.addr,e)}function gA(i,e){i.uniform2iv(this.addr,e)}function vA(i,e){i.uniform3iv(this.addr,e)}function xA(i,e){i.uniform4iv(this.addr,e)}function _A(i,e){i.uniform1uiv(this.addr,e)}function yA(i,e){i.uniform2uiv(this.addr,e)}function MA(i,e){i.uniform3uiv(this.addr,e)}function SA(i,e){i.uniform4uiv(this.addr,e)}function bA(i,e,t){let n=this.cache,s=e.length,r=gd(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vd(jx):a=$x;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function wA(i,e,t){let n=this.cache,s=e.length,r=gd(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||t_,r[a])}function AA(i,e,t){let n=this.cache,s=e.length,r=gd(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vd(Qx):a=n_;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function TA(i,e,t){let n=this.cache,s=e.length,r=gd(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||e_,r[a])}function EA(i){switch(i){case 5126:return lA;case 35664:return cA;case 35665:return hA;case 35666:return uA;case 35674:return fA;case 35675:return dA;case 35676:return pA;case 5124:case 35670:return mA;case 35667:case 35671:return gA;case 35668:case 35672:return vA;case 35669:case 35673:return xA;case 5125:return _A;case 36294:return yA;case 36295:return MA;case 36296:return SA;case 35678:case 36198:case 36298:case 36306:case 35682:return bA;case 35679:case 36299:case 36307:return wA;case 35680:case 36300:case 36308:case 36293:return AA;case 36289:case 36303:case 36311:case 36292:return TA}}var Fm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=oA(t.type)}},Om=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=EA(t.type)}},Bm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Nm=/(\w+)(\])?(\[|\.)?/g;function Ux(i,e){i.seq.push(e),i.map[e.id]=e}function RA(i,e,t){let n=i.name,s=n.length;for(Nm.lastIndex=0;;){let r=Nm.exec(n),a=Nm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ux(t,c===void 0?new Fm(o,i,e):new Om(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Bm(o),Ux(t,f)),t=f}}}var Ao=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);RA(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fx(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var CA=37297,IA=0;function PA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ox=new Ke;function LA(i){ot._getMatrix(Ox,ot.workingColorSpace,i);let e=`mat3( ${Ox.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case La:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bx(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+PA(i.getShaderSource(e),o)}else return r}function DA(i,e){let t=LA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var NA={[Yf]:"Linear",[Zf]:"Reinhard",[Jf]:"Cineon",[Kf]:"ACESFilmic",[jf]:"AgX",[Qf]:"Neutral",[$f]:"Custom"};function UA(i,e){let t=NA[e];return t===void 0?(we("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var md=new P;function FA(){ot.getLuminanceCoefficients(md);let i=md.x.toFixed(4),e=md.y.toFixed(4),t=md.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xh).join(`
`)}function BA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xh(i){return i!==""}function zx(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kx(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kA=/^[ \t]*#include +<([\w\d./]+)>/gm;function zm(i){return i.replace(kA,GA)}function GA(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zm(t)}var VA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gx(i){return i.replace(VA,HA)}function HA(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vx(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var WA={[fo]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function XA(i){return WA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qA={[Ks]:"ENVMAP_MODE_REFRACTION"};function YA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ZA={[po]:"ENVMAP_BLENDING_MULTIPLY",[um]:"ENVMAP_BLENDING_MIX",[fm]:"ENVMAP_BLENDING_ADD"};function JA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ZA[i.combine]||"ENVMAP_BLENDING_NONE"}function KA(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=XA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=YA(t),f=JA(t),u=OA(t),d=BA(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(xh).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(xh).join(`
`),m.length>0&&(m+=`
`)):(v=[Vx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xh).join(`
`),m=[Vx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?it.tonemapping_pars_fragment:"",t.toneMapping!==bi?UA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,DA("linearToOutputTexel",t.outputColorSpace),FA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xh).join(`
`)),a=zm(a),a=zx(a,t),a=kx(a,t),o=zm(o),o=zx(o,t),o=kx(o,t),a=Gx(a),o=Gx(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+a,S=g+m+o,y=Fx(s,s.VERTEX_SHADER,x),T=Fx(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(T)||"",L=I.trim(),G=N.trim(),X=B.trim(),z=!0,ae=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let W=Bx(s,y,"vertex"),ee=Bx(s,T,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+W+`
`+ee)}else L!==""?we("WebGLProgram: Program Info Log:",L):(G===""||X==="")&&(ae=!1);ae&&(E.diagnostics={runnable:z,programLog:L,vertexShader:{log:G,prefix:v},fragmentShader:{log:X,prefix:m}})}s.deleteShader(y),s.deleteShader(T),_=new Ao(s,p),M=zA(s,p)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,CA)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=IA++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var $A=0,km=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gm(e),t.set(e,n)),n}},Gm=class{constructor(e){this.id=$A++,this.code=e,this.usedTimes=0}};function jA(i){return i===xs||i===bo||i===wo}function QA(i,e,t,n,s,r){let a=new Er,o=new km,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,R,E,I,N){let B=E.fog,L=I.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||G,X),ae=u[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&we("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let ee=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ie=ee!==void 0?ee.length:0,Y=0;L.morphAttributes.position!==void 0&&(Y=1),L.morphAttributes.normal!==void 0&&(Y=2),L.morphAttributes.color!==void 0&&(Y=3);let re,O,J,te;if(ae){let Ce=wi[ae];re=Ce.vertexShader,O=Ce.fragmentShader}else{re=_.vertexShader,O=_.fragmentShader;let Ce=o.getVertexShaderStage(_),wt=o.getFragmentShaderStage(_);o.update(_,Ce,wt),J=Ce.id,te=wt.id}let oe=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Te=I.isInstancedMesh===!0,je=I.isBatchedMesh===!0,Ne=!!_.map,We=!!_.matcap,Ze=!!z,j=Ze&&z.isPMREMTexture===!0,he=!!_.aoMap,de=!!_.lightMap,Ee=!!_.bumpMap&&_.wireframe===!1,ye=!!_.normalMap,Qe=!!_.displacementMap,De=!!_.emissiveMap,rt=!!_.metalnessMap,at=!!_.roughnessMap,ut=_.anisotropy>0,F=_.clearcoat>0,kt=_.diffuseRoughness>0,tt=_.dispersion>0,pt=_.retroreflectivity>0,me=_.iridescence>0,St=_.sheen>0,Ve=_.transmission>0,Xe=ut&&!!_.anisotropyMap,C=F&&!!_.clearcoatMap,b=F&&!!_.clearcoatNormalMap,V=F&&!!_.clearcoatRoughnessMap,ce=kt&&!!_.diffuseRoughnessMap,ne=me&&!!_.iridescenceMap,ge=me&&!!_.iridescenceThicknessMap,Se=St&&!!_.sheenColorMap,K=St&&!!_.sheenRoughnessMap,$=!!_.specularMap,xe=!!_.specularColorMap,D=!!_.specularIntensityMap,Q=Ve&&!!_.transmissionMap,Z=Ve&&!!_.thicknessMap,_e=!!_.gradientMap,pe=!!_.alphaMap,ve=_.alphaTest>0,Ge=!!_.alphaHash,st=!!_.extensions,fe=bi;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(fe=i.toneMapping);let He=j?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,nt={shaderID:ae,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:O,defines:_.defines,customVertexShaderID:J,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:je,batchingColor:je&&I._colorsTexture!==null,instancing:Te,instancingColor:Te&&I.instanceColor!==null,instancingMorph:Te&&I.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:We,envMap:Ze,envMapMode:Ze&&z.mapping,envMapPMREM:j,envMapMaxLod:j?He.length-1:null,envMapSize:j?He[0].width:null,aoMap:he,lightMap:de,bumpMap:Ee,normalMap:ye,displacementMap:Qe,emissiveMap:De,normalMapObjectSpace:ye&&_.normalMapType===xm,normalMapTangentSpace:ye&&_.normalMapType===Wi,packedNormalMap:ye&&_.normalMapType===Wi&&jA(_.normalMap.format),metalnessMap:rt,roughnessMap:at,anisotropy:ut,anisotropyMap:Xe,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:kt,diffuseRoughnessMap:ce,dispersion:tt,retroreflection:pt,iridescence:me,iridescenceMap:ne,iridescenceThicknessMap:ge,sheen:St,sheenColorMap:Se,sheenRoughnessMap:K,specularMap:$,specularColorMap:xe,specularIntensityMap:D,transmission:Ve,transmissionMap:Q,thicknessMap:Z,gradientMap:_e,opaque:_.transparent===!1&&_.blending===zr&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:ve,alphaHash:Ge,combine:_.combine,mapUv:Ne&&d(_.map.channel),aoMapUv:he&&d(_.aoMap.channel),lightMapUv:de&&d(_.lightMap.channel),bumpMapUv:Ee&&d(_.bumpMap.channel),normalMapUv:ye&&d(_.normalMap.channel),displacementMapUv:Qe&&d(_.displacementMap.channel),emissiveMapUv:De&&d(_.emissiveMap.channel),metalnessMapUv:rt&&d(_.metalnessMap.channel),roughnessMapUv:at&&d(_.roughnessMap.channel),anisotropyMapUv:Xe&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(_.sheenRoughnessMap.channel),specularMapUv:$&&d(_.specularMap.channel),specularColorMapUv:xe&&d(_.specularColorMap.channel),specularIntensityMapUv:D&&d(_.specularIntensityMap.channel),transmissionMapUv:Q&&d(_.transmissionMap.channel),thicknessMapUv:Z&&d(_.thicknessMap.channel),alphaMapUv:pe&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ye||ut),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ne||pe),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&ye===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Y,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&ot.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:De&&_.emissiveMap.isVideoTexture===!0&&ot.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===In,flipSided:_.side===yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function v(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let M=u[_.type],R;if(M){let E=wi[M];R=Im.clone(E.uniforms)}else R=_.uniforms;return R}function S(_,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new KA(i,M,_,s),c.push(R),h.set(M,R)),R}function y(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:A}}function eT(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wx(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,m,g){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[e]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=p,x.materialVariant=a(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=m,x.group=g),e++,x}function l(u,d,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);let S=o(u,d,p,v,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(u,d,p,v,m,g){let x=o(u,d,p,v,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,d){t.length>1&&t.sort(u||tT),n.length>1&&n.sort(d||Hx),s.length>1&&s.sort(d||Hx)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function nT(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wx,i.set(n,[a])):s>=r.length?(a=new Wx,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function iT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ie};break;case"SpotLight":t={position:new P,direction:new P,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function sT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rT=0;function aT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function oT(i){let e=new iT,t=sT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Je,a=new Je;function o(c){let h=0,f=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,x=0,S=0,y=0,T=0,A=0,_=0,M=0,R=0,E=0;c.sort(aT);for(let N=0,B=c.length;N<B;N++){let L=c[N],G=L.color,X=L.intensity,z=L.distance,ae=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===xs?ae=L.shadow.map.texture:ae=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*X,f+=G.g*X,u+=G.b*X;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],X);E++}else if(L.isSunLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ee=L.shadow,ie=t.get(L);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[p]=ie,n.sunShadowMap[p]=ae;let Y=ee.getViewportCount();for(let re=0;re<Y;re++)n.sunShadowMatrix[v+re]=ee.getMatrix(re),n.sunShadowCascade[v+re]=ee._cascadeData[re];v+=Y,p++}n.sun[d]=W,d++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ee=L.shadow,ie=t.get(L);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=ae,n.directionalShadowMatrix[m]=L.shadow.matrix,T++}n.directional[m]=W,m++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(G).multiplyScalar(X),W.distance=z,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[x]=W;let ee=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,ee.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[x]=ee.matrix,L.castShadow){let ie=t.get(L);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,n.spotShadow[x]=ie,n.spotShadowMap[x]=ae,_++}x++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(G).multiplyScalar(X),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=W,S++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let ee=L.shadow,ie=t.get(L);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=ae,n.pointShadowMatrix[g]=L.shadow.matrix,A++}n.point[g]=W,g++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(X),W.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[y]=W,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==S||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==A||I.numSpotShadows!==_||I.numSpotMaps!==M||I.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=x,I.rectAreaLength=S,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=A,I.numSpotShadows=_,I.numSpotMaps=M,I.numLightProbes=E,n.version=rT++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let y=c[x];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Xx(i){let e=new oT(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lT(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Xx(i),e.set(s,[o])):r>=a.length?(o=new Xx(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var cT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hT=`uniform sampler2D shadow_pass;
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
}`,uT=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],fT=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],qx=new Je,vh=new P,Um=new P;function dT(i,e,t){let n=new Bi,s=new se,r=new se,a=new ft,o=new to,l=new no,c={},h=t.maxTextureSize,f={[vs]:yn,[yn]:vs,[In]:In},u=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:cT,fragmentShader:hT}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new $e;p.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Rt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let g=this.type;this.render=function(A,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===qp&&(we("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fo);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Zs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=g!==this.type;B&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=A.length;L<G;L++){let X=A[L],z=X.shadow;if(z===void 0){we("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ae=z.getFrameExtents();s.multiply(ae),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Br){if(X.isPointLight){we("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new rn(s.x,s.y,{format:xs,type:Bn,minFilter:At,magFilter:At,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new zi(s.x,s.y,sn),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=Fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It}else X.isPointLight?(z.map=new To(s.x),z.map.depthTexture=new Va(s.x,Jn)):(z.map=new rn(s.x,s.y),z.map.depthTexture=new zi(s.x,s.y,Jn)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=Fi,this.type===fo?(z.map.depthTexture.compareFunction=W?cd:ld,z.map.depthTexture.minFilter=At,z.map.depthTexture.magFilter=At):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let ee=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,M);let ie=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let Y=0;Y<ee;Y++){let re=z.getCamera(Y);if(X.isPointLight){let O=z.camera,J=z.matrix,te=X.distance||O.far;te!==O.far&&(O.far=te,O.updateProjectionMatrix()),vh.setFromMatrixPosition(X.matrixWorld),O.position.copy(vh),Um.copy(O.position),Um.add(uT[Y]),O.up.copy(fT[Y]),O.lookAt(Um),O.updateMatrixWorld(),J.makeTranslation(-vh.x,-vh.y,-vh.z),qx.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),z._frustum.setFromProjectionMatrix(qx,O.coordinateSystem,O.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(z.map),i.clear());let O=z.getViewport(Y);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),N.viewport(a)}n=z.getFrustum(Y),y(_,M,re,X,ie,this.type)}z.isPointLightShadow!==!0&&this.type===Br&&x(z,M),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,I)};function x(A,_){let M=e.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new rn(s.x,s.y,{format:xs,type:Bn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,M,u,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,M,d,v,null)}function S(A,_,M,R){let E=null,I=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)E=I;else if(E=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=E.uuid,B=_.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let G=L[B];G===void 0&&(G=E.clone(),L[B]=G,_.addEventListener("dispose",T)),E=G}if(E.visible=_.visible,E.wireframe=_.wireframe,R===Br?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:f[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=M}return E}function y(A,_,M,R,E,I){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===Br)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let L=e.update(A),G=A.material;if(Array.isArray(G)){let X=L.groups;for(let z=0,ae=X.length;z<ae;z++){let W=X[z],ee=G[W.materialIndex];if(ee&&ee.visible){let ie=S(A,ee,R,I);A.onBeforeShadow(i,A,_,M,L,ie,W),i.renderBufferDirect(M,null,L,ie,A,W),A.onAfterShadow(i,A,_,M,L,ie,W)}}}else if(G.visible){let X=S(A,G,R,I);A.onBeforeShadow(i,A,_,M,L,X,null),i.renderBufferDirect(M,null,L,X,A,null),A.onAfterShadow(i,A,_,M,L,X,null)}}let B=A.children;for(let L=0,G=B.length;L<G;L++)y(B[L],_,M,R,E,I)}function T(A){A.target.removeEventListener("dispose",T);for(let M in c){let R=c[M],E=A.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function pT(i,e){function t(){let D=!1,Q=new ft,Z=null,_e=new ft(0,0,0,0);return{setMask:function(pe){Z!==pe&&!D&&(i.colorMask(pe,pe,pe,pe),Z=pe)},setLocked:function(pe){D=pe},setClear:function(pe,ve,Ge,st,fe){fe===!0&&(pe*=st,ve*=st,Ge*=st),Q.set(pe,ve,Ge,st),_e.equals(Q)===!1&&(i.clearColor(pe,ve,Ge,st),_e.copy(Q))},reset:function(){D=!1,Z=null,_e.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,Z=null,_e=null,pe=null;return{setReversed:function(ve){if(Q!==ve){let Ge=e.get("EXT_clip_control");ve?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Q=ve;let st=pe;pe=null,this.setClear(st)}},getReversed:function(){return Q},setTest:function(ve){ve?le(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(ve){Z!==ve&&!D&&(i.depthMask(ve),Z=ve)},setFunc:function(ve){if(Q&&(ve=px[ve]),_e!==ve){switch(ve){case vl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=ve}},setLocked:function(ve){D=ve},setClear:function(ve){pe!==ve&&(pe=ve,Q&&(ve=1-ve),i.clearDepth(ve))},reset:function(){D=!1,Z=null,_e=null,pe=null,Q=!1}}}function s(){let D=!1,Q=null,Z=null,_e=null,pe=null,ve=null,Ge=null,st=null,fe=null;return{setTest:function(He){D||(He?le(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(He){Q!==He&&!D&&(i.stencilMask(He),Q=He)},setFunc:function(He,nt,Ce){(Z!==He||_e!==nt||pe!==Ce)&&(i.stencilFunc(He,nt,Ce),Z=He,_e=nt,pe=Ce)},setOp:function(He,nt,Ce){(ve!==He||Ge!==nt||st!==Ce)&&(i.stencilOp(He,nt,Ce),ve=He,Ge=nt,st=Ce)},setLocked:function(He){D=He},setClear:function(He){fe!==He&&(i.clearStencil(He),fe=He)},reset:function(){D=!1,Q=null,Z=null,_e=null,pe=null,ve=null,Ge=null,st=null,fe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],v=null,m=!1,g=null,x=null,S=null,y=null,T=null,A=null,_=null,M=new Ie(0,0,0),R=0,E=!1,I=null,N=null,B=null,L=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ae=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=ae>=1):W.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=ae>=2);let ee=null,ie={},Y=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),O=new ft().fromArray(Y),J=new ft().fromArray(re);function te(D,Q,Z,_e){let pe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(D,ve),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<Z;Ge++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(Q+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ve}let oe={};oe[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(br),Ee(!1),ye(Gf),le(i.CULL_FACE),he(Zs);function le(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Te(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function je(D,Q){return u[D]!==Q?(i.bindFramebuffer(D,Q),u[D]=Q,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Q),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ne(D,Q){let Z=p,_e=!1;if(D){Z=d.get(Q),Z===void 0&&(Z=[],d.set(Q,Z));let pe=D.textures;if(Z.length!==pe.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ge=pe.length;ve<Ge;ve++)Z[ve]=i.COLOR_ATTACHMENT0+ve;Z.length=pe.length,_e=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,_e=!0);_e&&i.drawBuffers(Z)}function We(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let Ze={[Js]:i.FUNC_ADD,[Zp]:i.FUNC_SUBTRACT,[Jp]:i.FUNC_REVERSE_SUBTRACT};Ze[Kp]=i.MIN,Ze[$p]=i.MAX;let j={[jp]:i.ZERO,[Qp]:i.ONE,[em]:i.SRC_COLOR,[Xf]:i.SRC_ALPHA,[am]:i.SRC_ALPHA_SATURATE,[sm]:i.DST_COLOR,[nm]:i.DST_ALPHA,[tm]:i.ONE_MINUS_SRC_COLOR,[qf]:i.ONE_MINUS_SRC_ALPHA,[rm]:i.ONE_MINUS_DST_COLOR,[im]:i.ONE_MINUS_DST_ALPHA,[om]:i.CONSTANT_COLOR,[lm]:i.ONE_MINUS_CONSTANT_COLOR,[cm]:i.CONSTANT_ALPHA,[hm]:i.ONE_MINUS_CONSTANT_ALPHA};function he(D,Q,Z,_e,pe,ve,Ge,st,fe,He){if(D===Zs){m===!0&&(Te(i.BLEND),m=!1);return}if(m===!1&&(le(i.BLEND),m=!0),D!==Yp){if(D!==g||He!==E){if((x!==Js||T!==Js)&&(i.blendEquation(i.FUNC_ADD),x=Js,T=Js),He)switch(D){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vf:i.blendFunc(i.ONE,i.ONE);break;case Hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",D);break}else switch(D){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hf:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wf:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",D);break}S=null,y=null,A=null,_=null,M.set(0,0,0),R=0,g=D,E=He}return}pe=pe||Q,ve=ve||Z,Ge=Ge||_e,(Q!==x||pe!==T)&&(i.blendEquationSeparate(Ze[Q],Ze[pe]),x=Q,T=pe),(Z!==S||_e!==y||ve!==A||Ge!==_)&&(i.blendFuncSeparate(j[Z],j[_e],j[ve],j[Ge]),S=Z,y=_e,A=ve,_=Ge),(st.equals(M)===!1||fe!==R)&&(i.blendColor(st.r,st.g,st.b,fe),M.copy(st),R=fe),g=D,E=!1}function de(D,Q){D.side===In?Te(i.CULL_FACE):le(i.CULL_FACE);let Z=D.side===yn;Q&&(Z=!Z),Ee(Z),D.blending===zr&&D.transparent===!1?he(Zs):he(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let _e=D.stencilWrite;o.setTest(_e),_e&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),De(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function ye(D){D!==Wp?(le(i.CULL_FACE),D!==N&&(D===Gf?i.cullFace(i.BACK):D===Xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),N=D}function Qe(D){D!==B&&(z&&i.lineWidth(D),B=D)}function De(D,Q,Z){D?(le(i.POLYGON_OFFSET_FILL),(L!==Q||G!==Z)&&(L=Q,G=Z,a.getReversed()&&(Q=-Q,Z=-Z),i.polygonOffset(Q,Z))):Te(i.POLYGON_OFFSET_FILL)}function rt(D){D?le(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function at(D){D===void 0&&(D=i.TEXTURE0+X-1),ee!==D&&(i.activeTexture(D),ee=D)}function ut(D,Q,Z){Z===void 0&&(ee===null?Z=i.TEXTURE0+X-1:Z=ee);let _e=ie[Z];_e===void 0&&(_e={type:void 0,texture:void 0},ie[Z]=_e),(_e.type!==D||_e.texture!==Q)&&(ee!==Z&&(i.activeTexture(Z),ee=Z),i.bindTexture(D,Q||oe[D]),_e.type=D,_e.texture=Q)}function F(){let D=ie[ee];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(D){ke("WebGLState:",D)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(D){ke("WebGLState:",D)}}function pt(){try{i.texSubImage2D(...arguments)}catch(D){ke("WebGLState:",D)}}function me(){try{i.texSubImage3D(...arguments)}catch(D){ke("WebGLState:",D)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ke("WebGLState:",D)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ke("WebGLState:",D)}}function Xe(){try{i.texStorage2D(...arguments)}catch(D){ke("WebGLState:",D)}}function C(){try{i.texStorage3D(...arguments)}catch(D){ke("WebGLState:",D)}}function b(){try{i.texImage2D(...arguments)}catch(D){ke("WebGLState:",D)}}function V(){try{i.texImage3D(...arguments)}catch(D){ke("WebGLState:",D)}}function ce(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function ne(D,Q){f[D]!==Q&&(i.pixelStorei(D,Q),f[D]=Q)}function ge(D){O.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),O.copy(D))}function Se(D){J.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),J.copy(D))}function K(D,Q){let Z=c.get(Q);Z===void 0&&(Z=new WeakMap,c.set(Q,Z));let _e=Z.get(D);_e===void 0&&(_e=i.getUniformBlockIndex(Q,D.name),i.uniformBlockBinding(Q,_e,_e),Z.set(D,_e))}function $(D,Q,Z){let pe=c.get(Q).get(D);l[pe]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,Z),l[pe]=Z)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ee=null,ie={},u={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,x=null,S=null,y=null,T=null,A=null,_=null,M=new Ie(0,0,0),R=0,E=!1,I=null,N=null,B=null,L=null,G=null,O.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Te,bindFramebuffer:je,drawBuffers:Ne,useProgram:We,setBlending:he,setMaterial:de,setFlipSided:Ee,setCullFace:ye,setLineWidth:Qe,setPolygonOffset:De,setScissorTest:rt,activeTexture:at,bindTexture:ut,unbindTexture:F,compressedTexImage2D:kt,compressedTexImage3D:tt,texImage2D:b,texImage3D:V,pixelStorei:ne,getParameter:ce,updateUBOMapping:K,uniformBlockBinding:$,texStorage2D:Xe,texStorage3D:C,texSubImage2D:pt,texSubImage3D:me,compressedTexSubImage2D:St,compressedTexSubImage3D:Ve,scissor:ge,viewport:Se,reset:xe}}function mT(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):Da("canvas")}function x(C,b,V){let ce=1,ne=Xe(C);if((ne.width>V||ne.height>V)&&(ce=V/Math.max(ne.width,ne.height)),ce<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(ce*ne.width),Se=Math.floor(ce*ne.height);u===void 0&&(u=g(ge,Se));let K=b?g(ge,Se):u;return K.width=ge,K.height=Se,K.getContext("2d").drawImage(C,0,0,ge,Se),we("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ge+"x"+Se+")."),K}else return"data"in C&&we("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function S(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,b,V,ce,ne,ge=!1){if(C!==null){if(i[C]!==void 0)return i[C];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Se;ce&&(Se=e.get("EXT_texture_norm16"),Se||we("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8),V===i.UNSIGNED_SHORT&&Se&&(K=Se.R16_EXT),V===i.SHORT&&Se&&(K=Se.R16_SNORM_EXT)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),b===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8),V===i.UNSIGNED_SHORT&&Se&&(K=Se.RG16_EXT),V===i.SHORT&&Se&&(K=Se.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_SHORT&&Se&&(K=Se.RGB16_EXT),V===i.SHORT&&Se&&(K=Se.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),b===i.RGBA){let $=ge?La:ot.getTransfer(ne);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=$===_t?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Se&&(K=Se.RGBA16_EXT),V===i.SHORT&&Se&&(K=Se.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(C,b){let V;return C?b===null||b===Jn||b===$s?V=i.DEPTH24_STENCIL8:b===sn?V=i.DEPTH32F_STENCIL8:b===Gr&&(V=i.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Jn||b===$s?V=i.DEPTH_COMPONENT24:b===sn?V=i.DEPTH_COMPONENT32F:b===Gr&&(V=i.DEPTH_COMPONENT16),V}function M(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==It&&C.minFilter!==At?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){let b=new WeakRef(C);n.get(C).__ref=b,p.add(b),v.register(C,b,b)}function E(C){let b=n.get(C).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function I(C){B(C.target)}function N(C){L(C.target)}function B(C){C.removeEventListener("dispose",I),E(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function L(C){C.removeEventListener("dispose",N),E(C),ae(C)}function G(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):B(b))}p.clear(),f.clear()}function X(C){let b=n.get(C);if(b.__webglInit===void 0)return;let V=C.source,ce=d.get(V);if(ce){let ne=ce[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&z(C),Object.keys(ce).length===0&&d.delete(V)}n.remove(C)}function z(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let V=C.source,ce=d.get(V);delete ce[b.__cacheKey],a.memory.textures--}function ae(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&B(V),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let ge=0;ge<b.__webglFramebuffer[ne].length;ge++)i.deleteFramebuffer(b.__webglFramebuffer[ne][ge]);else i.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[ne]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ce=C.textures;for(let ne=0,ge=ce.length;ne<ge;ne++){let Se=n.get(ce[ne]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(ce[ne])}n.remove(C)}let W=0;function ee(){W=0}function ie(){return W}function Y(C){W=C}function re(){let C=W;return C>=s.maxTextures&&we("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function O(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function J(C,b){let V=n.get(C);if(C.isVideoTexture&&St(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let ce=C.image;if(ce===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{de(V,C,b);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function te(C,b){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){de(V,C,b);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function oe(C,b){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){de(V,C,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function le(C,b){let V=n.get(C);if(C.version>0&&V.__version!==C.version){Ee(V,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let Te={[Fs]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},je={[It]:i.NEAREST,[ed]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[At]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Ne={[ym]:i.NEVER,[hd]:i.ALWAYS,[Mm]:i.LESS,[ld]:i.LEQUAL,[Sm]:i.EQUAL,[cd]:i.GEQUAL,[bm]:i.GREATER,[wm]:i.NOTEQUAL};function We(C,b){if(b.type===sn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===At||b.magFilter===vo||b.magFilter===kr||b.magFilter===ii||b.minFilter===At||b.minFilter===vo||b.minFilter===kr||b.minFilter===ii)&&we("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Te[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Te[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Te[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,je[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,je[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ne[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===It||b.minFilter!==kr&&b.minFilter!==ii||b.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ze(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",I),R(b));let ce=b.source,ne=d.get(ce);ne===void 0&&(ne={},d.set(ce,ne));let ge=O(b);if(ge!==C.__cacheKey){ne[ge]===void 0&&(ne[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ne[ge].usedTimes++;let Se=ne[C.__cacheKey];Se!==void 0&&(ne[C.__cacheKey].usedTimes--,Se.usedTimes===0&&z(b)),C.__cacheKey=ge,C.__webglTexture=ne[ge].texture}return V}function j(C,b,V){return Math.floor(Math.floor(C/V)/b)}function he(C,b,V,ce){let ge=C.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,ce,b.data);else{ge.sort((D,Q)=>D.start-Q.start);let Se=0;for(let D=1;D<ge.length;D++){let Q=ge[Se],Z=ge[D],_e=Q.start+Q.count,pe=j(Z.start,b.width,4),ve=j(Q.start,b.width,4);Z.start<=_e+1&&pe===ve&&j(Z.start+Z.count-1,b.width,4)===pe?Q.count=Math.max(Q.count,Z.start+Z.count-Q.start):(++Se,ge[Se]=Z)}ge.length=Se+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let D=0,Q=ge.length;D<Q;D++){let Z=ge[D],_e=Math.floor(Z.start/4),pe=Math.ceil(Z.count/4),ve=_e%b.width,Ge=Math.floor(_e/b.width),st=pe,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,ve,Ge,st,fe,V,ce,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function de(C,b,V){let ce=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ce=i.TEXTURE_3D);let ne=Ze(C,b),ge=b.source;t.bindTexture(ce,C.__webglTexture,i.TEXTURE0+V);let Se=n.get(ge);if(ge.version!==Se.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let fe=ot.getPrimaries(ot.workingColorSpace),He=b.colorSpace===si?null:ot.getPrimaries(b.colorSpace),nt=b.colorSpace===si||fe===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let $=x(b.image,!1,s.maxTextureSize);$=Ve(b,$);let xe=r.convert(b.format,b.colorSpace),D=r.convert(b.type),Q=A(b.internalFormat,xe,D,b.normalized,b.colorSpace,b.isVideoTexture);We(ce,b);let Z,_e=b.mipmaps,pe=b.isVideoTexture!==!0,ve=Se.__version===void 0||ne===!0,Ge=ge.dataReady,st=M(b,$);if(b.isDepthTexture)Q=_(b.format===Hi,b.type),ve&&(pe?t.texStorage2D(i.TEXTURE_2D,1,Q,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,Q,$.width,$.height,0,xe,D,null));else if(b.isDataTexture)if(_e.length>0){pe&&ve&&t.texStorage2D(i.TEXTURE_2D,st,Q,_e[0].width,_e[0].height);for(let fe=0,He=_e.length;fe<He;fe++)Z=_e[fe],pe?Ge&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Z.width,Z.height,xe,D,Z.data):t.texImage2D(i.TEXTURE_2D,fe,Q,Z.width,Z.height,0,xe,D,Z.data);b.generateMipmaps=!1}else pe?(ve&&t.texStorage2D(i.TEXTURE_2D,st,Q,$.width,$.height),Ge&&he(b,$,xe,D)):t.texImage2D(i.TEXTURE_2D,0,Q,$.width,$.height,0,xe,D,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){pe&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,Q,_e[0].width,_e[0].height,$.depth);for(let fe=0,He=_e.length;fe<He;fe++)if(Z=_e[fe],b.format!==cn)if(xe!==null)if(pe){if(Ge)if(b.layerUpdates.size>0){let nt=dd(Z.width,Z.height,b.format,b.type);for(let Ce of b.layerUpdates){let wt=Z.data.subarray(Ce*nt/Z.data.BYTES_PER_ELEMENT,(Ce+1)*nt/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Ce,Z.width,Z.height,1,xe,wt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Z.width,Z.height,$.depth,xe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Q,Z.width,Z.height,$.depth,0,Z.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Z.width,Z.height,$.depth,xe,D,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Q,Z.width,Z.height,$.depth,0,xe,D,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{pe&&ve&&t.texStorage2D(i.TEXTURE_2D,st,Q,_e[0].width,_e[0].height);for(let fe=0,He=_e.length;fe<He;fe++)Z=_e[fe],b.format!==cn?xe!==null?pe?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,Z.width,Z.height,xe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Q,Z.width,Z.height,0,Z.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ge&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Z.width,Z.height,xe,D,Z.data):t.texImage2D(i.TEXTURE_2D,fe,Q,Z.width,Z.height,0,xe,D,Z.data)}else if(b.isDataArrayTexture)if(pe){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,Q,$.width,$.height,$.depth),Ge)if(b.layerUpdates.size>0){let fe=dd($.width,$.height,b.format,b.type);for(let He of b.layerUpdates){let nt=$.data.subarray(He*fe/$.data.BYTES_PER_ELEMENT,(He+1)*fe/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,$.width,$.height,1,xe,D,nt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,xe,D,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,$.width,$.height,$.depth,0,xe,D,$.data);else if(b.isData3DTexture)pe?(ve&&t.texStorage3D(i.TEXTURE_3D,st,Q,$.width,$.height,$.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,xe,D,$.data)):t.texImage3D(i.TEXTURE_3D,0,Q,$.width,$.height,$.depth,0,xe,D,$.data);else if(b.isFramebufferTexture){if(ve)if(pe)t.texStorage2D(i.TEXTURE_2D,st,Q,$.width,$.height);else{let fe=$.width,He=$.height;for(let nt=0;nt<st;nt++)t.texImage2D(i.TEXTURE_2D,nt,Q,fe,He,0,xe,D,null),fe>>=1,He>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let fe=i.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),$.parentNode!==fe){fe.appendChild($),f.add(b),fe.onpaint=He=>{let nt=He.changedElements;for(let Ce of f)nt.includes(Ce.image)&&(Ce.needsUpdate=!0)},fe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let nt=i.RGBA,Ce=i.RGBA,wt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,nt,Ce,wt,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(pe&&ve){let fe=Xe(_e[0]);t.texStorage2D(i.TEXTURE_2D,st,Q,fe.width,fe.height)}for(let fe=0,He=_e.length;fe<He;fe++)Z=_e[fe],pe?Ge&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,xe,D,Z):t.texImage2D(i.TEXTURE_2D,fe,Q,xe,D,Z);b.generateMipmaps=!1}else if(pe){if(ve){let fe=Xe($);t.texStorage2D(i.TEXTURE_2D,st,Q,fe.width,fe.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,D,$)}else t.texImage2D(i.TEXTURE_2D,0,Q,xe,D,$);S(b)&&b.mipmapsAutoUpdate===!0&&y(ce),Se.__version=ge.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ee(C,b,V){if(b.image.length!==6)return;let ce=Ze(C,b),ne=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let ge=n.get(ne);if(ne.version!==ge.__version||ce===!0){t.activeTexture(i.TEXTURE0+V);let Se=ot.getPrimaries(ot.workingColorSpace),K=b.colorSpace===si?null:ot.getPrimaries(b.colorSpace),$=b.colorSpace===si||Se===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let xe=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let Ce=0;Ce<6;Ce++)!xe&&!D?Q[Ce]=x(b.image[Ce],!0,s.maxCubemapSize):Q[Ce]=D?b.image[Ce].image:b.image[Ce],Q[Ce]=Ve(b,Q[Ce]);let Z=Q[0],_e=r.convert(b.format,b.colorSpace),pe=r.convert(b.type),ve=A(b.internalFormat,_e,pe,b.normalized,b.colorSpace),Ge=b.isVideoTexture!==!0,st=ge.__version===void 0||ce===!0,fe=ne.dataReady,He=M(b,Z);We(i.TEXTURE_CUBE_MAP,b);let nt;if(b.isDepthTexture){if(ve=_(b.format===Hi,b.type),st)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,Z.width,Z.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ve,Z.width,Z.height,0,_e,pe,null)}else if(xe){Ge&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ve,Z.width,Z.height);for(let Ce=0;Ce<6;Ce++){nt=Q[Ce].mipmaps;for(let wt=0;wt<nt.length;wt++){let jt=nt[wt];b.format!==cn?_e!==null?Ge?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt,0,0,jt.width,jt.height,_e,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt,ve,jt.width,jt.height,0,jt.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt,0,0,jt.width,jt.height,_e,pe,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt,ve,jt.width,jt.height,0,_e,pe,jt.data)}}}else{if(nt=b.mipmaps,Ge&&st){nt.length>0&&He++;let Ce=Xe(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ve,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(D){Ge?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Q[Ce].width,Q[Ce].height,_e,pe,Q[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ve,Q[Ce].width,Q[Ce].height,0,_e,pe,Q[Ce].data);for(let wt=0;wt<nt.length;wt++){let Ts=nt[wt].image[Ce].image;Ge?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt+1,0,0,Ts.width,Ts.height,_e,pe,Ts.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt+1,ve,Ts.width,Ts.height,0,_e,pe,Ts.data)}}else{Ge?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,_e,pe,Q[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ve,_e,pe,Q[Ce]);for(let wt=0;wt<nt.length;wt++){let jt=nt[wt];Ge?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt+1,0,0,_e,pe,jt.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,wt+1,ve,_e,pe,jt.image[Ce])}}}S(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ge.__version=ne.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ye(C,b,V,ce,ne,ge){let Se=r.convert(V.format,V.colorSpace),K=r.convert(V.type),$=A(V.internalFormat,Se,K,V.normalized,V.colorSpace),xe=n.get(b),D=n.get(V);if(D.__renderTarget=b,!xe.__hasExternalTextures){let Q=Math.max(1,b.width>>ge),Z=Math.max(1,b.height>>ge);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ge,$,Q,Z,b.depth,0,Se,K,null):t.texImage2D(ne,ge,$,Q,Z,0,Se,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ne,D.__webglTexture,0,pt(b)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ne,D.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(C,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let ce=b.depthTexture,ne=ce&&ce.isDepthTexture?ce.type:null,ge=_(b.stencilBuffer,ne),Se=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(b),ge,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(b),ge,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ge,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,C)}else{let ce=b.textures;for(let ne=0;ne<ce.length;ne++){let ge=ce[ne],Se=r.convert(ge.format,ge.colorSpace),K=r.convert(ge.type),$=A(ge.internalFormat,Se,K,ge.normalized,ge.colorSpace);me(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(b),$,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(b),$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(C,b,V){let ce=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(b.depthTexture);ne.__renderTarget=b;let ge=ce?b.depthTexture.image[0]:b.depthTexture.image;(!ne.__webglTexture||ge.width!==b.width||ge.height!==b.height)&&(ge.width=b.width,ge.height=b.height,b.depthTexture.needsUpdate=!0),ce?le(b.depthTexture,0):J(b.depthTexture,0);let Se=ne.__webglTexture,K=pt(b),$=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,xe=b.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Fi)me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,$,Se,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,xe,$,Se,0);else if(b.depthTexture.format===Hi)me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,$,Se,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,xe,$,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(C){let b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ce=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ce){let ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ce.removeEventListener("dispose",ne)};ce.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=ce}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let ce=0;ce<6;ce++)De(b.__webglFramebuffer[ce],C,ce);else C.texture.mipmaps.length>0?De(b.__webglFramebuffer[0],C,0):De(b.__webglFramebuffer,C,0);else if(V){b.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ce]),b.__webglDepthbuffer[ce]===void 0)b.__webglDepthbuffer[ce]=i.createRenderbuffer(),Qe(b.__webglDepthbuffer[ce],C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Qe(b.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(C,b,V){let ce=n.get(C);b!==void 0&&ye(ce.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&rt(C)}function ut(C){let b=C.texture,V=n.get(C),ce=n.get(b);C.addEventListener("dispose",N),R(C);let ne=C.textures,ge=C.isWebGLCubeRenderTarget===!0,Se=ne.length>1;if(Se||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=b.version,a.memory.textures++),ge){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let $=0;$<b.mipmaps.length;$++)V.__webglFramebuffer[K][$]=i.createFramebuffer()}else V.__webglFramebuffer[K]=i.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)V.__webglFramebuffer[K]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Se)for(let K=0,$=ne.length;K<$;K++){let xe=n.get(ne[K]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&me(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<ne.length;K++){let $=ne[K];V.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let xe=r.convert($.format,$.colorSpace),D=r.convert($.type),Q=A($.internalFormat,xe,D,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),Z=pt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,Q,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,V.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),We(i.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)ye(V.__webglFramebuffer[K][$],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else ye(V.__webglFramebuffer[K],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let K=0,$=ne.length;K<$;K++){let xe=ne[K],D=n.get(xe),Q=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,D.__webglTexture),We(Q,xe),ye(V.__webglFramebuffer,C,xe,i.COLOR_ATTACHMENT0+K,Q,0),S(xe)&&y(Q)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ce.__webglTexture),We(K,b),b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)ye(V.__webglFramebuffer[$],C,b,i.COLOR_ATTACHMENT0,K,$);else ye(V.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,K,0);S(b)?y(K):b.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&rt(C)}function F(C){let b=C.textures;for(let V=0,ce=b.length;V<ce;V++){let ne=b[V];if(S(ne)&&ne.mipmapsAutoUpdate===!0){let ge=T(C),Se=n.get(ne).__webglTexture;t.bindTexture(ge,Se),y(ge),t.unbindTexture()}}}let kt=[];function tt(C){if(C.samples>0){if(me(C)===!1){let b=C.textures,V=C.width,ce=C.height,ne=i.COLOR_BUFFER_BIT,ge=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(C),K=b.length>1;if(K)for(let xe=0;xe<b.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let xe=0;xe<b.length;xe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[xe]);let D=n.get(b[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,V,ce,0,0,V,ce,ne,i.NEAREST),l===!0&&(kt.length=0,kt.push(i.COLOR_ATTACHMENT0+xe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&kt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let xe=0;xe<b.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Se.__webglColorRenderbuffer[xe]);let D=n.get(b[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function pt(C){return Math.min(s.maxSamples,C.samples)}function me(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Ve(C,b){let V=C.colorSpace,ce=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Pa&&V!==si&&(ot.getTransfer(V)===_t?(ce!==cn||ne!==fn)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",V)),b}function Xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=ee,this.getTextureUnits=ie,this.setTextureUnits=Y,this.setTexture2D=J,this.setTexture2DArray=te,this.setTexture3D=oe,this.setTextureCube=le,this.rebindTextures=at,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=me,this.dispose=G}function i_(i,e){function t(n,s=si){let r,a=ot.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===id)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===td)return i.BYTE;if(n===nd)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===rd)return i.ALPHA;if(n===ad)return i.RGB;if(n===cn)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===Vr)return i.RED;if(n===xo)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===Oc)return i.RG_INTEGER;if(n===Bc)return i.RGBA_INTEGER;if(n===_o||n===yo||n===Mo||n===So)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zc||n===kc||n===Gc||n===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===bo||n===Zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Wc)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qc)return r.COMPRESSED_R11_EAC;if(n===Yc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return r.COMPRESSED_RG11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jc||n===Kc||n===$c||n===jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ih)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ah)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ch||n===hh||n===uh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ch)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fh||n===dh||n===wo||n===ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vT=`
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

}`,Vm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:gT,fragmentShader:vT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hm=class extends Fn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Vm,g={},x=t.getContextAttributes(),S=null,y=null,T=[],A=[],_=new se,M=null,R=null,E=new Vt;E.viewport=new ft;let I=new Vt;I.viewport=new ft;let N=[E,I],B=new Ec,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let J=T[O];return J===void 0&&(J=new Rr,T[O]=J),J.getTargetRaySpace()},this.getControllerGrip=function(O){let J=T[O];return J===void 0&&(J=new Rr,T[O]=J),J.getGripSpace()},this.getHand=function(O){let J=T[O];return J===void 0&&(J=new Rr,T[O]=J),J.getHandSpace()};function X(O){let J=A.indexOf(O.inputSource);if(J===-1)return;let te=T[J];te!==void 0&&(te.update(O.inputSource,O.frame,c||a),te.dispatchEvent({type:O.type,data:O.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ae);for(let O=0;O<T.length;O++){let J=A[O];J!==null&&(A[O]=null,T[O].disconnect(J))}L=null,G=null,m.reset();for(let O in g)delete g[O];if(e.setRenderTarget(S),d=null,u=null,f=null,s=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),R!==null){let O=R.camera;O.fov=R.fov,O.zoom=R.zoom,O.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ae),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,oe=null,le=null;x.depth&&(le=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=x.stencil?Hi:Fi,oe=x.stencil?$s:Jn);let Te={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new rn(u.textureWidth,u.textureHeight,{format:cn,type:fn,depthTexture:new zi(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let te={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new rn(d.framebufferWidth,d.framebufferHeight,{format:cn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(O){for(let J=0;J<O.removed.length;J++){let te=O.removed[J],oe=A.indexOf(te);oe>=0&&(A[oe]=null,T[oe].disconnect(te))}for(let J=0;J<O.added.length;J++){let te=O.added[J],oe=A.indexOf(te);if(oe===-1){for(let Te=0;Te<T.length;Te++)if(Te>=A.length){A.push(te),oe=Te;break}else if(A[Te]===null){A[Te]=te,oe=Te;break}if(oe===-1)break}let le=T[oe];le&&le.connect(te)}}function W(O,J){J===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(J.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let J=O.near,te=O.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(te=m.depthFar)),B.near=I.near=E.near=J,B.far=I.far=E.far=te,(L!==B.near||G!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,G=B.far),B.layers.mask=O.layers.mask|6,E.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let oe=O.parent,le=B.cameras;W(B,oe);for(let Te=0;Te<le.length;Te++)W(le[Te],oe);B.projectionMatrix.copy(E.projectionMatrix),B.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&O.isPerspectiveCamera&&(R={camera:O,fov:O.fov,zoom:O.zoom}),ee(O,B,oe)};function ee(O,J,te){te===null?O.matrix.copy(J.matrixWorld):(O.matrix.copy(te.matrixWorld),O.matrix.invert(),O.matrix.multiply(J.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(J.projectionMatrix),O.projectionMatrixInverse.copy(J.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=wr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(O){return g[O]};let ie=null;function Y(O,J){if(h=J.getViewerPose(c||a),p=J,h!==null){let te=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let oe=!1;te.length!==B.cameras.length&&(B.cameras.length=0,oe=!0);for(let Ne=0;Ne<te.length;Ne++){let We=te[Ne],Ze=null;if(d!==null)Ze=d.getViewport(We);else{let he=f.getViewSubImage(u,We);Ze=he.viewport,Ne===0&&(e.setRenderTargetTextures(y,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(y))}let j=N[Ne];j===void 0&&(j=new Vt,j.layers.enable(Ne),j.viewport=new ft,N[Ne]=j),j.matrix.fromArray(We.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(We.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ne===0&&(B.matrix.copy(j.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),oe===!0&&B.cameras.push(j)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Ne=f.getDepthInformation(te[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,s.renderState)}if(le&&le.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Ne=0;Ne<te.length;Ne++){let We=te[Ne].camera;if(We){let Ze=g[We];Ze||(Ze=new Ha,g[We]=Ze);let j=f.getCameraImage(We);Ze.sourceTexture=j}}}}for(let te=0;te<T.length;te++){let oe=A[te],le=T[te];oe!==null&&le!==void 0&&le.update(oe,J,c||a)}ie&&ie(O,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let re=new Yx;re.setAnimationLoop(Y),this.setAnimationLoop=function(O){ie=O},this.dispose=function(){}}},xT=new Je,s_=new Ke;s_.set(-1,0,0,0,1,0,0,0,1);function _T(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Cm(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),S=x.envMap,y=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(xT.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(s_),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yT(i,e,t,n){let s={},r={};function a(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,S){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(x,T);let A=e.render.frame;r[x.id]!==A&&(c(x),r[x.id]=A)}function l(x){let S=i.createBuffer(),y=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],y=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,_=y.length;A<_;A++){let M=y[A];if(Array.isArray(M))for(let R=0,E=M.length;R<E;R++)h(M[R],A,R,T);else h(M,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,y,T){if(u(x,S,y,T)===!0){let A=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let R=0;R<_.length;R++){let E=_[R],I=v(E,!0);f(E,x.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,x.__data)}}function f(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function u(x,S,y,T){let A=x.value,_=S+"_"+y;if(Array.isArray(A)){T[_]===void 0&&(T[_]=[]);let M=T[_],R=!1;for(let E=0;E<A.length;E++)d(A[E],M,E)===!0&&(R=!0);return R}return d(A,T,_)}function d(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let T=S[y];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){let S=x.uniforms,y=0,T=16;for(let _=0,M=S.length;_<M;_++){let R=Array.isArray(S[_])?S[_]:[S[_]];for(let E=0,I=R.length;E<I;E++){let N=R[E],B=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(S[_])||Array.isArray(N.value),G=y;for(let z=0,ae=B.length;z<ae;z++){let W=B[z],ee=v(W,L),ie=y%T,Y=ie%ee.boundary,re=ie+Y;y+=Y,re!==0&&T-re<ee.storage&&(y+=T-re),z===0&&(G=y),y+=ee.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((y-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let A=y%T;return A>0&&(y+=T-A),x.__size=y,x.__cache={},this}function v(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):we("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let S=x.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var MT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function ST(){return Xi===null&&(Xi=new ln(MT,16,16,xs,Bn),Xi.name="DFG_LUT",Xi.minFilter=At,Xi.magFilter=At,Xi.wrapS=En,Xi.wrapT=En,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var yh=class{constructor(e={}){let{canvas:t=Am(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,m=new Set([Bc,Oc,xo]),g=new Set([fn,Jn,Gr,$s,Uc,Fc]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,A=null,_=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,N=null,B=null,L=null,G=null;this._outputColorSpace=tn;let X=0,z=0,ae=null,W=-1,ee=null,ie=new ft,Y=new ft,re=null,O=new Ie(0),J=0,te=t.width,oe=t.height,le=1,Te=null,je=null,Ne=new ft(0,0,te,oe),We=new ft(0,0,te,oe),Ze=!1,j=new Bi,he=new ka,de=!1,Ee=!1,ye=new Je,Qe=new P,De=new ft,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ut(){return ae===null?le:1}let F=n;function kt(w,U){return t.getContext(w,U)}let tt,pt,me,St,Ve,Xe,C,b,V,ce,ne,ge,Se,K,$,xe,D,Q,Z,_e,pe,ve,Ge;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),F===null){let U="webgl2";if(F=kt(U,w),F===null)throw kt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(w){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),ke("WebGLRenderer: "+w.message),w}function st(){tt=new Nw(F),tt.init(),pe=new i_(F,tt),pt=new bw(F,tt,e,pe),me=new pT(F,tt),pt.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),B=F.createFramebuffer(),L=F.createFramebuffer(),G=F.createFramebuffer(),St=new Ow(F),Ve=new eT,Xe=new mT(F,tt,me,Ve,pt,pe,St),C=new Dw(E),b=new zM(F),ve=new Mw(F,b),V=new Uw(F,b,St,ve),ce=new zw(F,V,b,ve,St),Q=new Bw(F,pt,Xe),$=new ww(Ve),ne=new QA(E,C,tt,pt,ve,$),ge=new _T(E,Ve),Se=new nT,K=new lT(tt),D=new yw(E,C,me,ce,p,l),xe=new dT(E,ce,pt),Ge=new yT(F,St,pt,me),Z=new Sw(F,tt,St),_e=new Fw(F,tt,St),St.programs=ne.programs,E.capabilities=pt,E.extensions=tt,E.properties=Ve,E.renderLists=Se,E.shadowMap=xe,E.state=me,E.info=St}v!==fn&&(R=new Gw(v,t.width,t.height,o,s,r));let fe=new Hm(E,F);this.xr=fe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(w){w!==void 0&&(le=w,this.setSize(te,oe,!1))},this.getSize=function(w){return w.set(te,oe)},this.setSize=function(w,U,q=!0){if(fe.isPresenting){we("WebGLRenderer: Can't change size while VR device is presenting.");return}te=w,oe=U,t.width=Math.floor(w*le),t.height=Math.floor(U*le),q===!0&&(t.style.width=w+"px",t.style.height=U+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(te*le,oe*le).floor()},this.setDrawingBufferSize=function(w,U,q){te=w,oe=U,le=q,t.width=Math.floor(w*q),t.height=Math.floor(U*q),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(v===fn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){we("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(Ne)},this.setViewport=function(w,U,q,k){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,U,q,k),me.viewport(ie.copy(Ne).multiplyScalar(ut()).round())},this.getScissor=function(w){return w.copy(We)},this.setScissor=function(w,U,q,k){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,U,q,k),me.scissor(Y.copy(We).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(w){me.setScissorTest(Ze=w)},this.setOpaqueSort=function(w){Te=w},this.setTransparentSort=function(w){je=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,q=!0){let k=0;if(w){let H=!1;if(ae!==null){let be=ae.texture.format;H=m.has(be)}if(H){let be=ae.texture.type,Ue=g.has(be),Me=D.getClearColor(),Pe=D.getClearAlpha(),ze=Me.r,et=Me.g,ct=Me.b;Ue?(x[0]=ze,x[1]=et,x[2]=ct,x[3]=Pe,F.clearBufferuiv(F.COLOR,0,x)):(S[0]=ze,S[1]=et,S[2]=ct,S[3]=Pe,F.clearBufferiv(F.COLOR,0,S))}else k|=F.COLOR_BUFFER_BIT}U&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),D.dispose(),Se.dispose(),K.dispose(),Xe.dispose(),Ve.dispose(),C.dispose(),ce.dispose(),V.dispose(),ve.dispose(),Ge.dispose(),ne.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Eg),fe.removeEventListener("sessionend",Rg),ar.stop()};function He(w){w.preventDefault(),Na("WebGLRenderer: Context Lost."),I=!0}function nt(){Na("WebGLRenderer: Context Restored."),I=!1;let w=St.autoReset,U=xe.enabled,q=xe.autoUpdate,k=xe.needsUpdate,H=xe.type;st(),St.autoReset=w,xe.enabled=U,xe.autoUpdate=q,xe.needsUpdate=k,xe.type=H}function Ce(w){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wt(w){let U=w.target;U.removeEventListener("dispose",wt),jt(U)}function jt(w){Ts(w),Ve.remove(w)}function Ts(w){let U=Ve.get(w).programs;U!==void 0&&(U.forEach(function(q){ne.releaseProgram(q)}),w.isShaderMaterial&&ne.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,q,k,H,be){U===null&&(U=rt);let Ue=H.isMesh&&H.matrixWorld.determinantAffine()<0,Me=yy(w,U,q,k,H);me.setMaterial(k,Ue);let Pe=q.index,ze=1;if(k.wireframe===!0){if(Pe=V.getWireframeAttribute(q),Pe===void 0)return;ze=2}let et=q.drawRange,ct=q.attributes.position,Fe=et.start*ze,ht=(et.start+et.count)*ze;be!==null&&(Fe=Math.max(Fe,be.start*ze),ht=Math.min(ht,(be.start+be.count)*ze)),Pe!==null?(Fe=Math.max(Fe,0),ht=Math.min(ht,Pe.count)):ct!=null&&(Fe=Math.max(Fe,0),ht=Math.min(ht,ct.count));let Xt=ht-Fe;if(Xt<0||Xt===1/0)return;ve.setup(H,k,Me,q,Pe);let Et,Tt=Z;if(Pe!==null&&(Et=b.get(Pe),Tt=_e,Tt.setIndex(Et)),H.isMesh)k.wireframe===!0?(me.setLineWidth(k.wireframeLinewidth*ut()),Tt.setMode(F.LINES)):Tt.setMode(F.TRIANGLES);else if(H.isLine){let pn=k.linewidth;pn===void 0&&(pn=1),me.setLineWidth(pn*ut()),H.isLineSegments?Tt.setMode(F.LINES):H.isLineLoop?Tt.setMode(F.LINE_LOOP):Tt.setMode(F.LINE_STRIP)}else H.isPoints?Tt.setMode(F.POINTS):H.isSprite&&Tt.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let pn=H._multiDrawStarts,Oe=H._multiDrawCounts,An=H._multiDrawCount,vt=Pe?b.get(Pe).bytesPerElement:1,or=Ve.get(k).currentProgram.getUniforms();for(let mn=0;mn<An;mn++)or.setValue(F,"_gl_DrawID",mn),Tt.render(pn[mn]/vt,Oe[mn])}else if(H.isInstancedMesh)Tt.renderInstances(Fe,Xt,H.count);else if(q.isInstancedBufferGeometry){let pn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Oe=Math.min(q.instanceCount,pn);Tt.renderInstances(Fe,Xt,Oe)}else Tt.render(Fe,Xt)};function Tg(w,U,q,k){N!==null&&w.isNodeMaterial&&N.setObject(k,w),de===!0&&$.setState(w,q,!1),w.transparent===!0&&w.side===In&&w.forceSinglePass===!1?(w.side=yn,w.needsUpdate=!0,Ko(w,U,k),w.side=vs,w.needsUpdate=!0,Ko(w,U,k),w.side=In):Ko(w,U,k)}this.compile=function(w,U,q=null){q===null&&(q=w),N!==null&&N.renderStart(w,U,q),A=K.get(q),A.init(U),M.push(A),q.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),w!==q&&w.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),N!==null&&N.updateLights(A.state.lightsArray),Ee=this.localClippingEnabled,de=$.init(this.clippingPlanes,Ee),de===!0&&$.setGlobalState(this.clippingPlanes,U),N!==null&&xe.render(A.state.shadowsArray,q,U);let k=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let be=H.material;if(be)if(Array.isArray(be))for(let Ue=0;Ue<be.length;Ue++){let Me=be[Ue];Tg(Me,q,U,H),k.add(Me)}else Tg(be,q,U,H),k.add(be)}),A=M.pop(),N!==null&&N.renderEnd(),k},this.compileAsync=function(w,U,q=null){let k=this.compile(w,U,q);return new Promise(H=>{function be(){if(k.forEach(function(Ue){let Pe=Ve.get(Ue).currentProgram;(Pe===void 0||Pe.isReady())&&k.delete(Ue)}),k.size===0){H(w);return}setTimeout(be,10)}tt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let zd=null;function xy(w){zd&&zd(w)}function Eg(){ar.stop()}function Rg(){ar.start()}let ar=new Yx;ar.setAnimationLoop(xy),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(w){zd=w,fe.setAnimationLoop(w),w===null?ar.stop():ar.start()},fe.addEventListener("sessionstart",Eg),fe.addEventListener("sessionend",Rg),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(w,U);let q=fe.enabled===!0&&fe.isPresenting===!0,k=R!==null&&(ae===null||q)&&R.begin(E,ae);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(U),U=fe.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,U,ae),A=K.get(w,M.length),A.init(U),A.state.textureUnits=Xe.getTextureUnits(),M.push(A),ye.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?he.setFromArrayCamera(U):j.setFromProjectionMatrix(ye,Un,U.reversedDepth),Ee=this.localClippingEnabled,de=$.init(this.clippingPlanes,Ee),T=Se.get(w,_.length),T.init(),_.push(T),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ue=E.xr.getDepthSensingMesh();Ue!==null&&kd(Ue,U,-1/0,E.sortObjects)}kd(w,U,0,E.sortObjects),T.finish(),N!==null&&N.updateLights(A.state.lightsArray),E.sortObjects===!0&&T.sort(Te,je),at=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,at&&D.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),de===!0&&$.beginShadows();let H=A.state.shadowsArray;if(xe.render(H,w,U),de===!0&&$.endShadows(),(k&&R.hasRenderPass())===!1){let Ue=T.opaque,Me=T.transmissive;if(A.setupLights(),U.isArrayCamera){let Pe=U.cameras;if(Me.length>0)for(let ze=0,et=Pe.length;ze<et;ze++){let ct=Pe[ze];Ig(Ue,Me,w,ct)}at&&D.render(w);for(let ze=0,et=Pe.length;ze<et;ze++){let ct=Pe[ze];Cg(T,w,ct,ct.viewport)}}else Me.length>0&&Ig(Ue,Me,w,U),at&&D.render(w),Cg(T,w,U)}ae!==null&&z===0&&(Xe.updateMultisampleRenderTarget(ae),Xe.updateRenderTargetMipmap(ae)),k&&R.end(E),w.isScene===!0&&w.onAfterRender(E,w,U),ve.resetDefaultState(),W=-1,ee=null,M.pop(),M.length>0?(A=M[M.length-1],Xe.setTextureUnits(A.state.textureUnits),de===!0&&$.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,N!==null&&N.renderEnd()};function kd(w,U,q,k){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let Ue=U.isArrayCamera?he:j;if(!w.frustumCulled||w.intersectsFrustum(Ue)){k&&De.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ye);let Me=ce.update(w),Pe=w.material;Pe.visible&&T.push(w,Me,Pe,q,De.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Ue=U.isArrayCamera?he:j;if(!w.frustumCulled||w.intersectsFrustum(Ue)){let Me=ce.update(w),Pe=w.material;if(k&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),De.copy(w.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),De.copy(Me.boundingSphere.center)),De.applyMatrix4(w.matrixWorld).applyMatrix4(ye)),Array.isArray(Pe)){let ze=Me.groups;for(let et=0,ct=ze.length;et<ct;et++){let Fe=ze[et],ht=Pe[Fe.materialIndex];ht&&ht.visible&&T.push(w,Me,ht,q,De.z,Fe,U)}}else Pe.visible&&T.push(w,Me,Pe,q,De.z,null,U)}}}let be=w.children;for(let Ue=0,Me=be.length;Ue<Me;Ue++)kd(be[Ue],U,q,k)}function Cg(w,U,q,k){let{opaque:H,transmissive:be,transparent:Ue}=w;A.setupLightsView(q),de===!0&&$.setGlobalState(E.clippingPlanes,q),k&&me.viewport(ie.copy(k)),H.length>0&&Vh(H,U,q),be.length>0&&Vh(be,U,q),Ue.length>0&&Vh(Ue,U,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ig(w,U,q,k){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){let Fe=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new rn(1,1,{generateMipmaps:!0,type:Fe?Bn:fn,minFilter:ii,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let be=A.state.transmissionRenderTarget[k.id],Ue=k.viewport||ie;be.setSize(Ue.z*E.transmissionResolutionScale,Ue.w*E.transmissionResolutionScale);let Me=E.getRenderTarget(),Pe=E.getActiveCubeFace(),ze=E.getActiveMipmapLevel();E.setRenderTarget(be),E.getClearColor(O),J=E.getClearAlpha(),J<1&&E.setClearColor(16777215,.5),E.clear(),at&&D.render(q);let et=E.toneMapping;E.toneMapping=bi;let ct=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),de===!0&&$.setGlobalState(E.clippingPlanes,k),Vh(w,q,k),Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ht=0,Xt=U.length;ht<Xt;ht++){let Et=U[ht],{object:Tt,geometry:pn,material:Oe,group:An}=Et;if(Oe.side===In&&Tt.layers.test(k.layers)){let vt=Oe.side;Oe.side=yn,Oe.needsUpdate=!0,Pg(Tt,q,k,pn,Oe,An),Oe.side=vt,Oe.needsUpdate=!0,Fe=!0}}Fe===!0&&(Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be))}E.setRenderTarget(Me,Pe,ze),E.setClearColor(O,J),ct!==void 0&&(k.viewport=ct),E.toneMapping=et}function Vh(w,U,q){let k=U.isScene===!0?U.overrideMaterial:null;for(let H=0,be=w.length;H<be;H++){let Ue=w[H],{object:Me,geometry:Pe,group:ze}=Ue,et=Ue.material;et.allowOverride===!0&&k!==null&&(et=k),Me.layers.test(q.layers)&&Pg(Me,U,q,Pe,et,ze)}}function Pg(w,U,q,k,H,be){N!==null&&H.isNodeMaterial&&N.setObject(w,H),w.onBeforeRender(E,U,q,k,H,be),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(E,U,q,k,w,be),H.transparent===!0&&H.side===In&&H.forceSinglePass===!1?(H.side=yn,H.needsUpdate=!0,E.renderBufferDirect(q,U,k,H,w,be),H.side=vs,H.needsUpdate=!0,E.renderBufferDirect(q,U,k,H,w,be),H.side=In):E.renderBufferDirect(q,U,k,H,w,be),w.onAfterRender(E,U,q,k,H,be)}function Lg(w){let U=0;for(let q of w)q.texture!==null&&U++;return U}function Ko(w,U,q){U.isScene!==!0&&(U=rt);let k=Ve.get(w),H=A.state.lights,be=A.state.shadowsArray,Ue=H.state.version,Me=ne.getParameters(w,H.state,be,U,q,A.state.lightProbeGridArray),Pe=ne.getProgramCacheKey(Me),ze=k.programs;k.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let et=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;k.envMap=C.get(w.envMap||k.environment,et),k.envMapRotation=k.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",wt),ze=new Map,k.programs=ze,k.programVariants=new Map);let ct=ze.get(Pe);if(ct!==void 0){if(k.currentProgram===ct&&k.lightsStateVersion===Ue)return Ng(w,Me),ct}else Me.uniforms=ne.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,q,Me),w.onBeforeCompile(Me,E),ct=ne.acquireProgram(Me,Pe),ze.set(Pe,ct),k.uniforms=Me.uniforms;let Fe=k.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Fe.clippingPlanes=$.uniform),Ng(w,Me),k.needsLights=Sy(w),k.lightsStateVersion=Ue,k.needsLights&&(Fe.ambientLightColor.value=H.state.ambient,Fe.lightProbe.value=H.state.probe,Fe.sunLights.value=H.state.sun,Fe.sunLightShadows.value=H.state.sunShadow,Fe.directionalLights.value=H.state.directional,Fe.directionalLightShadows.value=H.state.directionalShadow,Fe.spotLights.value=H.state.spot,Fe.spotLightShadows.value=H.state.spotShadow,Fe.rectAreaLights.value=H.state.rectArea,Fe.ltc_1.value=H.state.rectAreaLTC1,Fe.ltc_2.value=H.state.rectAreaLTC2,Fe.pointLights.value=H.state.point,Fe.pointLightShadows.value=H.state.pointShadow,Fe.hemisphereLights.value=H.state.hemi,Fe.sunShadowMatrix.value=H.state.sunShadowMatrix,Fe.sunShadowCascade.value=H.state.sunShadowCascade,Fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Fe.spotLightMatrix.value=H.state.spotLightMatrix,Fe.spotLightMap.value=H.state.spotLightMap,Fe.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=Lg(A.state.lightProbeGridArray),k.currentProgram=ct,k.uniformsList=null,ct}function _y(w,U,q,k,H){let be=Ve.get(w),Ue=be.currentProgram.id+","+k+","+H,Me=be.programVariants.get(Ue);return Me===void 0?(Me=Ko(w,U,q),be.programVariants.set(Ue,Me)):(be.currentProgram=Me,be.uniformsList=null,be.outputColorSpace=k,be.toneMapping=H),Me}function Dg(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Ao.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Ng(w,U){let q=Ve.get(w);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function yy(w,U,q,k,H){U.isScene!==!0&&(U=rt),Xe.resetTextureUnits();let be=U.fog,Ue=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,Me=ae===null?E.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ot.workingColorSpace,Pe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,ze=C.get(k.envMap||Ue,Pe),et=k.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ct=!!q.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Fe=!!q.morphAttributes.position,ht=!!q.morphAttributes.normal,Xt=!!q.morphAttributes.color,Et=bi;k.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Et=E.toneMapping);let Tt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pn=Tt!==void 0?Tt.length:0,Oe=Ve.get(k),An=A.state.lights;if(de===!0&&(Ee===!0||w!==ee)){let Nt=w===ee&&k.id===W;$.setState(k,w,Nt)}let vt=!1,or=!1;k.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==An.state.version||H.isBatchedMesh&&Oe.batching===!1||!H.isBatchedMesh&&Oe.batching===!0||H.isBatchedMesh&&Oe.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Oe.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Oe.instancing===!1||!H.isInstancedMesh&&Oe.instancing===!0||H.isSkinnedMesh&&Oe.skinning===!1||!H.isSkinnedMesh&&Oe.skinning===!0||H.isInstancedMesh&&Oe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Oe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Oe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Oe.instancingMorph===!1&&H.morphTexture!==null||Oe.envMap!==ze||k.fog===!0&&Oe.fog!==be||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==$.numPlanes||Oe.numIntersection!==$.numIntersection)||Oe.vertexAlphas!==et||Oe.vertexTangents!==ct||Oe.morphTargets!==Fe||Oe.morphNormals!==ht||Oe.morphColors!==Xt||Oe.morphTargetsCount!==pn||Oe.numLightProbeGrids!==Lg(A.state.lightProbeGridArray)?vt=!0:(Oe.outputColorSpace!==Me||Oe.toneMapping!==Et)&&(or=!0):(vt=!0,Oe.__version=k.version);let mn=Oe.currentProgram;(vt===!0||or===!0)&&(mn=or===!0?_y(k,U,H,Me,Et):Ko(k,U,H),N&&k.isNodeMaterial&&N.onUpdateProgram(k,mn,Oe));let Hh=!1,Es=!1,lr=!1,mt=mn.getUniforms(),on=Oe.uniforms;if(me.useProgram(mn.program)&&(Hh=!0,Es=!0,lr=!0),k.id!==W&&(W=k.id,Es=!0),Hh||ee!==w){me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(F,"projectionMatrix",w.projectionMatrix),mt.setValue(F,"viewMatrix",w.matrixWorldInverse);let Qt=mt.map.cameraPosition;Qt!==void 0&&Qt.setValue(F,Qe.setFromMatrixPosition(w.matrixWorld)),pt.logarithmicDepthBuffer&&mt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&mt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),ee!==w&&(ee=w,Es=!0,lr=!0)}if(Oe.needsLights&&(An.state.sunShadowMap.length>0&&mt.setValue(F,"sunShadowMap",An.state.sunShadowMap,Xe),An.state.directionalShadowMap.length>0&&mt.setValue(F,"directionalShadowMap",An.state.directionalShadowMap,Xe),An.state.spotShadowMap.length>0&&mt.setValue(F,"spotShadowMap",An.state.spotShadowMap,Xe),An.state.pointShadowMap.length>0&&mt.setValue(F,"pointShadowMap",An.state.pointShadowMap,Xe)),H.isSkinnedMesh){mt.setOptional(F,H,"bindMatrix"),mt.setOptional(F,H,"bindMatrixInverse");let Nt=H.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),mt.setValue(F,"boneTexture",Nt.boneTexture,Xe))}H.isBatchedMesh&&(mt.setOptional(F,H,"batchingTexture"),mt.setValue(F,"batchingTexture",H._matricesTexture,Xe),mt.setOptional(F,H,"batchingIdTexture"),mt.setValue(F,"batchingIdTexture",H._indirectTexture,Xe),mt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(F,"batchingColorTexture",H._colorsTexture,Xe));let fi=q.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&Q.update(H,q,mn),(Es||Oe.receiveShadow!==H.receiveShadow)&&(Oe.receiveShadow=H.receiveShadow,mt.setValue(F,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(on.envMapIntensity.value=U.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=ST()),Es){if(mt.setValue(F,"toneMappingExposure",E.toneMappingExposure),Oe.needsLights&&My(on,lr),be&&k.fog===!0&&ge.refreshFogUniforms(on,be),ge.refreshMaterialUniforms(on,k,le,oe,A.state.transmissionRenderTarget[w.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Nt=y,Qt=0;for(let ts of A.state.lightProbeGridArray)ts.texture!==null&&(Nt.textures[Qt]=ts.texture,Nt.min[Qt]=ts.boundingBox.min,Nt.max[Qt]=ts.boundingBox.max,Nt.resolution[Qt]=ts.resolution,Qt++);for(let ts in Nt)Nt[ts].length=Qt;on.probesSH.value=Nt.textures,on.probesMin.value=Nt.min,on.probesMax.value=Nt.max,on.probesResolution.value=Nt.resolution}Ao.upload(F,Dg(Oe),on,Xe)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ao.upload(F,Dg(Oe),on,Xe),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&mt.setValue(F,"center",H.center),mt.setValue(F,"modelViewMatrix",H.modelViewMatrix),mt.setValue(F,"normalMatrix",H.normalMatrix),mt.setValue(F,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let Nt=k.uniformsGroups;for(let Qt=0,ts=Nt.length;Qt<ts;Qt++){let Fg=Nt[Qt];Ge.update(Fg,mn),Ge.bind(Fg,mn)}}return mn}function My(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Sy(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(w,U,q){let k=Ve.get(w);k.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ve.get(w.texture).__webglTexture=U,Ve.get(w.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:q,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let q=Ve.get(w);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,q=0){ae=w,X=U,z=q;let k=null,H=!1,be=!1;if(w){let Me=Ve.get(w);if(Me.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(F.FRAMEBUFFER,Me.__webglFramebuffer),ie.copy(w.viewport),Y.copy(w.scissor),re=w.scissorTest,me.viewport(ie),me.scissor(Y),me.setScissorTest(re),W=-1;return}else if(Me.__webglFramebuffer===void 0)Xe.setupRenderTarget(w);else if(Me.__hasExternalTextures)Xe.rebindTextures(w,Ve.get(w.texture).__webglTexture,Ve.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let et=w.depthTexture;if(Me.__boundDepthTexture!==et){if(et!==null&&Ve.has(et)&&(w.width!==et.image.width||w.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(w)}}let Pe=w.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(be=!0);let ze=Ve.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[U])?k=ze[U][q]:k=ze[U],H=!0):w.samples>0&&Xe.useMultisampledRTT(w)===!1?k=Ve.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?k=ze[q]:k=ze,ie.copy(w.viewport),Y.copy(w.scissor),re=w.scissorTest}else ie.copy(Ne).multiplyScalar(le).floor(),Y.copy(We).multiplyScalar(le).floor(),re=Ze;if(q!==0&&(k=B),me.bindFramebuffer(F.FRAMEBUFFER,k)&&me.drawBuffers(w,k),me.viewport(ie),me.scissor(Y),me.setScissorTest(re),H){let Me=Ve.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,q)}else if(be){let Me=U;for(let Pe=0;Pe<w.textures.length;Pe++){let ze=Ve.get(w.textures[Pe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Pe,ze.__webglTexture,q,Me)}}else if(w!==null&&q!==0){let Me=Ve.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,q)}W=-1};function Ug(w){let U=Ve.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=pt.textureFormatReadable(w.format),U.__typeReadable=pt.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,q,k,H,be,Ue,Me=0){if(!(w&&w.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){me.bindFramebuffer(F.FRAMEBUFFER,Pe);try{let ze=w.textures[Me],et=ze.format,ct=ze.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Me);let Fe=Ug(ze);if(Fe.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-k&&q>=0&&q<=w.height-H&&F.readPixels(U,q,k,H,pe.convert(et),pe.convert(ct),be)}finally{let ze=ae!==null?Ve.get(ae).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(w,U,q,k,H,be,Ue,Me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(U>=0&&U<=w.width-k&&q>=0&&q<=w.height-H){me.bindFramebuffer(F.FRAMEBUFFER,Pe);let ze=w.textures[Me],et=ze.format,ct=ze.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Me);let Fe=Ug(ze);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.bufferData(F.PIXEL_PACK_BUFFER,be.byteLength,F.STREAM_READ),F.readPixels(U,q,k,H,pe.convert(et),pe.convert(ct),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Xt=ae!==null?Ve.get(ae).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,Xt);let Et=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await dx(F,Et,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,be),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ht),F.deleteSync(Et),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,q=0){let k=Math.pow(2,-q),H=Math.floor(w.image.width*k),be=Math.floor(w.image.height*k),Ue=U!==null?U.x:0,Me=U!==null?U.y:0;Xe.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ue,Me,H,be),me.unbindTexture()},this.copyTextureToTexture=function(w,U,q=null,k=null,H=0,be=0){let Ue,Me,Pe,ze,et,ct,Fe,ht,Xt,Et=w.isCompressedTexture?w.mipmaps[be]:w.image;if(q!==null)Ue=q.max.x-q.min.x,Me=q.max.y-q.min.y,Pe=q.isBox3?q.max.z-q.min.z:1,ze=q.min.x,et=q.min.y,ct=q.isBox3?q.min.z:0;else{let mt=Math.pow(2,-H);Ue=Math.floor(Et.width*mt),Me=Math.floor(Et.height*mt),w.isDataArrayTexture?Pe=Et.depth:w.isData3DTexture?Pe=Math.floor(Et.depth*mt):Pe=1,ze=0,et=0,ct=0}k!==null?(Fe=k.x,ht=k.y,Xt=k.z):(Fe=0,ht=0,Xt=0);let Tt=pe.convert(U.format),pn=pe.convert(U.type),Oe;U.isData3DTexture?(Xe.setTexture3D(U,0),Oe=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Xe.setTexture2DArray(U,0),Oe=F.TEXTURE_2D_ARRAY):(Xe.setTexture2D(U,0),Oe=F.TEXTURE_2D),me.activeTexture(F.TEXTURE0),me.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),me.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),me.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let An=me.getParameter(F.UNPACK_ROW_LENGTH),vt=me.getParameter(F.UNPACK_IMAGE_HEIGHT),or=me.getParameter(F.UNPACK_SKIP_PIXELS),mn=me.getParameter(F.UNPACK_SKIP_ROWS),Hh=me.getParameter(F.UNPACK_SKIP_IMAGES);me.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),me.pixelStorei(F.UNPACK_SKIP_PIXELS,ze),me.pixelStorei(F.UNPACK_SKIP_ROWS,et),me.pixelStorei(F.UNPACK_SKIP_IMAGES,ct);let Es=w.isDataArrayTexture||w.isData3DTexture,lr=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let mt=Ve.get(w),on=Ve.get(U),fi=Ve.get(mt.__renderTarget),Nt=Ve.get(on.__renderTarget);me.bindFramebuffer(F.READ_FRAMEBUFFER,fi.__webglFramebuffer),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Qt=0;Qt<Pe;Qt++)Es&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.get(w).__webglTexture,H,ct+Qt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.get(U).__webglTexture,be,Xt+Qt)),F.blitFramebuffer(ze,et,ze+Ue,et+Me,Fe,ht,Fe+Ue,ht+Me,F.DEPTH_BUFFER_BIT,F.NEAREST);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Ve.has(w)){let mt=Ve.get(w),on=Ve.get(U);me.bindFramebuffer(F.READ_FRAMEBUFFER,L),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let fi=0;fi<Pe;fi++)Es?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mt.__webglTexture,H,ct+fi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mt.__webglTexture,H),lr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,on.__webglTexture,be,Xt+fi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,on.__webglTexture,be),H!==0?F.blitFramebuffer(ze,et,ze+Ue,et+Me,Fe,ht,Fe+Ue,ht+Me,F.COLOR_BUFFER_BIT,F.NEAREST):lr?F.copyTexSubImage3D(Oe,be,Fe,ht,Xt+fi,ze,et,Ue,Me):F.copyTexSubImage2D(Oe,be,Fe,ht,ze,et,Ue,Me);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else lr?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Oe,be,Fe,ht,Xt,Ue,Me,Pe,Tt,pn,Et.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Oe,be,Fe,ht,Xt,Ue,Me,Pe,Tt,Et.data):F.texSubImage3D(Oe,be,Fe,ht,Xt,Ue,Me,Pe,Tt,pn,Et):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,be,Fe,ht,Ue,Me,Tt,pn,Et.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,be,Fe,ht,Et.width,Et.height,Tt,Et.data):F.texSubImage2D(F.TEXTURE_2D,be,Fe,ht,Ue,Me,Tt,pn,Et);me.pixelStorei(F.UNPACK_ROW_LENGTH,An),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt),me.pixelStorei(F.UNPACK_SKIP_PIXELS,or),me.pixelStorei(F.UNPACK_SKIP_ROWS,mn),me.pixelStorei(F.UNPACK_SKIP_IMAGES,Hh),be===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Oe),me.unbindTexture()},this.initRenderTarget=function(w){Ve.get(w).__webglFramebuffer===void 0&&Xe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Xe.setTextureCube(w,0):w.isData3DTexture?Xe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Xe.setTexture2DArray(w,0):Xe.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){X=0,z=0,ae=null,me.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var $m={};Gd($m,{bedPose:()=>Sd,createBedRoute:()=>CT,onBed:()=>g_,sidePose:()=>Xr});var xd=i=>Math.max(0,Math.min(1,i)),Sh=(i,e,t)=>(t=xd((t-i)/(e-i)),t*t*(3-2*t));function _d(i,e){let t=e.length,n=e[0].map((s,r)=>{let a=[],o=[],l=[],c=[];for(let h=0;h<t;h++){let f=h?i[h]-i[h-1]:0,u=h<t-1?i[h+1]-i[h]:0;if(a[h]=f,o[h]=2*(f+u),l[h]=u,c[h]=6*((u?(e[h+1][r]-e[h][r])/u:0)-(f?(e[h][r]-e[h-1][r])/f:0)),h){let d=f/o[h-1];o[h]-=d*l[h-1],c[h]-=d*c[h-1]}}for(let h=t-1;h>=0;h--)c[h]=(c[h]-(h<t-1?l[h]*c[h+1]:0))/o[h];return c});return s=>{if(s<=i[0])return[...e[0]];if(s>=i[t-1])return[...e[t-1]];let r=i.findIndex(h=>h>s),a=r-1,o=i[r]-i[a],l=(s-i[a])/o,c=1-l;return e[a].map((h,f)=>c*h+l*e[r][f]+(c*(c*c-1)*n[f][a]+l*(l*l-1)*n[f][r])*o*o/6)}}function Wm(i,e=!1){i=xd(i);let t=(p,v)=>Sh(p,v,i),n=Number(e),s=t(.055+.011*n,.292+.018*n),r=t(.58-.04*n,.916+.018*n),a=t(.207,.431)*(1-t(.498,.738)),o=t(.156,.329)*(1-t(.597,.811)),l=s*(1-r),c=l*a,h=(l-c)*o,f=l-c-h,u=(t(.2,.5)-t(.61,.928))*.81,d=-1.23*(t(0,.196)-t(.196,.471))+.92*(t(.24,.537)-t(.53,.756))-.715*(t(.53,.747)-t(.751,.99));return{open:l,low:f,high:h,folded:c,drift:u,roll:d}}function r_(i,e,t,n,s){return r=>{let a=xd(r)*n;if(i){let{phase:o,style:l}=i.body(a/i.length);return Wm(o,l)}return Wm(t?(a-(e?.length||0))/s:0)}}function a_(i,e,t,n,s){return{length:Math.max(1.06,i.total/1.61+.47,Math.abs(s)*.0191+.32,Math.abs(t[3]-e[3])*.016+.2),w:i,sample(a){a=xd(a);let o=Sh(0,1,a),[l,c]=i.at(o),h=Sh(0,1,a),f=i.total*o,u=Math.min(1,i.total)*Math.sin(Math.PI*o),d=i.seated?Sh(0,.32,a):i.seating?Sh(.667,1,a):o,p=e[2]+(t[2]-e[2])*d+.008*u*Math.sin(f*8.96+.5),v=e[4]+s*h+.139*u*Math.sin(4.5*f),m=e[3]+(t[3]-e[3])*o-(n?2.2:.94)*u+.164*u*Math.sin(f*8.96-.76);return[l,c,p,m,((v+540)%360+360)%360-180,e[5]+(t[5]-e[5])*o]}}}var Jm={};Gd(Jm,{barBounds:()=>h_,barPlaces:()=>Ti,barSeatAt:()=>Wr,barView:()=>Zm,createRoute:()=>bh,ok:()=>bT,path:()=>d_,places:()=>Io,routeWithSeats:()=>p_,viable:()=>ai});var Ti={bar:[1.235,1.665,1.431,-16.45,18.7,76],barRight:[2.015,1.665,1.431,-18.3,-20.9,76]},Ym=Object.keys(Ti),Xm=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function Zm(i,e){if(!Ym.includes(i))return null;let t=[...Ti[i]];if(!Number.isFinite(e)||e<=0)return t;let n=i==="bar"?-6.2:-.55-4.15*Xm(.435,.56,e);return t[4]+=(n-t[4])*(1-Xm(.51,1.018,e)),t[5]+=1-Xm(1,1.38,e),t}var c_=1.6537,h_=[[.85,2.012,2.428,2.423],...Ym.map(i=>[Ti[i][0]-.18,c_,Ti[i][0]+.18,1.9943])];function Wr(i,e=.16){return!Number.isFinite(i?.[0])||!Number.isFinite(i[1])||i[1]<=c_-e||i[1]>1.75?null:Ym.find(t=>Math.abs(i[0]-Ti[t][0])<.024)??null}var Io={...Ti,window:[.086,-2.876,1.445,-.46,-.66,51.35],deck:[.047,2.044,1.538,-4,-.12,48.6],room:[-1.94,-.844,1.352,-4.41,129.66,57],seat:[-.055,1.115,1.297,8.37,-.463,43.74],table:[-1.757,1.87,1.383,-23,135,57.6],turn:[.347,1.964,1.433,-7.55,181,57]},u_=[...h_,[-3.549,-1.834,-2.944,-.485],[-3.04,-1.394,-2.587,-.916],[3.128,-5.37,3.58,-3.63],[-3.78,-.192,-2.47,.42],[2.47,-.192,3.78,.42],[-.034,-5.63,2.039,-3.48],[.142,-3.536,1.843,-3.068],[-3.612,-5.4,-3.044,-1.959],[-2.078,-5.86,-.901,-5.66],[-.672,-5.87,2.612,-5.656],[2.702,-2.89,3.51,-1.118],[2.059,-2.676,2.45,-1.56],[2.937,-3.45,3.49,-2.991],[3.043,-1.1,3.43,-.703],[-.57,-5.74,-.018,-5.257],[2,-5.74,2.56,-5.25],[-2.63,-.57,-1.637,-.13],[1.626,-.57,2.63,-.13],[-2.64,-.06,-.651,.087],[.949,-.059,2.64,.086],[-.709,-.211,-.693,.179],[-.356,.642,.284,1.438],[-1.303,.8,-.636,1.484]];function ai(i,e,t=.16){if(i<-3.372||i>3.372||e<-5.606||e>2.239||e>=-.14&&Math.abs(i)>2.38)return!1;for(let[n,s,r,a]of u_){if(i<=n-t||i>=r+t||e<=s-t||e>=a+t)continue;let o=Math.max(n-i,0,i-r),l=Math.max(s-e,0,e-a);if(o*o+l*l<t*t)return!1}return!0}function bT(i,e,t){return!(!ai(i,e)||e<.179&&e>-.211&&i<1.012-1.704*t+.154)}var Ro=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]);function qm(i,e){let t=i[0],n=i[1],s=e[0],r=e[1],a=s-t,o=r-n;if(!ai(t,n)||!ai(s,r))return!1;let l=a*a+o*o;if(l<1e-20)return!0;let c=(h,f)=>{let u=Math.min(1,Math.max(0,((h-t)*a+(f-n)*o)/l));return(t+a*u-h)**2+(n+o*u-f)**2<.16**2-1e-14};for(let[h,f,u,d]of u_){if(Math.max(t,s)<=h-.16||Math.min(t,s)>=u+.16||Math.max(n,r)<=f-.16||Math.min(n,r)>=d+.16)continue;if(c(h,f)||c(u,f)||c(h,d)||c(u,d))return!1;let p=0,v=1;if(a===0){if(t<h||t>u)continue}else{let m=(h-t)/a,g=(u-t)/a;p=Math.max(p,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}if(o===0){if(n<f||n>d)continue}else{let m=(f-n)/o,g=(d-n)/o;p=Math.max(p,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}if(p<=v)return!1}return!0}var Ai=87,wT=98,Co=Array.from({length:Ai*wT},(i,e)=>[e%Ai===78?2.836:(e%Ai-43)*.082,(Math.floor(e/Ai)-69)*.082]),f_=Co.map(([i,e])=>ai(i,e,.203));function o_(i){let e=1/0,t=-1;for(let n=0;n<Co.length;n++)if(f_[n]){let s=Ro(i,Co[n]);s<e&&qm(i,Co[n])&&(e=s,t=n)}return t}function d_(i,e){if(qm(i,e))return[i,e];let t=o_(i),n=o_(e);if(t<0||n<0)return[];let s=Co.length,r=new Int16Array(s).fill(-1),a=[t],o=new Float32Array(s).fill(1/0);o[t]=0;for(let f=0;f<a.length;f++){let u=a[f];for(let d of[1,-1,Ai,-Ai,Ai-1,-Ai+1,Ai+1,-Ai-1]){let p=u+d;if(!f_[p])continue;let v=o[u]+(d===1||d===-1||Math.abs(d)===Ai?1:1.4143);v+.001<o[p]&&(o[p]=v,r[p]=u,a.push(p))}}if(!isFinite(o[n]))return[];let l=[e],c=n;for(;c>=0;c=r[c])l.push(Co[c]);l.push(i);let h=[i];for(;l.length>1;){let f=0,u=h.at(-1);for(;f<l.length-2&&!qm(u,l[f]);f++);h.push(l[f]),l.length=f+1}return h}function bh(i,e){return p_(i,e,Io,ai,d_)}function l_(i,e){let t=i[e-1],n=i[e],s=i[e+1],r=Ro(t,n),a=Ro(s,n),o=Math.min(.122,.45*r,.45*a);if(o<.001)return;let l=[(t[0]-n[0])/r,(t[1]-n[1])/r],c=[(s[0]-n[0])/a,(s[1]-n[1])/a],h=l[0]*c[0]+l[1]*c[1];if(Math.abs(h)>.9999)return;let f=Math.sqrt((1-h)/2),u=4*f/(3*(1+f)),d=[];for(let p=0;p<=12;p++){let v=p/12,m=1-v,g=m*m*(m+3*v*(1-u)),x=v*v*(v+3*m*(1-u));d.push([n[0]+o*(l[0]*g+c[0]*x),n[1]+o*(l[1]*g+c[1]*x)])}i.splice(e,1,...d)}function p_(i,e,t,n,s){i=[...i];let r=[.339,1.764],a=Wr(i),o=Wr(e),l=!n(i[0],i[1])&&(!!a||Ro(i,t.seat)<.817),c=!!o||Ro(e,t.seat)<1e-6;if(!l&&!n(i[0],i[1]))return null;let h=1.363,f=g=>g?[Ti[g][0],h]:r,u=(g,x)=>g&&Math.abs(x[0]-Ti[g][0])<.024&&x[1]>=h&&x[1]<=1.75,d;if(u(o,i)||u(a,e))d=[i,e];else{if(d=s(l?f(a):i,c?f(o):e),!d.length)return null;l&&d.unshift(i),c&&d.push(e),o&&l_(d,d.length-2),l&&a&&l_(d,1)}let p=[0];for(let g=1;g<d.length;g++)p[g]=p[g-1]+Ro(d[g-1],d[g]);let v=p.at(-1),m=i[1]*e[1]<0;return{pts:d,acc:p,total:v,cross:m,seating:c,seated:l,init:[...i],target:e,at:g=>{let x=g*v,S=p.findIndex((_,M)=>M&&_>=x);S=S<0?p.length-1:S;let y=(x-p[S-1])/Math.max(1e-5,p[S]-p[S-1]);y=Math.max(0,Math.min(1,y));let T=d[S-1],A=d[S];return[T[0]+y*(A[0]-T[0]),T[1]+y*(A[1]-T[1])]}}}var Xr=Object.freeze([-.491,-4.253,1.497,-33.3,104.5,59.7]),Sd=Object.freeze([.401,-4.939,.974,-3.29,-.94,58]),Do=i=>Math.max(0,Math.min(1,i)),m_=(i,e,t)=>i+(e-i)*t,wh=i=>((i+180)%360+360)%360-180,yd=i=>(i=Do(i),i*i*(3-2*i)),Md=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]),Lo=1e-6;function g_(i){return!!i&&i[0]>-.265&&i[0]<.58&&i[1]>-5.06&&i[1]<-4.025&&i[2]<1.485&&(!ai(i[0],i[1])||i[0]>-.245&&i[2]<1.443)}var Po=3.86,Ah=_d([0,.114,.228,.323,.435,.5,.627,.79,.922,.958,1],[Xr,[-.404,-4.302,1.414,-44.6,113.53,60.33],[-.346,-4.354,1.323,-41.72,110.18,61.32],[-.253,-4.399,1.312,-34.1,91.83,61.53],[-.009,-4.392,1.23,-29.3,61.14,61.03],[.113,-4.391,1.24,-27.6,44.65,60.86],[.252,-4.497,1.222,-24.8,22.45,59.82],[.366,-4.803,1.053,-13.5,5.41,58.65],[.397,-4.932,.973,-3.94,-.69,58.04],[.401,-4.939,.97,-3.21,-.99,58],Sd]);function AT(i){if(Md(i,Sd)<Lo)return 1;let e=0,t=1;for(let n=0;n<22;n++){let s=(t-e)/3;Md(Ah(e+s),i)<Md(Ah(t-s),i)?t-=s:e+=s}return(e+t)*.5}function TT(i,e){let t=e?.phase??AT(i),n=Ah(t),s=i.map((p,v)=>v===4?wh(p-n[v]):p-n[v]),r=Math.max(Math.abs(s[4]),Math.abs(s[3])),a=Math.abs(s[4])>26,o=wh(Xr[4]-i[4]),l=Math.max(.777,r*.017,a?Math.abs(o)*.016:0),c=e?.218:0,h=e?Math.max(-t/c,e.speed):0,f=Math.max((Po-.25)*(t+h*c*.5)+c*.5,l+.18,.88),u=(t+h*c*.5)/(f-c*.5);function d(p){let v=Do(p)*f,m=c?Do(v/c):1,g=m<1?t+h*v-(h+u)*c*m*m*m*(1-m*.5):(f-v)*u,x=m_(h,-u,yd(m)),S=e?m_(e.style,1,yd(v/.44)):1;return{phase:Do(g),speed:x,style:S}}return{start:t,length:f,body:d,sample(p){let v=Ah(d(p).phase),m=1-yd(p*f/l);for(let g=0;g<6;g++)v[g]+=s[g]*m;return v[4]=wh(a?i[4]+o*yd(p):v[4]),v}}}function Km(i){if(!i)return!1;let e=Math.ceil(i.total/.005),t=.16015;for(let n=1;n<e;n++){let[s,r]=i.at(n/e);if(ai(s,r,t))continue;let a=Wr([s,r],t);if(a&&(i.seated&&a===Wr(i.init)&&n/e*i.total<.26||i.seating&&a===Wr(i.target)&&(1-n/e)*i.total<.26))continue;if(!(i.seated&&n/e*i.total<.794||i.seating&&(1-n/e)*i.total<.794)||Math.hypot(s-Io.seat[0],r-Io.seat[1])>.79)return!1}return!0}function ET(i,e){let t=bh(i,e);if(Km(t))return t;let s=[[-.491,-2.79],[-.731,-2.64],[1.82,-2.71],[-1.125,-4.86],[.48,.38],[-.34,.39],[.501,1.718],[-1.63,.54],[-1.657,1.717],[-.47,1.78]].filter(r=>r[1]<0||i[1]>=0||e[1]>=0);if(!ai(i[0],i[1],.19)&&ai(i[0],i[1])){let r=[];for(let o=0;o<16;o++){let l=Math.PI*o/8,c=[i[0]+.215*Math.cos(l),i[1]+.215*Math.sin(l)];ai(c[0],c[1],.2)&&c[1]*i[1]>=0&&r.push(c)}let a=o=>Math.hypot(o[0]-e[0],o[1]-e[1]);s.unshift(...r.sort((o,l)=>a(o)-a(l)))}for(let r of s){let a=bh(i,r);if(!Km(a))continue;let o=bh(r,e);if(!Km(o))continue;let l=a.total+o.total;return{total:l,cross:a.cross||o.cross,seated:a.seated,seating:o.seating,at(c){let h=c*l;return h<a.total?a.at(h/a.total):o.at((h-a.total)/Math.max(Lo,o.total))}}}return null}function RT(i,e){if(Md(i,e)<Lo&&Math.abs(wh(i[4]-e[4]))<Lo&&Math.abs(i[3]-e[3])<Lo&&Math.abs(i[5]-e[5])<Lo)return null;let t=ET(i,e);if(!t)return!1;let n=wh(e[4]-i[4]);return a_(t,i,e,e===Xr,n)}function CT(i,e="bed",t,n=null){if(!i||i.length<6||!i.slice(0,6).every(Number.isFinite))return null;let s=[...i].slice(0,6),r=!!n||g_(s),a=e==="bed"&&!r;e==="bed"&&r&&(e="stand");let o=a?Sd:e==="stand"?Xr:Zm(e,t)??Io[e];if(!Array.isArray(o))return null;let l=r?TT(s,n):null,c=RT(r?Xr:s,a?Xr:o);if(c===!1)return null;let h=[];l&&h.push(l),c&&h.push(c),a&&h.push({length:Po,sample:Ah});let f=Math.max(.07,h.reduce((p,v)=>p+v.length,0)),u=p=>{if(p<=0)return[...s];if(p>=1)return[...o];let v=p*f;for(let m of h){if(v<=m.length)return m.sample(v/m.length);v-=m.length}return[...o]};return{id:e,body:p=>{let v=Do(p)*f;return l&&v<l.length?l.body(v/l.length):a&&v>f-Po&&v<f?{phase:Do(1+(v-f)/Po),speed:1/Po,style:0}:null},time:0,duration:f,drape:r_(l,c,a,f,Po),sample:u,at:p=>u(p).slice(0,2),init:s,target:[...o],total:(c?.w.total||0)+(r||a?1.42:0),cross:!!c?.w.cross||Math.abs(s[1])<.24,seated:!!c?.w.seated||r,seating:!!c?.w.seating,lying:a,fromBed:r,endClosed:a||["stand","window","room"].includes(e)}}var No=[["","\u6249\u9875"],["blue","\u591C\u8272"],["spring","\u6625\u6653"],["summer","\u76DB\u590F"],["autumn","\u79CB\u66AE"],["winter","\u51AC\u6674"]],bd=i=>Math.max(0,Math.min(1,i)),IT=i=>(i=bd(i),i*i*(3-2*i)),Th=[.001,.005,.012,.024,.042,.063,.083,.103,.125,.142,.155],jm=[.009,.012,.0155,.0187,.0205,.0204,.0195,.0178,.016,.0148,.014];function PT(i){let e=1;for(;i>Th[e]&&e<Th.length-1;)e++;let t=bd((i-Th[e-1])/(Th[e]-Th[e-1]));return jm[e-1]+t*(jm[e]-jm[e-1])}function LT(i,e,t){let n=.0012+.1533*i,s=.754+PT(n)+88e-5,r=Math.sin(Math.PI*t),a=Math.PI*bd(t+r*(.135*(1-i)-.038*(e-.5))),o=.219*(.5-e)+.004*r*i*(e-.5),l=n*Math.cos(a),c=s+n*Math.sin(a)*(.946+.041*e);return[-3.168+.9963897*o+.0848977*l,-1.155+.9963897*l-.0848977*o,c]}function v_(i,e,t,n){let a=new i.PlaneGeometry(1,1,48,7),o={photo:{value:null},fold:{value:0},panels:t.panels,lightGain:t.lightGain,lamps:t.lamps,cabinets:t.cabinets,insideOnly:t.insideOnly,glassBoundary:t.glassBoundary},l=new i.ShaderMaterial({side:i.DoubleSide,uniforms:o,vertexShader:`varying vec2 st; varying vec3 p;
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
  }`}),c=new i.Mesh(a,l);c.frustumCulled=!1,c.visible=!1,e.add(c);let h=a.attributes.uv,f=a.attributes.position;f.setUsage(i.DynamicDrawUsage);function u(d,p=1){if(c.visible=d!==0,!!d){o.photo.value=n["center_"+No[d][0]],o.fold.value=p;for(let v=0;v<f.count;v++){let[m,g,x]=LT(h.getX(v),h.getY(v),p);f.setXYZ(v,m,g,x)}f.needsUpdate=!0}}return u}function x_(i,e,t,n,s){let r=0,a=null,o=null,l=null,c=0,h=No.map(()=>"");function f(d){if(a||r===d)return;o||(o=v_(i,e,t,n),l=v_(i,e,t,n)),h[r]=s.writing;let p=d!==0&&(r===0||d>r);c=d,a={from:r,t:0,forward:p},o(p?r:d),l(p?d:r,p?0:1)}function u(d,p){if(!a)return!1;a.t=p?1:bd(a.t+d/.84);let v=IT(a.t);if(a.t===1)r=c,a=null,o(r),l(0),s.write(h[r]);else{let{forward:m}=a;l(m?c:r,m?v:1-v)}return!0}return{get page(){return r},get heading(){return No[r][1]},get day(){return No[r][0]},get turning(){return!!a},step(d){f((r+d+No.length)%No.length)},tick:u,restore(){a&&u(1,!0)}}}var Ei={sofa:{point:[2.97,-2.1,.463],approach:[2.444,-1.244,1.514,-26,-128,66],seated:[2.979,-2.098,1.174,-20,-57.5,69]},bench:{point:[.865,-3.266,.46],approach:[.922,-2.78,1.514,-13.5,-17,57],seated:[.865,-3.232,1.175,-1.8,-3.2,54]},desk:{point:[-2.78,-1.155,.456],approach:[-2.322,-1.524,1.514,-24,-54,68],seated:[-2.72,-1.18,1.224,-37,-85.75,72]}};function Qm(i,e,t,n){return{duration:e,sample:_d([0,...t,1],[i.approach,...n,i.seated])}}var __={sofa:Qm(Ei.sofa,2.42,[.17,.31,.49,.62,.76,.88],[[2.572,-1.328,1.503,-30,-118,66.4],[2.628,-1.542,1.51,-32,-105,67],[2.632,-1.879,1.492,-30,-90,67.8],[2.64,-2.024,1.437,-32,-80,68.3],[2.786,-2.095,1.24,-27,-69,68.7],[2.944,-2.103,1.163,-21.5,-60.2,68.95]]),bench:Qm(Ei.bench,1.56,[.22,.42,.64,.83],[[.862,-2.866,1.489,-16.6,-14,56.7],[.825,-2.963,1.386,-17.8,-9,55.8],[.851,-3.134,1.211,-9.7,-5,54.8],[.867,-3.218,1.165,-3.7,-3.4,54.1]]),desk:Qm(Ei.desk,1.97,[.19,.38,.52,.7,.86],[[-2.453,-1.568,1.51,-27,-57,68.4],[-2.647,-1.562,1.493,-31,-63,69.4],[-2.723,-1.475,1.431,-35,-71,70.3],[-2.739,-1.279,1.293,-39,-80,71.4],[-2.725,-1.189,1.214,-38,-85,71.95]])};function y_(i,e=!1){if(!Object.hasOwn(__,i))return null;let{duration:t,sample:n}=__[i];return{duration:t,sample:e?s=>n(1-s):n}}var w_=i=>Math.min(1,Math.max(0,i)),_s=(i,e,t)=>{let n=w_((t-i)/(e-i));return n*n*(3-2*n)},oi=["lampL","lampR","floor","deskLamp","shelf","minibar"],DT={sofa:"\u5750\u6C99\u53D1",bench:"\u5750\u5E8A\u5C3E",desk:"\u5750\u4E66\u6848",tea:"\u5012\u8336",note:"\u5199\u624B\u8BB0",library:"\u770B\u85CF\u4E66"},Eh={closet:[-1.535,-4.836,1.34,-11.7,-90,68],library:[2.226,-3.439,1.345,-5.8,135,72]};function wd(i=0,e=8){return{at:i,v:0,to:i,set(t,n=!1){this.to=+!!t,n&&(this.at=this.to,this.v=0)},step(t,n=!1){if(this.at===this.to&&!this.v)return!1;let s=this.at-this.to,r=this.v+e*s,a=Math.exp(-e*t);return this.at=w_(this.to+(s+r*t)*a),this.v=(this.v-r*e*t)*a,(n||Math.abs(this.at-this.to)<18e-5&&Math.abs(this.v)<.002)&&(this.at=this.to,this.v=0),!0}}}function Rh(i,e){return i>=-2.322||e>=-4.01||e<=-5.666}var eg=[2.2525,-2.101,.385],M_=.041+.069*.65/Math.hypot(.74,.65),S_=.057+.069*.74/Math.hypot(.74,.65);function A_(i,e=1){let t=_s(.064,.348,i)*(1-_s(.731,.94,i)),n=-1.014*_s(.261,.427,i)*(1-_s(.622,.768,i)),s=_s(0,.241,i)*(1-_s(.844,1,i)),r=.0065*Math.sin(2*Math.PI*i)*s,a=S_*Math.cos(n)-M_*Math.sin(n),o=[eg[0]+e*.061*t,eg[1]+(.215-a)*t,eg[2]+.218*s+r],l=[o[0],o[1]+a,o[2]+S_*Math.sin(n)+M_*Math.cos(n)];return{pos:o,tilt:n,tip:l,stream:_s(.363,.41,i)*(1-_s(.643,.683,i)),fill:_s(.39,.699,i)}}var Ft=(i,e,t,n,s=2.85)=>({id:i,point:e,size:t,sample:n,reach:s}),NT=[Ft("lampL",[-.294,-5.364,1.221],[.133,.145,.126],[-.86,-4.14,1.49]),Ft("lampR",[2.271,-5.364,1.221],[.133,.145,.126],[2.51,-4.07,1.51]),Ft("floor",[3.236,-.907,1.474],[.201,.202,.169],[2.02,-1.201,1.49]),Ft("deskLamp",[-3.348,-1.606,1.096],[.172,.166,.143],[-2.232,-1.3,1.46]),Ft("shelf",[3.34,-4.782,1.467],[.19,.247,.257],[2.304,-4.226,1.51]),Ft("minibar",[-3.284,-2.884,1.566],[.227,.8,.107],[-1.761,-2.93,1.5]),Ft("closet",[-3.035,-4.839,1.013],[.109,.497,.784],[-1.85,-4.81,1.43],3.62),Ft("curtain",[1.987,-.409,1.44],[.155,.095,1.26],[1.459,-1.94,1.51]),Ft("sheer",[1.772,-.221,1.415],[.098,.07,1.26],[.984,-1.927,1.45]),Ft("tea",[2.2525,-2.101,.472],[.109,.105,.095],[2.979,-2.098,1.174],2.64),Ft("note",[-3.168,-1.155,.775],[.13,.172,.032],[-2.72,-1.18,1.224],2.42),Ft("sofa",[2.968,-2.087,.575],[.285,.736,.281],[1.34,-1.069,1.505],3.95),Ft("bench",[.863,-3.249,.484],[.81,.212,.144],[.678,-2.284,1.488],3.55),Ft("desk",[-2.756,-1.155,.457],[.181,.238,.18],[-2.011,-1.135,1.488],3.26),Ft("curtain",[-1.987,-.409,1.44],[.155,.094,1.26],[-1.44,-2,1.5]),Ft("sheer",[-1.772,-.221,1.415],[.099,.07,1.26],[-.867,-2,1.45]),Ft("lampL",[-.294,-5.675,.737],[.105,.041,.059],[-.862,-4.14,1.48]),Ft("lampR",[2.279,-5.678,.737],[.105,.041,.059],[2.59,-4.14,1.48]),Ft("curtain",[3.552,-.77,1.185],[.035,.069,.067],[2.347,-1.56,1.511]),Ft("minibar",[-3.549,-3.419,1.023],[.054,.14,.09],[-1.709,-3.39,1.43]),Ft("tea",[2.2525,-1.876,.423],[.121,.064,.049],[2.979,-2.098,1.174]),Ft("library",[3.257,-4.147,1.32],[.135,.253,.184],[2.304,-4.181,1.415],2.52)],b_=Array.from(NT);function UT(i,e){let t=e*102*Math.PI/180;return[-3.079+Math.sin(t)*.465+.041*Math.cos(t),-4.839+i*(.528-.465*Math.cos(t)+.041*Math.sin(t)),1.018]}function FT(i){let e=i.closet>.075?b_.filter(n=>n.id!=="closet"):b_,t=[];for(let n of e)if((n.id==="curtain"||n.id==="sheer")&&Math.abs(n.point[0])<2.5){if(n.id==="sheer"&&i.curtain>.1)continue;let s=i[n.id]||0,r=n.id==="curtain"?.623:.85,a=2.51-r-(2.48-r)*s,o=Math.sign(n.point[0]);t.push({...n,point:[o*(a+.098),n.point[1],1.407],size:[.179,n.size[1],1.29]})}else t.push(n);if(i.closet>.075)for(let n of[-1,1])t.push(Ft("closet",UT(n,i.closet),[.12,.112,.55],null,3.62));return t}function OT(i,e,t,n,s){let r=.022,a=4.9;for(let o=0;o<3;o++){let l=t[o]-i[o],c=n[o]+s;if(Math.abs(e[o])<1e-7){if(Math.abs(l)>c)return!1;continue}let h=(l-c)/e[o],f=(l+c)/e[o];if(r=Math.max(r,Math.min(h,f)),a=Math.min(a,Math.max(h,f)),r>a)return!1}return r}function T_(i,e,t={},n=!1){if(i[1]>=-.233)return null;let s=null,r=1/0;for(let a of FT(t)){if(t.sitting&&(a.id===t.sitting||["sofa","bench","desk"].includes(a.id))||t.lying&&!oi.includes(a.id)&&a.id!=="curtain"&&a.id!=="sheer")continue;let o=a.point[0]-i[0],l=a.point[1]-i[1],c=a.point[2]-i[2],h=e[0]*o+e[1]*l+e[2]*c,f=Math.hypot(o,l,c);if(f>a.reach||h<.13)continue;let u=n?Math.min(.164,f*.09):.015,d=OT(i,e,a.point,a.size,u);if(!d)continue;let p=(1-h/f)*10+d*.32+(a.id==="sofa"||a.id==="desk"?.074:0);p<r&&(r=p,s=a)}return s}function E_(){let i={};for(let e of oi)i[e]=wd(1,18.6);return i.closet=wd(0,6.91),i.curtain=wd(0,4.24),i.sheer=wd(0,4.87),i}function R_(i,e,t=""){return oi.includes(i)?(e[i].to?"\u5173":"\u5F00")+{lampL:"\u5E8A\u5934\u706F",lampR:"\u5E8A\u5934\u706F",floor:"\u843D\u5730\u706F",deskLamp:"\u4E66\u6848\u706F",shelf:"\u4E66\u67B6\u706F",minibar:"\u8336\u67DC\u706F"}[i]:i==="curtain"?e.curtain.to?"\u5F00\u906E\u5149\u5E18":"\u62C9\u906E\u5149\u5E18":i==="sheer"?e.sheer.to?"\u5F00\u7EB1\u5E18":"\u62C9\u7EB1\u5E18":i==="closet"?e.closet.to?"\u5173\u8863\u67DC":"\u5F00\u8863\u67DC":i===t?"\u8D77\u8EAB":DT[i]}function BT(i,e,t,n){if(e<=.22||t>=-6)return null;let s=null,r=.825;for(let[a,o]of Object.entries(Ti)){let l=o[0],c=Math.hypot(l-i,1.824-e);if(c>1.46)continue;let h=Math.max(n(l,1.824,.725),n(l,2.185,1.074))-.027*c;h>r&&(s=a,r=h)}return s?["KeyE","\u5750\u5427\u53F0",s]:null}var Ad=Math.PI/180;function C_(i,{opened:e=!1,opening:t=e?1:0,lying:n=!1,stool:s=!1}={}){if(n)return["KeyB","\u4E0B\u5E8A","bed"];if(s)return["KeyE","\u8D77\u8EAB","seat"];let[r,a,o,l,c]=i,h=Math.cos(l*Ad),f=(d,p,v)=>((d-r)*Math.sin(c*Ad)*h+(p-a)*Math.cos(c*Ad)*h+(v-o)*Math.sin(l*Ad))/Math.max(.01,Math.hypot(d-r,p-a,v-o)),u=BT(r,a,l,f);return u||(qg(r,a,l,f,e,t)?["KeyE","\u5750\u4E0B","seat"]:a<-2.01&&Math.hypot(r-.427,a+3.946)<1.65&&f(.475,-3.95,.77)>.815&&l<-9?["KeyB","\u4E0A\u5E8A","bed"]:Math.abs(a)>.32&&Math.abs(a)<1.39&&Math.abs(r)<1.6&&Math.max(f(-.653,0,1.23),f(.15,0,1.23))>.67?["KeyE",e?"\u5173\u95E8":"\u5F00\u95E8","door"]:null)}var I_=i=>Math.max(0,Math.min(1,i)),qr=(i,e,t)=>{let n=I_((t-i)/(e-i));return n*n*(3-2*n)},zT=3.25,P_=[-43.5,-80,61],tg=[-46.5,-88,42];function kT(i,e){let t=qr(0,.459,i)*(1-qr(.607,1,i)),n=qr(0,.4,i)*(1-qr(.65,1,i)),s=.596*qr(.303,.545,i)*(1-qr(.599,.739,i)),r=2.2525+.061*e;return{tilt:s,pos:[r+(2.851-r)*t,-1.876-.19*t+.025*Math.sin(Math.PI*i),.389+.539*n+.056*Math.sin(Math.PI*i)],fill:1-qr(.437,.62,i)}}var GT=new Set(["shade","gauze"]),VT=new Set(["closetLeft","closetRight"]);function ng(i){return GT.has(i)?i==="shade"?{DRAPE:1}:{DRAPE:1,SHEER:1}:VT.has(i)?{HINGE:1}:i==="closetInner"?{LOCKER:1}:i==="paper"?{PAPER:1}:i==="pot"||i.startsWith("tea")?{TEASET:1}:i.startsWith("cup")?{TEASET:1,CHINA:1}:null}function HT(i,e,t){let n={value:new i.Vector4(1,0,.031,0)},s=e.geometry;e.geometry=new i.PlaneGeometry(.12,.102),e.material=new i.ShaderMaterial({uniforms:{vessel:n,insideOnly:t.insideOnly,glassBoundary:t.glassBoundary,lightGain:t.lightGain,panels:t.panels,cabinets:t.cabinets},vertexShader:`varying vec2 offset;varying vec3 pos;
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
  }`}),e.visible=!1,s.dispose()}function WT(i,e,t,n,s=!1){let r=Math.sin(t),a=Math.cos(t),o=.009*a-.018*r,l=.045*a-.035*r-.001,c=Math.min(l,o+(.0216+.004*r)*Math.pow(n,.71));i.material.uniforms.vessel.value.set(a,r,c,s?Math.sin(Math.PI*n):0),i.position.set(e[0],e[1],e[2]+c)}function XT(i,e,t){let n=new i.BufferGeometry,s=new Float32Array(312),r=[];n.setAttribute("position",new i.BufferAttribute(s,3).setUsage(i.DynamicDrawUsage));for(let l=1;l<13;l++)for(let c=0;c<8;c++){let h=(l-1)*8+c,f=(l-1)*8+(c+1)%8;r.push(h,f,h+8,h+8,f,f+8)}n.setIndex(r),n.setAttribute("normal",new i.BufferAttribute(new Float32Array(s.length),3));let a=new i.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{insideOnly:t.insideOnly,glassBoundary:t.glassBoundary,lightGain:t.lightGain},vertexShader:"varying vec3 pos,axis;void main(){pos=position;axis=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 pos,axis;uniform float insideOnly,glassBoundary,lightGain;
   void main(){if(insideOnly*(pos.y-glassBoundary)>.0005)discard;
   vec3 eye=normalize(cameraPosition-pos);vec3 N=normalize(axis);
   float glint=pow(abs(dot(reflect(-eye,N),normalize(vec3(.35,1.,.42)))),14.);
   vec3 amber=vec3(.21,.076,.018)+vec3(.56,.441,.222)*glint;
   gl_FragColor=vec4(amber*(1.15-.43*lightGain),.79);}`}),o=new i.Mesh(n,a);return o.visible=!1,o.frustumCulled=!1,o.renderOrder=2,e.add(o),(l,c)=>{if(!l||l.stream<.015){o.visible=!1;return}o.visible=!0;let[h,f,u]=l.tip;for(let d=0;d<13;d++)for(let p=0;p<8;p++){let v=d/12,m=p*Math.PI*.25,g=l.stream*(.0036-.00172*v+42e-5*Math.sin(v*11+l.fill*17)),x=3*(d*8+p);s[x]=h+Math.sin(m)*g,s[x+1]=f+.011*v+Math.cos(m)*g,s[x+2]=u+(.396+l.fill*.022-u)*(.29*v+.71*v*v)}n.attributes.position.needsUpdate=!0,n.computeVertexNormals()}}function L_(i,e,t){let n=()=>({value:new i.Vector4});t.lamps=n(),t.cabinets=n(),t.panels=n(),t.teaShade=n(),t.teaShade.value.set(0,0,0,0),t.lightIndoor={value:null},t.vertIndoor={value:null},t.pen={value:null},t.inked={value:0},t.lamps.value.set(1,1,1,1),t.cabinets.value.set(1,1,0,0);let s=E_(),r={},a={left:0,right:0},o=null,l=null,c="",h=null;function f(M){ng(M.name)&&(r[M.name]=M,M.name.startsWith("tea")&&HT(i,M,t))}function u(M,R,E,I,N,B=1){M&&(M.rotation.set(0,0,0),M.rotation[I]=N,M.scale.set(B,B,1),d.fromArray(R).multiply(M.scale).applyQuaternion(M.quaternion),M.position.fromArray(E).sub(d))}let d=new i.Vector3;function p(){for(let M of[-1,1]){let R=[-3.079,-4.839+M*.528,.971];u(r[M<0?"closetLeft":"closetRight"],R,R,"z",M*s.closet.at*102*Math.PI/180)}}function v(M,R,E=null){let I=M>0?"Right":"Left",N=r["tea"+I],B=r["cup"+I];if(!N||!B)return;let L=[2.2525+M*.061,-1.876,.389],G=E?.pos||L,X=E?.tilt||0;u(B,L,G,"y",X),N.visible=R>.01,N.visible&&WT(N,G,X,R,!E)}function m(M){let R=o;if(!R)return!1;R.t=I_(R.t+M/(R.pick?2.83:zT));let E=R.side===1?"right":"left";if(R.pick){let I=kT(R.t,R.side);t.teaShade.value.w=(I.pos[2]-.389)*R.side,a[E]=I.fill,v(R.side,I.fill,I)}else{let I=A_(R.t,R.side);t.teaShade.value.set(I.pos[0]-2.2525,I.pos[1]+2.101,Math.max(0,I.pos[2]-.385),0),u(r.pot,[2.2525,-2.101,.385],I.pos,"x",I.tilt),a[E]=I.fill,v(R.side,I.fill),l||(l=XT(i,e,t)),l(I,R.side)}return R.t>=1&&(o=null),!0}function g(M,R){let E=!1;for(let I of Object.values(s))E=I.step(M,R)||E;if(E){let I=oi.map(N=>s[N].at);t.lamps.value.set(...I.slice(0,4)),t.cabinets.value.set(I[4],I[5],s.closet.at,1-Math.min(...I)),t.panels.value.set(s.curtain.at,s.sheer.at,s.curtain.v,s.sheer.v),p()}return m(R?4:M)||E}function x(M,R){return M==="tea"?o?o.pick?"\u54C1\u8336\u4E2D":"\u5012\u8336\u4E2D":a.right>.9&&a.left>.9?"\u559D\u8336":a.right>.9||a.left>.9?"\u518D\u5012\u4E00\u676F":"\u5012\u8336":M==="allLights"?oi.some(E=>s[E].to)?"\u5168\u90E8\u7184\u706D":"\u5168\u90E8\u70B9\u4EAE":R_(M,s,R)}function S(M=0,R="tea"){if(o)return;let E=a.right>.9,I=a.left>.9,N=M?M>0?E:I:R==="taste"||R==="tea"&&E&&I;if(N&&!E&&!I||!N&&E&&I)return;o={t:0,pick:N,side:M||(N?E?1:-1:E?-1:1)}}function y(M,R){if(M==="tea"||M==="taste"||M==="pour")S(0,M);else if(M==="allLights"){let E=!oi.some(I=>s[I].to);for(let I of oi)s[I].set(E)}else if(s[M]){let E=s[M];E.set(R??!E.to)}}function T(M){if(c=M.trim(),t.inked.value=c?1:0,!c){t.pen.value=null;return}if(!h){let B=document.createElement("canvas");B.width=768,B.height=1112,h=new i.CanvasTexture(B),h.anisotropy=4}let R=h.image.getContext("2d");R.clearRect(0,0,768,1112);let E=Array.from(c),I=[],N=58;for(;N>=15;N--){R.font=N+'px "Kaiti SC","STKaiti","Songti SC",serif',I=[];let B="";for(let L of E){if(L===`
`){I.push(B),B="";continue}R.measureText(B+L).width>636&&(I.push(B),B=""),B+=L}if(I.push(B),N*1.56*I.length<978)break}R.fillStyle="#302720",I.forEach((B,L)=>R.fillText(B,68,65+N+N*1.56*L)),t.pen.value=h,h.needsUpdate=!0}function A(M,R,E,I,N=!1){return T_(M,R,{sitting:E,lying:I,curtain:s.curtain.at,sheer:s.sheer.at,closet:s.closet.at},N)}function _(M,R){return(s.closet.at>.001||s.closet.to)&&!Rh(M,R)?!1:Math.abs(M)>2.54||R<-.7||R>.05?!0:!((s.curtain.at>.005||s.curtain.to)&&R>-.69||(s.sheer.at>.005||s.sheer.to)&&R>-.48)}return{m:s,register:f,tick:g,set:y,serve:S,text:x,test:A,allows:_,write:T,get writing(){return c},get tea(){return o},get fill(){return{...a}},get meshes(){return r},reset(){o&&m(6);for(let M of["curtain","sheer","closet"])s[M].set(0,!0);for(let M of oi)s[M].set(1,!0);t.lamps.value.set(1,1,1,1),t.cabinets.value.set(1,1,0,0),t.panels.value.set(0,0,0,0),p()}}}function D_(i,e,t,n){let s=[],r=[],a=[],o=[],l=[],c=new i.Matrix4,h=new i.Matrix4,f=new i.Frustum,u=new i.Box3,d=new i.Vector4,p=new i.Vector4,v=new i.Vector3,m,g=null,x=!1,S=!1,y=0;function T(Y){let re=Y.geometry;return re.boundingBox||re.computeBoundingBox(),{mesh:Y,box:re.boundingBox.clone()}}n.traverse(Y=>{if(!Y.isMesh)return;let{index:re,attributes:O}=Y.geometry,J=Y.name==="glass",te=Y.name==="guard";if((J||te)&&re){let oe=te?r:s,le=new i.Vector3,Te=null;for(let je=0;je<re.count;je+=3){let Ne=new i.Box3;for(let We=0;We<3;We++)Ne.expandByPoint(le.fromBufferAttribute(O.position,re.getX(je+We)));Te?.equals(Ne)||oe.push({mesh:Y,box:Ne}),Te=Ne}}else{let oe=T(Y);te||s.push(oe),!J&&Y.name!=="motion_glass"&&r.push(oe)}});let A=s.filter(Y=>Y.mesh.name!=="motion_glass"),_=s.filter(Y=>Y.mesh.name==="motion_glass"),M=Y=>Y?.uniforms?.insideOnly&&Y.uniforms.glassBoundary;t.traverse(Y=>{if(!Y.isMesh||Y.isInstancedMesh||Y.isSkinnedMesh||Y.morphTargetInfluences)return;let re=Y.geometry,O=Y.material;if(re.isInstancedBufferGeometry||!re.attributes.position||(Array.isArray(O)?!re.groups.length||!re.groups.every(te=>M(O[te.materialIndex])):!M(O)))return;let J=T(Y);re.attributes.lift&&J.box.expandByScalar(.81),re.attributes.closed&&J.box.expandByVector(new i.Vector3(2.17,.14,.06)),a.push(J)});let R=t.getObjectByName("deck"),E=t.getObjectByName("frame"),I=t.getObjectByName("walls");function N(Y,re){return re+(Y-v.y)*y<v.z-.005}function B(Y){let re=Y.geometry,O=Y.material.uniforms,J=re.attributes,te=J.position,oe=O.roots.value,le=O.axial.value,Te=O.tint.value,je=new Float32Array(oe.length),Ne=new Float32Array(le.length),We=new Float32Array(Te.length),Ze=Y.onBeforeRender,j=-1/0,he=0,de=0,Ee=-1;for(let De=0;De<te.count;De++)he=Math.max(he,Math.abs(te.getX(De))),de=Math.max(de,Math.abs(te.getY(De))),j=Math.max(j,te.getZ(De)+Math.max(0,-J.spray.getW(De)));function ye(De,rt,at,ut,F,kt){if(Ze.call(this,De,rt,at,ut,F,kt),at!==m||!Y.matrixWorld.equals(c))return;let tt=re.instanceCount,pt=0;for(let me=0;me<tt;me++){let St=me*4,Ve=me*3,Xe=oe[St+1]+Math.abs(le[St+1])*he+Math.abs(le[St+3])*de;if(!N(Xe,oe[St+2]+oe[St+3]*j)){for(let C=0;C<4;C++)je[4*pt+C]=oe[St+C],Ne[4*pt+C]=le[St+C];for(let C=0;C<3;C++)We[3*pt+C]=Te[Ve+C];pt++}}Ee=tt,re.instanceCount=pt,O.roots.value=je,O.axial.value=Ne,O.tint.value=We,Y.material.uniformsNeedUpdate=!0}function Qe(){Y.onBeforeRender===ye&&(Y.onBeforeRender=Ze),!(Ee<0)&&(re.instanceCount=Ee,Ee=-1,O.roots.value=oe,O.axial.value=le,O.tint.value=Te)}return{mesh:Y,original:Ze,filter:ye,reset:Qe}}for(let Y of e.children)if(Y.isGroup)for(let re of Y.children){if(!re.isMesh)continue;let O=re.geometry,J=re.material.uniforms;O.isInstancedBufferGeometry&&O.attributes.spray&&J?.roots&&J.axial&&J.tint?l.push(B(re)):O.attributes.shift?.array instanceof Int8Array&&J?.gain&&J.weights&&o.push(T(re))}let L=new Array(a.length+o.length+l.length),G=0;function X(Y){Y.visible&&(L[G++]=Y,Y.visible=!1)}function z(){for(;G;)L[--G].visible=!0;if(S){for(let Y=0;Y<l.length;Y++)l[Y].reset();S=!1}g&&(g.scissor.copy(p),g.scissorTest=x,g=null)}function ae(Y){z(),m=Y,Y.updateWorldMatrix(!0,!1),n.updateWorldMatrix(!0,!0),t.updateWorldMatrix(!0,!0),v.setFromMatrixPosition(Y.matrixWorld),h.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),f.setFromProjectionMatrix(h)}function W(Y,re){let O=1/0,J=1/0,te=-1/0,oe=-1/0,le=Y.width,Te=Y.height;for(let je=0;je<re.length;je++){let{mesh:Ne,box:We}=re[je];if(!Ne.visible||(u.copy(We).applyMatrix4(Ne.matrixWorld).expandByScalar(5e-4),!f.intersectsBox(u)))continue;let Ze=u.min,j=u.max;for(let he=0;he<8;he++){if(d.set(he&1?j.x:Ze.x,he&2?j.y:Ze.y,he&4?j.z:Ze.z,1).applyMatrix4(h),d.w<=m.near+1e-4)return Y.scissorTest=!1,!0;let de=(.5-.5*d.x/d.w)*le,Ee=(.5+.5*d.y/d.w)*Te;O=Math.min(O,de),te=Math.max(te,de),J=Math.min(J,Ee),oe=Math.max(oe,Ee)}}return O=Math.max(0,Math.floor(O)-3),J=Math.max(0,Math.floor(J)-3),te=Math.min(le,Math.ceil(te)+3),oe=Math.min(Te,Math.ceil(oe)+3),te<=O||oe<=J?!1:(Y.scissor.set(O,J,te-O,oe-J),Y.scissorTest=te-O<le||oe-J<Te,!0)}function ee(Y,re,O=!1,J=null){if(z(),p.copy(re.scissor),x=re.scissorTest,g=re,!W(re,O?r:J===null?s:J?_:A))return z(),!1;for(let te=0;te<a.length;te++){let{mesh:oe,box:le}=a[te];u.copy(le).applyMatrix4(oe.matrixWorld),(v.y<Y?u.min.y>Y+.001:u.max.y<Y-.001)&&X(oe)}return!0}function ie(){if(z(),!(v.y>=-.14||v.y<-5.7||Math.abs(v.x)>2.4||v.z<.45||v.z>2.65)&&!(!t.visible||!R?.visible||!I?.visible||!E?.visible||!R.matrixWorld.equals(c)||!I.matrixWorld.equals(c)||!E.matrixWorld.equals(c))){y=(v.z+.14)/(2.55-v.y),e.updateWorldMatrix(!0,!0);for(let Y=0;Y<o.length;Y++){let{mesh:re,box:O}=o[Y];u.copy(O).expandByScalar(128*Math.abs(re.material.uniforms.gain.value)).applyMatrix4(re.matrixWorld),N(u.max.y,u.max.z)&&X(re)}S=!0;for(let Y=0;Y<l.length;Y++){let re=l[Y],O=re.mesh;if(!O.visible||O.onBeforeRender!==re.original||!O.matrixWorld.equals(c))continue;let J=O.geometry.boundingBox;J&&N(J.max.y,J.max.z)?X(O):O.onBeforeRender=re.filter}}}return{begin:ae,mirror:ee,main:ie,restore:z}}var Uo=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function qT(i){let[e,t,n]=i;return n>1.477||t>-4.05||t<-5.12||e<-.147||e>.723?0:Math.max(Uo(-.12,.241,e)*.49*Uo(1.424,1.261,n),Uo(-4.2,-4.835,t)*Uo(-.16,.162,e)*Uo(1.397,1.277,n))}function N_(){let i=0,e=0,t=0,n=-.02;return{get at(){return i},reset(){i=0,e=0,n=0,t=0},tick(s,r,a=!1,o=qT(s)){r=Math.min(.12,Math.max(0,r));let l=o<i?9.45:17.2,c=i-o,h=e+l*c,f=Math.exp(-l*r),u=i;i=Math.max(0,Math.min(1,o+f*(c+h*r))),e=f*(e-l*h*r),Math.abs(i-o)<29e-5&&Math.abs(e)<.003&&(i=o,e=0),i<1e-4?t=0:t+=r;let d=t*1.3963+.094*Math.sin(.534*t),p=.0037*(Math.sin(d)-.164*Math.sin(d*2-.38))+52e-5*Math.sin(.785*d-.51),v=a?0:p*Uo(.77,1,i),m=Math.abs(u-i)>1e-6||Math.abs(v-n)>22e-5;return m&&(n=v),{dirty:m,at:i,breath:v}}}}var U_=i=>Math.min(1,Math.max(0,i)),er=(i,e,t)=>i+t*(e-i),Sn=(i,e,t)=>{let n=U_((t-i)/(e-i));return n*n*(3-2*n)},Ed=(i,e,t)=>i.map((n,s)=>er(n,e[s],t)),Fo=i=>Math.min(3,Math.max(0,i)),ig={w:[0,1,0,0,0],night:1,blossom:0,valleyLight:[1,1,1],leaf:0,ice:0,frost:0,wave:-.36,shadow:0,clock:9.86,star:.909,reveal:1},F_=["night","leaf","ice","frost","wave","shadow","clock","star","reveal","blossom"];function Qs(i){if(i<0)return{...ig};i=Fo(i);let e=Sn(0,1,i),t=Sn(1,2,i),n=Sn(2,3,i),s=Sn(.88,1.98,i)*(1-Sn(2,2.81,i)),r=Sn(0,.94,i),a=Sn(1.93,2.97,i),o=Sn(.77,2.24,i),l=Sn(2.25,3,i),c=Sn(2.035,2.91,i),h=[.58+.42*r+.174*s-.175*a,.644+.356*r-.08*s-.076*a,.78+.22*r-.27*s-.012*a];return{w:[e*(1-t),0,1-e,t*(1-n),n],blossom:1-Sn(.038,.675,i),night:0,valleyLight:h,leaf:o,ice:l,frost:c,wave:1.23-.49*i,shadow:Sn(0,.65,i)*(1-Sn(1.96,2.78,i)),clock:13.9+i*1.6,star:1.27,reveal:1}}function O_(i,e=i,t=0){let n=er(i.t,e.t,t),s=er(i.skyTime??i.t,e.skyTime??e.t,t),r={w:Ed(i.w,e.w,t),blossom:er(i.blossom??i.w[2],e.blossom??e.w[2],t),valleyLight:Ed(i.valleyLight,e.valleyLight,t),clock:s,star:1.42*(.629+.27*U_(s-9.9)),reveal:Sn(5.5,6.5,n)};for(let a of F_.slice(0,6))r[a]=er(i[a],e[a],t);return r}function Td(i,e,t){let n={w:Ed(i.w,e.w,t),valleyLight:Ed(i.valleyLight,e.valleyLight,t)};for(let s of F_)n[s]=er(i[s],e[s],t);return n}function YT(i,e,t,n,s){let r=i-t,a=e+n*r,o=Math.exp(-n*s);return[t+o*(r+a*s),o*(e-n*a*s)]}function B_(){let i=Qs(-1),e=0,t=0,n=0,s=0,r=i,a=0,o=1,l="rest",c=!1,h=-1,f=!0,u=!0;return{get selection(){return f?-1:l==="ease"?n:e},get cursor(){return e},get state(){return i},get moving(){return l!=="rest"},get held(){return c},get dark(){return f},freeze(d,p=null){i=d,u=!1,l="rest",t=0,c=!1,h=null,f=d.w[1]>.5;let v=d.w[0]+d.w[2]+d.w[3]+d.w[4];p!=null?e=Fo(p):v>.001?e=Fo((d.w[0]+2*d.w[3]+3*d.w[4])/v):e=0,n=e},choose(d){d=d<0?-1:Fo(d),!(l==="rest"&&h===d||l==="ease"&&d===(f?-1:n))&&(r=i,s=e,n=d<0?e:d,f=d<0,l="ease",a=0,o=f?1.72:u&&r.w[1]<.01?1.02+.637*Math.abs(s-n):1.65,h=null,t=0,c=!1)},dragTo(d){c||(h=null,c=!0,r=i,a=0,l="drag",f=!1,t=0),n=Fo(d)},release(){if(!c)return;c=!1;let d=Math.round(n);Math.abs(n-d)<.086&&(n=d)},step(d){if(l==="rest"||l==="drag"&&c&&e===n&&t===0&&a>=(r.w[1]>.01?.82:.173))return!1;if(d=Math.max(0,Math.min(.125,d)),a+=d,l==="ease"){let p=Sn(0,o,a);e=er(s,n,p);let v=er(r.w[1],f?1:0,p);i=u?v>0?Td(Qs(e),ig,v):Qs(e):Td(r,Qs(f?-1:n),p),p>=1&&(h=f?-1:n,i=Qs(h),u=!0,l="rest")}else{[e,t]=YT(e,t,n,c?30:21,d),e=Fo(e);let p=Sn(0,r.w[1]>.01?.82:.173,a);Math.abs(e-n)<33e-5&&Math.abs(t)<.003&&p>=1&&(e=n,t=0,c||(l="rest",h=n)),p===1&&(u=!0),i=p===1?Qs(e):u?Td(Qs(e),ig,r.w[1]*(1-p)):Td(r,Qs(e),p)}return!0}}}var Rd=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},z_=["summer","blue","spring","autumn","winter"];function ZT(i,e=null){let t=i.w||i,n=Math.max(1e-12,t.reduce((d,p)=>d+p,0)),[s,r,a,o,l]=Array.from(t,d=>d/n),c=i.leaf??o,h=i.frost??l,f=i.ice??l;e==null&&(e=i.t==null?1:Rd(330,390,i.t*60)),e=Math.max(0,Math.min(1,e));let u=[];for(let d=0;d<13;d++){let p=.2*((d+5)%6),v=[s,r,a,o,l],m=1;if(d>6)m=Rd(.057+.215*p,.798+.186*p,.73*h+.27*f),v.fill(0),v[4]=1;else if(d){let g=s/Math.max(1e-12,s+a),x=g+(.475-.95*p)*g*(1-g);v[0]=(s+a)*x,v[2]=(s+a)*(1-x),g=o/Math.max(1e-12,o+v[0]),i.leaf!=null&&(g=g*.73+c*.27);let S=g+(.682-1.364*p)*g*(1-g),y=v[0]+o;v[0]=y*(1-S),v[3]=y*S,m=s+r*.91+a*(.441+.249*p)+(o+l)*(.926-.142*p),m*=1-Rd(.021+.216*p,.648+.219*p,.8*h+.2*l)}d&&(m*=Rd(0,.822,e)),u.push({size:m,colors:v,amount:e})}return u}var JT=`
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
}`,KT=`
varying vec3 vLight;
uniform float reveal;
void main(){
 gl_FragColor=vec4(vLight,reveal);
}`;function k_(i,e,[t,n]){let s=t.center,r=t.steps,a=new i.Group;a.name="\u6B27\u6D32\u843D\u53F6\u677E \xB7 \u9732\u53F0\u4E0B\u65B9",e.add(a);let o=[];for(let f of t.parts){let u=new i.BufferGeometry,d=f.id,p=n[d+"p"],v=new Float32Array(p.length),m=n[d+"v"]||new Int8Array(p.length),g=new Int16Array(3);for(let E=0;E<v.length;E++){let I=E%3;g[I]+=p[E],v[E]=s[I]+g[I]/r[I]}let x=(E,I,N=!1)=>u.setAttribute(E,new i.BufferAttribute(I,3,N));x("position",v),x("shift",m);let S=new i.BufferAttribute(n[d+"c4"],3,!0);u.setAttribute("tone4",S);for(let E=0;E<4;E++)f.group>6?u.setAttribute("tone"+E,S):x("tone"+E,n[d+"c"+E],!0);let y=n[d+"f"],T=new Uint32Array(y.length),A=0;for(let E=0;E<y.length;E++)T[E]=A+=y[E];u.setIndex(new i.BufferAttribute(T,1)),u.computeBoundingSphere(),u.boundingSphere.radius+=.278;let _={gain:{value:1/f.unit},weights:{value:new i.Vector4(0,1,0,0)},cold:{value:0},reveal:{value:1}},M=new i.ShaderMaterial({vertexShader:JT,fragmentShader:KT,uniforms:_,depthTest:!0,depthWrite:!0,transparent:!0,forceSinglePass:!0,side:i.DoubleSide,blending:i.CustomBlending,blendSrc:i.SrcAlphaFactor,blendDst:i.OneMinusSrcAlphaFactor,blendSrcAlpha:i.ZeroFactor,blendDstAlpha:i.OneMinusSrcAlphaFactor}),R=new i.Mesh(u,M);R.name=(f.base?"\u6797\u4E0B":"\u6811\u51A0")+(f.group===0?"\u679D\u67B6":f.group<7?"\u9488\u675F":"\u8986\u96EA")+f.group,R.renderOrder=2.5,a.add(R),o.push({mesh:R,uniforms:_,group:f.group,unit:f.unit})}function l(f,u=null){let d=ZT(f,u);a.visible=d[0].amount>1e-4;for(let{mesh:p,uniforms:v,group:m,unit:g}of o){let{colors:x,size:S,amount:y}=d[m];p.visible=S>1e-4&&y>1e-4,v.gain.value=S/g,v.reveal.value=y,v.weights.value.fromArray(x),v.cold.value=x[4]}}function c(f,u,d){let p=z_.indexOf(f),v=z_.indexOf(u);if(p<0||v<0)throw new Error("\u672A\u77E5\u5B63\u8282");let m=[0,0,0,0,0];m[p]+=1-d,m[v]+=d,l({w:m})}function h(){e.remove(a);for(let{mesh:f}of o)f.geometry.dispose(),f.material.dispose()}return c("blue","blue",1),{tree:a,update:l,style:c,dispose:h}}var G_=`attribute vec2 irradiance;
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
`;var sg=`varying vec2 textile,lm;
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
`;var V_=`varying vec3 p;
void main(){
 vec4 w=modelMatrix*vec4(position,1.);
 p=w.xyz-vec3(0,2.60,1.46);
 gl_Position=projectionMatrix*viewMatrix*w;
}
`;var H_=`varying vec3 p;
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
`;var ue=i=>document.getElementById(i),ui=(i,e,t)=>Math.max(e,Math.min(i,t)),bn=(i,e,t)=>i+(e-i)*t,Ss=Math.PI/180,W_=i=>new Ie("#"+i),Ch=i=>new P(...i),Ye=i=>({value:i}),ay=(i,e,t)=>i.map((n,s)=>bn(n,e[s],t)),Pi=window.alps,hg=Pi.files,Bh=i=>document.getElementById("alps-"+i).textContent.trim(),sr=!!Pi.assets,Ud=document.body.classList.contains("standalone"),rr=document.body.classList.contains("touch")||Ud&&(navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches);Ud&&(document.body.classList.toggle("touch",rr),ue("full").hidden=!(document.documentElement.requestFullscreen&&document.fullscreenEnabled!==!1||document.documentElement.webkitRequestFullscreen&&document.webkitFullscreenEnabled!==!1));var jr=rr||sr&&(matchMedia("(max-width: 760px)").matches||navigator.deviceMemory>0&&navigator.deviceMemory<=4),ug=sr?ue("folio"):null,$i=sr?Xg(Pi,jr,(i,e)=>{ue("progress").style.transform="scaleX("+(.04+.86*i/Math.max(1,e))+")",ue("loadNote").textContent=i===e?"\u6B63\u5728\u70B9\u4EAE\u623F\u95F4":"\u6B63\u5728\u52A0\u8F7D\u5C71\u8C37\u4E0E\u623F\u95F4\u3000"+Math.floor(90*i/Math.max(1,e))+"%"}):null,{createBedRoute:t2,onBed:Ld}=$m,{places:Nh,viable:oy,ok:X_,createRoute:n2,barSeatAt:Ji,barView:vg}=Jm,i2=C_,ly={summer:{left:"498ed4",right:"4286d0",sun:[-6,8,6.5],hue:[1,.871,.705],sky:[.257,.32,.415],gain:1.075,power:3.95,lamp:.025,forest:[0,.99,1,.83,.0018,.0038,.004]},blue:{left:"0179c4",right:"549bdb",sun:[-6,8,5.8],hue:[.46,.68,1],sky:[.0372,.067,.122],gain:.81,power:.079,lamp:1,forest:[0,.019,.047,.127,54e-5,.0023,.0042]},spring:{left:"4886c6",right:"598dc8",sun:[-8,8,2.48],hue:[1,.53,.304],sky:[.227,.26,.35],gain:1.04,power:1.98,lamp:.25,forest:[.105,.53,.58,.72,.013,.018,.031]},autumn:{left:"7b96bf",right:"7894bf",sun:[8,9,3.8],hue:[1,.629,.326],sky:[.234,.253,.3],gain:1.02,power:2.76,lamp:.13,forest:[0,1.136,.68,.363,.016,.013,.009]},winter:{left:"498ed5",right:"2575c4",sun:[-7,7,5.3],hue:[1,.928,.822],sky:[.287,.377,.486],gain:1.12,power:3.67,lamp:.04,forest:[1,.976,1.01,1.04,.012,.017,.026]}},cy=Object.keys(ly),Ot=ue("valley"),xg=new zs,Lt=new Vt(51,1,.021,24500),ys=new Vt(51,1,.022,24500),Gn,Qr=new Rn,Jo=new Rn,_g=new Rn,Xo=new Rn,yg=new Rn,s2=[],Bo,Dd,Fd,zh,kh,q_;xg.add(Qr,Jo,Xo);Jo.add(_g);Xo.add(yg);var wn=B_(),Mg=["spring","summer","autumn","winter"],rg=["\u6625","\u590F","\u79CB","\u51AC"],zn={},Ct={cloth:Ye(new Int32Array(Pi.cloth.slice(0,3))),repose:Ye(new Int32Array(Pi.cloth.length>3?Pi.cloth.slice(3):[0,-1,0])),weights:Ye(new ft(0,1,0,0)),cold:Ye(0),lightGain:Ye(1),sunPath:Ye(new P),sunHue:Ye(new P),zenith:Ye(new P),insideOnly:Ye(0),glassBoundary:Ye(0)},dt=L_(js,Jo,Ct),dn=x_(js,Jo,Ct,zn,dt),Y_=N_(),Jr=matchMedia("(prefers-reduced-motion: reduce)");Ct.sleeping=Ye(0);Ct.inhale=Ye(0);Ct.grasp=Ye(new ft);var Yr=Ct.grasp.value,Ms=new ft,fg=null,Lh=null,zo=0,Dt={photoHold:Ye(0),weights:Ct.weights,cold:Ct.cold,stars:Ye(null),night:Ye(1),sidereal:Ye(0),starlight:Ye(.89)};for(let i of["dayL","snowL","dayR","snowR","outerL","iceL","outerR","iceR"])Dt[i]=Ye(null);for(let i of["skyL","skyR","valleyLight","glow"])Dt[i]=Ye(new P);for(let i of["ice","leaf","wave","shadow","wind","gain","cloud"])Dt[i]=Ye(0);for(let i=0;i<5;i++){Dt["n"+i]=Ye(null);for(let e of["light","vert"])Ct[e+i]=Ye(null)}var ko={envelope:Ye(1),mid:Ye(0),color:Ye(new P),offset:Ye(new P),green:Ye(null),snow:Ye(null)},hy=new se,r2="varying vec2 pUv;void main(){pUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",a2="varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",o2=`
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
 }`,l2=`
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
 }`;function c2(){Gn=new yh({canvas:Ot,alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),Gn.setClearColor(1645861,1),Gn.outputColorSpace=tn,q_=Gn.extensions.has("EXT_color_buffer_float");let i=(t=0)=>new rn(2,2,{minFilter:At,magFilter:At,format:cn,type:q_?Bn:fn,depthBuffer:!0,stencilBuffer:!1,samples:t});Dd=i(Math.min(Gn.capabilities.maxSamples,jr?2:4)),Fd=i(),zh=i(),kh=i();let e=new hn({vertexShader:r2,fragmentShader:l2,uniforms:{frame:Ye(Dd.texture),adapt:Ye(1),inverseSize:Ye(new se)},depthWrite:!1,depthTest:!1});Bo={scene:new zs,cam:new gs(-1,1,1,-1,0,1),mat:e},Bo.scene.add(new Rt(new ps(2,2),e)),Gn.debug.onShaderError=(t,n,s,r)=>{throw new Error([t.getProgramInfoLog(n),t.getShaderInfoLog(s),t.getShaderInfoLog(r)].join("/"))}}async function h2(i){if($i)return $i.data(i);let e=atob(Bh(i)),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return(await Xd(t)).buffer}async function Z_(i){let e=await h2(i),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s={},r={"<i2":Int16Array,"<i4":Int32Array,"<u2":Uint16Array,"<u4":Uint32Array,"|i1":Int8Array,"|u1":Uint8Array,"<f4":Float32Array};for(let[a,[o,l,c]]of Object.entries(n.fields))s[a]=new r[c](e,4+t+o,l);return[n,s]}async function u2(){let i=new oo,e=0,t=Object.entries(hg),n=async([r,a])=>{let o=$i?await $i.texture(i,a):await i.loadAsync("data:image/"+(a.endsWith("webp")?"webp":"png")+";base64,"+Bh(a)),l=r.endsWith("_v"),c=r.endsWith("_h"),h=r.includes("_nor_gl")||r.endsWith("_n.png");o.colorSpace=l||c||h||r==="stars"?si:tn,(l||c)&&(o.generateMipmaps=!1,o.magFilter=o.minFilter=l?It:At),r.includes("/")&&(o.wrapS=o.wrapT=Fs),!l&&!c&&(o.anisotropy=Math.min(6,Gn.capabilities.getMaxAnisotropy())),zn[r]=o,e++,sr||(ue("progress").style.transform="scaleX("+(.08+e/Object.keys(hg).length*.8)+")")},s=async()=>{for(;t.length&&!$i?.stopped;){let r=t.shift();await n(r)}};await Promise.all(Array.from({length:jr?3:4},s))}function Cd(i,e=!1,t=!1,n={}){if(i.kind==="glass"){let c=i.n.includes("\u680F\u6746");return new hn({vertexShader:a2,fragmentShader:o2,uniforms:{roomMap:Ye((c?kh:n.sliding?zh:Fd).texture),gain:Ye(c?.86:1.98),tint:Ye(Ch(c?[.975,.991,.987]:[.954,.974,.989])),pixel:Ye(hy)},side:In,depthWrite:!1,transparent:!0,forceSinglePass:!0})}let s=Yd(i),r=i.n.startsWith("\u8C03\u9152\u53F0\uFF5C")&&/玻璃|烟晶|镍银|罐盖|苏打/.test(i.n),a=i.n==="\u8C03\u9152\u53F0\uFF5C\u70DF\u6676\u5207\u9762",o=a?.285:i.alpha,l={...Ct,base:Ye(Ch(i.color)),gain:Ye(Ch(i.gain)),addC:Ye(Ch(i.add)),emission:Ye(Ch(i.emission)),rough:Ye(i.r),lum:Ye(i.e),metal:Ye(i.metal),sheen:Ye(i.s),bumpStrength:Ye(i.normalStrength),alpha:Ye(o)};s&&Object.assign(l,Ki.uniforms);for(let[c,h]of[["albedo","colorMap"],["bump","normalMap"],["shade","emissiveMap"]])l[c+"Map"]=Ye(zn[i[h]]||zn["chair/pbr/alloy.png"]),l["has"+c[0].toUpperCase()+c.slice(1)]=Ye(i[h]?1:0);return new hn({defines:{...i.n.endsWith(" \xB7 \u6A80\u6728")?{TEA_TRAY:1}:{},...i.n.endsWith(" \xB7 \u8C61\u7259\u74F7")?{CUP_BASE:1}:{},...s?{STEREO:1}:{},...i.n==="\u8C03\u9152\u53F0\uFF5C\u6696\u767D\u54D1\u5149\u7EC6\u77F3"?{STONE_TOP:1}:{},...r?{DRINK:1}:{},...a?{CRYSTAL:1}:{},...e?{DUVET:1}:{},...t?{TURN:1}:{},...n},vertexShader:G_,fragmentShader:s?Kg+`
`+sg:sg,uniforms:l,side:In,depthWrite:o===1,transparent:o<1,forceSinglePass:!0})}var uy=i=>{let e=0;for(let t=0;t<i.length;t++)i[t]=e+=i[t];return new yt(new Uint32Array(i.buffer,i.byteOffset,i.length),1)},Ri=(i,e,t,n,s=!1)=>i.setAttribute(e,new yt(t,n,s));function f2([i,e]){let t=i.mats.map(r=>Cd(r)),n=i.mats.map(r=>Cd(r,!0)),s=i.mats.map(r=>Cd(r,!0,!0));for(let r of i.groups){let a=new $e,o=0,l=String(r.id),c=e[l+"p"],h=e[l+"t"],f=new Float32Array(c.length),u=new Float32Array(h.length);for(let x=0;x<f.length;x++)f[x]=c[x]/32766*r.r[x%3]+r.center[x%3];for(let x=0;x<h.length;x++)u[x]=h[x]*r.uv[x%2]/32765;Ri(a,"position",f,3),Ri(a,"normal",e[l+"n"],3,!0),Ri(a,"uv",u,2),Ri(a,"irradiance",e[l+"l"],2),a.setIndex(uy(e[l+"f"]));for(let[x,S]of r.batches)a.addGroup(o,S,x),o+=S;a.computeBoundingSphere(),e[l+"close"]&&(Ri(a,"closed",e[l+"close"],3,!0),Ri(a,"closedNormal",e[l+"closeN"],3,!0),a.boundingSphere.radius+=2.17);let d=!!e[l+"lift"];d&&(Ri(a,"lift",e[l+"lift"],4,!0),Ri(a,"fall",e[l+"fall"],4,!0),a.boundingSphere.radius+=.36);let p=!!e[l+"grip"];if(p){for(let x of["palm","reach","fold","palmN","reachN","foldN"])Ri(a,x,e[l+x],3,!0);Ri(a,"grip",e[l+"grip"],1,!0),a.boundingSphere.radius+=.74}let v=r.name==="motion_glass"?{sliding:!0}:ng(r.name),m=v&&t.slice();if(v)for(let[x]of r.batches)m[x]=Cd(i.mats[x],!1,!1,v);let g=new Rt(a,m||(p?s:d?n:t));g.name=r.name,dt.register(g),Ki.register(g,i.mats),r.name==="moving"?_g.add(g):r.name==="motion_glass"?(yg.add(g),g.renderOrder=5):r.name==="glass"||r.name==="guard"?(Xo.add(g),g.renderOrder=r.name==="guard"?3:4):(Jo.add(g),r.name==="gauze"&&(g.renderOrder=6)),["motion_glass","glass","guard"].includes(r.name)&&s2.push(g)}}function d2([i,e]){let t=new Float32Array(e.p.length),n=[0,2.6,1.46],s=[0,0,0];for(let f=0;f<e.p.length;f++)s[f%3]+=e.p[f],t[f]=s[f%3]/20+n[f%3];let r=new $e;Ri(r,"position",t,3),r.setIndex(uy(e.f)),Dt.stars.value=zn.stars;let a=new Float32Array(Uint8Array.from(atob(Bh("horizon")),f=>f.charCodeAt(0)).buffer);if(a.length!==3240)throw new Error("\u5929\u9645\u7EBF\u6D4B\u91CF\u6570\u636E\u4E0D\u5B8C\u6574");let o=new ln(a,a.length,1,Vr,sn);o.minFilter=o.magFilter=It,o.generateMipmaps=!1,o.needsUpdate=!0,Dt.crestLine=Ye(o);let l=new hn({vertexShader:V_,fragmentShader:H_,uniforms:Dt,side:In}),c=new Rt(r,l);c.name="\u5C71\u4F53\u4E0E\u5C4B\u9876";let h=new Rt(new Xs(16750,144,80),l);h.position.set(0,2.6,1.46),h.name="\u5929\u7A7A",h.renderOrder=1,Qr.add(c,h)}var p2=cy.map(i=>{let e=ly[i];return{...e,skyL:W_(e.left).toArray(),skyR:W_(e.right).toArray()}});function m2(){Ct.lightIndoor.value=zn.covered_h||zn.blue_h,Ct.vertIndoor.value=zn.covered_v||zn.blue_v;for(let i of["dayL","snowL","dayR","snowR","outerL","iceL","outerR","iceR"])Dt[i].value=zn[i];for(let[i,e]of cy.entries())Dt["n"+i].value=zn["center_"+e],Ct["light"+i].value=zn[e+"_h"],Ct["vert"+i].value=zn[e+"_v"]}function Sg(i){let{w:e,night:t,leaf:n,ice:s,wave:r,shadow:a,clock:o,star:l}=i,c=(f,u=null)=>p2.reduce((d,p,v)=>d+e[v]*(u==null?p[f]:p[f][u]),0),h=(f,u,d=0)=>u.set(c(f,d),c(f,d+1),c(f,d+2));Ct.weights.value.fromArray(e),Ct.cold.value=e[4],Ct.lightGain.value=Pi.lodge?.461*e[0]+.985*e[1]+.654*e[2]+.621*e[3]+.49*e[4]:c("lamp"),Dt.night.value=t,Dt.sidereal.value=ui(o-9.29,-.5,3.78)*.0258,Dt.starlight.value=l,Dt.gain.value=c("gain")+(.14*(1-t)+.05*Math.max(0,1-(o-5.5)*2.1))*e[1],h("skyL",Dt.skyL.value),h("skyR",Dt.skyR.value),Dt.valleyLight.value.fromArray(i.valleyLight),Dt.leaf.value=n,Dt.ice.value=s,Dt.wave.value=r,Dt.shadow.value=a,Dt.wind.value=-697.6-16*(o-18.7),Dt.cloud.value=e[0]*.75+e[2]*.319+e[3]*.194+e[4]*.093,Dt.glow.value.set(1,1-.24*e[2]-.18*e[3],1-.36*e[2]-.32*e[3]),h("sun",Ct.sunPath.value).normalize(),h("hue",Ct.sunHue.value).multiplyScalar(c("power")/3.65),h("sky",Ct.zenith.value),fg&&fg.update(i,i.reveal),ko.mid.value=c("forest",0),h("forest",ko.color.value,1),h("forest",ko.offset.value,4)}var ci=!1,Mt=null,ir=null,Ae=[...Nh.window],Go=0,Hn=0,Ln=!1,g2=Ae[5],lt=2,hi=!1,Yi=new P,ea=t0(),Id=0,Be=null,$n=!1,J_=0,zt=null,v2=!1,Ih=1,Pn=new Set,Kr=[0,0],li=[0,0],qi=[0,0],Ii=ue("hint"),ag=ue("door"),ta=ue("tour"),K_,kn=i=>(i=ui(i,0,1),i*i*(3-2*i)),bs=i=>((i+540)%360+360)%360-180,Qi=(i,e=3800)=>{Ii.textContent=i,Ii.classList.toggle("wait",!!i),clearTimeout(K_),K_=setTimeout(()=>Ii.classList.remove("wait"),e)},Ki=Jg(js,Ot,Lt,Bh,Qi,$i?.url("blue")),Vo=Object.hasOwn(hg,"notebook/player.png"),Dh=document.querySelector('[data-loc="bar"]');!Vo&&Dh&&(Dh.hidden=!0);var Od=()=>{lt=2,ea.home(),li.fill(0),qi.fill(0)},Ho=null,na=null,qo=!1;function Ph(){Ho=na=null,qo=!1}function fy(){if(!Ho||Be||!$n||Ji(Ae)!==Ho)return;let i=vg(Ho,Lt.aspect);if(na?.end[4]===i[4]&&na?.end[5]===i[5])return;let e=Math.max(Math.abs(Ae[4]-i[4]),Math.abs(Ae[5]-i[5]));na=e<1e-5?null:{start:Ae.slice(4,6),end:i,elapsed:0,duration:.22+e*.011}}function x2(i){if(!na||!Ho||!$n||Be)return;let e=na;e.elapsed+=i;let t=Jr.matches?1:kn(e.elapsed/e.duration);Ae[4]=t===1?e.end[4]:bn(e.start[0],e.end[4],t),Ae[5]=t===1?e.end[5]:bn(e.start[1],e.end[5],t),t===1&&(na=null),lt=2}function ia(){let i=Ot.clientWidth,e=Ot.clientHeight;if(!hi||!i||!e)return;if(Kn=null,sr||Ud){let a=i<560&&document.querySelector(".tools").getBoundingClientRect().bottom+Li.offsetHeight+18>e*.185;Li.classList.toggle("docked",a)}let t=Math.min(devicePixelRatio||1,jr?2:2.15,Math.sqrt((jr?126e4:22e5)/i/e))*Ih,n=Math.max(2,2*Math.round(i*t/2)),s=Math.max(2,2*Math.round(e*t/2));Gn.setSize(n,s,!1),hy.set(n,s),Dd.setSize(n,s);let r=jr?.42:.55;Fd.setSize(Math.max(1,Math.floor(n*r)),Math.max(1,Math.floor(s*r))),zh.setSize(Math.max(1,Math.floor(n*.66)),Math.max(1,Math.floor(s*.66))),kh.setSize(Math.max(1,Math.floor(n*.333)),Math.max(1,Math.floor(s*.333))),Lt.aspect=i/e,fy(),qo&&Mt==="desk"&&!Be&&(Ae[5]=Fh()[2]),Bo.mat.uniforms.inverseSize.value.set(1/n,1/s),lt=3}function og(i,e){if(!Lh.mirror(i,e,e===kh,e===zh))return;let t=Lt.position.y<i?1:-1;ys.copy(Lt,!1),ys.position.y=2*i-Lt.position.y,ys.up.set(0,0,1),ys.lookAt(ys.position.x+Yi.x,ys.position.y-Yi.y,ys.position.z+Yi.z),ys.rotateZ(-Go*Ss),Ct.insideOnly.value=t,Ct.glassBoundary.value=i,Qr.visible=t<0,Gn.setRenderTarget(e),Gn.render(xg,ys)}function dy(){if(!hi)return;let[i,e,t,n,s,r]=Ae,a=s*Ss,o=n*Ss;Yi.set(Math.sin(a)*Math.cos(o),Math.cos(a)*Math.cos(o),Math.sin(o)),Lt.position.set(i,e,t),Lt.up.set(0,0,1),Lt.lookAt(i+Yi.x,e+Yi.y,t+Yi.z),Lt.rotateZ(Go*Ss);let l=Lt.aspect,c=r+3*(1-kn((l-.435)/.155))-3.5*kn((l-1.66)/.44);Lt.fov=ui(2*Math.atan(Math.tan(Ss*c*.5)*ea.value)/Ss,24,77),Lt.updateProjectionMatrix();let h=kn((1.92-e)/2.72),f=kn((.63-Yi.y)/1.34),u=kn((-.093-Yi.z)/.72),d=(1-Ct.lightGain.value)*(1-dt.m.curtain.at*.92);Bo.mat.uniforms.adapt.value=1+d*h*(1.53*f+(.98-.74*f)*u),ko.envelope.value=zt===null?1:kn((zt-.44)/.54);let p=2*Math.tan(Lt.fov*Ss*.5)*l/.579164;Dt.photoHold.value=(1-ko.envelope.value)*(1-kn((p-.75)/.235)),_g.position.x=yg.position.x=-1.704*Hn,Lh.begin(Lt),Xo.visible=!1,og(.036,Fd),og(-.027,zh),og(2.451,kh),Ct.insideOnly.value=0,Qr.visible=!0,Xo.visible=!0,Lh.main(),Gn.setRenderTarget(Dd),Gn.render(xg,Lt),Lh.restore(),Gn.setRenderTarget(null),Gn.render(Bo.scene,Bo.cam),lt--}function bg(i){for(let e of document.querySelectorAll("[data-sky]"))e.setAttribute("aria-pressed",e.dataset.sky===i?"true":"false")}function es(){let i=Ln?"\u5173\u95E8":"\u5F00\u95E8";ag.textContent!==i&&(ag.textContent=i),ag.setAttribute("aria-label",i)}function Vn(){if(zt===null)return;ue("sound").pause(),zt=null,ta.setAttribute("aria-label","\u955C\u5934\u6F2B\u6E38"),ta.querySelector("span").textContent="\u955C\u5934\u6F2B\u6E38",ta.classList.remove("on"),Bt.classList.remove("held");let{loc:i,stool:e}=e0(Ae,{places:Nh,viable:oy});Ae[0]=i[0],Ae[1]=i[1],ji(e),Li.classList.contains("shown")&&(ws=performance.now()+8100),g2=Ae[5],zo=0,Ln=Hn>.42||Math.abs(Ae[1])<.265,es(),lt=2,wn.freeze(wn.state,wn.cursor),Bd(),vy(performance.now())}function Yo(i){let e=document.querySelector('[data-loc="bed"]');i&&!ci&&(Oh=performance.now()+270),ci=i,e&&(e.textContent=i?"\u4E0B\u5E8A":"\u4E0A\u5E8A",e.setAttribute("aria-pressed",String(i)))}function Wo(){if(Mt||Be?.interior)return;let i=Be?.swapping;if(Be&&(ir=Be.body?.(Be.time/Be.duration)??null),Be=null,v2=!1,i&&ji(!1),ir||Ld(Ae)){Yo(!0),ji(!1);return}Yo(!1),!$n&&!oy(Ae[0],Ae[1])&&(Ji(Ae)||Math.hypot(Ae[0]-Nh.seat[0],Ae[1]-Nh.seat[1])<.87?ji(!0):(Ae[0]=.38,Ae[1]=1.78,Ae[2]=1.485))}function Uh(){if($r===null)return;let i=$r;$r=null,Bt.classList.remove("held"),wn.release(),ws=performance.now()+8400,Bt.hasPointerCapture(i)&&Bt.releasePointerCapture(i)}function Pd(i){Uh(),Vn(),wn.choose(Mg.indexOf(i)),bg(i),As(i!=="blue"),lt=2}function Fh(){let i=Math.atan(.202/(.627*Math.max(.38,Lt.aspect)))*2/Ss;return[tg[0],tg[1],ui(i+2,30.4,75)]}var $_="",Gh=!1;function _2(){let i=!!Be||zt!==null,e=!i&&Mt==="desk",t=!i&&Mt==="sofa",n=!i&&Gh&&Math.hypot(Ae[0]-Eh.library[0],Ae[1]-Eh.library[1])<.195,s=!!dt.tea,r=dt.fill,a=+(r.right>.9)+ +(r.left>.9),o=[e,t,n,s,a,dn.page,dn.turning].join();o!==$_&&($_=o,ue("leafMenu").hidden=!e,ue("teaMenu").hidden=!t,ue("shelfMenu").hidden=!n,ue("leafIndex").textContent=dn.page?dn.heading+"  "+dn.page+"/5":"\u7FFB\u76F8\u518C",ue("leafBack").disabled=ue("leafNext").disabled=ue("leafWrite").disabled=ue("leafGo").disabled=dn.turning,ue("pour").disabled=s||a===2,ue("taste").disabled=s||!a,ue("pour").textContent=s&&!dt.tea.pick?"\u5012\u8336\u4E2D":a===1?"\u518D\u5012\u4E00\u676F":a?"\u4E24\u676F\u5DF2\u6EE1":"\u5012\u8336",ue("taste").textContent=s&&dt.tea.pick?"\u54C1\u8336\u4E2D":"\u7AEF\u676F")}function dg(i){dn.turning||Be||Mt!=="desk"||pg(Fh(),()=>dn.step(i))}function py(i){qo=!1,Mt=i;let e=document.querySelector('[data-loc="seat"]');e&&(e.textContent=Mt||$n?"\u8D77\u8EAB":"\u5750\u4E0B",e.setAttribute("aria-pressed",String(!!Mt||$n))),Oh=performance.now()+240}function Zo(){for(let i of["curtain","sheer"])dt.set(i,!1)}function j_(i,e){return dt.allows(i,e)?!0:(Rh(i,e)?Zo():dt.set("closet",!1),!1)}function Q_(i,e,t){qo=!1,Od();let{sample:n,duration:s}=y_(i,e),r=[...Ae],a=Ei[i],o=e?Math.max(1,Math.abs(bs(r[4]-a.seated[4]))/(s*71)):1;Be={id:i,interior:!0,time:0,duration:s*o,after:t,sample(l){let c=n(l);if(e){let h=1-kn(l/.73);for(let f=3;f<6;f++)c[f]+=h*(f===4?bs(r[f]-a.seated[f]):r[f]-a.seated[f])}return c},done(){Ae=[...e?a.approach:a.seated],py(e?null:i),!e&&!t&&!document.body.classList.contains("quiet")&&Qi((i==="sofa"?"\u70B9\u8336\u58F6\u5012\u8336":i==="desk"?"\u70B9\u4E66\u9875\u5199\u624B\u8BB0":"\u62D6\u52A8\u770B\u7A97\u5916")+"\uFF0C"+(rr?"\u70B9\u300C\u8D77\u8EAB\u300D\u79BB\u5EA7\u3002":"\u6309 E \u8D77\u8EAB\u3002"),2350)}}}function pg(i,e){qo=Mt==="desk";let t=[...Ae],n=bs(i[1]-t[4]),s=Math.max(Math.abs(i[0]-t[3]),Math.abs(n),Math.abs(i[2]-t[5]));if(Od(),s<.07){e();return}Be={interior:!0,time:0,duration:Jr.matches?.07:Math.min(2.28,.49+s/77),sample(r){let a=kn(r);return[...t.slice(0,3),bn(t[3],i[0],a),bs(t[4]+n*a),bn(t[5],qo?Fh()[2]:i[2],a)]},after:e}}function nr(i,e){if(e!==!!i.open){if(typeof i.showModal=="function"){e?i.showModal():i.close();return}i.classList.toggle("fallback",e),i.toggleAttribute("open",e)}}function my(){ue("leftOnPage").textContent=ue("ink").value.length+" / 72"}function y2(){let i=ue("ink");i.value=dt.writing,my(),ue("leafTitle").textContent=dn.page?dn.heading+" \xB7 \u7A97\u8FB9\u624B\u8BB0":"\u7A97\u8FB9\u624B\u8BB0",Pn.clear(),Kr.fill(0),nr(ue("letter"),!0),i.focus()}function M2(){for(let i of document.querySelectorAll("[data-act]")){let e=i.dataset.act;oi.includes(e)||(i.textContent=dt.text(e,Mt)),(dt.m[e]||Ei[e])&&i.setAttribute("aria-pressed",String(dt.m[e]?!!dt.m[e].to:e===Mt)),e==="tea"&&(i.disabled=!!dt.tea)}}function Zi(i,e=!1,t=0){if(!hi)return;if(Vn(),oi.includes(i)||i==="allLights"){dt.set(i);return}if(Be?.interior){Be.after=()=>Zi(i,e,t);return}if(Ei[i]){Pt(Mt===i?"seat":i);return}if(i==="curtain"||i==="sheer"){let o=!dt.m[i].to,l=()=>{o&&(Ln=!1,es()),dt.set(i,o)};if(o&&(Ae[1]>-.72||Be?.cross)){Pt("window",l);return}l();return}if(i==="closet"){if(dt.m.closet.to){dt.set("closet",!1);return}if(!Rh(...Ae)||e){Pt(i,()=>dt.set("closet",!0));return}dt.set(i,!0);return}if(i==="library"){Pt(i,()=>{Gh=!0,Qi("\u70B9\u4E66\u810A\uFF0C\u5728\u4E66\u6848\u524D\u7FFB\u770B\u56DB\u5B63\u7167\u7247\u3002",2300)});return}if(i==="album"){let o=()=>pg(Fh(),()=>{dn.page||dn.step(1)});Mt==="desk"?o():Pt("desk",o);return}if(dn.turning&&i==="note")return;let n=["tea","pour","taste"].includes(i);if(!n&&i!=="note"||n&&dt.tea)return;let s=n?"sofa":"desk",r=()=>dt.serve(t,i),a=()=>pg(n?P_:Fh(),n?r:y2);Mt===s?a():Pt(s,a)}var Zr=new uo;function S2(i,e){if(Be||$n||zt!==null)return!1;let t=Ot.getBoundingClientRect();Lt.updateMatrixWorld(!0),Zr.setFromCamera({x:2*(i-t.left)/t.width-1,y:1-2*(e-t.top)/t.height},Lt);let n=dt.test(Ae,Zr.ray.direction.toArray(),Mt,ci);if(!n)return!1;if(n.id==="tea"&&n.point[1]>-2&&Zr.ray.direction.z<-.07){let s=Zr.ray.at((.426-Ae[2])/Zr.ray.direction.z,new P),r=Math.sign(s.x-2.2525)||1;if(Math.hypot(s.x-2.2525-.061*r,s.y+1.876)<.071)return Zi("tea",!1,r),!0}if(n.id==="note"&&Mt==="desk"){let s=Zr.ray.at((.773-Ae[2])/Zr.ray.direction.z,new P);if(.0849*(s.x+3.168)+.99639*(s.y+1.155)<-.008)return dg(1),!0}return Zi(n.id==="library"?"album":n.id),!0}function Pt(i,e=null){if(Gh=!1,Be?.interior){i!==Be.id&&(Be.after=()=>Pt(i,e));return}if(Mt){Q_(Mt,!0,i==="seat"||i===Mt?e:()=>Pt(i,e));return}if(i==="seat"&&Be?.id==="seat"||i==="bar"&&(Be?.id==="bar"||Be?.id==="barRight"||Be?.swapping)||i==="bed"&&Be?.lying&&!ci)return;Vn();let t=$n,n=t&&Ji(Ae)==="bar";if(Wo(),Od(),ci&&(Ei[i]||Eh[i])){Pt("stand",()=>Pt(i,e));return}if(i==="bar"&&n&&(i="barRight"),i==="bar"||i==="barRight"){if(!Vo)return;As(!1)}if(i==="seat"&&t&&(i="deck"),ci||i==="bed"||i==="stand"){let a=t2(Ae,i,Lt.aspect,ir);if(!a){Qi("\u5E8A\u8FB9\u901A\u9053\u6682\u65F6\u65E0\u6CD5\u901A\u8FC7\u3002");return}a.after=e,a.cross&&(Zo(),Ln=!0,es()),ir=null,Be=a,ji(!1),Yo(Ld(Ae)),lt=2;return}let s=Ei[i]?.approach??Eh[i]??vg(i,Lt.aspect)??Nh[i];if(!s)return;let r=n2(Ae,s);r&&(r.time=0,r.duration=Math.max(1.12,Math.min(6.2,r.total/1.85+.53),Math.abs(bs(s[4]-Ae[4]))/100+.42),r.id=i,r.initialFov=Ae[5],r.after=Ei[i]?()=>Q_(i,!1,e):e,r.swapping=!!(r.seated&&r.seating&&Ji(Ae)&&Ji(s)&&Ji(Ae)!==Ji(s)),r.swapping&&(r.duration=Math.max(1.78,r.duration)),(r.cross||Math.abs(s[1])<.21)&&(Zo(),Ln=!0,es()),r.endClosed=i==="window"||i==="room",Be=r,ji(!1),i==="seat"&&Qi(rr?"\u5750\u4E0B\u540E\u62D6\u52A8\u6ED1\u6746\u770B\u56DB\u5B63\uFF0C\u8F7B\u70B9\u300C\u8D77\u8EAB\u300D\u79BB\u5EA7\u3002":"\u5750\u4E0B\u540E\u62D6\u52A8\u6ED1\u6746\u770B\u56DB\u5B63\uFF0C\u6309 E \u6216 W \u8D77\u8EAB\u3002",2050))}function ji(i,e=!1){let t=i&&Ji(Ae);if(Ph(),t){let s=vg(t,Lt.aspect);(e||Ae.slice(3,6).every((r,a)=>Math.abs(r-s[a+3])<1e-5))&&(Ho=t)}i&&!$n&&(t?(As(!1),document.body.classList.contains("quiet")||Qi(rr?"\u8F7B\u70B9\u7535\u8111\u5C4F\u5E55\u63A7\u5236\u97F3\u4E50\uFF0C\u70B9\u300C\u6362\u5EA7\u300D\u770B\u53E6\u4E00\u4FA7\u3002":t==="bar"?"\u70B9\u7535\u8111\u5C4F\u5E55\u64AD\u653E\u97F3\u4E50\uFF0C\u6309 E \u8D77\u8EAB\u3002":"\u6309 M \u64AD\u653E\u6216\u6682\u505C\u97F3\u4E50\uFF0C\u6309 E \u8D77\u8EAB\u3002",2650)):As(!0,11500),Oh=performance.now()+280),Dh&&(Dh.textContent=t||Be?.swapping?"\u6362\u5EA7":"\u5427\u53F0",Dh.setAttribute("aria-pressed",String(!!t))),$n=i,fy();let n=document.querySelector('[data-loc="seat"]');n&&(n.textContent=i||Mt?"\u8D77\u8EAB":"\u5750\u4E0B",n.setAttribute("aria-pressed",String(!!Mt||i)))}function mg(){if(Vn(),Ln&&Math.abs(Ae[1])<.319){Qi("\u4F60\u7AD9\u5728\u95E8\u8F68\u4E0A\uFF0C\u5F80\u524D\u6216\u5F80\u540E\u8D70\u4E00\u6B65\u518D\u5173\u95E8\u3002");return}Be?.cross&&Wo(),Ln||Zo(),Ln=!Ln,es(),lt=2}var wg=0;function b2(){if(zt!==null){Vn();return}if(!hi)return;Be=null,ir=null,Gh=!1,py(null),dn.restore(),dt.reset(),Uh(),Ki.pause(),As(!1),Wo(),Od(),ji(!1),Yo(!1),ea.home(!0),zo=0,zt=0,wg=performance.now(),ta.setAttribute("aria-label","\u81EA\u7531\u8D70\u52A8"),ta.querySelector("span").textContent="\u81EA\u7531\u8D70\u52A8",ta.classList.add("on");let i=ue("sound");i.currentTime=5.5,i.volume=.8,i.play().catch(()=>{}),Qi(rr?"\u62D6\u52A8\u753B\u9762\u5373\u53EF\u63A5\u624B\u955C\u5934\u3002":"\u62D6\u52A8\u753B\u9762\u6216\u6309\u65B9\u5411\u952E\uFF0C\u968F\u65F6\u63A5\u624B\u955C\u5934\u3002",2600)}function w2(i){let e=Pi.animation;zt=(i-wg)/1e3;let t=ui(zt*20,0,e.length-1),n=e[Math.floor(t)],s=e[Math.min(e.length-1,Math.floor(t)+1)],r=t%1,a=ay(n.cam,s.cam,r);Ae=a.slice(0,6),Go=a[6],Hn=-bn(n.door,s.door,r)/1.704,Ln=Hn>.5,es();let o=O_(n,s,r);if(wn.freeze(o,Pi.track?bn(n.progress,s.progress,r):null),Sg(o),Bd(),Pi.track){let l=Nd().slider;Li.classList.contains("shown")!==l&&As(l,0),Bt.classList.toggle("held",l&&n.pressed)}lt=1,zt>=(e.length-1)/20-.006&&(Vn(),ji(!1))}function A2(i){let e=Be,t=Math.min(e.time+i,e.duration),n=t/e.duration,s=kn(n);if(e.interior){e.time=t,Ae=e.sample(n),lt=2,n>=1&&(Be=null,e.done?.(),e.after?.());return}if(e.sample){let d=e.sample(n);if(!j_(d[0],d[1])||e.cross&&Math.abs(d[1])<.25&&Hn<.975)return;if(e.look){let p=1-Math.exp(-i*30);for(let m=0;m<2;m++)e.look[m]+=li[m]*p,li[m]*=1-p;let v=ui(d[3]+e.look[1],-77,75);e.look[1]=v-d[3],d[3]=v,d[4]=bs(d[4]+e.look[0])}if(Ae=d,e.time=t,e.drape){let p=e.drape(n);Ms.set(p.low,p.high,p.folded,p.drift),zo=Jr.matches?0:p.roll}Ld(Ae)!==ci&&Yo(Ld(Ae)),e.endClosed&&Ae[1]<-.86&&n>.3&&(Ln=!1,es()),n>=1&&(Be=null,Ae=e.look?d:[...e.target],ji(e.seating,!0),Yo(e.lying),e.after?.()),lt=2;return}let[r,a]=e.at(s);if(!j_(r,a)||e.cross&&Math.abs(a)<.25&&Hn<.975)return;e.time=t;let o=e.init,l=e.target,c=kn(n*1.06),h=bs(l[4]-o[4]);Ae[0]=r,Ae[1]=a;let f=kn(n/.3),u=kn((n-.66)/.34);Ae[2]=e.seated&&e.seating&&e.total>.32?bn(bn(o[2],1.514,f),l[2],u):bn(o[2],l[2],e.seating?u:e.seated?f:s),Ae[2]+=Math.min(.015,e.total*.006)*Math.sin(n*Math.PI)*Math.sin(e.total*s*8.9),Ae[3]=bn(o[3],l[3],c),Ae[4]=bs(o[4]+h*c),Ae[5]=bn(o[5],l[5],c),e.endClosed&&a<-.86&&n>.3&&(Ln=!1,es()),n>=1&&(Be=null,Ae=[...l],ji(e.seating,!0),e.after?.()),lt=2}function T2(i){x2(i);let e=Pn.has("KeyA")||Pn.has("ArrowLeft"),t=Pn.has("KeyD")||Pn.has("ArrowRight"),n=Pn.has("KeyW")||Pn.has("ArrowUp"),s=Pn.has("KeyS")||Pn.has("ArrowDown"),r=Number(t)-Number(e)+Kr[0],a=Number(n)-Number(s)+Kr[1],o=Math.hypot(r,a);if(Mt&&o>.01){Pt("seat");return}if(ci&&o>.01){Pt("stand");return}if(ir&&(ir.speed*=Math.exp(-i*21)),$n&&o>.01){Pt("deck");return}let l=1-Math.exp(-i*21);if(o>.04||Math.abs(qi[0])+Math.abs(qi[1])>.004){o>1&&(r/=o,a/=o);let c=Ae[4]*Ss,h=r*Math.cos(c)+a*Math.sin(c),f=a*Math.cos(c)-r*Math.sin(c),u=Pn.has("ShiftLeft")||Pn.has("ShiftRight")?2.3:1.35;qi[0]=bn(qi[0],u*h,l),qi[1]=bn(qi[1],u*f,l);let[d,p]=Ae;Math.abs(p)<1.04&&d>-.62&&d<.89&&f*p<0&&(Zo(),Ln=!0,es());let v=d+i*qi[0],m=p+i*qi[1];X_(v,p,Hn)&&dt.allows(v,p)&&(Ae[0]=v),X_(Ae[0],m,Hn)&&dt.allows(Ae[0],m)&&(Ae[1]=m),J_+=Math.hypot(Ae[0]-d,Ae[1]-p),Ae[2]=bn(Ae[2],1.514+.0108*Math.sin(J_*9.6)*Math.min(o,1),l),lt=2}if(Math.abs(li[0])+Math.abs(li[1])>.001){let c=1-Math.exp(-i*30);Ae[4]=bs(Ae[4]+c*li[0]),Ae[3]=ui(Ae[3]+c*li[1],-77,75),li[0]*=1-c,li[1]*=1-c,lt=2}}var tr=[],ey=0;function gg(i){if(ug?.open){Id=i,requestAnimationFrame(gg);return}let e=ui((i-Id)/1e3,1e-4,.08);if(Id=i,zt!==null)w2(i);else{hi&&dt.tick(e,Jr.matches)&&(lt=2),hi&&dn.tick(e,Jr.matches)&&(lt=2),ea.step(e,Jr.matches)&&(lt=2),Be?A2(e):T2(e),wn.step(e)&&(Sg(wn.state),Bd(),lt=2);let t=Ln?1:0;if(Hn!==t){let n=Math.sign(t-Hn),s=.275+1.46*Math.sin(Math.PI*(.08+.84*Hn));Hn=ui(Hn+e*n*s,0,1),lt=2}}if(hi){if(!Be?.drape&&!ir&&(Ms.set(0,0,0,0),zo=0),!Ms.equals(Yr)){let n=1-Math.exp(-e*(Be?.drape?34:12.9));Yr.lerp(Ms,n),Math.max(Math.abs(Yr.x-Ms.x),Math.abs(Yr.y-Ms.y),Math.abs(Yr.z-Ms.z),Math.abs(Yr.w-Ms.w))<15e-5&&Yr.copy(Ms),lt=Math.max(1,lt)}zt===null&&Math.abs(Go-zo)>4e-5&&(Go=bn(Go,zo,1-Math.exp(-e*16.7)),lt=Math.max(1,lt));let t=zt===null?Y_.tick(Ae,e,Jr.matches):Y_.tick(Ae,e,!0,0);t.dirty&&(Ct.sleeping.value=t.at,Ct.inhale.value=t.breath,lt=Math.max(1,lt))}hi&&Ki.update(i)&&(lt=Math.max(1,lt)),lt>0?(ey=i,dy(),lt>=1&&e>.005&&(tr.push(e),tr.length>37&&tr.shift(),tr.length>=29&&tr.reduce((t,n)=>t+n,0)/tr.length>.048&&Ih>.84&&(Ih=.84,tr=[],ia()))):Ih<1&&i-ey>185&&zt===null&&(Ih=1,tr=[],ia()),vy(i),requestAnimationFrame(gg)}var Li=ue("calendar"),Bt=ue("slider"),gy=[...document.querySelectorAll("[data-day]")],ty=[[255,166,196],[255,211,95],[255,155,84],[132,217,255]],ny=-2,$r=null,ws=0;function Bd(){let i=wn.cursor,e=Math.floor(i),t=i-e,n=rg[Math.round(i)];t>.035&&t<.965&&(n=rg[e]+"\u5230"+rg[e+1]+" "+Math.round(t*100)+"%"),Li.style.setProperty("--position",100*i/3+"%"),Li.style.setProperty("--season","rgb("+ay(ty[e],ty[Math.min(3,e+1)],t).map(Math.round).join(",")+")"),Bt.setAttribute("aria-valuenow",Number(i.toFixed(3))),Bt.setAttribute("aria-valuetext",n);let s=Math.round(wn.selection);if(ny!==s){ny=s;for(let r of gy){let a=+r.dataset.day===Math.max(0,s);r.classList.toggle("act",a),r.setAttribute("aria-pressed",String(a))}bg(s<0?"blue":Mg[s])}}function As(i,e=8e3){Li.classList.toggle("shown",i),ws=i&&e>0?performance.now()+e:0,i&&(Bd(),e>0&&Ii.classList.remove("wait"))}function E2(){for(let t of gy)t.onclick=()=>{Pd(Mg[+t.dataset.day]),As(!0)};let i=t=>{if(t.pointerId!==$r)return;let n=Bt.querySelector(".rail").getBoundingClientRect();wn.dragTo(3*ui((t.clientX-n.left)/n.width,0,1)),ws=0,lt=2};Bt.onpointerdown=t=>{t.button!==0||$r!==null||(t.preventDefault(),Vn(),$r=t.pointerId,Bt.setPointerCapture(t.pointerId),Bt.classList.add("held"),i(t))},Bt.onpointermove=i;let e=t=>{t.pointerId===$r&&(t.type==="pointerup"&&i(t),Uh())};Bt.onpointerup=Bt.onlostpointercapture=Bt.onpointercancel=e,Bt.onkeydown=t=>{let n=wn.cursor,s=t.shiftKey?.01:.1,r={ArrowLeft:n-s,ArrowRight:n+s,ArrowDown:n-s,ArrowUp:n+s,Home:0,End:3,PageUp:Math.min(3,Math.floor(n+.01)+1),PageDown:Math.ceil(n-.01)-1};if(!Object.hasOwn(r,t.code))return;t.stopPropagation(),t.preventDefault(),Uh(),Vn();let a=Number(Bt.dataset.goal??n);["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.code)?a+=r[t.code]-n:a=r[t.code],a=ui(a,0,3),Bt.dataset.goal=String(a),wn.dragTo(a),wn.release(),ws=performance.now()+6800,lt=2},Bt.onblur=()=>{delete Bt.dataset.goal}}var Ci=ue("near"),R2=ue("keys"),C2=[...document.querySelectorAll("[data-cap]")],I2={ArrowUp:"KeyW",ArrowLeft:"KeyA",ArrowDown:"KeyS",ArrowRight:"KeyD"},lg="",Kn=null;function P2(i,e){if(i&&Ci.classList.add("moored"),!i)return lg="",Kn=null,!1;let t=Ot.clientWidth,n=Ot.clientHeight,s=[t,n,Li.classList.contains("shown"),Ii.classList.contains("wait"),document.body.classList.contains("quiet")].join();if(Kn?.stamp!==s){let d=ue("help").getBoundingClientRect(),p=ue("sky").getBoundingClientRect(),v=document.querySelector(".places")?.getBoundingClientRect?.(),m=Li.classList.contains("shown")?Li.getBoundingClientRect():null,g=Ii.classList.contains("wait")?Ii.getBoundingClientRect():null,x=ue("stick").getBoundingClientRect(),S=sr||Ud?getComputedStyle(document.querySelector(".bottom")):null,y=S?Math.max(0,parseFloat(S.paddingLeft)-8):0,T=S?Math.max(0,parseFloat(S.paddingRight)-8):0,A=Math.min(p.top||n-57,v?.top||n);Kn={stamp:s,left:y,right:T,head:Math.max(14,d.bottom||50)+6,foot:n-A+6,cal:m,notice:g,stick:x}}Lt.updateMatrixWorld(!0);let r=Zg(Yg(Lt,t,n,e),t,n,Kn.head,Kn.foot,Kn.left,Kn.right);if(!r)return!1;let{x:a,y:o,down:l,shift:c}=r,h=d=>{let p=o+(d?27:-74),v=o+(d?74:-27);if(p<Kn.head||v>n-Kn.foot)return!1;for(let m of[Kn.cal,Kn.notice,Kn.stick])if(m?.width>0&&a+c+50>m.left&&a+c-50<m.right&&Math.min(p,o-6)<m.bottom+4&&Math.max(v,o+6)>m.top-4)return!1;return!0},f=h(l)?l:!l;if(f!==l&&!h(f))return!1;let u=[a.toFixed(2),o.toFixed(2),c.toFixed(2),f].join();if(lg!==u){let d=Ci.style;lg=u,d.setProperty("--pin-x",a.toFixed(2)+"px"),d.setProperty("--pin-y",o.toFixed(2)+"px"),d.setProperty("--slot",c.toFixed(2)+"px"),Ci.classList.toggle("below",f)}return!0}var Oo=null,iy="",Oh=0,cg=0,sy="";function ry(i){i==="door"?mg():Ei[i]||dt.m[i]||["library","tea","note"].includes(i)?Zi(i):Pt(i)}function vy(i){_2(),ws&&i>=ws&&!wn.held&&document.activeElement!==Bt&&(rr||!Li.matches(":hover"))&&As(!1);let e=zt===null&&!Be,t=e?Mt?["KeyE","\u8D77\u8EAB","seat"]:i2(Ae,{lying:ci,stool:$n,opened:Ln,opening:Hn}):null,n=e&&!$n&&Ae[1]<-.232?dt.test(Ae,Yi.toArray(),Mt,ci,!0):null;(n?.id==="tea"&&Mt==="sofa"||n?.id==="note"&&Mt==="desk"||Gh&&n?.id==="library")&&(n=null),n&&(t=[n.id==="tea"?"KeyT":n.id==="note"?"KeyN":"KeyE",dt.text(n.id,Mt),n.id]),!Vo&&t?.[2]?.startsWith("bar")&&(t=null);let s=zt!==null?Nd():null;s?.cue&&(t=["KeyE","\u5750\u4E0B","seat"]);let r=!!n||t?.[1]==="\u5750\u4E0B",a=P2(r,n?.point);Ci.classList.toggle("indoor",!!n),r&&!a&&(t=Mt?["KeyE","\u8D77\u8EAB","seat"]:ci?["KeyB","\u4E0B\u5E8A","bed"]:null),Oo=t;let o=t?.[1]||"";o+t?.[0]!==iy&&(iy=o+t?.[0],o&&(Ci.querySelector("kbd").textContent=s?.cue?"E":t[0].slice(-1),Ci.querySelector("span").textContent=o,Ci.setAttribute("aria-label","\u5C31\u8FD1"+o)));let l=o&&(s?.cue||!Be&&i>Oh&&(n&&a||!ci&&!$n&&!Mt||!Ji(Ae)&&i<Oh+2100&&!r));l&&!r&&Ci.classList.remove("moored","below"),Ci.classList.toggle("visible",!!l),Ci.classList.toggle("hit",!!s?.hit);let c=s?.caps??[...Pn].map(f=>I2[f]||f).filter(f=>["KeyW","KeyA","KeyS","KeyD"].includes(f));c.length&&(cg=i);let h=c.join();if(sy!==h){sy=h;for(let f of C2)f.classList.toggle("hit",c.includes(f.dataset.cap))}R2.classList.toggle("active",s?s.visible:cg>0&&i-cg<1160)}function Nd(){return Qg(Pi.track,zt)}function L2(){E2(),Ci.onclick=()=>{!Be&&Oo&&(zt===null||Nd()?.cue)&&ry(Oo[2])};let i=null,e=null,t=0,n=new Map,s=0,r=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowRight","ArrowDown"];document.querySelectorAll("[data-sky]").forEach(u=>u.onclick=()=>Pd(u.dataset.sky)),document.querySelectorAll("[data-loc]").forEach(u=>u.onclick=()=>Pt(u.dataset.loc)),ue("door").onclick=mg,ta.onclick=b2,ue("hide").onclick=()=>{document.body.classList.toggle("quiet"),ue("hide").setAttribute("aria-label",document.body.classList.contains("quiet")?"\u663E\u793A\u63A7\u5236":"\u9690\u53BB\u63A7\u5236")},ue("help").onclick=()=>{a(),M2(),nr(ue("guide"),!ue("guide").open)},ue("close").onclick=()=>nr(ue("guide"),!1);for(let u of document.querySelectorAll("[data-act]"))u.onclick=()=>{a(),nr(ue("guide"),!1),Zi(u.dataset.act,!0)};ue("leafNext").onclick=()=>dg(1),ue("leafBack").onclick=()=>dg(-1),ue("leafWrite").onclick=()=>Zi("note"),ue("leafGo").onclick=()=>{dn.day&&Pd(dn.day),Zo(),Pt("window")},ue("readBook").onclick=()=>Zi("album"),ue("pour").onclick=()=>Zi("pour"),ue("taste").onclick=()=>Zi("taste"),ue("dismissLetter").onclick=()=>nr(ue("letter"),!1),ue("ink").oninput=my,ue("setInk").onclick=()=>{dt.write(ue("ink").value),nr(ue("letter"),!1),lt=2};for(let u of["guide","letter"])ue(u).addEventListener("click",d=>{if(d.target!==ue(u))return;let p=ue(u).getBoundingClientRect();(d.clientX<p.left||d.clientX>p.right||d.clientY<p.top||d.clientY>p.bottom)&&nr(ue(u),!1)});ue("full").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.webkitFullscreenElement)document.webkitExitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();else throw Error()}catch{document.body.classList.add("quiet"),Qi("\u8F7B\u70B9\u53F3\u4E0A\u89D2\u5373\u53EF\u6062\u590D\u63A7\u5236\u3002")}};function a(){Uh(),s=0,t=-1/0,Ot.classList.remove("drag"),Pn.clear(),Kr.fill(0),qi.fill(0),li.fill(0),i=null,e=null,n.clear(),ue("nub").style.transform=""}if(window.addEventListener("blur",a),ug){let u=0,d=!1;window.addEventListener("alps:reading",()=>{a(),Ki.pause(),u=performance.now(),d=zt!==null&&!ue("sound").paused,ue("sound").pause(),Ii.classList.remove("wait")}),window.addEventListener("alps:exploring",()=>{let p=performance.now();u&&zt!==null&&(wg+=p-u,d&&ue("sound").play().catch(()=>{})),u&&ws&&(ws+=p-u),u=0,Id=p,lt=2,ia()})}document.addEventListener("visibilitychange",()=>{document.hidden?(a(),Ki.pause(),Vn()):(ia(),lt=2)}),window.addEventListener("keydown",u=>{if(!(u.altKey||u.metaKey||u.ctrlKey||ug?.open)){if(ue("letter").open||ue("guide").open){(u.code==="Escape"||u.code==="KeyI"&&ue("guide").open)&&(u.preventDefault(),nr(ue("letter").open?ue("letter"):ue("guide"),!1));return}if(r.includes(u.code)||["ShiftLeft","ShiftRight"].includes(u.code)){if(r.includes(u.code)){if(u.preventDefault(),Vn(),Be?.seated||Be?.interior)return;if(Mt){Pt("seat");return}Be?.body?.(Be.time/Be.duration)?Pt("stand"):Wo(),Ii.classList.remove("wait")}Pn.add(u.code);return}if(!u.repeat){if(u.code==="KeyI"){ue("help").click();return}if(u.code==="KeyT"||u.code==="KeyN"){Zi(u.code==="KeyT"?"tea":"note");return}if(u.code==="KeyE"&&(Be?.seating||Be?.interior)){u.preventDefault();return}if(Oo&&u.code===Oo[0]&&(zt===null||Nd()?.cue)&&!Be){u.preventDefault(),ry(Oo[2]);return}if(u.code==="KeyE"&&Mt){Be||Pt("seat");return}["KeyE","Space"].includes(u.code)&&!(u.code==="Space"&&document.activeElement?.tagName==="BUTTON")?(u.preventDefault(),mg()):u.code==="KeyB"?Pt("bed"):u.code==="KeyC"?Pt("seat"):u.code==="KeyR"?Pt("window"):u.code==="KeyG"&&Vo?Pt("bar"):u.code==="KeyM"&&Vo&&zt===null?Ki.toggle():u.code==="KeyH"?ue("hide").click():u.code==="Escape"?(Vn(),As(!1),document.body.classList.remove("quiet")):/^Digit[1-5]$/.test(u.code)&&Pd(["blue","spring","summer","autumn","winter"][Number(u.code.at(-1))-1])}}}),window.addEventListener("keyup",u=>Pn.delete(u.code)),Ot.addEventListener("pointerdown",u=>{if(hi&&!(u.pointerType==="mouse"&&u.button!==0)){if(Ot.setPointerCapture(u.pointerId),document.activeElement===Bt&&Bt.blur(),Ii.classList.remove("wait"),Vn(),Be?.body?.(Be.time/Be.duration)?(Be.id!=="bed"&&Be.id!=="stand"&&Pt("stand"),Be&&(Be.after=null,Be.look??=[0,0])):Wo(),i=[u.clientX,u.clientY,u.pointerId,0,performance.now()],n.set(u.pointerId,[u.clientX,u.clientY]),n.size===2){t=-1/0,i=null;let[d,p]=Array.from(n.values());s=Math.hypot(d[0]-p[0],d[1]-p[1])}Ot.classList.add("drag")}}),Ot.addEventListener("pointermove",u=>{if(!n.has(u.pointerId))return;if(n.set(u.pointerId,[u.clientX,u.clientY]),n.size>=2){let[g,x]=Array.from(n.values()),S=Math.hypot(g[0]-x[0],g[1]-x[1]);s>0&&S>.5&&(Ph(),ea.pinch(s/S)),lt=2,s=S,i=null;return}if(!i||i[2]!==u.pointerId)return;let d=u.clientX-i[0],p=u.clientY-i[1],v=ui(1.38*Lt.fov/Ot.clientHeight,.018,.26),m=u.pointerType==="mouse"?1:-1;Math.abs(d)+Math.abs(p)>.001&&Ph(),li[0]+=m*d*v,li[1]-=m*p*v,i[0]=u.clientX,i[1]=u.clientY,i[3]+=Math.hypot(d,p)});function o(u){if(n.has(u.pointerId)){if(n.delete(u.pointerId),s=0,n.size===1&&u.type==="pointerup"){let[[d,[p,v]]]=n;i=[p,v,d,6,performance.now()]}if(i&&i[2]===u.pointerId){if(i[3]<5&&performance.now()-i[4]<400){let d=performance.now();u.type==="pointerup"&&Vo&&Ji(Ae)&&Ki.hit(u.clientX,u.clientY)?(t=-1/0,Ki.toggle()):u.type==="pointerup"&&S2(u.clientX,u.clientY)?t=-1/0:u.type==="pointerup"&&(d-t<330&&(Ph(),ea.tap(),lt=2),t=d)}i=null}n.size||Ot.classList.remove("drag")}}for(let u of["pointercancel","pointerup","lostpointercapture"])Ot.addEventListener(u,o);Ot.addEventListener("wheel",u=>{u.preventDefault(),Vn(),Ph(),ea.wheel(u.deltaY,u.deltaMode,u.ctrlKey),lt=2},{passive:!1});let l=ue("stick"),c=u=>{if(u.pointerId!==e)return;let d=l.getBoundingClientRect(),p=(u.clientX-(d.x+d.width*.5))/(d.width*.37),v=(u.clientY-(d.y+d.height*.5))/(d.height*.37),m=Math.max(1,Math.hypot(p,v));Kr[0]=p/m,Kr[1]=-v/m,ue("nub").style.transform="translate("+p*25/m+"px,"+v*25/m+"px)"};l.onpointerdown=u=>{e===null&&(Vn(),Be?.body?.(Be.time/Be.duration)?Pt("stand"):Wo(),l.setPointerCapture(u.pointerId),e=u.pointerId,Ii.classList.remove("wait"),c(u))},l.onpointermove=c,l.onpointerup=l.onpointercancel=l.onlostpointercapture=u=>{u.pointerId===e&&(e=null,Kr.fill(0),ue("nub").style.transform="")};let h=Ot.clientWidth>Ot.clientHeight,f=()=>{let u=Ot.clientWidth>Ot.clientHeight;u!==h&&(a(),h=u),ia()};addEventListener("resize",f),new ResizeObserver(f).observe(Ot)}function Ag(i){if($i?.cancel(i),console.error(i),ue("loading").classList.remove("gone"),ue("loadTitle").textContent="\u4E09\u7EF4\u753B\u9762\u6682\u672A\u542F\u52A8",sr){ue("loadNote").textContent="\u53EF\u4EE5\u91CD\u65B0\u52A0\u8F7D\uFF0C\u6216\u5148\u770B\u5236\u4F5C\u8FC7\u7A0B\u3002",ue("retry").hidden=!1;return}ue("loadNote").textContent="\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u6253\u5F00\u672C\u5730\u6587\u4EF6\u3002"+(i?.message||String(i)).slice(0,200)}window.addEventListener("error",i=>Ag(i.error??i.message));window.addEventListener("unhandledrejection",i=>Ag(i.reason));async function D2(){sr&&(Ot.addEventListener("webglcontextlost",a=>{a.preventDefault(),ue("sound").pause(),Ki.pause(),hi||$i.cancel(Error("\u8BBE\u5907\u521D\u59CB\u5316\u65F6\u505C\u6B62\u7ED8\u5236")),ue("loading").classList.remove("gone"),ue("loadTitle").textContent="\u753B\u9762\u5DF2\u6682\u505C",ue("loadNote").textContent="\u8BBE\u5907\u6B63\u5728\u91CA\u653E\u56FE\u5F62\u5185\u5B58\uFF0C\u53EF\u4EE5\u5148\u770B\u5236\u4F5C\u8FC7\u7A0B\u3002",ue("retry").hidden=!1}),Ot.addEventListener("webglcontextrestored",()=>{hi&&(ia(),lt=3,ue("loading").classList.add("gone"),ue("retry").hidden=!0)})),c2();let i=["room","earth","larch","banks"],e=async()=>{if(!jr)return Promise.all(i.map(Z_));let a=[];for(let o of i)a.push(await Z_(o));return a},[[t,n,s,r]]=await Promise.all([e(),u2()]);f2(t),d2(n),jg(js,Qr,r,ko,zn),fg=k_(js,Qr,s),Lh=D_(js,Qr,Jo,Xo),m2(),Sg(wn.state),bg("blue"),hi=!0,ia(),es(),L2(),ue("progress").style.transform="scaleX(.96)",ue("sound").src=$i?$i.url("mix"):"data:audio/mp4;base64,"+Bh("mix"),await new Promise(requestAnimationFrame),dy(),ue("progress").style.transform="scaleX(1)",ue("loading").classList.add("gone"),Qi(rr||matchMedia("(pointer: coarse)").matches?"\u62D6\u52A8\u73AF\u987E \xB7 \u5DE6\u4E0B\u89D2\u6447\u6746\u884C\u8D70 \xB7 \u53CC\u6307\u7F29\u653E":"\u62D6\u52A8\u73AF\u987E\u3000W A S D \u884C\u8D70\u3000\u6EDA\u8F6E\u7F29\u653E",5500),requestAnimationFrame(gg)}D2().catch(Ag);})();
