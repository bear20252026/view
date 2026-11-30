import{$ as e,A as t,B as n,C as r,F as i,G as a,H as o,I as s,J as c,K as l,L as u,M as d,N as f,O as p,P as m,R as h,S as g,T as _,U as v,V as y,X as b,Y as x,Z as S,_ as C,a as w,b as T,c as E,d as D,et as O,f as k,g as A,h as j,i as M,j as N,k as P,m as F,nt as I,o as ee,p as L,q as R,r as z,s as B,t as te,tt as ne,u as re,v as V,w as ie,x as ae,y as H,z as oe}from"./OrbitControls-B7ErKaNS.js";function se(e,t,n){let r=e+.31,i=e-.31,a=t-.16,o=n-.88,s=Math.sqrt(r*r+a*a*1.1+o*o),c=Math.sqrt(i*i+a*a*1.1+o*o),l=Math.min(s,c);if(l<.145)return 0;let u=.28+.72*le(.145,.25,l),d=e/1.25,f=(t-.04)*1.4,p=n-.96,m=.22+.78*le(.065,.16,Math.sqrt(d*d+f*f+p*p)),h=le(-1.05,-.72,t),g=1+.22*(1-le(0,.42,Math.min(Math.hypot(e+.56,t-.02,n-.68),Math.hypot(e-.56,t-.02,n-.68))));return Math.max(0,Math.min(1.25,u*m*h*g))}function ce(e,t,n,r,i,a){let o=e*.25,s=-.85,c=(n-.15)*.25,l=[[-.33,.17,.86],[.33,.17,.86]];for(let r=0;r<2;r++){let[i,a,u]=l[r],d=e-i,f=t-a,p=n-u,m=Math.sqrt(d*d+f*f+p*p)+1e-5;if(m<.48){let e=(1-m/.48)*.85;o+=d/m*e,s+=f/m*e*.6,c+=p/m*e*.3}}let u=o*r+s*i+c*a,d=o-u*r,f=s-u*i,p=c-u*a,m=Math.sqrt(d*d+f*f+p*p);return m>1e-5?(d/=m,f/=m,p/=m):(d=1,f=0,p=0),[d,f,p]}function le(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function ue(e,t,n){let r=e,i=t,a=n,o=1+.22*Math.exp(-(((i+.24)/.55)**2)),s=1+.14*Math.exp(-(((i+.05)/.38)**2))*Math.max(0,a);if(r*=o*s,a*=.94+.12*Math.exp(-(((i+.22)/.6)**2)),i*=.96,i<-.55){let e=(-.55-i)/.45;i=-.55-Math.tanh(e*1.15)*.32}let c=de(-.46,.86,.06),l=de(.46,.86,.06),u=Math.max(0,e*c[0]+t*c[1]+n*c[2]),d=Math.max(0,e*l[0]+t*l[1]+n*l[2]),f=Math.max(u,d)**14*.44;r+=e*f*.75,i+=t*f*1.15,a+=n*f*.55;let p=de(-.94,-.08,.28),m=de(.94,-.08,.28),h=Math.max(0,e*p[0]+t*p[1]+n*p[2]),g=Math.max(0,e*m[0]+t*m[1]+n*m[2]),_=Math.max(h,g)**18*.24;r+=e*_*1.1,i+=t*_*.6,a+=n*_*.9;let v=r+.33,y=r-.33,b=i-.17,x=a-.86,S=Math.min(Math.sqrt(v*v+b*b+x*x),Math.sqrt(y*y+b*b+x*x));if(S<.32){let e=(1-le(0,.32,S))*.065;a-=e}return[r,i,a]}function de(e,t,n){let r=Math.sqrt(e*e+t*t+n*n)||1;return[e/r,t/r,n/r]}function U(e=96,t=72){let n=new R(1,e,t),r=n.attributes.position,i=r.count;for(let e=0;e<i;e++){let[t,n,i]=ue(r.getX(e),r.getY(e),r.getZ(e));r.setXYZ(e,t,n,i)}n.computeVertexNormals();let a=n.attributes.normal,o=new Float32Array(i),s=new Float32Array(i*3);for(let e=0;e<i;e++){let t=r.getX(e),n=r.getY(e),i=r.getZ(e),c=a.getX(e),l=a.getY(e),u=a.getZ(e);o[e]=se(t,n,i);let[d,f,p]=ce(t,n,i,c,l,u);s[e*3]=d,s[e*3+1]=f,s[e*3+2]=p}return n.setAttribute(`aFollicleMask`,new M(o,1)),n.setAttribute(`aGroomTangent`,new M(s,3)),n}function fe(){let n=new H;n.name=`MochiPuffCreature`;let r=U(96,72),i=new N({color:new D(`#4a3248`),roughness:.78,metalness:.02}),a=new p(r,i);a.name=`BlobBodyMesh`,a.castShadow=!0,a.receiveShadow=!0,n.add(a);let o=new H;o.name=`FacialFeatures`,n.add(o);let s=new t({color:new D(`#120d1a`),roughness:.04,metalness:.05,clearcoat:1,clearcoatRoughness:.03,reflectivity:1}),c=new P({color:new D(`#3d285c`)}),l=new P({color:new D(`#ffffff`)}),u=new P({color:new D(`#ffe4f2`)}),d=[],f=[-1,1];for(let e of f){let t=new H;t.position.set(e*.31,.16,.94),t.rotation.y=e*.22,t.rotation.x=-.06;let n=new R(.17,32,24);n.scale(.96,1.08,.68);let r=new p(n,s);t.add(r);let i=new R(.12,24,16);i.scale(.92,.95,.38);let a=new p(i,c);a.position.set(0,-.02,.086),t.add(a);let f=new R(.045,16,12);f.scale(1,1.18,.32);let m=new p(f,l);m.position.set(-e*.042,.052,.112),t.add(m);let h=new R(.023,14,10);h.scale(1,1,.32);let g=new p(h,u);g.position.set(e*.048,-.052,.11),t.add(g),o.add(t),d.push({pivot:t,basePos:t.position.clone(),catchlightMain:m,catchlightSub:g,side:e})}let m=new P({color:new D(`#ff5c93`),transparent:!0,opacity:.55,depthWrite:!1});for(let e of f){let t=new R(.12,20,16);t.scale(1.4,.75,.35);let n=new p(t,m);n.position.set(e*.49,0,.96),n.rotation.y=e*.34,n.rotation.z=-e*.1,o.add(n)}let h=new P({color:new D(`#ff94b8`)}),g=new R(.048,18,14);g.scale(1.3,.88,.75);let _=new p(g,h);_.position.set(0,.075,1.05),o.add(_);let v=new P({color:new D(`#3a102e`)});for(let e of[-1,1]){let t=new b(.046,.013,10,20,Math.PI*.92),n=new p(t,v);n.position.set(e*.043,.035,1.045),n.rotation.x=Math.PI+.15,n.rotation.y=e*.14,o.add(n)}let y={time:0,baseScale:1,baseX:0,baseY:0,baseZ:0,blinkTimer:0,nextBlink:2.8,boopImpulse:0,boopPhase:0,prevPosition:new O,velocity:new O,angularVelocity:new O,targetLook:new e(0,0),currentLook:new e(0,0)},x=new O(0,0,0),S=new O(0,0,0),C=new O(0,0,0),w=!1,T=!1,E=1,k=0,A=0,j=0,M=0,F=0,I=0;function ee(e,t,n=!0,r=null){if(!e)return;w=!0;let i=y.baseScale,a=e.y+.94*i;if(y.targetLook.set(0,0),y.currentLook.set(0,0),I=1.4,r){let t=r.x-e.x,i=r.y-a,o=r.z-e.z,s=Math.max(.001,Math.hypot(t,o));M=Math.atan2(t,o),F=-Math.atan2(i,s)*.72,n||(A=M,j=F)}n?(C.copy(x),S.set(e.x,a,e.z),E=0,T=!0,k=Math.min(.65,Math.max(.18,C.distanceTo(S)*.22)),y.boopImpulse=.85,y.boopPhase=0):(x.set(e.x,a,e.z),S.copy(x),T=!1,E=1)}function L(e=!0){w=!1,M=0,F=0,I=0,y.targetLook.set(0,0),y.currentLook.set(0,0);let t=y.baseScale,n=y.baseX||0,r=y.baseZ||0,i=-.94+.94*t;e?(C.copy(x),S.set(n,i,r),E=0,T=!0,k=Math.min(.55,Math.max(.18,C.distanceTo(S)*.22)),y.boopImpulse=.85,y.boopPhase=0):(x.set(n,i,r),S.set(n,i,r),C.set(n,i,r),A=0,j=0,T=!1,E=1,y.boopImpulse=0,y.boopPhase=0)}function z(e,t=0,n=0){let r=Number.isFinite(e)&&e>0?e:1,i=Number.isFinite(t)?t:0,a=Number.isFinite(n)?n:0;y.baseScale=r,y.baseX=i,y.baseY=-.94*(1-r),y.baseZ=a,w||(x.set(i,-.94+.94*r,a),S.copy(x),C.copy(x),A=0,j=0,M=0,F=0)}function B(){y.boopImpulse=1,y.boopPhase=0}function te(e,t,r=null,i=!1){let a=Math.min(Math.max(e,.001),.05);y.time+=a,I>0&&(I=Math.max(0,I-a)),t&&I<=0?y.targetLook.set(t.x*.35,t.y*.25):I>0&&y.targetLook.set(0,0),y.currentLook.lerp(y.targetLook,Math.min(1,a*7.5)),y.boopImpulse>.001?(y.boopPhase+=a*14,y.boopImpulse*=Math.exp(-a*3.6)):y.boopImpulse=0;let o=0;if(T){if(E+=a*3.4,E>=1)E=1,T=!1,x.copy(S),B();else{let e=E;x.lerpVectors(C,S,e),o=Math.sin(e*Math.PI)*k}}if((w||i)&&r){let e=r.x-x.x,t=r.y-x.y,n=r.z-x.z,i=Math.max(.001,Math.hypot(e,n));M=Math.atan2(e,n),F=-Math.atan2(t,i)*.72}else w||(M=0,F=0);let s=Math.atan2(Math.sin(M-A),Math.cos(M-A));A+=s*Math.min(1,a*12),j+=(F-j)*Math.min(1,a*12);let c=y.baseScale,l=Math.sin(y.time*2.3)*.035,u=w||i?I>0?0:.06:1,f=(Math.sin(y.time*1.35)*.06+y.currentLook.x*.15*u)*c,p=(Math.sin(y.time*2.3)*.045+Math.abs(Math.sin(y.boopPhase))*y.boopImpulse*.32)*c,m=1+l+Math.cos(y.boopPhase*2)*y.boopImpulse*.14,h=n.position.x,g=n.position.y,_=n.position.z,v=n.rotation.z,b=n.rotation.y;n.position.set(x.x+f,x.y+p+o,x.z),n.scale.set(1/Math.sqrt(m)*c,m*c,1/Math.sqrt(m)*c),n.rotation.y=A+y.currentLook.x*.38*u+Math.sin(y.time*.9)*(w?.03:.08),n.rotation.x=j-y.currentLook.y*.22*u+Math.cos(y.time*1.8)*(w?.02:.04),n.rotation.z=-(f/c)*.35+Math.sin(y.boopPhase)*y.boopImpulse*.18,y.velocity.set((n.position.x-h)/(a*c),(n.position.y-g)/(a*c),(n.position.z-_)/(a*c)),y.angularVelocity.set(0,(n.rotation.y-b)/a,(n.rotation.z-v)/a),y.blinkTimer+=a;let D=1;if(y.blinkTimer>y.nextBlink){let e=(y.blinkTimer-y.nextBlink)/.16;e<1?D=Math.max(.08,Math.abs(Math.cos(e*Math.PI))):(y.blinkTimer=0,y.nextBlink=2.4+Math.random()*2.5)}y.boopImpulse>.25&&(D=Math.min(D,.18));for(let e of d)e.pivot.scale.y=D,e.catchlightMain.position.x=-e.side*.042+y.currentLook.x*.028,e.catchlightMain.position.y=.052+y.currentLook.y*.025}return{root:n,bodyMesh:a,bodyGeometry:r,skinMaterial:i,animState:y,setEnvironmentScale:z,triggerBoop:B,placeAt:ee,resetPlacement:L,isPlaced:()=>w,getAnchorPosition:()=>x,update:te}}var pe=new i(-1,1,1,-1,0,1),me=new class extends w{constructor(){super(),this.setAttribute(`position`,new C([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new C([0,2,0,0,2,0],2))}},W=class{constructor(e){this._mesh=new p(me,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,pe)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},he=class{constructor(e,t,n){this.variables=[],this.currentTextureIndex=0;let r=V,i={passThruTexture:{value:null}},a=c(f(),i),o=new W(a);this.setDataType=function(e){return r=e,this},this.addVariable=function(e,t,n){let r={name:e,initialValueTexture:n,material:this.createShaderMaterial(t),dependencies:null,renderTargets:[],wrapS:null,wrapT:null,minFilter:d,magFilter:d};return this.variables.push(r),r},this.setVariableDependencies=function(e,t){e.dependencies=t},this.init=function(){if(n.capabilities.maxVertexTextures===0)return`No support for vertex shader textures.`;for(let n=0;n<this.variables.length;n++){let r=this.variables[n];r.renderTargets[0]=this.createRenderTarget(e,t,r.wrapS,r.wrapT,r.minFilter,r.magFilter),r.renderTargets[1]=this.createRenderTarget(e,t,r.wrapS,r.wrapT,r.minFilter,r.magFilter),this.renderTexture(r.initialValueTexture,r.renderTargets[0]),this.renderTexture(r.initialValueTexture,r.renderTargets[1]);let i=r.material,a=i.uniforms;if(r.dependencies!==null)for(let e=0;e<r.dependencies.length;e++){let t=r.dependencies[e];if(t.name!==r.name){let e=!1;for(let n=0;n<this.variables.length;n++)if(t.name===this.variables[n].name){e=!0;break}if(!e)return`Variable dependency not found. Variable=`+r.name+`, dependency=`+t.name}a[t.name]={value:null},i.fragmentShader=`
uniform sampler2D `+t.name+`;
`+i.fragmentShader}}return this.currentTextureIndex=0,null},this.compute=function(){let e=this.currentTextureIndex,t=+(this.currentTextureIndex===0);for(let n=0,r=this.variables.length;n<r;n++){let r=this.variables[n];if(r.dependencies!==null){let t=r.material.uniforms;for(let n=0,i=r.dependencies.length;n<i;n++){let i=r.dependencies[n];t[i.name].value=i.renderTargets[e].texture}}this.doRenderTarget(r.material,r.renderTargets[t])}this.currentTextureIndex=t},this.getCurrentRenderTarget=function(e){return e.renderTargets[this.currentTextureIndex]},this.getAlternateRenderTarget=function(e){return e.renderTargets[+(this.currentTextureIndex===0)]},this.dispose=function(){o.dispose();let e=this.variables;for(let t=0;t<e.length;t++){let n=e[t];n.initialValueTexture&&n.initialValueTexture.dispose();let r=n.renderTargets;for(let e=0;e<r.length;e++)r[e].dispose()}};function s(n){n.defines.resolution=`vec2( `+e.toFixed(1)+`, `+t.toFixed(1)+` )`}this.addResolutionDefine=s;function c(e,t){t||={};let n=new l({name:`GPUComputationShader`,uniforms:t,vertexShader:u(),fragmentShader:e});return s(n),n}this.createShaderMaterial=c,this.createRenderTarget=function(n,i,a,o,s,c){return n||=e,i||=t,a||=1001,o||=1001,s||=1003,c||=1003,new ne(n,i,{wrapS:a,wrapT:o,minFilter:s,magFilter:c,format:y,type:r,depthBuffer:!1})},this.createTexture=function(){let n=new Float32Array(e*t*4),r=new F(n,e,t,y,V);return r.needsUpdate=!0,r},this.renderTexture=function(e,t){i.passThruTexture.value=e,this.doRenderTarget(a,t),i.passThruTexture.value=null},this.doRenderTarget=function(e,t){let r=n.getRenderTarget(),i=n.xr.enabled,s=n.shadowMap.autoUpdate;n.xr.enabled=!1,n.shadowMap.autoUpdate=!1,o.material=e,n.setRenderTarget(t),o.render(n),o.material=a,n.xr.enabled=i,n.shadowMap.autoUpdate=s,n.setRenderTarget(r)};function u(){return`void main()	{

	gl_Position = vec4( position, 1.0 );

}
`}function f(){return`uniform sampler2D passThruTexture;

void main() {

	vec2 uv = gl_FragCoord.xy / resolution.xy;

	gl_FragColor = texture2D( passThruTexture, uv );

}
`}}},ge=128,_e=`
  uniform float uTime;
  uniform float uDelta;
  uniform float uStiffness;
  uniform float uDamping;
  uniform float uGravity;
  uniform float uWindStrength;
  uniform vec3 uCreatureVelocity;
  uniform vec3 uCreatureAngularVel;
  uniform vec3 uPointerLocalPos;
  uniform vec3 uPointerVelocity;
  uniform float uPointerActive;
  uniform float uBoopShockwave;

  // Compact 3D pseudo-curl turbulence for organic wind gusts
  vec3 windField(vec3 p, float t) {
    float wx = sin(p.y * 3.1 + t * 2.4) * cos(p.z * 2.7 + t * 1.9)
             + 0.5 * sin(p.z * 6.3 - t * 4.1);
    float wy = 0.35 * cos(p.x * 3.5 + t * 2.1) * sin(p.z * 2.9 + t * 1.7);
    float wz = cos(p.x * 2.8 - t * 2.2) * sin(p.y * 3.4 + t * 2.0);
    return vec3(wx, wy, wz);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;

    // Reconstruct spherical surface direction for this simulation texel
    float theta = (uv.x * 2.0 - 1.0) * 3.14159265;
    float phi = (1.0 - uv.y) * 3.14159265;
    vec3 surfNormal = normalize(vec3(
      sin(phi) * sin(theta),
      cos(phi),
      sin(phi) * cos(theta)
    ));

    vec4 posData = texture2D(texturePosition, uv);
    vec4 velData = texture2D(textureVelocity, uv);
    vec3 disp = posData.xyz;
    float combMemory = posData.w;
    vec3 vel = velData.xyz;

    float dt = clamp(uDelta, 0.001, 0.033);

    // 1. Hookean angular spring restoring force toward rest pose
    vec3 force = -uStiffness * disp;

    // 2. Tangential gravity droop (prevents hair from collapsing inward into the body)
    vec3 gravVec = vec3(0.0, -uGravity, 0.0);
    vec3 tangentGravity = gravVec - surfNormal * min(0.0, dot(gravVec, surfNormal));
    force += tangentGravity;

    // 3. Creature movement & rotational inertia (secondary motion follow-through)
    vec3 linearInertia = -uCreatureVelocity * 1.85;
    vec3 rotationalInertia = -cross(uCreatureAngularVel, surfNormal) * 2.2;
    force += linearInertia + rotationalInertia;

    // 4. Turbulent wind gusts
    vec3 wind = windField(surfNormal * 1.4, uTime) * uWindStrength;
    force += wind;

    // 5. Interactive pointer petting, parting, and combing
    if (uPointerActive > 0.5) {
      float dist = distance(surfNormal, normalize(uPointerLocalPos + vec3(0.0, 0.0, 1e-5)));
      if (dist < 0.55) {
        float falloff = pow(1.0 - dist / 0.55, 2.0);
        vec3 partDir = normalize(surfNormal - normalize(uPointerLocalPos) + vec3(0.0, 1e-4, 0.0));
        // Project parting & cursor velocity onto tangent plane
        vec3 strokeImpulse = uPointerVelocity * 2.8 + partDir * 3.4;
        strokeImpulse -= surfNormal * dot(strokeImpulse, surfNormal);
        force += strokeImpulse * falloff * 18.0;
      }
    }

    // 6. Click-to-boop radial shockwave ripple
    if (uBoopShockwave > 0.01) {
      float waveFront = (1.0 - uBoopShockwave) * 2.2;
      float dFront = abs(distance(surfNormal, vec3(0.0, 0.1, 0.98)) - waveFront);
      if (dFront < 0.35) {
        float ripple = (1.0 - dFront / 0.35) * uBoopShockwave;
        vec3 radial = normalize(surfNormal - vec3(0.0, 0.1, 0.98) + vec3(0.0, 1e-4, 0.0));
        force += radial * ripple * 22.0;
      }
    }

    // Semi-implicit Euler / Verlet velocity integration with exponential damping
    vel = (vel + force * dt) * exp(-uDamping * dt);

    // Clamp max velocity for guaranteed numerical stability
    float speed = length(vel);
    if (speed > 6.0) {
      vel = (vel / speed) * 6.0;
    }

    gl_FragColor = vec4(vel, combMemory);
  }
`,G=`
  uniform float uDelta;
  uniform vec3 uPointerLocalPos;
  uniform float uPointerActive;

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    float theta = (uv.x * 2.0 - 1.0) * 3.14159265;
    float phi = (1.0 - uv.y) * 3.14159265;
    vec3 surfNormal = normalize(vec3(
      sin(phi) * sin(theta),
      cos(phi),
      sin(phi) * cos(theta)
    ));

    vec4 posData = texture2D(texturePosition, uv);
    vec4 velData = texture2D(textureVelocity, uv);
    vec3 disp = posData.xyz;
    float combMemory = posData.w;
    vec3 vel = velData.xyz;

    float dt = clamp(uDelta, 0.001, 0.033);
    disp += vel * dt;

    // Prevent hair from penetrating inward along the surface normal
    float inward = dot(disp, surfNormal);
    if (inward < -0.15) {
      disp -= surfNormal * (inward + 0.15);
    }

    // Elastic length constraint (prevents infinite stretching under extreme forces)
    float maxDisp = 0.85;
    float dLen = length(disp);
    if (dLen > maxDisp) {
      disp = (disp / dLen) * maxDisp;
    }

    // Track recently petted/groomed regions in alpha channel for subtle sheen boost
    combMemory *= exp(-dt * 1.2);
    if (uPointerActive > 0.5) {
      float dist = distance(surfNormal, normalize(uPointerLocalPos + vec3(0.0, 0.0, 1e-5)));
      if (dist < 0.45) {
        combMemory = min(1.0, combMemory + (1.0 - dist / 0.45) * dt * 8.0);
      }
    }

    gl_FragColor = vec4(disp, combMemory);
  }
`;function K(e){let t=null,n=null,r=null,i=null,a=!1;i=new F(new Float32Array(64),4,4,y,V),i.needsUpdate=!0;try{t=new he(ge,ge,e),e.capabilities.isWebGL2,t.setDataType(T);let i=t.createTexture(),o=t.createTexture();n=t.addVariable(`texturePosition`,G,i),r=t.addVariable(`textureVelocity`,_e,o),t.setVariableDependencies(r,[n,r]),t.setVariableDependencies(n,[n,r]),r.material.uniforms.uTime={value:0},r.material.uniforms.uDelta={value:.016},r.material.uniforms.uStiffness={value:26},r.material.uniforms.uDamping={value:5.2},r.material.uniforms.uGravity={value:2.8},r.material.uniforms.uWindStrength={value:1.4},r.material.uniforms.uCreatureVelocity={value:new O},r.material.uniforms.uCreatureAngularVel={value:new O},r.material.uniforms.uPointerLocalPos={value:new O(0,0,1)},r.material.uniforms.uPointerVelocity={value:new O},r.material.uniforms.uPointerActive={value:0},r.material.uniforms.uBoopShockwave={value:0},n.material.uniforms.uDelta={value:.016},n.material.uniforms.uPointerLocalPos={value:new O(0,0,1)},n.material.uniforms.uPointerActive={value:0};let s=t.init();s===null?a=!0:console.warn(`GPGPU fallback mode enabled:`,s)}catch{console.warn(`GPGPU initialization fell back to analytical shader physics`)}function o({time:e,dt:o,windStrength:s,creatureVelocity:c,creatureAngularVel:l,pointerLocalPos:u,pointerVelocity:d,pointerActive:f,boopShockwave:p}){if(!a||!t)return i;let m=r.material.uniforms,h=n.material.uniforms;return m.uTime.value=e,m.uDelta.value=o,m.uWindStrength.value=s,m.uCreatureVelocity.value.copy(c),m.uCreatureAngularVel.value.copy(l),m.uPointerLocalPos.value.copy(u),m.uPointerVelocity.value.copy(d),m.uPointerActive.value=+!!f,m.uBoopShockwave.value=p,h.uDelta.value=o,h.uPointerLocalPos.value.copy(u),h.uPointerActive.value=+!!f,t.compute(),t.getCurrentRenderTarget(n).texture}return{step:o,get isGPGPUActive(){return a},get fallbackTexture(){return i}}}var ve=`
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform float uRoughness;
  uniform float uSpecular;
  uniform float uFurDensity;
  uniform vec3 uKeyLightDir;
  uniform vec3 uKeyLightColor;
  uniform float uKeyLightIntensity;
  uniform vec3 uRimLightDir;
  uniform vec3 uRimLightColor;
  uniform float uRimIntensity;
  uniform float uAmbientIntensity;
  uniform vec3 uEnvSkyColor;
  uniform vec3 uEnvGroundColor;
  uniform float uEnvTintStrength;

  // Shift hair tangent along surface normal to model tilted cuticle scales (Marschner 2003)
  vec3 shiftTangent(vec3 T, vec3 N, float shift) {
    return normalize(T + N * shift);
  }

  // Anisotropic Kajiya-Kay / Marschner longitudinal specular lobe
  float hairSpecularLobe(vec3 T, vec3 N, vec3 V, vec3 L, float roughness) {
    vec3 H = normalize(L + V + vec3(1e-6, 1e-6, 1e-6));
    float dotTH = clamp(dot(T, H), -1.0, 1.0);
    float sinTH = sqrt(max(1e-5, 1.0 - dotTH * dotTH));
    float hemiVis = smoothstep(-0.25, 0.15, dot(N, L));
    // Map physical roughness [0.05..0.95] to longitudinal exponent [220..10]
    float exponent = mix(220.0, 10.0, clamp(roughness * roughness, 0.0, 1.0));
    // Energy-conserving normalization factor
    float normFactor = (exponent + 2.0) / 8.0;
    return hemiVis * pow(sinTH, exponent) * normFactor * 0.095;
  }

  // Evaluate complete Physical Hair Shading (R + TRT + TT + Beer-Lambert Deep Shadow + Follicle AO)
  vec3 evaluatePhysicalHairShading(
    vec3 worldPos,
    vec3 surfNormal,
    vec3 hairTangent,
    float h,
    float strandSeed,
    float combMemory
  ) {
    vec3 N = normalize(surfNormal);
    vec3 T = normalize(hairTangent);
    vec3 V = normalize(cameraPosition - worldPos);
    vec3 L = normalize(uKeyLightDir);
    vec3 Lrim = normalize(uRimLightDir);

    // 1. Root-to-Tip Melanin / Pigment Gradient with per-strand micro-variation
    float rootTipMix = smoothstep(0.05, 0.92, pow(h, 0.82));
    vec3 strandTint = mix(vec3(0.92), vec3(1.08), fract(strandSeed * 13.37));
    vec3 albedo = mix(uBaseColor, uTipColor, rootTipMix) * strandTint;

    // 2. Follicle Ambient Occlusion (deep warm occlusion near skin roots)
    float follicleAO = mix(0.22, 1.0, pow(clamp(h, 0.0, 1.0), 0.72));

    // 3. Beer-Lambert Volumetric Hair Self-Shadowing (optical depth through coat)
    float NdotL = dot(N, L);
    float opticalDepth = (1.0 - h) * (0.45 + 0.55 * uFurDensity) / max(0.22, NdotL * 0.5 + 0.55);
    float deepShadow = exp(-opticalDepth * 1.45);
    float wrapDiffuse = clamp((NdotL + 0.45) / 1.45, 0.0, 1.0);

    // 4. Primary Specular Lobe (R): Cuticle surface reflection shifted toward root (-0.16 rad)
    float sheenBoost = 1.0 + combMemory * 0.35;
    vec3 tPrimary = shiftTangent(T, N, -0.16 + (strandSeed - 0.5) * 0.05);
    float specR = hairSpecularLobe(tPrimary, N, V, L, uRoughness) * uSpecular * sheenBoost;
    vec3 colorR = specR * uKeyLightColor * mix(vec3(1.0), albedo, 0.15);

    // 5. Secondary Specular Lobe (TRT): Internal reflection shifted toward tip (+0.24 rad), tinted by pigment
    vec3 tSecondary = shiftTangent(T, N, 0.24 + (strandSeed - 0.5) * 0.08);
    float glint = 0.75 + 0.5 * sin(strandSeed * 62.83);
    float specTRT = hairSpecularLobe(tSecondary, N, V, L, min(1.0, uRoughness * 1.35)) * uSpecular * 0.85 * glint;
    vec3 colorTRT = specTRT * mix(albedo, uTipColor, 0.65) * uKeyLightColor * 1.65;

    // 6. Forward Subsurface Scattering / Transmission Lobe (TT) from Key + Rim Backlights
    float forwardKey = pow(clamp(dot(V, -L + N * 0.35), 0.0, 1.0), 3.2);
    float forwardRim = pow(clamp(dot(V, -Lrim + N * 0.4), 0.0, 1.0), 2.4);
    float fresnelRim = pow(1.0 - max(0.0, dot(N, V)), 2.6);
    vec3 scatterTT = (
      forwardKey * uKeyLightColor * 0.38 +
      (forwardRim * 0.75 + fresnelRim * 0.65) * uRimLightColor * uRimIntensity
    ) * mix(uBaseColor, uTipColor, 0.75) * (0.35 + 0.65 * h);

    // 7. Soft Hemisphere Studio & 3D Environment Fill Lighting
    vec3 baseSkyColor = mix(uTipColor, vec3(0.88, 0.92, 1.0), 0.65);
    vec3 baseGroundColor = uBaseColor * 0.38;
    vec3 skyColor = mix(baseSkyColor, uEnvSkyColor, uEnvTintStrength);
    vec3 groundColor = mix(baseGroundColor, uEnvGroundColor, uEnvTintStrength);
    vec3 hemiFill = mix(groundColor, skyColor, N.y * 0.5 + 0.5) * uAmbientIntensity;

    // Combine all physical lobes while preserving intrinsic fur pigment hue in linear space
    vec3 balancedKeyTint = mix(vec3(1.0), uKeyLightColor, 0.58);
    vec3 directDiffuse = albedo * balancedKeyTint * uKeyLightIntensity * wrapDiffuse * deepShadow;
    vec3 directSpec = (colorR + colorTRT) * uKeyLightIntensity * deepShadow * (0.25 + 0.75 * h);
    vec3 ambientTerm = albedo * hemiFill * follicleAO;

    return directDiffuse + directSpec + scatterTT + ambientTerm;
  }
`,ye=`
  attribute float aFollicleMask;
  attribute vec3 aGroomTangent;
  attribute float aShellIndex;

  uniform sampler2D uPhysicsTex;
  uniform float uFurLength;
  uniform float uClumping;
  uniform float uCurliness;
  uniform float uTime;
  uniform float uWindStrength;
  uniform vec3 uPointerLocalPos;
  uniform float uPointerActive;
  uniform float uGpuFurMode;
  uniform float uShellCountScale;
  uniform vec3 uWebGLInertia;
  uniform float uBoopShockwave;

  varying float vLayerHeight;
  varying float vFollicleMask;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;
  varying vec3 vSurfNormal;
  varying vec3 vHairTangent;
  varying float vCombMemory;

  vec2 normalToSphericalUV(vec3 n) {
    vec3 d = normalize(n);
    float u = atan(d.x, d.z) / (2.0 * 3.14159265) + 0.5;
    float v = 1.0 - acos(clamp(d.y, -1.0, 1.0)) / 3.14159265;
    return vec2(u, v);
  }

  void main() {
    float h = clamp(aShellIndex * uShellCountScale, 0.0, 1.0);
    vLayerHeight = h;
    vFollicleMask = aFollicleMask;
    vLocalPos = position;

    vec3 localNormal = normalize(normal);
    vec3 groomDir = normalize(aGroomTangent);
    vec3 sideDir = normalize(cross(localNormal, groomDir) + vec3(1e-4, 0.0, 0.0));

    // Sample GPGPU ping-pong Verlet displacement texture (or analytical WebGL spring inertia when GPU Fur is off)
    vec3 gpuDisp = vec3(0.0);
    vCombMemory = 0.0;
    if (uGpuFurMode > 0.5) {
      vec2 simUV = normalToSphericalUV(localNormal);
      vec4 gpgpuData = texture2D(uPhysicsTex, simUV);
      gpuDisp = gpgpuData.xyz;
      vCombMemory = gpgpuData.w;
    } else {
      vec3 tangInertia = uWebGLInertia - localNormal * min(0.0, dot(uWebGLInertia, localNormal));
      gpuDisp = tangInertia;
      if (uBoopShockwave > 0.01) {
        float waveFront = (1.0 - uBoopShockwave) * 2.2;
        float dFront = abs(distance(localNormal, vec3(0.0, 0.1, 0.98)) - waveFront);
        if (dFront < 0.38) {
          float ripple = (1.0 - dFront / 0.38) * uBoopShockwave;
          vec3 radial = normalize(localNormal - vec3(0.0, 0.1, 0.98) + vec3(0.0, 1e-4, 0.0));
          gpuDisp += radial * ripple * 0.65;
        }
      }
      if (uPointerActive > 0.5) {
        float pDist = distance(position, uPointerLocalPos);
        if (pDist < 0.45) {
          vCombMemory = (1.0 - pDist / 0.45) * 0.65;
        }
      }
    }

    // Analytical high-frequency wind & pointer fallback blend
    float bendFactor = pow(h, 1.55);
    vec3 windWave = vec3(
      sin(position.y * 4.2 + uTime * 2.6) * 0.08,
      cos(position.x * 3.8 + uTime * 2.1) * 0.04,
      cos(position.z * 4.0 - uTime * 2.4) * 0.08
    ) * uWindStrength;

    // Interactive pointer parting in vertex space for crisp local response
    vec3 pointerPush = vec3(0.0);
    if (uPointerActive > 0.5) {
      float pDist = distance(position, uPointerLocalPos);
      if (pDist < 0.55) {
        vec3 away = normalize(position - uPointerLocalPos + vec3(0.0, 1e-4, 0.0));
        away -= localNormal * dot(away, localNormal);
        pointerPush = away * pow(1.0 - pDist / 0.55, 1.8) * 0.35;
      }
    }

    float effectiveLen = uFurLength * aFollicleMask;

    // Spatially coherent smooth wave/curl field shared across adjacent locks
    float lockPhase = dot(position, vec3(5.4, 6.2, 5.0));
    float curlFreq = mix(3.2, 7.8, uCurliness);
    float wavePhase = h * curlFreq + lockPhase;
    float smoothEnv = h * h * (3.0 - 2.0 * h);
    float waveAmp = uCurliness * effectiveLen * 0.28 * smoothEnv;
    vec3 waveOffset = (sideDir * sin(wavePhase) + groomDir * (cos(wavePhase) - 1.0) * 0.55) * waveAmp;
    vec3 waveTangent = (sideDir * cos(wavePhase) - groomDir * sin(wavePhase) * 0.55) * (waveAmp * curlFreq);

    vec3 totalOffset =
      localNormal * (h * effectiveLen) +
      groomDir * (bendFactor * effectiveLen * (0.28 + 0.18 * uClumping)) +
      waveOffset +
      (gpuDisp * 0.42 + windWave + pointerPush) * bendFactor * effectiveLen;

    vec3 displacedLocal = position + totalOffset;
    vec4 worldPosition = modelMatrix * vec4(displacedLocal, 1.0);
    vWorldPos = worldPosition.xyz;

    vSurfNormal = normalize(mat3(modelMatrix) * localNormal);
    // Instantaneous tangent along the curved & wavy hair trajectory (dPos/dh)
    vec3 localHairDir = normalize(
      localNormal * effectiveLen +
      groomDir * (1.55 * pow(max(0.05, h), 0.55) * effectiveLen * 0.35) +
      waveTangent +
      (gpuDisp * 0.42 + windWave + pointerPush) * 1.55 * pow(max(0.05, h), 0.55)
    );
    vHairTangent = normalize(mat3(modelMatrix) * localHairDir);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,be=`
  ${ve}

  uniform float uClumping;
  uniform float uCurliness;
  uniform float uGpuFurMode;

  varying float vLayerHeight;
  varying float vFollicleMask;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;
  varying vec3 vSurfNormal;
  varying vec3 vHairTangent;
  varying float vCombMemory;

  // Continuous 2D Octahedral Surface UV (eliminates 3D Z-plane contour rings and voxel slicing)
  vec2 octahedralUV(vec3 n) {
    vec3 d = n / (abs(n.x) + abs(n.y) + abs(n.z) + 1e-6);
    vec2 oct = d.y >= 0.0
      ? d.xz
      : (1.0 - abs(d.zx)) * vec2(d.x >= 0.0 ? 1.0 : -1.0, d.z >= 0.0 ? 1.0 : -1.0);
    return oct * 0.5 + 0.5;
  }

  vec3 hash23(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(443.897, 441.423, 437.195));
    p3 += dot(p3, p3.yzx + 19.19);
    return fract((p3.xxz + p3.yxx) * p3.zyx);
  }

  void main() {
    if (vFollicleMask < 0.04) {
      discard;
    }

    // 2D surface-locked follicle coordinates (no 3D Cartesian Z-slicing or contour bands)
    float gridScale = mix(52.0, 96.0, clamp(uFurDensity, 0.0, 1.0));
    vec2 baseUV = octahedralUV(normalize(vLocalPos));
    vec2 warpedUV = baseUV + 0.008 * sin(baseUV.yx * 28.0);
    vec2 sampleUV = warpedUV * gridScale;

    // Clumping: pull 2D surface coordinates toward macro-tuft centers as h -> 1
    vec2 clumpGrid = warpedUV * (gridScale * 0.24);
    vec2 clumpFract = fract(clumpGrid) - 0.5;
    sampleUV -= clumpFract * (vLayerHeight * uClumping * 1.65);

    vec2 cellId = floor(sampleUV);
    vec2 cellLocal = fract(sampleUV) - 0.5;
    vec3 rand = hash23(cellId);

    // Smooth per-fiber height taper instead of binary salt-and-pepper cell holes
    float densityFactor = clamp(uFurDensity * 1.08, 0.22, 1.0) * clamp(vFollicleMask * 1.15, 0.0, 1.0);
    float fiberMaxH = mix(0.32, 1.0, rand.z) * densityFactor;
    if (vLayerHeight > fiberMaxH) {
      discard;
    }

    // Gentle helical offset inside each 2D surface cell
    float curlFreq = mix(3.2, 7.8, uCurliness);
    float curlAngle = vLayerHeight * curlFreq + rand.x * 6.28318;
    float smoothEnv = vLayerHeight * vLayerHeight * (3.0 - 2.0 * vLayerHeight);
    float curlRadius = (0.03 * uClumping + 0.12 * uCurliness) * smoothEnv;
    vec2 strandCenter = (rand.xy - 0.5) * 0.22 + vec2(cos(curlAngle), sin(curlAngle)) * curlRadius;
    float distToAxis = length(cellLocal - strandCenter);

    // Conical hair profile tapering smoothly from plush solid undercoat to fine tip
    float normH = clamp(vLayerHeight / max(0.15, fiberMaxH), 0.0, 1.0);
    float maxRadius = 0.62 * (1.0 - pow(normH, 1.25));
    if (distToAxis > maxRadius) {
      discard;
    }

    vec3 color = evaluatePhysicalHairShading(
      vWorldPos,
      vSurfNormal,
      vHairTangent,
      vLayerHeight,
      rand.x,
      vCombMemory
    );

    gl_FragColor = vec4(color, 1.0);
  }
`,xe=`
  attribute vec3 aRootPos;
  attribute vec3 aRootNormal;
  attribute vec3 aGroomDir;
  attribute vec3 aClumpOffset;
  attribute float aStrandSeed;
  attribute float aMaskValue;

  uniform sampler2D uPhysicsTex;
  uniform float uFurLength;
  uniform float uFurDensity;
  uniform float uClumping;
  uniform float uCurliness;
  uniform float uTime;
  uniform float uWindStrength;
  uniform vec3 uPointerLocalPos;
  uniform float uPointerActive;
  uniform float uGpuFurMode;
  uniform vec3 uWebGLInertia;
  uniform float uBoopShockwave;

  varying float vHeight;
  varying float vRibbonU;
  varying float vStrandSeed;
  varying vec3 vWorldPos;
  varying vec3 vSurfNormal;
  varying vec3 vHairTangent;
  varying float vCombMemory;

  vec2 normalToSphericalUV(vec3 n) {
    vec3 d = normalize(n);
    float u = atan(d.x, d.z) / (2.0 * 3.14159265) + 0.5;
    float v = 1.0 - acos(clamp(d.y, -1.0, 1.0)) / 3.14159265;
    return vec2(u, v);
  }

  void main() {
    float h = position.y; // [0..1] along the 20-segment smooth curve
    vHeight = h;
    vRibbonU = position.x; // [-1..1] across ribbon width
    vStrandSeed = aStrandSeed;

    // Density culling in vertex shader (collapse inactive strands to zero area)
    if (aStrandSeed > uFurDensity || aMaskValue < 0.05) {
      gl_Position = vec4(2.0, 2.0, 2.0, 0.0);
      return;
    }

    vec3 N = normalize(aRootNormal);
    vec3 G = normalize(aGroomDir);
    vec3 sideVec = normalize(cross(N, G) + vec3(1e-4, 0.0, 0.0));

    // Sample GPGPU Verlet texture in GPU Fur mode, or analytical WebGL spring inertia in default WebGL mode
    vec3 gpuDisp = vec3(0.0);
    vCombMemory = 0.0;
    if (uGpuFurMode > 0.5) {
      vec2 simUV = normalToSphericalUV(N);
      vec4 gpgpuData = texture2D(uPhysicsTex, simUV);
      gpuDisp = gpgpuData.xyz;
      vCombMemory = gpgpuData.w;
    } else {
      gpuDisp = uWebGLInertia - N * min(0.0, dot(uWebGLInertia, N));
      if (uBoopShockwave > 0.01) {
        float waveFront = (1.0 - uBoopShockwave) * 2.2;
        float dFront = abs(distance(N, vec3(0.0, 0.1, 0.98)) - waveFront);
        if (dFront < 0.38) {
          float ripple = (1.0 - dFront / 0.38) * uBoopShockwave;
          vec3 radial = normalize(N - vec3(0.0, 0.1, 0.98) + vec3(0.0, 1e-4, 0.0));
          gpuDisp += radial * ripple * 0.65;
        }
      }
      if (uPointerActive > 0.5) {
        float pDist = distance(aRootPos, uPointerLocalPos);
        if (pDist < 0.45) {
          vCombMemory = (1.0 - pDist / 0.45) * 0.65;
        }
      }
    }

    float lenVariation = 0.82 + 0.36 * fract(aStrandSeed * 17.31);
    float totalLen = uFurLength * aMaskValue * lenVariation * 1.15;

    // Smooth cantilever bend along the hair shaft
    float bend = pow(h, 1.55);
    float smoothEnv = h * h * (3.0 - 2.0 * h);

    vec3 windWave = vec3(
      sin(aRootPos.y * 4.4 + uTime * 2.7 + aStrandSeed * 3.14) * 0.08,
      cos(aRootPos.x * 3.9 + uTime * 2.2) * 0.04,
      cos(aRootPos.z * 4.1 - uTime * 2.5 + aStrandSeed * 3.14) * 0.08
    ) * uWindStrength;

    vec3 pointerPush = vec3(0.0);
    if (uPointerActive > 0.5) {
      float pDist = distance(aRootPos, uPointerLocalPos);
      if (pDist < 0.58) {
        vec3 away = normalize(aRootPos - uPointerLocalPos + vec3(0.0, 1e-4, 0.0));
        away -= N * dot(away, N);
        pointerPush = away * pow(1.0 - pDist / 0.58, 1.8) * 0.42;
      }
    }

    // Spatially coherent lock phase so neighboring strands wave & curl together smoothly
    vec3 tuftAnchor = aRootPos + aClumpOffset;
    float coherentPhase = dot(tuftAnchor, vec3(5.4, 6.2, 5.0)) + (fract(aStrandSeed * 43.17) - 0.5) * 0.65;
    float curlFreq = mix(3.2, 8.2, uCurliness);
    float spiralAngle = h * curlFreq + coherentPhase;

    // Zero offset at root (h=0) via smoothEnv, building into soft S-waves & ringlets
    float curlAmp = uCurliness * totalLen * 0.34 * smoothEnv;
    vec3 curlOffset =
      sideVec * (sin(spiralAngle) - sin(coherentPhase)) * curlAmp +
      G * (cos(spiralAngle) - cos(coherentPhase)) * (curlAmp * 0.65);

    // Exact analytical derivative d(curlOffset)/dh for smooth tangent & specular continuity
    vec3 curlTangent =
      (sideVec * cos(spiralAngle) - G * sin(spiralAngle) * 0.65) * (curlAmp * curlFreq);

    vec3 clumpPull = aClumpOffset * (smoothEnv * uClumping * totalLen * 0.68);

    vec3 spineLocal =
      aRootPos +
      N * (h * totalLen) +
      G * (bend * totalLen * 0.34) +
      clumpPull +
      curlOffset +
      (gpuDisp * 0.48 + windWave + pointerPush) * bend * totalLen;

    vec3 localTangent = normalize(
      N * totalLen +
      G * (1.55 * pow(max(0.05, h), 0.55) * totalLen * 0.34) +
      clumpPull * 1.15 +
      curlTangent +
      (gpuDisp * 0.48 + windWave + pointerPush) * 1.55 * pow(max(0.05, h), 0.55)
    );

    vec3 worldSpine = (modelMatrix * vec4(spineLocal, 1.0)).xyz;
    vec3 worldTangent = normalize(mat3(modelMatrix) * localTangent);
    vSurfNormal = normalize(mat3(modelMatrix) * N);
    vHairTangent = worldTangent;

    // Camera-facing cylindrical ribbon billboarding (eliminates twisted/flat polygon kinks!)
    vec3 viewDir = normalize(cameraPosition - worldSpine);
    vec3 billboardRight = normalize(cross(worldTangent, viewDir) + vec3(1e-5, 0.0, 0.0));

    // Taper strand ribbon width smoothly from root to fine tip (scaled by modelMatrix scale)
    // In WebGL mode (fewer instances), slightly wider plush ribbons ensure 100% seamless coat coverage
    float modelScale = length(modelMatrix[0].xyz);
    float modeWidthBoost = mix(1.38, 1.0, uGpuFurMode);
    float baseWidth = 0.0145 * modeWidthBoost * (0.82 + 0.38 * (1.0 - uFurDensity)) * modelScale;
    float width = baseWidth * (1.0 - pow(h, 1.35));

    vec3 finalWorld = worldSpine + billboardRight * (position.x * width);
    vWorldPos = finalWorld;

    gl_Position = projectionMatrix * viewMatrix * vec4(finalWorld, 1.0);
  }
`,Se=`
  ${ve}

  varying float vHeight;
  varying float vRibbonU;
  varying float vStrandSeed;
  varying vec3 vWorldPos;
  varying vec3 vSurfNormal;
  varying vec3 vHairTangent;
  varying float vCombMemory;

  void main() {
    vec3 color = evaluatePhysicalHairShading(
      vWorldPos,
      vSurfNormal,
      vHairTangent,
      vHeight,
      vStrandSeed,
      vCombMemory
    );

    // Cylindrical cross-strand shading across the geometrically tapered 3D ribbon
    // Rely on geometric ribbon tapering + hardware MSAA instead of unsorted alpha-depth blending
    // so front strands never punch dark background-blended Z-buffer holes into behind strands!
    float radialDist = abs(vRibbonU);
    float cylinderRoundness = sqrt(max(0.18, 1.0 - radialDist * radialDist * 0.82));
    color *= (0.82 + 0.24 * cylinderRoundness);

    gl_FragColor = vec4(color, 1.0);
  }
`,Ce=26e3,we=6e4;function Te(e=20){let t=[],n=[];for(let n=0;n<=e;n++){let r=n/e;t.push(-1,r,0),t.push(1,r,0)}for(let t=0;t<e;t++){let e=t*2,r=e+2;n.push(e,e+1,r),n.push(e+1,r+1,r)}let r=new w;return r.setAttribute(`position`,new C(t,3)),r.setIndex(n),r}function Ee(e,t){let n=t.gpuFurEnabled===void 0||!!t.gpuFurEnabled,i={uPhysicsTex:{value:null},uFurLength:{value:t.furLength},uFurDensity:{value:t.furDensity},uClumping:{value:t.clumping},uCurliness:{value:t.curliness??.32},uBaseColor:{value:new D(t.baseColor)},uTipColor:{value:new D(t.tipColor)},uRoughness:{value:t.roughness},uSpecular:{value:t.specular},uKeyLightDir:{value:new O(.6,.8,.7).normalize()},uKeyLightColor:{value:new D(`#fff7ed`)},uKeyLightIntensity:{value:t.lightIntensity},uRimLightDir:{value:new O(-.6,.4,-.85).normalize()},uRimLightColor:{value:new D(`#c4b5fd`)},uRimIntensity:{value:t.rimIntensity},uAmbientIntensity:{value:.62},uEnvSkyColor:{value:new D(`#f5d0fe`)},uEnvGroundColor:{value:new D(`#1e1b4b`)},uEnvTintStrength:{value:0},uTime:{value:0},uWindStrength:{value:t.windStrength},uPointerLocalPos:{value:new O(0,0,2)},uPointerActive:{value:0},uGpuFurMode:{value:+!!n},uShellCountScale:{value:n?1:2},uWebGLInertia:{value:new O(0,0,0)},uBoopShockwave:{value:0}},a=new r;a.index=e.index,a.attributes.position=e.attributes.position,a.attributes.normal=e.attributes.normal,a.attributes.uv=e.attributes.uv,a.attributes.aFollicleMask=e.attributes.aFollicleMask,a.attributes.aGroomTangent=e.attributes.aGroomTangent;let o=new Float32Array(64);for(let e=0;e<64;e++)o[e]=(e+1)/64;a.setAttribute(`aShellIndex`,new g(o,1)),a.instanceCount=n?64:32;let s=new l({vertexShader:ye,fragmentShader:be,uniforms:i,transparent:!1,depthWrite:!0,side:0}),c=new p(a,s);c.name=`GPUFurShells64`,c.frustumCulled=!1,c.renderOrder=1;let u=Te(20),d=new r;d.index=u.index,d.attributes.position=u.attributes.position;let f=e.attributes.position,m=e.attributes.normal,h=e.index,_=h.count/3,v=new Float32Array(_),y=new O,b=new O,x=new O,S=new O,C=new O,w=new O,T=0;for(let e=0;e<_;e++){let t=h.getX(e*3),n=h.getX(e*3+1),r=h.getX(e*3+2);y.fromBufferAttribute(f,t),b.fromBufferAttribute(f,n),x.fromBufferAttribute(f,r),S.subVectors(b,y),C.subVectors(x,y);let i=w.crossVectors(S,C).length()*.5;T+=i,v[e]=T}let E=new Float32Array(1260);for(let e=0;e<420;e++){let t=(e+.5)/420*T,n=0,r=_-1;for(;n<r;){let e=n+r>>1;v[e]<t?n=e+1:r=e}let i=h.getX(n*3);E[e*3]=f.getX(i),E[e*3+1]=f.getY(i),E[e*3+2]=f.getZ(i)}let k=new Float32Array(we*3),A=new Float32Array(we*3),j=new Float32Array(we*3),M=new Float32Array(we*3),N=new Float32Array(we),P=new Float32Array(we),F=0,I=133742,ee=()=>(I=I*1664525+1013904223>>>0,I/4294967296);for(;F<we;){let e=ee()*T,t=0,n=_-1;for(;t<n;){let r=t+n>>1;v[r]<e?t=r+1:n=r}let r=h.getX(t*3),i=h.getX(t*3+1),a=h.getX(t*3+2),o=Math.sqrt(ee()),s=ee(),c=1-o,l=o*(1-s),u=o*s,d=f.getX(r)*c+f.getX(i)*l+f.getX(a)*u,p=f.getY(r)*c+f.getY(i)*l+f.getY(a)*u,g=f.getZ(r)*c+f.getZ(i)*l+f.getZ(a)*u,y=se(d,p,g);if(y<.04)continue;let b=m.getX(r)*c+m.getX(i)*l+m.getX(a)*u,x=m.getY(r)*c+m.getY(i)*l+m.getY(a)*u,S=m.getZ(r)*c+m.getZ(i)*l+m.getZ(a)*u,C=Math.sqrt(b*b+x*x+S*S)||1;b/=C,x/=C,S/=C;let[w,D,O]=ce(d,p,g,b,x,S),I=0,L=1/0,R=Math.floor((p+1.1)/2.2*380),z=Math.max(0,Math.min(380,R));for(let e=z;e<z+40;e++){let t=E[e*3]-d,n=E[e*3+1]-p,r=E[e*3+2]-g,i=t*t+n*n+r*r;i<L&&(L=i,I=e)}let B=E[I*3]-d,te=E[I*3+1]-p,ne=E[I*3+2]-g,re=B*b+te*x+ne*S;B-=re*b,te-=re*x,ne-=re*S;let V=F*3;k[V]=d,k[V+1]=p,k[V+2]=g,A[V]=b,A[V+1]=x,A[V+2]=S,j[V]=w,j[V+1]=D,j[V+2]=O,M[V]=B,M[V+1]=te,M[V+2]=ne,N[F]=F/we,P[F]=y,F++}d.setAttribute(`aRootPos`,new g(k,3)),d.setAttribute(`aRootNormal`,new g(A,3)),d.setAttribute(`aGroomDir`,new g(j,3)),d.setAttribute(`aClumpOffset`,new g(M,3)),d.setAttribute(`aStrandSeed`,new g(N,1)),d.setAttribute(`aMaskValue`,new g(P,1)),d.instanceCount=Math.floor((n?we:Ce)*t.furDensity);let L=new l({vertexShader:xe,fragmentShader:Se,uniforms:i,transparent:!1,depthWrite:!0,side:2}),R=new p(d,L);R.name=`GPUFurStrands60k`,R.frustumCulled=!1,R.renderOrder=2;function z(e){let t=Math.max(.1,Math.min(1,e));i.uFurDensity.value=t,d.instanceCount=Math.floor((n?we:Ce)*t)}function B(e){n=!!e,i.uGpuFurMode.value=+!!n,i.uShellCountScale.value=n?1:2,a.instanceCount=n?64:32,d.instanceCount=Math.floor((n?we:Ce)*i.uFurDensity.value)}return{shellMesh:c,strandMesh:R,sharedUniforms:i,updateDensity:z,setGPUFurEnabled:B,isGPUFurEnabled:()=>n}}var De=[{id:`studio`,name:`Studio`,subtitle:`Black Cyclorama`,lightAngle:-74,lightIntensity:1.35,rimIntensity:1.35,windStrength:.95,keyColor:`#fff7ed`,rimColor:`#c4b5fd`,hemiSkyColor:`#f5d0fe`,hemiGroundColor:`#1e1b4b`,hemiIntensity:.85,envSkyColor:`#f5d0fe`,envGroundColor:`#1e1b4b`,envTintStrength:0,ambientIntensity:.62,exposure:1.08,rimLightPos:[-2.4,1.8,-3.2]},{id:`meadow`,name:`Cloud Sky`,subtitle:`Blue Sky & Clouds`,lightAngle:137,lightIntensity:1.36,rimIntensity:.98,windStrength:.7,keyColor:`#fffbeb`,rimColor:`#e0f2fe`,hemiSkyColor:`#60a5fa`,hemiGroundColor:`#dbeafe`,hemiIntensity:.94,envSkyColor:`#7dd3fc`,envGroundColor:`#dbeafe`,envTintStrength:.34,ambientIntensity:.66,exposure:.98,rimLightPos:[-2.4,-1.2,-2.6]},{id:`highrise`,name:`Cozy Desk`,subtitle:`Tilt-Shift Dusk View`,lightAngle:108,lightIntensity:1.38,rimIntensity:.5,windStrength:.24,keyColor:`#ffd8a8`,rimColor:`#f472b6`,hemiSkyColor:`#818cf8`,hemiGroundColor:`#c2410c`,hemiIntensity:.96,envSkyColor:`#93c5fd`,envGroundColor:`#fb923c`,envTintStrength:.56,ambientIntensity:.65,exposure:1.12,rimLightPos:[-1.1,1.65,-3.6]},{id:`ar`,name:`AR View`,subtitle:`Live Camera`,lightAngle:-32,lightIntensity:1.42,rimIntensity:1.25,windStrength:.8,keyColor:`#fffdf7`,rimColor:`#67e8f9`,hemiSkyColor:`#e0f2fe`,hemiGroundColor:`#475569`,hemiIntensity:.96,envSkyColor:`#e0f2fe`,envGroundColor:`#64748b`,envTintStrength:.3,ambientIntensity:.68,exposure:1.08,rimLightPos:[-2.2,1.8,-3]}],Oe=new Set(De.map(e=>e.id));function ke(e,t=`studio`){return typeof e==`string`&&Oe.has(e)?e:t}var Ae=`
  uniform vec3 uSunDir;
  varying vec3 vWorldDir;
  varying vec4 vClipPos;
  varying vec2 vSunNDC;
  varying float vSunForward;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = position;
    vClipPos = projectionMatrix * viewMatrix * wp;
    vec3 sunWorldPos = normalize(uSunDir) * 48.0;
    vec4 sunViewPos = viewMatrix * modelMatrix * vec4(sunWorldPos, 1.0);
    vSunForward = -sunViewPos.z / max(1.0, length(sunViewPos.xyz));
    vec4 sunClip = projectionMatrix * sunViewPos;
    vSunNDC = sunClip.xy / max(0.001, abs(sunClip.w));
    gl_Position = vClipPos;
  }
`,je=`
  uniform float uTime;
  uniform float uWindStrength;
  uniform vec3 uSunDir;
  varying vec3 vWorldDir;
  varying vec4 vClipPos;
  varying vec2 vSunNDC;
  varying float vSunForward;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm5(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += amp * valueNoise(p);
      p = rot * p * 2.02 + vec2(17.3, 9.1);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float y = dir.y;
    vec3 sunDir = normalize(uSunDir);
    float sunDot = max(0.0, dot(dir, sunDir));

    vec3 deepZenith = vec3(0.10, 0.32, 0.85);
    vec3 midCerulean = vec3(0.24, 0.62, 0.96);
    vec3 softAzure = vec3(0.58, 0.85, 0.99);
    vec3 horizonGlow = vec3(0.88, 0.96, 1.0);

    float skyElev = clamp(abs(y), 0.0, 1.0);
    vec3 sky = mix(horizonGlow, softAzure, smoothstep(0.0, 0.18, skyElev));
    sky = mix(sky, midCerulean, smoothstep(0.14, 0.52, skyElev));
    sky = mix(sky, deepZenith, pow(skyElev, 1.15));

    if (y < 0.0) {
      vec3 lowerSky = mix(horizonGlow, vec3(0.42, 0.73, 0.96), smoothstep(0.0, 0.85, -y));
      sky = lowerSky;
    }

    // 3D orthonormal tangent frame around sunDir for volumetric 3D solar rays
    vec3 sunRight = normalize(cross(vec3(0.0, 1.0, 0.0), sunDir) + vec3(1e-4, 0.0, 0.0));
    vec3 sunUp = cross(sunDir, sunRight);
    float rayAngle = atan(dot(dir, sunUp), dot(dir, sunRight));
    float camTwist = (vSunNDC.x * 0.65 - vSunNDC.y * 0.45);
    float godRays = 0.5 + 0.5 * sin(rayAngle * 10.0 + camTwist + uTime * 0.18) * cos(rayAngle * 6.0 - camTwist * 0.8 - uTime * 0.12);
    float starNeedles = pow(max(0.0, cos(rayAngle * 4.0 + camTwist * 0.7)), 18.0) * pow(sunDot, 22.0);
    sky += vec3(1.0, 0.94, 0.76) * pow(sunDot, 5.5) * (0.28 + 0.14 * godRays);
    sky += vec3(1.0, 0.97, 0.86) * (pow(sunDot, 36.0) * 0.65 + starNeedles * 0.55);
    sky += vec3(1.0, 0.99, 0.95) * smoothstep(0.9965, 0.9994, sunDot) * 1.45;

    float driftSpeed = 0.012 * (0.5 + 0.5 * uWindStrength);

    if (y > -0.05) {
      float projY = max(0.04, y + 0.20);
      vec2 skyUV = dir.xz / projY;

      float cirrus = fbm5(skyUV * vec2(0.8, 2.1) + vec2(uTime * driftSpeed * 0.5, 4.2));
      float cirrusMask = smoothstep(0.58, 0.82, cirrus) * smoothstep(0.02, 0.35, y) * 0.38;
      sky = mix(sky, vec3(0.99, 0.995, 1.0), cirrusMask);

      vec2 cumUV = skyUV * 1.12 + vec2(uTime * driftSpeed, -uTime * driftSpeed * 0.45);
      float warp = fbm5(cumUV * 0.85 + vec2(3.1, 7.4));
      float cBase = fbm5(cumUV + warp * 0.35);
      float cDetail = fbm5(cumUV * 2.3 - vec2(uTime * driftSpeed * 0.7, 0.0));
      float cloudDensity = smoothstep(0.44, 0.72, cBase * 0.74 + cDetail * 0.26);
      cloudDensity *= smoothstep(-0.04, 0.14, y);

      float topGrad = clamp(0.54 + 0.46 * (cBase - cDetail * 0.52) + 0.35 * sunDot, 0.0, 1.0);
      float silverLining = pow(sunDot, 6.0) * smoothstep(0.44, 0.62, cBase) * (1.0 - smoothstep(0.62, 0.78, cBase));
      vec3 cloudBright = vec3(1.0, 0.99, 0.97) + vec3(1.0, 0.93, 0.78) * silverLining * 0.85;
      vec3 cloudMid = vec3(0.87, 0.93, 0.99);
      vec3 cloudUnder = vec3(0.68, 0.80, 0.94);
      vec3 cloudColor = mix(cloudUnder, cloudMid, smoothstep(0.2, 0.55, topGrad));
      cloudColor = mix(cloudColor, cloudBright, smoothstep(0.5, 0.92, topGrad));

      sky = mix(sky, cloudColor, cloudDensity * 0.93);
    }

    // Lower Hemisphere Billowing Cloud Sea (Floating Above the Clouds — Zero Grass!)
    if (y < 0.08) {
      float seaMask = smoothstep(0.08, -0.06, y);
      vec2 seaUV = dir.xz / max(0.16, -y + 0.22) * 1.35 + vec2(uTime * driftSpeed * 0.85, -uTime * driftSpeed * 0.35);

      float puff1 = fbm5(seaUV);
      float puff2 = fbm5(seaUV * 2.15 + vec2(5.2, -3.7));
      float puffs = puff1 * 0.72 + puff2 * 0.28;

      float cloudCover = smoothstep(0.32, 0.68, puffs);
      float sunCrest = smoothstep(0.52, 0.84, puff1) * (0.65 + 0.35 * sunDot);

      vec3 valleyBlue = vec3(0.52, 0.78, 0.97);
      vec3 cloudShadowCol = vec3(0.74, 0.85, 0.97);
      vec3 cloudTopWhite = vec3(0.99, 0.99, 1.0);
      vec3 cloudWarmGold = vec3(1.0, 0.96, 0.90);

      vec3 seaCol = mix(valleyBlue, cloudShadowCol, cloudCover);
      seaCol = mix(seaCol, cloudTopWhite, smoothstep(0.42, 0.72, puffs));
      seaCol = mix(seaCol, cloudWarmGold, sunCrest * 0.75);

      float horizonMistBand = exp(-abs(y) * 12.0);
      seaCol = mix(seaCol, vec3(0.94, 0.98, 1.0), horizonMistBand * 0.55);

      sky = mix(sky, seaCol, seaMask);
    }

    gl_FragColor = vec4(sky * 0.94, 1.0);
  }
`,Me=`
  uniform vec3 uSunDir;
  varying vec2 vNdc;
  varying vec2 vSunNDC;
  varying float vSunForward;
  void main() {
    vNdc = position.xy;
    vec3 sunWorldPos = normalize(uSunDir) * 48.0;
    vec4 sunViewPos = viewMatrix * vec4(sunWorldPos, 1.0);
    vSunForward = -sunViewPos.z / max(1.0, length(sunViewPos.xyz));
    vec4 sunClip = projectionMatrix * sunViewPos;
    vSunNDC = sunClip.xy / max(0.001, abs(sunClip.w));
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Ne=`
  uniform float uTime;
  varying vec2 vNdc;
  varying vec2 vSunNDC;
  varying float vSunForward;

  // Soft 6-blade hexagonal camera aperture bokeh disc (filled & dreamy, zero harsh rings)
  float softBokehGhost(vec2 p, vec2 center, float radius, float rot) {
    vec2 dVec = (p - center) / max(0.001, radius);
    float r = length(dVec);
    float ang = atan(dVec.y, dVec.x) + rot;
    float hexR = r * (0.94 + 0.06 * cos(ang * 6.0));
    float core = pow(max(0.0, 1.0 - hexR), 1.6) * 0.72;
    float feather = smoothstep(0.60, 0.92, hexR) * (1.0 - smoothstep(0.92, 1.04, hexR)) * 0.22;
    return core + feather;
  }

  void main() {
    // Only visible when the camera is looking towards the 3D light source
    if (vSunForward <= 0.12) {
      discard;
    }
    vec2 aspect = vec2(1.55, 1.0);
    vec2 p = vNdc * aspect;
    vec2 sunP = vSunNDC * aspect;

    float offAxis = length(vSunNDC);
    // Smooth angular fade as the 3D sun enters/exits the camera frustum
    float frustumVis = smoothstep(0.12, 0.55, vSunForward) * (1.0 - smoothstep(0.75, 1.55, offAxis));
    // Partial occlusion when the sun passes directly behind Mochi-Puff's body at center of frame, blooming as it peeks past his ears
    float mochiOcclusion = 0.22 + 0.78 * smoothstep(0.10, 0.34, offAxis);
    float flareVis = frustumVis * mochiOcclusion;

    if (flareVis <= 0.002) {
      discard;
    }

    vec2 toSun = p - sunP;
    float dSun = length(toSun);
    float sAng = atan(toSun.y, toSun.x);
    float camRoll = vSunNDC.x * 1.15 - vSunNDC.y * 0.75;

    // 1. 3D Solar Core Bloom, Rotating Diffraction Starburst Needles & Subtle Anamorphic Glint
    float sunBloom = exp(-dSun * 3.0) * 0.28 + exp(-dSun * 10.5) * 0.38;
    float needles8 = pow(max(0.0, cos(sAng * 4.0 + camRoll)), 20.0) * exp(-dSun * 4.2) * 0.30;
    float needles12 = pow(max(0.0, cos(sAng * 6.0 - camRoll * 0.6 + uTime * 0.15)), 28.0) * exp(-dSun * 5.5) * 0.18;
    float anamorphic = exp(-abs(toSun.y) * 32.0) * exp(-abs(toSun.x) * 2.6) * 0.18;

    // 2. 3D Counter-Parallax Bokeh Ghost Chain pivoting through the optical center (0, 0)
    float g1 = softBokehGhost(p, sunP *  0.52, 0.095, camRoll * 0.5);
    float g2 = softBokehGhost(p, sunP *  0.16, 0.055, -camRoll * 0.4);
    float g3 = softBokehGhost(p, sunP * -0.24, 0.125, camRoll * 0.6);
    float g4 = softBokehGhost(p, sunP * -0.58, 0.080, -camRoll * 0.5);
    float g5 = softBokehGhost(p, sunP * -0.94, 0.175, camRoll * 0.7);
    float g6 = softBokehGhost(p, sunP * -1.28, 0.110, -camRoll * 0.3);

    vec3 flareCol = vec3(1.0, 0.94, 0.80) * (sunBloom + needles8 + needles12)
                  + vec3(0.90, 0.96, 1.0) * anamorphic
                  + vec3(1.0, 0.90, 0.72) * g1 * 0.24
                  + vec3(0.76, 0.96, 0.92) * g2 * 0.26
                  + vec3(1.0, 0.80, 0.88) * g3 * 0.22
                  + vec3(0.78, 0.88, 1.0) * g4 * 0.24
                  + vec3(1.0, 0.93, 0.78) * g5 * 0.19
                  + vec3(0.88, 0.82, 1.0) * g6 * 0.16;

    gl_FragColor = vec4(flareCol * flareVis, 1.0);
  }
`,Pe=`
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Fe=`
  uniform float uTime;
  varying vec3 vWorldDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm4(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += amp * valueNoise(p);
      p = rot * p * 2.03 + vec2(11.7, 5.3);
      amp *= 0.5;
    }
    return v;
  }

  // Creamy Tilt-Shift Bokeh Circle-of-Confusion Layer with Slow Meditative Pulse
  vec3 bokehLayer(vec2 uv, float scale, float density, float radius, float seedOffset, float time) {
    vec2 g = uv * scale;
    vec2 cell = floor(g);
    vec2 f = fract(g) - 0.5;
    vec3 accum = vec3(0.0);

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 neighbor = vec2(float(i), float(j));
        vec2 cId = cell + neighbor;
        float h = hash21(cId + seedOffset);
        if (h > density) {
          vec2 jitter = (vec2(fract(h * 17.3), fract(h * 31.7)) - 0.5) * 0.72;
          vec2 delta = f - neighbor - jitter;
          // Slight optical cat-eye / oval bokeh stretch
          float d = length(delta * vec2(1.0, 1.12));

          // Slow breathing pulse per bokeh orb (period ~9–12 seconds)
          float slowPulse = 0.5 + 0.5 * sin(time * 0.62 + h * 62.83 + sin(time * 0.27 + h * 19.1) * 0.65);
          float r = radius * (0.54 + 0.74 * fract(h * 11.1)) * (0.85 + 0.25 * slowPulse);

          // Authentic lens aperture disc with subtle bright outer bokeh ring
          float inner = 1.0 - smoothstep(r * 0.68, r, d);
          float outerRim = 0.72 + 0.42 * smoothstep(r * 0.25, r * 0.82, d);
          float disc = inner * outerRim;
          float twinkle = 0.28 + 1.02 * slowPulse;

          vec3 warmGold   = vec3(1.0, 0.79, 0.40);
          vec3 honeyAmber = vec3(0.99, 0.54, 0.22);
          vec3 rosePeach  = vec3(1.0, 0.68, 0.64);
          vec3 iceBlue    = vec3(0.76, 0.90, 1.0);

          float cPick = fract(h * 23.7);
          vec3 bCol = warmGold;
          if (cPick < 0.46) bCol = warmGold;
          else if (cPick < 0.78) bCol = honeyAmber;
          else if (cPick < 0.91) bCol = rosePeach;
          else bCol = iceBlue;

          accum += bCol * disc * twinkle * (0.65 + 0.65 * fract(h * 43.1));
        }
      }
    }
    return accum;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float y = dir.y;
    float az = atan(dir.x, -dir.z); // 0 directly out the window (-Z)

    // 1. Dusk Blue-Hour & Rose-Coral Sunset Sky (High in the Window)
    vec3 nightZenith   = vec3(0.06, 0.09, 0.18);
    vec3 twilightSlate = vec3(0.16, 0.23, 0.37);
    vec3 lavenderDusk  = vec3(0.45, 0.36, 0.54);
    vec3 roseSunset    = vec3(0.86, 0.48, 0.58);
    vec3 warmApricot   = vec3(0.95, 0.64, 0.54);

    float skyT = clamp((y - 0.16) / 0.58, 0.0, 1.0);
    vec3 col = mix(warmApricot, roseSunset, smoothstep(0.0, 0.22, skyT));
    col = mix(col, lavenderDusk, smoothstep(0.18, 0.46, skyT));
    col = mix(col, twilightSlate, smoothstep(0.40, 0.74, skyT));
    col = mix(col, nightZenith, smoothstep(0.68, 1.0, skyT));

    // Dramatic layered dusk cloud bands sweeping across the sunset sky
    if (y > 0.10) {
      vec2 duskUV = vec2(az * 2.4, (y - 0.10) * 7.2);
      float c1 = fbm4(duskUV + vec2(uTime * 0.005, 0.0));
      float c2 = fbm4(duskUV * 1.85 - vec2(uTime * 0.003, 1.4));

      // Glowing pink-salmon sunset undersides
      float pinkBand = exp(-pow((y - 0.31) * 6.2, 2.0));
      vec3 litCloud = mix(vec3(0.96, 0.58, 0.62), vec3(1.0, 0.74, 0.64), c1);
      col = mix(col, litCloud, smoothstep(0.32, 0.68, c1) * pinkBand * 0.82);

      // Dark blue-slate silhouette cloud billows floating in front of the pink glow
      vec3 darkBillow = mix(vec3(0.15, 0.20, 0.33), vec3(0.24, 0.26, 0.40), c1);
      float darkMask = smoothstep(0.47, 0.76, c2) * smoothstep(0.14, 0.58, y);
      col = mix(col, darkBillow, darkMask * 0.68);
    }

    // 2. High-Elevation Misty Mountain Valley Silhouettes (Positioned prominently in window view)
    // Far mountain range peaking around y = 0.28..0.36
    float farRidge =
      0.27 +
      0.065 * sin(az * 2.1 - 0.55) +
      0.042 * cos(az * 3.6 + 1.2) +
      0.014 * fbm4(vec2(az * 7.5, 1.0));

    // Near/Mid mountain slopes framing left & right, dipping into a deep valley saddle at center-left
    float valleySaddle = 1.0 - 0.48 * exp(-pow((az + 0.12) * 2.3, 2.0));
    float midRidge =
      (0.28 * valleySaddle) +
      0.075 * sin(az * 2.5 + 0.85) +
      0.032 * cos(az * 4.8 - 0.5) +
      0.011 * fbm4(vec2(az * 9.5, 2.5));

    // Distant hazy blue mountain layer
    if (y < farRidge) {
      float farMask = smoothstep(farRidge, farRidge - 0.015, y);
      float farDepth = clamp((farRidge - y) * 5.0, 0.0, 1.0);
      vec3 farMtnCol = mix(vec3(0.20, 0.27, 0.43), vec3(0.13, 0.19, 0.33), farDepth);
      col = mix(col, farMtnCol, farMask);
    }

    // Main mountain valley bowl & cascading hillside city lights
    if (y < midRidge) {
      float midMask = smoothstep(midRidge, midRidge - 0.014, y);
      float slopeDepth = clamp((midRidge - y) * 2.6, 0.0, 1.0);
      vec3 valleyBase = mix(vec3(0.11, 0.16, 0.29), vec3(0.045, 0.068, 0.14), slopeDepth);

      // Perspective mapping across the valley hillsides (stretching from y = midRidge down to y = -0.25)
      float vDrop = max(0.005, midRidge - y);
      vec2 valleyUV = vec2(az / (0.32 + vDrop * 0.85) * 1.45, log(1.0 + vDrop * 6.5) * 1.35);

      // Organic town & hillside neighborhood density map
      float townDensity = fbm4(valleyUV * 1.5 + vec2(1.7, 0.9));
      float bowlMask = smoothstep(0.006, 0.045, vDrop) *
                       smoothstep(0.16, 0.62, townDensity + 0.32 * (1.0 - abs(az * 0.85)));

      // Slow valley-wide breathing pulse wave for the background environment lights
      float valleyPulseWave = 0.74 + 0.26 * sin(uTime * 0.52 - valleyUV.x * 1.2 + valleyUV.y * 0.8);

      // Warm golden-amber & misty blue atmospheric town glow on the mountain slopes
      valleyBase += vec3(0.36, 0.21, 0.16) * bowlMask * 0.46 * valleyPulseWave;
      valleyBase += vec3(0.12, 0.20, 0.35) * exp(-abs(vDrop - 0.11) * 12.0) * 0.38;

      // Loop 22: Drifting Blue-Violet Valley Twilight Mist Bands & Terraced Hillside Contours
      float mistBand1 = exp(-pow((vDrop - 0.065 + 0.015 * sin(az * 4.0 + uTime * 0.02)) * 22.0, 2.0));
      float mistBand2 = exp(-pow((vDrop - 0.155 - 0.018 * cos(az * 3.2 - uTime * 0.015)) * 18.0, 2.0));
      valleyBase = mix(valleyBase, vec3(0.18, 0.25, 0.42), (mistBand1 * 0.36 + mistBand2 * 0.28) * bowlMask);

      // Loop 22: Micro-Scale Lit Hillside Chalet Window Grids & Terraced Retaining Walls (slowly pulsing circular motes)
      vec2 chaletGrid = valleyUV * vec2(68.0, 42.0);
      vec2 chaletCell = floor(chaletGrid);
      vec2 chaletF = fract(chaletGrid);
      float chaletHash = hash21(chaletCell);
      vec2 chaletCenter = vec2(0.5) + (vec2(fract(chaletHash * 13.7), fract(chaletHash * 29.3)) - 0.5) * 0.36;
      float chaletDist = length(chaletF - chaletCenter);
      float chaletWindow =
        step(0.68, chaletHash) *
        smoothstep(0.28, 0.04, chaletDist);
      vec3 chaletCol = mix(vec3(1.0, 0.76, 0.38), vec3(1.0, 0.90, 0.68), fract(chaletHash * 19.3));
      float chaletPulse = 0.30 + 0.70 * (0.5 + 0.5 * sin(uTime * 0.58 + chaletHash * 40.0));
      valleyBase += chaletCol * chaletWindow * bowlMask * chaletPulse * 0.85;

      // Winding illuminated hillside roads / arterial switchback avenues with slowly pulsing streetlamp beads
      float roadWave1 = abs(sin(valleyUV.x * 3.2 + sin(valleyUV.y * 2.6) * 0.8) * 0.25 + valleyUV.y * 0.35 - 0.42);
      float roadWave2 = abs(cos(valleyUV.x * 2.4 - valleyUV.y * 1.9) * 0.22 - 0.18);
      float roadGlow = (exp(-roadWave1 * 28.0) + exp(-roadWave2 * 24.0)) * bowlMask;
      float streetLampBeads = 0.75 + 0.25 * sin(valleyUV.x * 95.0 + valleyUV.y * 65.0);
      valleyBase += vec3(1.0, 0.68, 0.32) * roadGlow * streetLampBeads * 0.48 * valleyPulseWave;

      // 4-Tier Multi-Scale Tilt-Shift Bokeh Orbs (fine distant pinpoints -> large creamy foreground bokeh discs)
      vec3 bokehMicro = bokehLayer(valleyUV, 36.0, 0.34, 0.33, 1.3, uTime);
      vec3 bokehSmall = bokehLayer(valleyUV, 20.0, 0.44, 0.38, 5.7, uTime);
      vec3 bokehMed   = bokehLayer(valleyUV, 10.5, 0.56, 0.43, 13.9, uTime);
      vec3 bokehLarge = bokehLayer(valleyUV, 5.2,  0.68, 0.47, 27.4, uTime) * smoothstep(0.04, 0.24, vDrop);

      vec3 totalBokeh = (
        bokehMicro * 0.42 +
        bokehSmall * 0.62 +
        bokehMed   * 0.85 +
        bokehLarge * 1.15
      ) * bowlMask * valleyPulseWave;

      valleyBase += totalBokeh;
      col = mix(col, valleyBase, midMask);
    }

    gl_FragColor = vec4(col, 1.0);
  }
`,Ie=`
  varying vec3 vWorldPos;
  varying vec2 vLocalXZ;
  void main() {
    vLocalXZ = position.xz;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Le=`
  uniform vec2 uCreatureXZ;
  uniform float uShadowScale;
  uniform float uCreatureLift;
  uniform vec2 uCreatureSquash;
  uniform vec2 uCreatureRot;
  uniform vec3 uKeyLightDir;
  uniform float uKeyLightIntensity;
  uniform vec3 uKeyLightColor;
  uniform float uFurLength;
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vLocalXZ;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  // Closest normalized distance from a 3D ray (ro, rd) to an ellipsoid (center, radii)
  float rayEllipsoidDist(vec3 ro, vec3 rd, vec3 center, vec3 radii, out float hitT) {
    vec3 o = (ro - center) / radii;
    vec3 d = rd / radii;
    float dLen = max(1e-5, length(d));
    vec3 dn = d / dLen;
    float tProj = max(0.0, -dot(o, dn));
    hitT = tProj / dLen;
    return length(o + dn * tProj);
  }

  // Evaluates Mochi-Puff's 3D anatomical silhouette shadow (pear body, cheeks, perky ears, arms & fur coat)
  // cast onto world desk point P_desk along light direction L_dir
  float traceMochiCastShadow(vec3 P_desk, vec3 L_dir, float basePenumbra) {
    vec3 C_mochi = vec3(uCreatureXZ.x, -0.705 + uCreatureLift, uCreatureXZ.y);
    vec3 sq = max(vec3(0.08), 0.25 * vec3(uCreatureSquash.x, uCreatureSquash.y, uCreatureSquash.x));
    vec3 ro = (P_desk - C_mochi) / sq;
    vec3 rd = normalize(L_dir / sq);

    // Transform light ray into Mochi's live tilted & rotated local coordinate frame
    float cz = cos(-uCreatureRot.y);
    float sz = sin(-uCreatureRot.y);
    ro.xy = mat2(cz, -sz, sz, cz) * ro.xy;
    rd.xy = mat2(cz, -sz, sz, cz) * rd.xy;

    float cy = cos(-uCreatureRot.x);
    float sy = sin(-uCreatureRot.x);
    ro.xz = mat2(cy, -sy, sy, cy) * ro.xz;
    rd.xz = mat2(cy, -sy, sy, cy) * rd.xz;

    float furPad = clamp(uFurLength, 0.05, 0.65) * 0.72;

    // 1. Chubby pear lower belly & cheeks + rounded crown
    float tBelly, tHead;
    float dBelly = rayEllipsoidDist(
      ro, rd,
      vec3(0.0, -0.18, 0.04),
      vec3(1.20 + furPad, 0.78 + furPad * 0.85, 1.04 + furPad),
      tBelly
    );
    float dHead = rayEllipsoidDist(
      ro, rd,
      vec3(0.0, 0.24, 0.0),
      vec3(1.00 + furPad, 0.82 + furPad, 0.94 + furPad),
      tHead
    );
    float dBody = smin(dBelly, dHead, 0.22);
    float hitT = mix(tBelly, tHead, 0.5);

    // 2. Perky sculpted top-left and top-right ears (tilted outward)
    vec3 roEL = ro - vec3(-0.50, 0.90, 0.05);
    vec3 rdEL = rd;
    roEL.xy = mat2(0.90, -0.43, 0.43, 0.90) * roEL.xy;
    rdEL.xy = mat2(0.90, -0.43, 0.43, 0.90) * rdEL.xy;
    float tEL;
    float dEarL = rayEllipsoidDist(
      roEL, rdEL,
      vec3(0.0),
      vec3(0.28 + furPad * 0.50, 0.48 + furPad * 0.60, 0.25 + furPad * 0.50),
      tEL
    );

    vec3 roER = ro - vec3(0.50, 0.90, 0.05);
    vec3 rdER = rd;
    roER.xy = mat2(0.90, 0.43, -0.43, 0.90) * roER.xy;
    rdER.xy = mat2(0.90, 0.43, -0.43, 0.90) * rdER.xy;
    float tER;
    float dEarR = rayEllipsoidDist(
      roER, rdER,
      vec3(0.0),
      vec3(0.28 + furPad * 0.50, 0.48 + furPad * 0.60, 0.25 + furPad * 0.50),
      tER
    );

    // 3. Cute stubby side arms
    float tAL, tAR;
    float dArmL = rayEllipsoidDist(
      ro, rd,
      vec3(-1.12, -0.08, 0.22),
      vec3(0.32 + furPad * 0.45, 0.24 + furPad * 0.45, 0.26 + furPad * 0.45),
      tAL
    );
    float dArmR = rayEllipsoidDist(
      ro, rd,
      vec3(1.12, -0.08, 0.22),
      vec3(0.32 + furPad * 0.45, 0.24 + furPad * 0.45, 0.26 + furPad * 0.45),
      tAR
    );

    float dEars = min(dEarL, dEarR);
    float dArms = min(dArmL, dArmR);
    if (dEars < dBody) hitT = min(tEL, tER);

    float dMochi = smin(dBody, dEars, 0.16);
    dMochi = smin(dMochi, dArms, 0.14);

    // Soft optical penumbra increasing smoothly along the cast ray
    vec3 hitPos = ro + rd * hitT;
    float tuftAngle = atan(hitPos.y + 0.15, hitPos.x);
    float furFringe = 0.022 * sin(tuftAngle * 32.0) + 0.012 * cos(tuftAngle * 54.0 + 1.2);
    float penumbra = basePenumbra + 0.11 * clamp(hitT, 0.0, 3.2) + furPad * 0.26;

    float coreUmbra = 1.0 - smoothstep(0.55, 0.98 + penumbra * 0.55, dMochi);
    float coatPenumbra = 1.0 - smoothstep(0.75 - penumbra * 0.35, 1.12 + penumbra * 0.75, dMochi + furFringe);
    float distAtten = 1.0 / (1.0 + 0.14 * hitT * hitT + uCreatureLift * 2.4);

    return (coreUmbra * 0.58 + coatPenumbra * 0.42) * distAtten;
  }

  // Soft elliptical ambient occlusion helper for desk props
  float propAO(vec2 xz, vec2 center, vec2 radii, float strength) {
    vec2 d = (xz - center) / radii;
    return 1.0 - strength * exp(-dot(d, d) * 1.8);
  }

  void main() {
    vec2 xz = vWorldPos.xz;

    // 1. Macro-Scale Satin Walnut / Warm Oak Desktop Wood Grain
    float plankY = xz.y * 0.95;
    float boardId = floor(plankY);
    float seam = smoothstep(0.0, 0.012, fract(plankY)) * smoothstep(1.0, 0.988, fract(plankY));

    float cathedral = sin(xz.y * 14.0 + sin(xz.x * 1.8 + boardId * 2.1) * 2.4) * 0.5 + 0.5;
    float finePore  = sin(xz.y * 75.0 + sin(xz.x * 9.5) * 0.9) * 0.5 + 0.5;
    float rayFleck  = sin(xz.x * 28.0 + xz.y * 6.0) * 0.5 + 0.5;

    vec3 walnutDark = vec3(0.22, 0.13, 0.085);
    vec3 walnutMid  = vec3(0.36, 0.22, 0.145);
    vec3 walnutGold = vec3(0.48, 0.30, 0.195);

    vec3 deskCol = mix(walnutDark, walnutMid, cathedral * 0.72 + finePore * 0.18 + rayFleck * 0.10);
    deskCol = mix(deskCol, walnutGold, hash21(vec2(boardId, 3.0)) * 0.25);
    deskCol *= (0.88 + 0.12 * seam);

    // 2. Evaluate Mochi-Puff's Subtle Contact Shadow & Single Key-Light Cast Shadow (~50% softer)
    vec3 P_desk = vec3(xz.x, -0.942, xz.y);
    float furScale = 1.0 + clamp(uFurLength, 0.05, 0.65) * 0.45;
    vec2 relXZ = xz - uCreatureXZ;
    vec2 baseEll = relXZ / vec2(0.31 * uCreatureSquash.x * furScale, 0.25 * uCreatureSquash.x * furScale);
    float baseR2 = dot(baseEll, baseEll);
    float liftAtten = 1.0 / (1.0 + uCreatureLift * 5.0);

    // Gentle, non-aggressive contact shadow tucked right under Mochi's base
    float mochiContactAO = 0.26 * exp(-baseR2 * 2.10) * liftAtten;

    // Single directional cast shadow from the Key Light (~50% less strong for a natural soft shadow)
    vec3 keyRayDir = normalize(vec3(uKeyLightDir.x, max(0.28, uKeyLightDir.y * 0.62), uKeyLightDir.z));
    float keyLightFactor = clamp(uKeyLightIntensity * 0.28, 0.10, 0.44);
    float keyCastShadow = traceMochiCastShadow(P_desk, keyRayDir, 0.16) * keyLightFactor;

    float totalMochiShadow = clamp(max(mochiContactAO, keyCastShadow), 0.0, 0.46);

    // 3. Warm Flickering Candlelight Pools & Cut-Glass Votive Caustic Shimmer
    float flk1 = 0.95 + 0.05 * sin(uTime * 6.4 + 0.8);
    float flk2 = 0.95 + 0.05 * cos(uTime * 5.2 + 2.3);

    vec2 rightCluster = vec2(0.80, -0.64);
    vec2 leftCluster  = vec2(-1.28, -0.88);
    float dRight = length(xz - rightCluster);
    float dLeft  = length(xz - leftCluster);

    // Subtle radial cut-glass caustic rays around the votive candle holders
    float angR = atan(xz.y - rightCluster.y, xz.x - rightCluster.x);
    float causticR = (0.82 + 0.18 * sin(angR * 18.0 + uTime * 1.2)) * exp(-dRight * 0.65) * flk1;
    causticR *= (1.0 - totalMochiShadow * 0.55);

    float angL = atan(xz.y - leftCluster.y, xz.x - leftCluster.x);
    float causticL = (0.84 + 0.16 * cos(angL * 16.0 - uTime * 1.1)) * exp(-dLeft * 0.68) * flk2;
    float sillWarmth = exp(-pow(xz.y + 2.65, 2.0) * 0.42) * (1.0 - smoothstep(0.0, 5.5, abs(xz.x)));

    float warmPool = causticR * 1.25 + causticL * 1.05 + sillWarmth * 0.92;
    deskCol *= (0.46 + 0.82 * clamp(warmPool, 0.0, 1.45));
    deskCol += vec3(0.62, 0.30, 0.09) * pow(clamp(warmPool, 0.0, 1.25), 1.35) * 0.68 * (1.0 - totalMochiShadow * 0.50);

    // 4. Soft Dusk Pink-Blue Window Sky Reflection on Satin Wood Varnish
    float skyFresnel = exp(-pow(xz.y + 1.65, 2.0) * 0.22) * (1.0 - smoothstep(0.0, 5.2, abs(xz.x)));
    deskCol += mix(vec3(0.14, 0.18, 0.32), vec3(0.28, 0.16, 0.24), smoothstep(-3.0, 2.0, xz.x)) * skyFresnel * 0.42 * (1.0 - totalMochiShadow * 0.45);

    // 5. Soft Contact Ambient Occlusion Under Desk Props (Monitor, Keyboard, Single Mug, Magazine, Caddy, Book Stack)
    float ao = 1.0;
    ao *= propAO(xz, vec2(1.18, -1.52), vec2(0.58, 0.45), 0.52); // Monitor stand foot
    ao *= propAO(xz, vec2(0.76, -0.58), vec2(0.78, 0.32), 0.48); // Wireless keyboard
    ao *= propAO(xz, vec2(1.32, -0.18), vec2(0.22, 0.28), 0.42); // Wireless mouse
    ao *= propAO(xz, vec2(-1.14, -0.44), vec2(0.40, 0.40), 0.55); // Single coffee mug & saucer
    ao *= propAO(xz, vec2(-0.52, -1.24), vec2(0.62, 0.44), 0.45); // Open book
    ao *= propAO(xz, vec2(-0.55, -2.15), vec2(0.72, 0.44), 0.50); // Wooden desk caddy
    ao *= propAO(xz, vec2(1.85, -1.48),  vec2(0.55, 0.42), 0.46); // Hardcover book stack
    ao *= propAO(xz, vec2(-1.85, -1.45), vec2(0.45, 0.45), 0.50); // Left planter pot
    deskCol *= ao;

    // 6. Apply Mochi-Puff's Soft Cast & Contact Shadow + Key Light Color Tint
    float cDist = length(xz - uCreatureXZ) / max(0.08, uShadowScale);
    float contactShadow = 1.0 - totalMochiShadow;
    deskCol *= mix(vec3(1.0), uKeyLightColor * 1.08, clamp(uKeyLightIntensity * 0.25, 0.0, 0.45) * contactShadow);
    vec3 shadowedWalnut = deskCol * vec3(0.24, 0.20, 0.25);
    deskCol = mix(shadowedWalnut, deskCol, contactShadow);

    // 7. Subtle Front Desk Edge Highlight & Tilt-Shift Macro Vignette
    float frontEdge = exp(-pow(xz.y - 2.35, 2.0) * 18.0);
    deskCol += vec3(0.24, 0.14, 0.08) * frontEdge * 0.35;

    float edgeDist = length((xz - vec2(0.0, -0.5)) * vec2(0.11, 0.18));
    deskCol *= (1.0 - 0.38 * smoothstep(0.55, 1.25, edgeDist));

    gl_FragColor = vec4(deskCol, 1.0);
  }
`,Re=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ze=`
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    // Warm double-pane interior candle reflection ghosting in the window glass (matching right pane in photo)
    float ghostFlame1 = exp(-length((vUv - vec2(0.76, 0.36)) * vec2(14.0, 18.0)));
    float ghostFlame2 = exp(-length((vUv - vec2(0.79, 0.36)) * vec2(16.0, 20.0)));
    float warmSillGlow = exp(-pow(vUv.y - 0.18, 2.0) * 12.0) * (0.4 + 0.6 * smoothstep(0.2, 0.8, vUv.x));
    float diagSheen = smoothstep(0.38, 0.62, sin((vUv.x * 1.4 + vUv.y) * 6.28));

    vec3 glassCol =
      vec3(0.38, 0.55, 0.85) * (0.20 + 0.20 * diagSheen) +
      vec3(1.0, 0.72, 0.35) * warmSillGlow * 0.75 +
      vec3(1.0, 0.88, 0.55) * (ghostFlame1 + ghostFlame2 * 0.85) * 2.2;

    float alpha = 0.018 + diagSheen * 0.012 + warmSillGlow * 0.035 + (ghostFlame1 + ghostFlame2) * 0.35;
    gl_FragColor = vec4(glassCol, alpha);
  }
`,Be=`
  varying float vLocalY;
  varying vec3 vNormal;
  void main() {
    vLocalY = position.y; // [0..1]
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ve=`
  uniform float uTime;
  varying float vLocalY;
  varying vec3 vNormal;

  void main() {
    float flicker = 0.93 + 0.07 * sin(uTime * 6.5 + vLocalY * 4.0);
    vec3 baseCol = vec3(0.48, 0.22, 0.09);
    vec3 midCol  = vec3(0.95, 0.56, 0.20);
    vec3 topGlow = vec3(1.0, 0.93, 0.65);

    vec3 col = mix(baseCol, midCol, smoothstep(0.0, 0.65, vLocalY));
    col = mix(col, topGlow * flicker, smoothstep(0.50, 1.0, vLocalY));
    gl_FragColor = vec4(col, 0.96);
  }
`,He=`
  uniform float uTime;
  varying float vLocalY;
  varying vec3 vNormal;

  void main() {
    float angle = atan(vNormal.x, vNormal.z);
    float facet = sin(angle * 24.0) * cos(vLocalY * 28.0) * 0.5 + 0.5;
    float sparkle = pow(facet, 3.0) * (0.85 + 0.15 * sin(uTime * 7.2 + angle * 5.0));
    float coreFlame = exp(-pow((vLocalY - 0.38) * 2.6, 2.0));

    vec3 amberGlass = vec3(0.78, 0.34, 0.08);
    vec3 goldSparkle = vec3(1.0, 0.88, 0.48);
    vec3 hotCore = vec3(1.0, 0.96, 0.78);

    vec3 col = mix(amberGlass, goldSparkle, sparkle * 0.75 + coreFlame * 0.45);
    col = mix(col, hotCore, coreFlame * sparkle * 0.85);

    float rim = pow(1.0 - abs(vNormal.z), 1.8);
    col += vec3(1.0, 0.72, 0.32) * rim * 0.45;

    gl_FragColor = vec4(col, 0.92);
  }
`,Ue=`
  uniform float uTime;
  varying float vLocalY;
  varying vec3 vNormal;

  void main() {
    float angle = atan(vNormal.x, vNormal.z);
    float pleat = sin(angle * 36.0) * 0.5 + 0.5;
    float verticalSeam = smoothstep(0.02, 0.06, abs(sin(angle * 2.0)));
    float bulbCore = exp(-pow((vLocalY - 0.46) * 2.2, 2.0));

    vec3 warmCream = vec3(0.96, 0.78, 0.52);
    vec3 hotAmber  = vec3(1.0, 0.94, 0.76);
    vec3 col = mix(warmCream * (0.84 + 0.16 * pleat), hotAmber, bulbCore * 0.75);
    col *= (0.88 + 0.12 * verticalSeam);

    gl_FragColor = vec4(col, 0.96);
  }
`,We=`
  uniform float uTime;
  varying float vFlameY;
  void main() {
    vFlameY = clamp(position.y * 8.0 + 0.5, 0.0, 1.0);
    vec3 pos = position;
    float sway = sin(uTime * 7.8 + modelMatrix[3].x * 4.5 + modelMatrix[3].z * 3.2) * 0.018 * vFlameY;
    pos.x += sway;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,Ge=`
  uniform float uTime;
  varying float vFlameY;
  void main() {
    vec3 blueBase = vec3(0.45, 0.68, 1.0);
    vec3 hotWhite = vec3(1.0, 0.98, 0.88);
    vec3 goldTip  = vec3(1.0, 0.62, 0.16);

    vec3 col = mix(blueBase, hotWhite, smoothstep(0.0, 0.35, vFlameY));
    col = mix(col, goldTip, smoothstep(0.55, 1.0, vFlameY));
    gl_FragColor = vec4(col, 0.95);
  }
`,Ke=`
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    float y = vUv.y;
    float wave1 = sin(y * 9.0 - uTime * 2.1) * 0.14 * y;
    float wave2 = cos(y * 14.0 - uTime * 1.6 + 1.4) * 0.09 * y;

    float d1 = abs(vUv.x - 0.46 - wave1);
    float d2 = abs(vUv.x - 0.54 - wave2);

    float wisp1 = exp(-d1 * d1 * 55.0);
    float wisp2 = exp(-d2 * d2 * 65.0) * 0.75;
    float fade = smoothstep(0.0, 0.22, y) * (1.0 - smoothstep(0.55, 1.0, y));

    float alpha = (wisp1 + wisp2) * fade * 0.28;
    if (alpha < 0.01) discard;

    vec3 steamCol = mix(vec3(0.96, 0.84, 0.72), vec3(0.76, 0.82, 0.94), y);
    gl_FragColor = vec4(steamCol, alpha);
  }
`,qe=`
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Je=`
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vec3(0.0, -0.59, 1.60) - vWorldPos);

    // Artisanal speckled stoneware clay & hand-dipped caramel top rim glaze
    // Seamless 3D Cartesian coordinates for speckle noise to eliminate any branch-cut seam
    float speckle = step(0.84, hash21(floor(vec2(vLocalPos.x * 24.0 + vLocalPos.z * 16.0, vLocalPos.y * 85.0))));
    float wheelGroove = sin(vLocalPos.y * 72.0) * 0.5 + 0.5;

    vec3 darkStone  = vec3(0.18, 0.14, 0.13);
    vec3 warmUmber  = vec3(0.32, 0.24, 0.21);
    vec3 caramelLip = vec3(0.68, 0.42, 0.24);

    // Hand-dipped organic wavy glaze line: 2*pi-periodic even harmonics so value and slope are identical across seams
    float angle = atan(vLocalPos.z, vLocalPos.x);
    float glazeLine = 0.54 + 0.022 * sin(angle * 2.0) + 0.012 * cos(angle * 4.0);
    float saucerOuter = smoothstep(0.42, 0.49, length(vLocalPos.xz));
    float dipMask = max(smoothstep(glazeLine - 0.04, glazeLine + 0.04, vLocalPos.y), saucerOuter * 0.75);

    vec3 baseCol = mix(darkStone, warmUmber, 0.35 + 0.45 * wheelGroove + 0.20 * N.y);
    baseCol = mix(baseCol, caramelLip, dipMask * 0.82);
    baseCol -= vec3(0.06) * speckle;

    // Multi-directional warm candle lighting + dusk window rim + front specular sheen on every 3D Lathe rib
    vec3 L_leftCandle  = normalize(vec3(-1.35, -0.35, -0.85) - vWorldPos);
    vec3 L_rightCandle = normalize(vec3(1.15, -0.25, -0.42) - vWorldPos);
    vec3 L_frontWarm   = normalize(vec3(-0.35, 0.45, 1.45));

    float diffL = max(0.0, dot(N, L_leftCandle));
    float diffR = max(0.0, dot(N, L_rightCandle));
    float diffF = max(0.0, dot(N, L_frontWarm));

    vec3 H_front = normalize(L_frontWarm + V);
    vec3 H_left  = normalize(L_leftCandle + V);
    float specF = pow(max(0.0, dot(N, H_front)), 38.0);
    float specL = pow(max(0.0, dot(N, H_left)), 28.0);
    float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.6);

    vec3 col = baseCol * (0.42 + 0.55 * diffF + 0.65 * diffL + 0.45 * diffR);
    col += vec3(1.0, 0.74, 0.38) * (diffL * 0.28 + specL * 0.65);
    col += vec3(0.98, 0.84, 0.68) * specF * 0.58;
    col += vec3(0.55, 0.64, 0.88) * fresnel * 0.34;

    gl_FragColor = vec4(col, 1.0);
  }
`,Ye=`
  varying vec2 vUv;
  void main() {
    // Cream matboard border around the artwork
    float matBorder =
      smoothstep(0.08, 0.10, vUv.x) * (1.0 - smoothstep(0.90, 0.92, vUv.x)) *
      smoothstep(0.08, 0.10, vUv.y) * (1.0 - smoothstep(0.90, 0.92, vUv.y));

    vec3 matCol = vec3(0.94, 0.86, 0.74);
    vec2 artUV = clamp((vUv - 0.10) / 0.80, 0.0, 1.0);

    vec3 skyGrad = mix(vec3(0.88, 0.54, 0.46), vec3(0.22, 0.28, 0.44), artUV.y);
    float ridge1 = 0.46 + 0.12 * sin(artUV.x * 5.0 + 0.5);
    float ridge2 = 0.30 + 0.08 * cos(artUV.x * 7.2 - 0.8);

    vec3 artCol = skyGrad;
    artCol = mix(artCol, vec3(0.18, 0.20, 0.32), smoothstep(ridge1 + 0.02, ridge1 - 0.02, artUV.y));
    artCol = mix(artCol, vec3(0.10, 0.08, 0.14), smoothstep(ridge2 + 0.02, ridge2 - 0.02, artUV.y));

    // Warm sun / botanical motif in the center of the print
    float sunOrb = 1.0 - smoothstep(0.10, 0.13, length(artUV - vec2(0.52, 0.66)));
    artCol = mix(artCol, vec3(1.0, 0.86, 0.62), sunOrb * 0.85);

    vec3 finalCol = mix(matCol, artCol, matBorder);
    gl_FragColor = vec4(finalCol, 1.0);
  }
`,Xe=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    // Macro waffle / cable knit stitch pattern
    vec2 stitchUV = vUv * vec2(42.0, 36.0);
    float cableWave = sin(stitchUV.x * 3.14159 + sin(stitchUV.y * 3.14159) * 0.65) * 0.5 + 0.5;
    float purlBump  = cos(stitchUV.y * 6.28318) * 0.5 + 0.5;
    float softFold  = sin(vUv.x * 14.0 + vUv.y * 9.0) * 0.5 + 0.5;

    vec3 creamShadow = vec3(0.38, 0.31, 0.28);
    vec3 creamMid    = vec3(0.64, 0.55, 0.50);
    vec3 warmRim     = vec3(0.88, 0.72, 0.58);

    float knitRelief = cableWave * 0.55 + purlBump * 0.25 + softFold * 0.20;
    vec3 col = mix(creamShadow, creamMid, knitRelief);

    // Warm candlelight grazing across the right edge of the blanket facing the desk
    float deskGlow = smoothstep(0.25, 0.95, vUv.x) * (0.7 + 0.3 * softFold);
    col = mix(col, warmRim, deskGlow * 0.48);

    gl_FragColor = vec4(col, 1.0);
  }
`,Ze=`
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Qe=`
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    // Central midrib and diagonal lateral veins
    float midrib = exp(-abs(vUv.y - 0.5) * 32.0);
    float latVein = exp(-abs(sin((vUv.x * 10.0 - abs(vUv.y - 0.5) * 14.0) * 3.14159)) * 14.0) *
                    smoothstep(0.05, 0.45, abs(vUv.y - 0.5));

    vec3 deepForest = vec3(0.06, 0.12, 0.09);
    vec3 lushJade   = vec3(0.14, 0.24, 0.16);
    vec3 veinTint   = vec3(0.24, 0.36, 0.20);

    vec3 leafCol = mix(deepForest, lushJade, 0.5 + 0.5 * vNormal.y);
    leafCol = mix(leafCol, veinTint, (midrib * 0.65 + latVein * 0.35));

    // Warm subsurface scattering when backlit by nearby desk candles
    float warmBacklight = exp(-length(vWorldPos.xz - vec2(-2.6, -1.5)) * 0.55) +
                          exp(-length(vWorldPos.xz - vec2(2.8, 0.2)) * 0.55);
    float rim = pow(1.0 - abs(vNormal.z), 1.6);
    leafCol += vec3(0.65, 0.42, 0.14) * (rim * 0.42 + warmBacklight * 0.28);

    gl_FragColor = vec4(leafCol, 1.0);
  }
`,$e=`
  uniform float uTime;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }

  void main() {
    // Reflected twilight sky & mountain silhouette
    vec3 skyTop  = vec3(0.12, 0.18, 0.32);
    vec3 skyRose = vec3(0.64, 0.40, 0.50);
    vec3 mtnSil  = vec3(0.05, 0.08, 0.15);

    float mtnLine = 0.34 + 0.08 * sin(vUv.x * 4.5 + 0.6);
    vec3 col = mix(skyRose, skyTop, smoothstep(0.32, 0.95, vUv.y));
    col = mix(col, mtnSil, smoothstep(mtnLine + 0.02, mtnLine - 0.02, vUv.y));

    // Tiny reflected valley city lights on the mountain silhouette inside the monitor (slowly pulsing)
    if (vUv.y < mtnLine) {
      vec2 g = floor(vUv * vec2(36.0, 22.0));
      float h = hash21(g);
      if (h > 0.78) {
        float mPulse = 0.30 + 0.70 * (0.5 + 0.5 * sin(uTime * 0.62 + h * 40.0));
        col += vec3(1.0, 0.74, 0.36) * (0.4 + 0.4 * fract(h * 13.0)) * mPulse;
      }
    }

    // Intricate dark tree branch & leaf cluster silhouette reflected across left/center of screen (exact photo match!)
    vec2 leafUV = vUv * vec2(1.4, 1.1);
    float branchReach = (1.0 - vUv.x) * 0.75 + vUv.y * 0.45;
    float leafCluster =
      sin(leafUV.x * 26.0 + sin(leafUV.y * 18.0) * 1.5) *
      cos(leafUV.y * 24.0 + cos(leafUV.x * 14.0) * 1.5);
    float foliageMask = smoothstep(0.42, 0.72, branchReach + leafCluster * 0.24);
    col = mix(col, vec3(0.02, 0.03, 0.06), foliageMask * 0.88);

    // Warm golden candlelight reflection along the right & bottom edge of the glossy display
    float candleGlint = exp(-pow(vUv.x - 0.82, 2.0) * 10.0) * exp(-pow(vUv.y - 0.25, 2.0) * 8.0);
    col += vec3(1.0, 0.68, 0.30) * candleGlint * 0.55;

    // Crisp diagonal glass specular highlight
    float sheen = smoothstep(0.46, 0.54, vUv.x * 0.65 + vUv.y * 0.55);
    col += vec3(0.10, 0.14, 0.22) * sheen * 0.38;

    // Dark bezel border around the screen
    float bezel =
      smoothstep(0.0, 0.028, vUv.x) * (1.0 - smoothstep(0.972, 1.0, vUv.x)) *
      smoothstep(0.0, 0.042, vUv.y) * (1.0 - smoothstep(0.958, 1.0, vUv.y));
    col = mix(vec3(0.03, 0.04, 0.06), col, bezel);

    gl_FragColor = vec4(col, 1.0);
  }
`,et=`
  varying vec2 vUv;
  void main() {
    // Brushed warm-lit aluminum keyboard deck
    vec3 aluDeck = mix(vec3(0.55, 0.46, 0.42), vec3(0.78, 0.66, 0.58), vUv.x * 0.6 + vUv.y * 0.4);

    // 15 columns x 6 rows of dark chiclet keycaps
    vec2 padUV = (vUv - vec2(0.04, 0.08)) / vec2(0.92, 0.84);
    if (padUV.x > 0.0 && padUV.x < 1.0 && padUV.y > 0.0 && padUV.y < 1.0) {
      vec2 grid = padUV * vec2(15.0, 6.0);
      vec2 cellId = floor(grid);
      vec2 f = fract(grid);

      // Spacebar on bottom row (row 0, columns 4..9)
      if (cellId.y < 0.5 && cellId.x >= 4.0 && cellId.x <= 9.0) {
        f.x = (padUV.x * 15.0 - 4.0) / 6.0;
      }

      float keyMask =
        smoothstep(0.08, 0.15, f.x) * (1.0 - smoothstep(0.85, 0.92, f.x)) *
        smoothstep(0.10, 0.18, f.y) * (1.0 - smoothstep(0.82, 0.90, f.y));

      // Warm candlelight rim reflection on top/right edge of each keycap
      float keyRim = smoothstep(0.65, 0.88, f.x) + smoothstep(0.68, 0.88, f.y);
      vec3 keyCol = vec3(0.09, 0.10, 0.14) + vec3(0.32, 0.22, 0.16) * keyRim * 0.45;

      aluDeck = mix(aluDeck, keyCol, keyMask);
    }

    gl_FragColor = vec4(aluDeck, 1.0);
  }
`,tt=`
  varying vec2 vUv;
  void main() {
    // Center spine crease at vUv.x = 0.5
    float spineDist = abs(vUv.x - 0.5);
    float spineShadow = 0.62 + 0.38 * smoothstep(0.0, 0.08, spineDist);
    float pageArch = 0.92 + 0.08 * sin(spineDist * 6.28);

    vec3 paperWarm = vec3(0.92, 0.84, 0.76) * spineShadow * pageArch;

    // Printed editorial layout (photo blocks & text lines on left and right pages)
    vec2 pageUV = vec2(fract(vUv.x * 2.0), vUv.y);
    float margin = smoothstep(0.10, 0.12, pageUV.x) * (1.0 - smoothstep(0.88, 0.90, pageUV.x)) *
                   smoothstep(0.10, 0.12, pageUV.y) * (1.0 - smoothstep(0.88, 0.90, pageUV.y));

    // Editorial illustration block on upper half of left page
    if (vUv.x < 0.5 && pageUV.y > 0.45 && pageUV.y < 0.84 && pageUV.x > 0.14 && pageUV.x < 0.86) {
      vec3 artCol = mix(vec3(0.24, 0.28, 0.38), vec3(0.72, 0.48, 0.42), pageUV.y);
      paperWarm = mix(paperWarm, artCol, 0.75);
    } else if (margin > 0.5) {
      // Faux typography lines
      float lineMask = step(0.45, sin(pageUV.y * 95.0)) * step(0.15, fract(pageUV.x * 2.0));
      paperWarm = mix(paperWarm, vec3(0.28, 0.24, 0.22), lineMask * 0.28);
    }

    gl_FragColor = vec4(paperWarm, 1.0);
  }
`,nt=`
  varying vec2 vLocalXY;
  void main() {
    vLocalXY = position.xz;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,rt=`
  uniform float uTime;
  uniform float uShadowScale;
  uniform vec3 uKeyLightDir;
  uniform float uKeyLightIntensity;
  varying vec2 vLocalXY;

  void main() {
    float r = length(vLocalXY);
    if (r > 1.34) discard;

    float sScale = clamp(uShadowScale, 0.45, 0.88);
    float scaledR = r / sScale;
    float circularMask = 1.0 - smoothstep(0.62, 1.14, r);

    // Round contact shadow right under Mochi + soft elliptical cast shadow from AR Key Light
    float contactShadow = 0.34 * exp(-scaledR * scaledR * 4.80) * circularMask;
    vec2 castShift = -uKeyLightDir.xz * 0.18;
    vec2 castCoord = (vLocalXY - castShift) / (sScale * 1.05);
    float castCircularMask = 1.0 - smoothstep(0.62, 1.15, length(vLocalXY - castShift * 0.5));
    float castShadow = clamp(uKeyLightIntensity * 0.22, 0.06, 0.32) * exp(-dot(castCoord, castCoord) * 4.20) * castCircularMask;
    float shadowAlpha = max(contactShadow, castShadow);

    float angle = atan(vLocalXY.y, vLocalXY.x);
    float ringInner = smoothstep(0.91, 0.93, r) * (1.0 - smoothstep(0.94, 0.96, r));
    float dash = smoothstep(-0.15, 0.15, sin(angle * 24.0 - uTime * 1.6));
    float ringOuter = smoothstep(1.16, 1.175, r) * (1.0 - smoothstep(1.185, 1.20, r)) * dash;

    float cardinal = smoothstep(0.985, 0.998, abs(cos(angle * 2.0))) *
                     smoothstep(0.84, 0.86, r) * (1.0 - smoothstep(1.02, 1.04, r));

    vec2 dotGrid = fract(vLocalXY * 7.0) - 0.5;
    float lidarDots = (1.0 - smoothstep(0.06, 0.11, length(dotGrid))) *
                      smoothstep(0.35, 0.85, r) * (1.0 - smoothstep(0.85, 0.92, r)) * 0.22;

    vec3 ringColor = mix(
      vec3(0.38, 0.92, 0.99),
      vec3(1.0, 0.60, 0.82),
      0.4 + 0.4 * sin(uTime * 1.8 + angle * 2.0)
    );
    float ringAlpha = ringInner * 0.46 + ringOuter * 0.34 + cardinal * 0.55 + lidarDots;

    vec3 finalRGB = ringColor * (ringAlpha / max(0.001, shadowAlpha + ringAlpha));
    float finalAlpha = clamp(shadowAlpha + ringAlpha, 0.0, 0.86);
    if (finalAlpha < 0.005) discard;

    gl_FragColor = vec4(finalRGB, finalAlpha);
  }
`,it=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,at=`
  uniform float uTime;
  uniform float uPulse;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float angle = atan(p.y, p.x);

    // Rotating dashed target circle
    float dash = smoothstep(-0.2, 0.2, sin(angle * 12.0 - uTime * 2.5));
    float ring1 = smoothstep(0.76, 0.79, r) * (1.0 - smoothstep(0.83, 0.86, r)) * dash;
    float ring2 = smoothstep(0.92, 0.94, r) * (1.0 - smoothstep(0.97, 0.99, r));

    // Circular cardinal arc ticks (zero square corners)
    float arcTicks = smoothstep(0.88, 0.96, abs(cos(angle * 2.0))) *
                     smoothstep(0.86, 0.88, r) * (1.0 - smoothstep(0.98, 1.0, r));

    // Central pulsing target dot
    float dot = (1.0 - smoothstep(0.04, 0.08, r)) * (0.7 + 0.3 * sin(uTime * 5.0));

    // Expanding placement pulse ripple
    float ripple = (1.0 - smoothstep(uPulse * 0.9, uPulse, r)) * smoothstep(max(0.0, uPulse - 0.15), uPulse, r) * (1.0 - uPulse);

    float alpha = ring1 * 0.75 + ring2 * 0.9 + arcTicks * 0.75 + dot + ripple * 1.2;
    if (alpha < 0.02) discard;

    vec3 col = mix(vec3(0.2, 0.85, 1.0), vec3(1.0, 0.45, 0.75), 0.5 + 0.5 * sin(uTime * 2.0 + angle));
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
  }
`,ot=`
  attribute float aConfidence;
  varying float vConf;
  void main() {
    vConf = aConfidence;
    vec4 mvp = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = (7.0 + 5.0 * aConfidence) * (3.0 / max(0.2, -mvp.z));
    gl_Position = projectionMatrix * mvp;
  }
`,st=`
  uniform float uTime;
  varying float vConf;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float glow = 1.0 - smoothstep(0.2, 1.0, r);
    float ring = smoothstep(0.65, 0.8, r) * (1.0 - smoothstep(0.85, 1.0, r));
    vec3 col = mix(vec3(0.22, 0.9, 0.95), vec3(1.0, 0.65, 0.85), vConf);
    gl_FragColor = vec4(col, (glow * 0.6 + ring * 0.8) * vConf * 0.85);
  }
`;function ct({scene:t,renderer:r,container:i,keyLight:a,rimLight:s,hemiLight:d,furSystem:g,camera:y}){let C=`studio`,T=document.createElement(`div`);T.id=`tiltshift-overlay`,T.style.display=`none`,document.body.appendChild(T);let D=new H;D.name=`EnvStudio`,t.add(D);let j=document.createElement(`canvas`);j.width=256,j.height=256;let F=j.getContext(`2d`),I=F.createRadialGradient(128,128,10,128,128,120);I.addColorStop(0,`rgba(0, 0, 0, 0.78)`),I.addColorStop(.45,`rgba(2, 2, 6, 0.38)`),I.addColorStop(1,`rgba(0, 0, 0, 0.0)`),F.fillStyle=I,F.fillRect(0,0,256,256);let te=new ee(j),ne=new p(new u(2.7,2.7),new P({map:te,transparent:!0,depthWrite:!1}));ne.rotation.x=-Math.PI/2,ne.position.y=-.94,D.add(ne);let re=document.createElement(`canvas`);re.width=64,re.height=64;let V=re.getContext(`2d`),ae=V.createRadialGradient(32,32,0,32,32,32);ae.addColorStop(0,`rgba(255, 255, 255, 1.0)`),ae.addColorStop(.35,`rgba(255, 255, 255, 0.85)`),ae.addColorStop(.7,`rgba(255, 255, 255, 0.25)`),ae.addColorStop(1,`rgba(255, 255, 255, 0.0)`),V.fillStyle=ae,V.fillRect(0,0,64,64);let se=new ee(re),ce=new w,le=new Float32Array(270);for(let e=0;e<90;e++)le[e*3]=(Math.random()-.5)*5.8,le[e*3+1]=(Math.random()-.3)*3.6,le[e*3+2]=(Math.random()-.5)*4.2-.8;ce.setAttribute(`position`,new M(le,3));let ue=new oe(ce,new n({color:`#fbcfe8`,map:se,size:.036,transparent:!0,opacity:.42,alphaTest:.01,depthWrite:!1}));D.add(ue);let de=new H;de.name=`EnvMeadow`,de.visible=!1,t.add(de);let U={uTime:{value:0},uWindStrength:{value:.7},uSunDir:{value:new O(.55,.52,.65).normalize()}},fe=new p(new R(48,64,48),new l({vertexShader:Ae,fragmentShader:je,uniforms:U,side:1,depthWrite:!1}));fe.renderOrder=-2,de.add(fe);let pe=new p(new u(2,2),new l({vertexShader:Me,fragmentShader:Ne,uniforms:U,depthTest:!1,depthWrite:!1,transparent:!0,blending:2}));pe.frustumCulled=!1,pe.renderOrder=25,de.add(pe);let me=928371,W=()=>(me=me*1664525+1013904223>>>0,me/4294967296),he=new w,ge=new Float32Array(330);for(let e=0;e<110;e++)ge[e*3]=(W()-.5)*8.5,ge[e*3+1]=(W()-.5)*5.2,ge[e*3+2]=(W()-.5)*7.5;he.setAttribute(`position`,new M(ge,3));let _e=new oe(he,new n({color:`#ffffff`,map:se,size:.048,transparent:!0,opacity:.62,alphaTest:.01,depthWrite:!1}));de.add(_e);let G=new H;G.name=`EnvHighrise`,G.visible=!1,t.add(G);let K={uTime:{value:0},uCreatureXZ:{value:new e(0,0)},uShadowScale:{value:1},uCreatureLift:{value:0},uCreatureSquash:{value:new e(1,1)},uCreatureRot:{value:new e(0,0)},uKeyLightDir:g.sharedUniforms.uKeyLightDir,uKeyLightIntensity:g.sharedUniforms.uKeyLightIntensity,uKeyLightColor:g.sharedUniforms.uKeyLightColor,uFurLength:g.sharedUniforms.uFurLength},ve=new p(new R(52,64,48),new l({vertexShader:Pe,fragmentShader:Fe,uniforms:K,side:1,depthWrite:!1}));ve.renderOrder=-2,G.add(ve);let ye=new u(18,6.2);ye.rotateX(-Math.PI/2);let be=new p(ye,new l({vertexShader:Ie,fragmentShader:Le,uniforms:K}));be.position.set(0,-.942,-.55),G.add(be);let xe=new N({color:`#3a2012`,roughness:.48,metalness:.05}),Se=new p(new z(18,.36,6.2),xe);Se.position.set(0,-1.125,-.55),G.add(Se);let Ce=new N({color:`#29160d`,roughness:.55}),we=new N({color:`#0f1015`,roughness:.3,metalness:.6}),Te=new p(new z(3.8,5.5,5.6),Ce);Te.position.set(-4.8,-4,-.6),G.add(Te);let Ee=new p(new z(3.8,5.5,5.6),Ce);Ee.position.set(4.6,-4,-.6),G.add(Ee);for(let e=0;e<3;e++){let t=-1.68-e*.78,n=new p(new z(3.5,.68,.08),xe);n.position.set(4.6,t,2.22),G.add(n);let r=new p(new R(.08,10,10),we);r.position.set(4.6,t,2.3),G.add(r)}let Oe=new N({color:`#141722`,roughness:.34,metalness:.74}),ct=new N({color:`#432616`,roughness:.42,metalness:.08}),lt=new p(new z(20,.24,1.15),ct);lt.position.set(0,-.68,-3.45),G.add(lt);let ut=new p(new L(.12,.12,20,20),ct);ut.rotation.z=Math.PI/2,ut.position.set(0,-.68,-2.875),G.add(ut);let dt=new p(new z(20,1.1,.9),Ce);dt.position.set(0,-1.31,-3.58),G.add(dt);for(let e of[-5.2,-.35,3.85]){let t=new p(new z(.24,16,.28),Oe);t.position.set(e,7.2,-3.92),G.add(t);let n=new p(new z(.32,16,.12),Oe);n.position.set(e,7.2,-3.84),G.add(n)}let ft=new N({color:`#f5b942`,roughness:.2,metalness:.88,emissive:`#5c3a08`,emissiveIntensity:.35}),pt=new H;pt.position.set(-.35,.22,-3.76);let mt=new p(new z(.08,.26,.03),ft);pt.add(mt);let ht=new p(new L(.032,.032,.06,14),ft);ht.rotation.x=Math.PI/2,ht.position.z=.03,pt.add(ht);let gt=new B([new O(0,0,.05),new O(.04,-.08,.07),new O(.05,-.22,.05)]),_t=new p(new S(gt,14,.016,10,!1),ft);pt.add(_t),G.add(pt);let vt=new p(new b(.095,.016,12,28),ft);vt.rotation.x=Math.PI/2,vt.position.set(.82,-.938,-1.78),G.add(vt);let q=new p(new u(19,15),new l({vertexShader:Re,fragmentShader:ze,uniforms:K,transparent:!0,depthWrite:!1}));q.position.set(0,7,-3.96),G.add(q);let J=new N({color:`#d8dee9`,roughness:.25,metalness:.84});new N({color:`#0f141f`,roughness:.2,metalness:.45});let yt=new N({color:`#cbd5e1`,roughness:.22,metalness:.82,emissive:`#29211c`,emissiveIntensity:.3}),Y=new N({color:`#141926`,roughness:.22,metalness:.55,emissive:`#17131a`,emissiveIntensity:.22}),X=new H;X.position.set(.96,-.94,-1.56),X.rotation.y=-.36,X.scale.setScalar(.6);let Z=new p(new z(1.22,.036,.96),yt);Z.position.y=.018,X.add(Z);let bt=new p(new z(1.12,.022,.86),J);bt.position.y=.042,X.add(bt);let xt=new p(new z(.14,.96,.075),yt);xt.position.set(-.17,.48,-.22),xt.rotation.x=.14,X.add(xt);let Q=new p(new z(.14,.96,.075),yt);Q.position.set(.17,.48,-.22),Q.rotation.x=.14,X.add(Q);let St=new p(new z(.48,.22,.08),yt);St.position.set(0,.88,-.16),St.rotation.x=.14,X.add(St);let Ct=new p(new b(.115,.024,14,32),yt);Ct.position.set(0,.34,-.24),Ct.rotation.x=.14,X.add(Ct);let wt=new B([new O(0,1.15,-.14),new O(.04,.65,-.2),new O(.02,.34,-.24),new O(-.08,.08,-.45),new O(-.22,-.05,-.78)]),Tt=new p(new S(wt,24,.022,10,!1),Y);X.add(Tt);let Et=new H;Et.position.set(0,1.54,-.06),Et.rotation.x=-.09;let Dt=new p(new L(.085,.085,.44,20),yt);Dt.rotation.z=Math.PI/2,Dt.position.set(0,-.35,-.08),Et.add(Dt);let Ot=new p(new z(3.72,2.32,.065),yt);Ot.position.z=-.02,Et.add(Ot);let kt=new p(new z(3.65,2.26,.08),Y);Et.add(kt);let At=new p(new z(3.66,.065,.105),Y);At.position.set(0,1.1,.012),Et.add(At);let jt=new p(new z(.065,2.02,.105),Y);jt.position.set(-1.795,.12,.012),Et.add(jt);let Mt=new p(new z(.065,2.02,.105),Y);Mt.position.set(1.795,.12,.012),Et.add(Mt);let Nt=new p(new z(3.66,.28,.106),yt);Nt.position.set(0,-.99,.012),Et.add(Nt);let Pt=new p(new L(.052,.052,.012,20),Y);Pt.rotation.x=Math.PI/2,Pt.position.set(0,-.99,.066),Et.add(Pt);let Ft=new p(new R(.016,10,10),new P({color:`#fbbf24`}));Ft.position.set(1.52,-.99,.066),Et.add(Ft);let It=new p(new u(3.52,1.92),new l({vertexShader:Re,fragmentShader:$e,uniforms:K}));It.position.set(0,.12,.048),Et.add(It);let Lt=new H;Lt.position.set(0,1.15,.04);let Rt=new p(new z(.24,.11,.18),Y);Rt.position.set(0,-.02,-.02),Lt.add(Rt);let zt=new p(new L(.065,.065,.28,18),yt);zt.rotation.z=Math.PI/2,zt.position.set(0,-.08,-.14),Lt.add(zt);let Bt=new p(new L(.036,.036,2.05,20),Y);Bt.rotation.z=Math.PI/2,Bt.position.set(0,.04,.1),Lt.add(Bt);for(let e of[-1.03,1.03]){let t=new p(new L(.038,.038,.04,18),yt);t.rotation.z=Math.PI/2,t.position.set(e,.04,.1),Lt.add(t)}let Vt=new p(new z(1.96,.018,.028),new P({color:`#fde68a`}));Vt.position.set(0,.012,.105),Lt.add(Vt),Et.add(Lt),X.add(Et),G.add(X);let Ht=new N({color:`#23252e`,roughness:.88,metalness:.04}),Ut=new H;Ut.position.set(.46,-.938,-.44),Ut.rotation.y=-.34;let Wt=new p(new z(1.58,.012,.78),Ht);Wt.receiveShadow=!0,Ut.add(Wt);let Gt=new N({color:`#9a6b3b`,roughness:.55,metalness:.35}),Kt=new p(new z(1.56,.014,.012),Gt);Kt.position.set(0,.001,.38),Kt.receiveShadow=!0,Ut.add(Kt);let qt=new p(new z(1.56,.014,.012),Gt);qt.position.set(0,.001,-.38),qt.receiveShadow=!0,Ut.add(qt),G.add(Ut);let Jt=new H;Jt.position.set(.56,-.916,-.5),Jt.rotation.y=-.34,Jt.rotation.x=.075,Jt.scale.setScalar(.62);let Yt=new N({color:`#b8c2d1`,roughness:.24,metalness:.78,emissive:`#2e231c`,emissiveIntensity:.28}),Xt=new p(new z(1.94,.058,.76),Yt);Jt.add(Xt);let Zt=new p(new L(.034,.034,1.88,16),Yt);Zt.rotation.z=Math.PI/2,Zt.position.set(0,-.018,-.32),Jt.add(Zt);let Qt=new p(new u(1.88,.7),new l({vertexShader:Re,fragmentShader:et}));Qt.rotation.x=-Math.PI/2,Qt.position.y=.03,Jt.add(Qt);let $t=new z(.098,.042,.088,4,2,4);$t.translate(0,.021,0);let en=$t.attributes.position;for(let e=0;e<en.count;e++){let t=en.getX(e),n=en.getY(e),r=en.getZ(e);if(n>.02){t*=.76,r*=.76;let e=Math.max(0,1-t*t/.001444);n-=.0085*e}en.setXYZ(e,t,n,r)}$t.computeVertexNormals();let tn=new N({color:`#1e2230`,roughness:.3,metalness:.25,emissive:`#3a2418`,emissiveIntensity:.26}),nn=new N({color:`#d97706`,roughness:.28,metalness:.22,emissive:`#78350f`,emissiveIntensity:.35}),rn=[];for(let e=0;e<6;e++){let t=-.275+e*.11;if(e===5)for(let e of[{x:-.82,w:1.15},{x:-.67,w:1.15},{x:-.51,w:1.25},{x:-.05,w:5.2},{x:.42,w:1.25},{x:.58,w:1.1},{x:.72,w:.95},{x:.84,w:.95}])rn.push({x:e.x,z:t,w:e.w});else{let n=e%2*.022;for(let e=0;e<14;e++){let r=-.83+e*.125+n;r<.86&&rn.push({x:r,z:t,w:e===13?1.35:1})}}}let an=new ie($t,tn,rn.length),on=new f;for(let e=0;e<rn.length;e++){let t=rn[e];on.position.set(t.x,.029,t.z),on.scale.set(t.w,1,1),on.updateMatrix(),an.setMatrixAt(e,on.matrix)}an.instanceMatrix.needsUpdate=!0,Jt.add(an);let sn=new p($t,nn);sn.position.set(-.83,.031,-.275),Jt.add(sn),G.add(Jt);let cn=new H;cn.position.set(.64,-.928,-.14),cn.rotation.y=-.42;let ln=new R(.14,28,20),un=ln.attributes.position;for(let e=0;e<un.count;e++){let t=un.getX(e),n=un.getY(e),r=un.getZ(e);n*=n<0?.18:.42*(1-r/.14*.25),t*=.72-.08*Math.sin(r/.14*3.14159),r*=1.18,un.setXYZ(e,t,n,r)}ln.computeVertexNormals();let dn=new p(ln,Yt);cn.add(dn);let fn=new N({color:`#f5b942`,roughness:.16,metalness:.88,emissive:`#6b420a`,emissiveIntensity:.38}),pn=new p(new z(.008,.042,.12),tn);pn.position.set(0,.036,-.065),cn.add(pn);let mn=new p(new L(.022,.022,.016,18),fn);mn.rotation.z=Math.PI/2,mn.position.set(0,.048,-.068),cn.add(mn),G.add(cn),new N({color:`#26201d`,roughness:.22,metalness:.18});let hn=new l({vertexShader:qe,fragmentShader:Je}),gn=new N({color:`#8c5332`,roughness:.16,metalness:.28,emissive:`#3b1d0c`,emissiveIntensity:.35}),_n=new N({color:`#29150a`,roughness:.06,metalness:.28}),vn=new N({color:`#9c5a25`,roughness:.32,metalness:.08}),yn=new l({vertexShader:Re,fragmentShader:Ke,uniforms:K,transparent:!0,depthWrite:!1,side:2});function bn(t,n,r=1,i=0){let a=new H;a.position.set(t,-.94,n),a.rotation.y=i,a.scale.setScalar(r);let o=new p(new L(.54,.55,.022,36),ct);o.position.y=.011,a.add(o);function s(e,t,n){let r=e.attributes.normal;for(let e=0;e<n;e++){let i=e,a=t*n+e,o=.5*(r.getX(i)+r.getX(a)),s=.5*(r.getY(i)+r.getY(a)),c=.5*(r.getZ(i)+r.getZ(a)),l=Math.hypot(o,s,c)||1;r.setXYZ(i,o/l,s/l,c/l),r.setXYZ(a,o/l,s/l,c/l)}r.needsUpdate=!0}let c=[new e(0,.024),new e(.24,.024),new e(.27,.018),new e(.3,.032),new e(.4,.056),new e(.49,.092),new e(.515,.105),new e(.502,.116),new e(.475,.102),new e(.38,.066),new e(.26,.038),new e(0,.036)],l=new _(c,48);l.computeVertexNormals(),s(l,48,c.length);let d=new p(l,hn);a.add(d);let f=new p(new b(.504,.011,12,48),gn);f.rotation.x=Math.PI/2,f.position.y=.109,a.add(f);let m=[];m.push(new e(0,.038)),m.push(new e(.235,.038)),m.push(new e(.252,.058));for(let t=0;t<=16;t++){let n=t/16,r=.065+n*.615,i=Math.sin(n*Math.PI*.88)*.048+n*.022,a=Math.sin(n*Math.PI*14)*.0055,o=(Math.max(0,n-.78)/.22)**2*.018,s=.268+i+a+o;m.push(new e(s,r))}m.push(new e(.326,.696)),m.push(new e(.308,.702)),m.push(new e(.292,.688)),m.push(new e(.282,.59));let h=new _(m,48);h.computeVertexNormals(),s(h,48,m.length);let g=new p(h,hn);g.rotation.y=Math.PI,a.add(g);let v=new p(new b(.315,.013,14,48),gn);v.rotation.x=Math.PI/2,v.position.y=.695,a.add(v);let y=new p(new E(.286,32),_n);y.rotation.x=-Math.PI/2,y.position.y=.635,a.add(y);let x=new p(new b(.276,.014,10,32),vn);x.rotation.x=Math.PI/2,x.position.y=.638,a.add(x);let C=new B([new O(-.29,.56,0),new O(-.42,.59,0),new O(-.49,.48,0),new O(-.47,.31,0),new O(-.38,.18,0),new O(-.27,.15,0)]),w=new S(C,28,.036,14,!1),T=new p(w,hn);a.add(T);let D=new H;D.position.set(.26,.072,.18),D.rotation.y=-.48;let k=new R(.075,16,12,0,Math.PI*2,Math.PI*.55,Math.PI*.45);k.scale(.78,.42,1.28);let A=new p(k,fn);A.position.set(0,.012,-.14),D.add(A);let j=new B([new O(0,-.005,-.06),new O(0,.018,.08),new O(0,.044,.22),new O(0,.052,.34)]),M=new p(new S(j,18,.012,10,!1),fn);D.add(M),a.add(D);let N=new u(.54,.95),P=new p(N,yn);P.position.y=1.15,a.add(P);let F=new p(N,yn);F.position.y=1.15,F.rotation.y=Math.PI/2,a.add(F),G.add(a)}bn(-1.14,-.44,.7,.35);let xn=new N({color:`#d6c7bc`,roughness:.85}),Sn=new p(new z(.54,.03,.34),xn);Sn.position.set(1.42,-.925,.32),Sn.rotation.y=-.45,G.add(Sn);let Cn=new H;Cn.position.set(-.52,-.928,-1.24),Cn.rotation.y=.24,Cn.scale.setScalar(.6);let wn=new N({color:`#2b1d16`,roughness:.58,emissive:`#1a0f0a`,emissiveIntensity:.25}),Tn=new p(new z(.84,.026,1.2),wn);Tn.position.set(-.43,.013,0),Cn.add(Tn);let En=new p(new z(.84,.026,1.2),wn);En.position.set(.43,.013,0),Cn.add(En);let Dn=new N({color:`#dfd1c0`,roughness:.65,emissive:`#3a2b1d`,emissiveIntensity:.24}),On=new p(new z(.78,.045,1.12),Dn);On.position.set(-.4,.038,0),On.rotation.z=-.04,Cn.add(On);let kn=new p(new z(.78,.045,1.12),Dn);kn.position.set(.4,.038,0),kn.rotation.z=.04,Cn.add(kn);let An=new u(1.6,1.12,36,12);An.rotateX(-Math.PI/2);let jn=An.attributes.position;for(let e=0;e<jn.count;e++){let t=jn.getX(e),n=jn.getZ(e),r=Math.abs(t)/.8,i=Math.sin(r**.78*Math.PI*.92)*.068,a=r**3*(Math.abs(n)/.56)**2*.018;jn.setY(e,.032+i+a)}An.computeVertexNormals();let Mn=new p(An,new l({vertexShader:Re,fragmentShader:tt}));Cn.add(Mn);let Nn=new B([new O(0,.036,-.15),new O(.01,.04,.35),new O(.06,.025,.58),new O(.14,.008,.74)]),Pn=new N({color:`#991b1b`,roughness:.42,emissive:`#450a0a`,emissiveIntensity:.3}),Fn=new p(new S(Nn,20,.014,8,!1),Pn);Fn.scale.set(1.6,.35,1),Cn.add(Fn),G.add(Cn),new N({color:`#f59e0b`,roughness:.2,metalness:.85,emissive:`#5c3406`,emissiveIntensity:.35});let In=new H;In.position.set(-.48,-.922,-.8),In.rotation.y=.08;let Ln=new p(new L(.016,.021,.3,16),ct);Ln.rotation.z=Math.PI/2,Ln.position.x=-.06,In.add(Ln);let Rn=new p(new b(.0215,.004,10,20),fn);Rn.rotation.y=Math.PI/2,Rn.position.x=.09,In.add(Rn);let zn=new p(new L(.014,.019,.075,16),Y);zn.rotation.z=Math.PI/2,zn.position.x=.13,In.add(zn);let Bn=new k(.013,.058,12);Bn.scale(1,1,.38);let Vn=new p(Bn,fn);Vn.rotation.z=-Math.PI/2,Vn.position.x=.195,In.add(Vn);let Hn=new p(new z(.11,.005,.008),fn);Hn.position.set(-.12,.021,0),In.add(Hn),G.add(In);let Un=new H;Un.position.set(.46,-.94,-1.36),Un.rotation.y=-.28,Un.scale.setScalar(.58);let Wn=[`#4a2518`,`#1e3a4c`,`#5c341e`],Gn=0;for(let e=0;e<3;e++){let t=1.24-e*.09,n=.9-e*.06,r=.145,i=new N({color:Wn[e],roughness:.48,emissive:Wn[e],emissiveIntensity:.22}),a=new H;a.position.set((e%2==0?1:-1)*.035,Gn+r*.5,0),a.rotation.y=(e-1)*.08;let o=new p(new z(t,.022,n),i);o.position.y=-.0615,a.add(o);let s=new p(new z(t,.022,n),i);s.position.y=r*.5-.011,a.add(s);let c=new p(new z(t-.045,.10099999999999999,n-.038),Dn);c.position.set(.012,0,.008),a.add(c);let l=new p(new L(r*.5,r*.5,n,16),i);l.rotation.x=Math.PI/2,l.scale.set(.55,1,1),l.position.set(-t*.5+.01,0,0),a.add(l);for(let e of[-.3,-.1,.1,.3]){let i=new p(new L(r*.53,r*.53,.018,14),fn);i.rotation.x=Math.PI/2,i.scale.set(.58,1,1),i.position.set(-t*.5+.01,0,e*n),a.add(i)}Un.add(a),Gn+=r}let Kn=new p(new A(.115,0),fn);Kn.position.set(-.04,Gn+.095,.04),Kn.rotation.set(.35,.48,.18),Un.add(Kn),G.add(Un);let qn=new N({color:`#7c4828`,roughness:.44,metalness:.08,emissive:`#2e1608`,emissiveIntensity:.32}),Jn=new H;Jn.position.set(-.52,-.94,-1.92),Jn.rotation.y=.22;let Yn=new p(new z(.96,.03,.54),qn);Yn.position.y=.015,Jn.add(Yn);let Xn=new p(new z(.96,.28,.04),qn);Xn.position.set(0,.14,.25),Jn.add(Xn);let Zn=new p(new z(.96,.38,.04),qn);Zn.position.set(0,.19,-.25),Jn.add(Zn);for(let e of[-.46,.46]){let t=new p(new z(.04,.34,.54),qn);t.position.set(e,.17,0),Jn.add(t);let n=new p(new z(.052,.065,.052),fn);n.position.set(e,.25,.245),Jn.add(n)}let Qn=new p(new z(.03,.3,.48),qn);Qn.position.set(-.08,.15,0),Jn.add(Qn);let $n=new p(new z(.09,.56,.012),fn);$n.position.set(-.28,.28,-.05),$n.rotation.set(.12,.08,.16),Jn.add($n);for(let e of[{x:.12,z:.04,rz:-.14,rx:.1,col:`#d97706`},{x:.24,z:-.06,rz:-.22,rx:-.08,col:`#059669`}]){let t=new H;t.position.set(e.x,.26,e.z),t.rotation.set(e.rx,0,e.rz);let n=new p(new L(.018,.018,.44,6),new N({color:e.col,roughness:.4}));t.add(n);let r=new p(new k(.018,.055,12),new N({color:`#fde68a`,roughness:.5}));r.position.y=.245,t.add(r),Jn.add(t)}G.add(Jn);let er=new N({color:`#855231`,roughness:.4,metalness:.12,emissive:`#381e0d`,emissiveIntensity:.32}),tr=new N({color:`#f5ebd6`,roughness:.65,emissive:`#453522`,emissiveIntensity:.25}),nr=new l({vertexShader:Re,fragmentShader:Ye});for(let e of[{x:-.68,y:-.26,z:-2.28,w:.68,h:.86,ry:.18},{x:-.18,y:-.32,z:-2.18,w:.54,h:.66,ry:-.12}]){let t=new H;t.position.set(e.x,e.y,e.z),t.rotation.set(-.2,e.ry,0);let n=new p(new z(e.w,e.h,.024),tr);t.add(n);let r=new p(new u(e.w*.82,e.h*.82),nr);r.position.z=.014,t.add(r);let i=.052,a=.064,o=new p(new z(e.w+.02,i,a),er);o.position.set(0,e.h*.5-i*.5,.018),t.add(o);let s=new p(new z(e.w+.02,i,a),er);s.position.set(0,-e.h*.5+i*.5,.018),t.add(s);let c=new p(new z(i,e.h,a),er);c.position.set(-e.w*.5+i*.5,0,.018),t.add(c);let l=new p(new z(i,e.h,a),er);l.position.set(e.w*.5-i*.5,0,.018),t.add(l);let d=.016,f=new p(new z(e.w*.84,d,.036),fn);f.position.set(0,e.h*.41,.012),t.add(f);let m=new p(new z(e.w*.84,d,.036),fn);m.position.set(0,-e.h*.41,.012),t.add(m),G.add(t)}let rr=new N({color:`#e7d8c9`,roughness:.34,metalness:.08,emissive:`#3d2e22`,emissiveIntensity:.26}),ir=new N({color:`#b45309`,roughness:.14,metalness:.18,emissive:`#451a03`,emissiveIntensity:.32,transparent:!0,opacity:.9}),ar=[new e(0,0),new e(.62,0),new e(.68,.06),new e(.95,.28),new e(1.02,.52),new e(.86,.72),new e(.38,.84),new e(.32,.96),new e(.44,1.02),new e(.38,1.04),new e(.28,.96)],or=new _(ar,32);or.computeVertexNormals();for(let e of[{x:-1.18,y:-.56,z:-3.22,r:.22,h:.62,apothecary:!1},{x:.24,y:-.56,z:-3.28,r:.17,h:.52,apothecary:!0},{x:1.48,y:-.56,z:-3.24,r:.19,h:.56,apothecary:!0}]){let t=e.apothecary?ir:rr,n=new p(or,t);n.position.set(e.x,e.y,e.z),n.scale.set(e.r,e.h,e.r),G.add(n);let r=new p(new b(e.r*.36,.012,10,24),fn);if(r.rotation.x=Math.PI/2,r.position.set(e.x,e.y+e.h*.96,e.z),G.add(r),e.apothecary){let t=new p(new m(e.r*.42,1),fn);t.scale.set(.85,1.25,.85),t.position.set(e.x,e.y+e.h*1.1,e.z),G.add(t)}else for(let t of[-1,.2,1.1]){let n=new B([new O(e.x,e.y+e.h*.92,e.z),new O(e.x+t*.08,e.y+e.h*1.25,e.z+.04),new O(e.x+t*.22,e.y+e.h*1.52,e.z+.08)]),r=new p(new S(n,14,.01,8,!1),fn);G.add(r)}}let sr=new l({vertexShader:Be,fragmentShader:Ve,uniforms:K,transparent:!0}),cr=new l({vertexShader:Be,fragmentShader:He,uniforms:K,transparent:!0}),lr=new l({vertexShader:Be,fragmentShader:Ue,uniforms:K,transparent:!0,side:2}),ur=new H;ur.position.set(-1.68,-.56,-2.85);let dr=[new e(0,0),new e(.18,0),new e(.19,.03),new e(.14,.05),new e(.2,.16),new e(.16,.28),new e(.06,.34),new e(.03,.46)],fr=new _(dr,32);fr.computeVertexNormals();let pr=new p(fr,hn);ur.add(pr);let mr=new p(new L(.022,.028,.18,16),fn);mr.position.y=.42,ur.add(mr);let hr=new L(.2,.34,.38,72,12,!0);hr.translate(0,.5,0);let gr=hr.attributes.position;for(let e=0;e<gr.count;e++){let t=gr.getX(e),n=gr.getY(e),r=gr.getZ(e),i=Math.cos(Math.atan2(r,t)*36)*.022,a=Math.hypot(t,r);if(a>.01){let e=(a+i)/a;t*=e,r*=e}gr.setXYZ(e,t,n,r)}hr.computeVertexNormals();let _r=new p(hr,lr);_r.position.y=.38,ur.add(_r);let vr=new p(new b(.2,.008,10,36),fn);vr.rotation.x=Math.PI/2,vr.position.y=.76,ur.add(vr),G.add(ur);let yr=new l({vertexShader:We,fragmentShader:Ge,uniforms:K,transparent:!0}),br=document.createElement(`canvas`);br.width=128,br.height=128;let xr=br.getContext(`2d`),Sr=xr.createRadialGradient(64,64,2,64,64,62);Sr.addColorStop(0,`rgba(255, 248, 215, 0.96)`),Sr.addColorStop(.3,`rgba(251, 146, 60, 0.52)`),Sr.addColorStop(.68,`rgba(234, 88, 12, 0.16)`),Sr.addColorStop(1,`rgba(234, 88, 12, 0.0)`),xr.fillStyle=Sr,xr.fillRect(0,0,128,128);let Cr=new ee(br),wr=new x({map:Cr,transparent:!0,depthWrite:!1,blending:2}),Tr=[{x:.82,y:-.94,z:-1.08,r:.165,h:.54,votive:!1,pleated:!1},{x:.38,y:-.94,z:-1.02,r:.135,h:.32,votive:!0,pleated:!1},{x:-1.62,y:-.94,z:-.82,r:.155,h:.42,votive:!0,pleated:!1}],Er=new L(1,1.02,1,56,32,!1);Er.translate(0,.5,0);let Dr=Er.attributes.position;for(let e=0;e<Dr.count;e++){let t=Dr.getX(e),n=Dr.getY(e),r=Dr.getZ(e),i=Math.hypot(t,r),a=Math.atan2(r,t);if(n>.88){let e=Math.max(0,(n-.88)/.12),t=(Math.sin(a*3+.6)*.055+Math.cos(a*5-1.1)*.032+Math.sin(a*8+2)*.015)*Math.min(1,i)**1.5,r=-.095*Math.max(0,1-i*i*1.15);n+=e*(t+r)}if(i>.75){let e=Math.exp(-(((a-.45)*4.5)**2))*Math.max(0,Math.sin((n-.32)*3.14159)),i=Math.exp(-(((a+1.25)*5.2)**2))*Math.max(0,Math.sin((n-.48)*3.8)),o=Math.exp(-(((a-2.15)*4.8)**2))*Math.max(0,Math.sin((n-.22)*2.9)),s=Math.exp(-((a-.45)**2)*22)*Math.exp(-((n-.36)**2)*180)*.09+Math.exp(-((a+1.25)**2)*24)*Math.exp(-((n-.52)**2)*180)*.08,c=1+(e*.065+i*.055+o*.05+s);t*=c,r*=c}Dr.setXYZ(e,t,n,r)}Er.computeVertexNormals();let Or=new L(1.02,.88,1,64,24,!1);Or.translate(0,.5,0);let kr=Or.attributes.position;for(let e=0;e<kr.count;e++){let t=kr.getX(e),n=kr.getY(e),r=kr.getZ(e),i=Math.hypot(t,r),a=Math.atan2(r,t);if(i>.55){let e=1+(Math.cos(a*22)*.052+Math.sin(n*28)*.018);t*=e,r*=e}else n>.95&&(n=.62);kr.setXYZ(e,t,n,r)}Or.computeVertexNormals();let Ar=[new e(0,0),new e(1.08,0),new e(1.22,.025),new e(1.26,.068),new e(1.2,.076),new e(1.12,.036),new e(0,.032)],jr=new _(Ar,36);jr.computeVertexNormals();let Mr=new B([new O(0,-.04,0),new O(.004,.015,.002),new O(.012,.055,-.004)]),Nr=new S(Mr,12,.0075,8,!1),Pr=new N({color:`#1c1512`,roughness:.9}),Fr=new P({color:`#ff5500`}),Ir=new R(.058,16,14);Ir.scale(.56,2.15,.56);let Lr=new R(.032,12,10);Lr.scale(.52,1.65,.52);let Rr=new P({color:`#fffbeb`});for(let e of Tr){let t=new p(jr,fn);t.position.set(e.x,e.y,e.z),t.scale.set(e.r,1,e.r),G.add(t);let n=e.y+.028;if(e.votive){let t=new p(Er,sr);t.position.set(e.x,n+.02,e.z),t.scale.set(e.r*.82,e.h*.68,e.r*.82),G.add(t);let r=new p(Or,cr);r.position.set(e.x,n,e.z),r.scale.set(e.r,e.h,e.r),G.add(r);let i=new p(new b(e.r*1.01,e.r*.065,12,40),cr);i.rotation.x=Math.PI/2,i.position.set(e.x,n+e.h,e.z),G.add(i)}else{let t=new p(Er,sr);t.position.set(e.x,n,e.z),t.scale.set(e.r,e.h,e.r),G.add(t)}if(!e.pleated){let t=e.votive?n+e.h*.68:n+e.h*.94,r=new p(Nr,Pr);r.position.set(e.x,t,e.z),G.add(r);let i=new p(new R(.011,8,8),Fr);i.position.set(e.x+.011,t+.052,e.z-.003),G.add(i);let a=new p(Lr,Rr);a.position.set(e.x+.008,t+.082,e.z),G.add(a);let o=new p(Ir,yr);o.position.set(e.x+.008,t+.105,e.z),G.add(o)}let r=new c(wr);r.position.set(e.x,n+e.h*.85,e.z);let i=e.r*5.8;r.scale.set(i,i,1),G.add(r)}let zr=new N({color:`#1a120b`,roughness:.35,metalness:.75,wireframe:!0}),Br=new p(new L(.38,.44,1.05,12,4),zr);Br.position.set(-4.25,-1.95,-.85),G.add(Br);let Vr=new N({color:`#784b2a`,roughness:.82}),Hr=new p(new L(.68,.56,1.15,18),Vr);Hr.position.set(-.25,-2.55,-.85),G.add(Hr);let Ur=new N({color:`#8c7a6b`,roughness:.78,metalness:.02}),Wr=new N({color:`#28150c`,roughness:.45}),Gr=new l({vertexShader:Re,fragmentShader:Xe}),Kr=new H;Kr.position.set(-3.95,-1.65,.65),Kr.rotation.y=.52;let qr=new p(new z(1.85,2.55,.52),Ur);qr.position.set(0,1.15,-.55),qr.rotation.x=-.22,Kr.add(qr);let Jr=new R(.055,10,10);for(let e of[.65,1.25,1.85])for(let t of[-.42,.42]){let n=new p(Jr,Wr);n.position.set(t,e,-.28+(e-1.15)*.22),Kr.add(n)}let Yr=new p(new z(1.85,.48,1.65),Ur);Yr.position.set(0,0,.15),Kr.add(Yr);let Xr=new z(1.42,.22,1.38,12,4,12),Zr=Xr.attributes.position;for(let e=0;e<Zr.count;e++){let t=Zr.getX(e),n=Zr.getY(e),r=Zr.getZ(e),i=Math.sin(t*5.5+r*4.2)*.045+Math.cos(r*7)*.025;Zr.setY(e,n+i)}Xr.computeVertexNormals();let Qr=new p(Xr,Gr);Qr.position.set(.12,.28,.22),Qr.rotation.y=.24,Kr.add(Qr);let $r=new p(new z(.82,1.15,.62),Gr);$r.position.set(-.52,1.92,-.78),$r.rotation.set(-.22,.12,.18),Kr.add($r);let ei=new p(new z(.24,.14,1.65),Wr);ei.position.set(.92,.62,.1),Kr.add(ei);let ti=new p(new z(.18,.72,.22),Wr);ti.position.set(.92,.28,.42),ti.rotation.x=-.38,Kr.add(ti),G.add(Kr);let ni=new H;ni.position.set(-1.75,-.94,-1.48);let ri=[new e(0,0),new e(.25,0),new e(.28,.03),new e(.22,.04),new e(.28,.22),new e(.32,.42),new e(.34,.46),new e(.3,.48),new e(.27,.4)],ii=new _(ri,32);ii.computeVertexNormals();let ai=new p(ii,hn);ni.add(ai);let oi=new N({color:`#1f140e`,roughness:.92}),si=new p(new R(.27,20,12,0,Math.PI*2,0,Math.PI*.5),oi);si.scale.set(1,.32,1),si.position.y=.38,ni.add(si);let ci=new l({vertexShader:Ze,fragmentShader:Qe,side:2}),li=new R(.24,16,12);li.scale(1.55,.08,.78);let ui=li.attributes.position;for(let e=0;e<ui.count;e++){let t=ui.getX(e),n=ui.getY(e),r=ui.getZ(e),i=-((t/.37)**2)*.055+Math.abs(r)*.14;ui.setY(e,n+i)}li.computeVertexNormals();let di=new N({color:`#1e3a23`,roughness:.55,emissive:`#0d1f12`,emissiveIntensity:.3});for(let e=0;e<14;e++){let t=e/14*Math.PI*2+(W()-.5)*.25,n=.2+e%3*.1+W()*.08,r=.58+(2-e%3)*.15+W()*.1,i=Math.cos(t)*n,a=Math.sin(t)*n,o=new B([new O(Math.cos(t)*.05,.4,Math.sin(t)*.05),new O(i*.55,r+.06,a*.55),new O(i,r,a)]),s=new p(new S(o,14,.011,8,!1),di);ni.add(s);let c=new p(li,ci);c.position.set(i*1.08,r-.01,a*1.08),c.rotation.set((W()-.5)*.45,-t,-.35-e%3*.12),c.scale.setScalar(.48+W()*.24),ni.add(c)}G.add(ni);for(let e=0;e<28;e++){let t=new p(li,ci),n=0,r=0,i=0;e<16?(n=-1.6-W()*1.8,r=.65+W()*1.4,i=-2.2-W()*1):(n=1.45+W()*1.2,r=-1.25+W()*.75,i=.35+W()*.75),t.position.set(n,r,i),t.rotation.set((W()-.5)*.95,W()*Math.PI,(W()-.5)*.85),t.scale.setScalar(.55+W()*.75),G.add(t)}let fi=new w,pi=new Float32Array(195);for(let e=0;e<65;e++)pi[e*3]=(W()-.5)*6.5,pi[e*3+1]=(W()-.25)*3.4,pi[e*3+2]=(W()-.5)*3.8-.8;fi.setAttribute(`position`,new M(pi,3));let mi=new oe(fi,new n({color:`#fde68a`,map:se,size:.048,transparent:!0,opacity:.62,alphaTest:.01,depthWrite:!1,blending:2}));G.add(mi);let hi=new h(`#fb923c`,2.25,14,1.35);hi.position.set(2.6,.85,-.85),G.add(hi);let gi=new h(`#fdba74`,1.65,12,1.4);gi.position.set(-2.2,.75,-1.65),G.add(gi);let _i=new H;_i.name=`EnvAR`,_i.visible=!1,t.add(_i);let vi={uTime:{value:0},uShadowScale:{value:1},uKeyLightDir:g.sharedUniforms.uKeyLightDir,uKeyLightIntensity:g.sharedUniforms.uKeyLightIntensity},yi=new u(2.8,2.8);yi.rotateX(-Math.PI/2);let bi=new p(yi,new l({vertexShader:nt,fragmentShader:rt,uniforms:vi,transparent:!0,depthWrite:!1}));bi.position.y=-.94,_i.add(bi);let xi={uTime:vi.uTime,uPulse:{value:0}},Si=new u(1.6,1.6);Si.rotateX(-Math.PI/2);let Ci=new p(Si,new l({vertexShader:it,fragmentShader:at,uniforms:xi,transparent:!0,depthWrite:!1}));Ci.position.y=-.94,Ci.visible=!1,_i.add(Ci);let wi=new Float32Array(144),Ti=new Float32Array(48);for(let e=0;e<48;e++)wi[e*3+1]=-50,Ti[e]=0;let Ei=new w;Ei.setAttribute(`position`,new M(wi,3)),Ei.setAttribute(`aConfidence`,new M(Ti,1));let Di=new l({vertexShader:ot,fragmentShader:st,uniforms:{uTime:vi.uTime},transparent:!0,depthWrite:!1,blending:2}),Oi=new oe(Ei,Di);_i.add(Oi);let $=document.createElement(`video`);$.id=`ar-camera-video`,$.setAttribute(`autoplay`,``),$.setAttribute(`playsinline`,``),$.setAttribute(`muted`,``),$.muted=!0,$.style.display=`none`,document.body.insertBefore($,i);let ki=document.createElement(`canvas`);ki.id=`ar-fallback-canvas`,ki.width=640,ki.height=360,ki.style.display=`none`,document.body.insertBefore(ki,i);let Ai=ki.getContext(`2d`),ji=null,Mi=!1,Ni=!0,Pi=`user`,Fi=null,Ii=null,Li=-.94,Ri=`Floor / Ground`,zi=.94,Bi=0,Vi=-.94,Hi=0,Ui=0,Wi=!0,Gi=null,Ki=0,qi=-32,Ji=1.42,Yi=1.25,Xi=.68,Zi=1.08,Qi=255,$i=253,ea=247,ta=224,na=242,ra=254,ia=71,aa=85,oa=105,sa=5200,ca=100;function la(e,t,n){return`#${Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,`0`)}${Math.max(0,Math.min(255,Math.round(t))).toString(16).padStart(2,`0`)}${Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,`0`)}`}let ua=document.createElement(`canvas`);ua.width=160,ua.height=90;let da=ua.getContext(`2d`,{willReadFrequently:!0}),fa=new O,pa=new O(0,1,0),ma=new o,ha=new e,ga=new v;function _a(e,t=!1){if(!Wi||!t&&e-Ki<.1)return;Ki=e;let n=Mi&&$.readyState>=2?$:ki;if(n)try{da.drawImage(n,0,0,160,90);let e=da.getImageData(0,0,160,90).data,i=0,a=0,o=0,c=0,l=0,u=0,f=0,p=0,m=0,h=0,_=0,v=0,y=0,b=0,x=0,S=0,C=0,w=0,T=0,E=0,D=0;for(let t=4;t<86;t+=2)for(let n=4;n<156;n+=3){let r=(t*160+n)*4,s=e[r],d=e[r+1],g=e[r+2],O=(s*299+d*587+g*114)/1e3;i+=O,a++;let k=Ni?160-n:n;k<80?(o+=O,l++):(c+=O,u++);let A=n>38&&n<122&&t>12&&t<84,j=s>d*1.07&&d>=g*.96&&O<218,M=A&&j?.03:j?.15:1;if(t<45){let e=M*(.3+.7*Math.max(0,(O-80)/175));b+=s*e,x+=d*e,S+=g*e,C+=e}else{let e=M*.5;w+=s*e,T+=d*e,E+=g*e,D+=e}if(t<76){let e=Math.max(.01,(O-45)/210),n=e*e*e*e;f+=(k/160*2-1)*n,p+=(1-t/90)*n,m+=n;let r=n*M;h+=s*r,_+=d*r,v+=g*r,y+=r}}let O=a>0?i/a:128,k=Math.max(.12,Math.min(1.3,O/155)),A=l>0?o/l:O,j=((u>0?c/u:O)-A)/Math.max(18,O),M=m>0?f/m:0,N=Math.max(-1,Math.min(1,M*1.45+j*1.65)),P=Math.max(-165,Math.min(165,N*155)),F=Math.max(.35,Math.min(2.35,.28+k**1.3*1.55)),I=Math.max(.22,Math.min(1.85,.2+k*1.15)),ee=Math.max(.32,Math.min(.95,.3+k*.48)),L=Math.max(.75,Math.min(1.26,.75+k*.38)),R=y>.001?h/y:254,z=y>.001?_/y:251,B=y>.001?v/y:246,te=(R+z+B)/3,ne=te+(R-te)*1.15,re=te+(z-te)*1.15,V=te+(B-te)*1.15,ie=Math.max(1,ne,re,V),ae=ne/ie*255,H=re/ie*255,oe=V/ie*255,se=Math.max(212,Math.min(255,ae*.48+132.6)),ce=Math.max(212,Math.min(255,H*.48+131.04)),le=Math.max(208,Math.min(255,oe*.48+128.96)),ue=(oe+40)/(ae+40),de=Math.round(Math.max(2700,Math.min(8500,2600+ue*2900))/50)*50,U=t?1:.38;if(qi+=(P-qi)*U,Ji+=(F-Ji)*U,Yi+=(I-Yi)*U,Xi+=(ee-Xi)*U,Zi+=(L-Zi)*U,Qi+=(se-Qi)*U,$i+=(ce-$i)*U,ea+=(le-ea)*U,sa=Math.round((sa*(1-U)+de*U)/50)*50,ca=Math.round(k*100),C>.001){let e=b/C,t=x/C,n=S/C;ta+=(Math.max(195,Math.min(255,e*.45+129.25))-ta)*U,na+=(Math.max(195,Math.min(255,t*.45+242*.55))-na)*U,ra+=(Math.max(195,Math.min(255,n*.45+137.5))-ra)*U}if(D>.001){let e=w/D,t=T/D,n=E/D;ia+=(Math.max(95,Math.min(210,e*.45+115*.55))-ia)*U,aa+=(Math.max(95,Math.min(210,t*.45+66))-aa)*U,oa+=(Math.max(95,Math.min(210,n*.45+74.25))-oa)*U}let fe=la(Qi,$i,ea),pe=la(ta,na,ra),me=la(ia,aa,oa);d.color.set(pe),d.groundColor.set(me),d.intensity=Xi*1.35,s.color.set(pe),r.toneMappingExposure=Zi;let W=g.sharedUniforms;W.uAmbientIntensity.value=Xi,W.uRimLightColor.value.set(pe),W.uEnvSkyColor.value.set(pe),W.uEnvGroundColor.value.set(me),W.uEnvTintStrength.value=.2,typeof Gi==`function`&&Gi({isManualReset:!1,keyColor:fe,lightAngle:Math.round(qi),lightIntensity:Number(Ji.toFixed(2)),rimIntensity:Number(Yi.toFixed(2)),ambientIntensity:Number(Xi.toFixed(2)),exposure:Number(Zi.toFixed(2)),kelvin:sa,luminancePct:ca})}catch{}}function va(e){if(e-Ui<1.5)return;Ui=e;let t=Mi&&$.readyState>=2?$:ki;if(t)try{da.drawImage(t,0,0,160,90);let e=da.getImageData(0,0,160,90).data,n=0,r=55,i=0,a=0;for(let t=25;t<80;t++){let o=0;for(let n=15;n<145;n+=3){let r=(t*160+n)*4,s=((t-2)*160+n)*4,c=((t+2)*160+n)*4;(e[r]*299+e[r+1]*587+e[r+2]*114)/1e3;let l=(e[s]*299+e[s+1]*587+e[s+2]*114)/1e3,u=(e[c]*299+e[c+1]*587+e[c+2]*114)/1e3,d=Math.abs(u-l);o+=d,t>45&&(i+=d,a++)}o>n&&(n=o,r=t)}let o=a>0?i/a:0;r>=32&&r<=65&&o>8?(Li=-.52,Ri=`Tabletop / Desk`,zi=Math.min(.97,.84+o*.005)):(Li=-.94,Ri=`Floor / Ground`,zi=Math.min(.96,.86+o*.003));let s=[];for(let t=26;t<85;t+=4)for(let n=12;n<148;n+=5){let r=(t*160+n)*4,i=(t*160+(n-2))*4,a=(t*160+(n+2))*4,o=((t-2)*160+n)*4,c=((t+2)*160+n)*4,l=(e[r]*299+e[r+1]*587+e[r+2]*114)/1e3,u=(e[i]*299+e[i+1]*587+e[i+2]*114)/1e3,d=(e[a]*299+e[a+1]*587+e[a+2]*114)/1e3,f=(e[o]*299+e[o+1]*587+e[o+2]*114)/1e3,p=(e[c]*299+e[c+1]*587+e[c+2]*114)/1e3,m=Math.abs(d-u)+Math.abs(p-f);m>16&&s.push({x:n,y:t,score:m,lum:l})}s.sort((e,t)=>t.score-e.score);let c=s.slice(0,48);if(Bi=c.length,y){let e=Ei.attributes.position,t=Ei.attributes.aConfidence;for(let n=0;n<48;n++)if(n<c.length){let r=c[n],i=Ni?160-r.x:r.x;if(ha.x=i/160*2-1,ha.y=-(r.y/90)*2+1,ga.setFromCamera(ha,y),ma.copy(ga.ray),ma.direction.y<-.01){let i=(Li-ma.origin.y)/ma.direction.y,a=ma.origin.x+ma.direction.x*i,o=Li+(r.lum/255-.5)*.04,s=ma.origin.z+ma.direction.z*i;e.setXYZ(n,a,o,s),t.setX(n,Math.min(1,r.score/75))}else e.setXYZ(n,0,-50,0),t.setX(n,0)}else e.setXYZ(n,0,-50,0),t.setX(n,0);e.needsUpdate=!0,t.needsUpdate=!0}typeof Ii==`function`&&Ii({surfaceType:Ri,planeY:Li,confidence:zi,featureCount:Bi})}catch{}}function ya(e,t){if(!y)return null;ha.set(e,t),ga.setFromCamera(ha,y);let n=ga.ray,r=t>-.15,i=r?-.52:-.94,a=r?`Tabletop / Desk`:`Floor / Ground`,o=r?.94:.96,s=4;n.direction.y<-.01&&(s=(i-n.origin.y)/n.direction.y,s=Math.max(.2,s)),fa.copy(n.origin).addScaledVector(n.direction,s);let c=n.origin.distanceTo(fa)*.42;return Li=i,Ri=a,zi=o,typeof Ii==`function`&&Ii({surfaceType:a,planeY:i,confidence:o,featureCount:Bi}),{point:fa.clone(),normal:pa,depth:c,planeY:i,surfaceType:a,confidence:o}}function ba(e){Hi=1,xi.uPulse.value=1,e&&(Vi=e.y,bi.position.set(e.x,e.y,e.z))}function xa(e){e&&(Vi=e.y,bi.position.set(e.x,e.y,e.z))}function Sa(){Vi=-.94,bi.position.set(0,-.94,0),isSurfaceLocked=!1}function Ca(e,t,n){if(!n||C!==`ar`){Ci.visible=!1;return}let r=ya(e,t);r?(Ci.position.set(r.point.x,r.planeY+.005,r.point.z),Ci.visible=!0):Ci.visible=!1}function wa(e){Ii=e}function Ta(e,t){typeof Fi==`function`&&Fi(e,t)}function Ea(){let e=Ni?`scaleX(-1)`:`scaleX(1)`;$.style.transform=e}Ea();async function Da(){if(Oa(),ki.style.display=`block`,!navigator.mediaDevices||typeof navigator.mediaDevices.getUserMedia!=`function`)Mi=!1,$.style.display=`none`,ki.style.display=`block`,Ta(`Simulated AR Room Feed (Camera API unavailable)`,!1);else{Ta(`Requesting camera access...`,!1);try{let e=new Promise((e,t)=>{setTimeout(()=>t(Error(`Camera request timed out`)),1200)}),t=null;try{t=await Promise.race([navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:Pi},width:{ideal:1920},height:{ideal:1080}},audio:!1}),e])}catch{t=await Promise.race([navigator.mediaDevices.getUserMedia({video:!0,audio:!1}),e])}if(C!==`ar`){t.getTracks().forEach(e=>e.stop());return}ji=t,$.srcObject=t,await $.play(),Mi=!0,ki.style.display=`none`,$.style.display=`block`,Ta(`Live Camera Active`,!0)}catch{if(C!==`ar`)return;Mi=!1,$.style.display=`none`,ki.style.display=`block`,Ta(`Simulated AR Room Feed (Camera permission declined)`,!1)}}}function Oa(){ji&&=(ji.getTracks().forEach(e=>e.stop()),null),$.srcObject=null,$.style.display=`none`,ki.style.display=`none`,Mi=!1}function ka(e){if(!Ai)return;let t=ki.width,n=ki.height,r=Ai.createLinearGradient(0,0,0,n);r.addColorStop(0,`#cbd5e1`),r.addColorStop(.48,`#94a3b8`),r.addColorStop(.52,`#64748b`),r.addColorStop(1,`#334155`),Ai.fillStyle=r,Ai.fillRect(0,0,t,n);let i=Math.sin(e*.4)*28,a=Math.cos(e*.3)*14,o=Ai.createRadialGradient(t*.65+i,n*.32+a,20,t*.65+i,n*.32+a,240);o.addColorStop(0,`rgba(254, 249, 195, 0.45)`),o.addColorStop(1,`rgba(254, 249, 195, 0.0)`),Ai.fillStyle=o,Ai.fillRect(0,0,t,n),Ai.strokeStyle=`rgba(103, 232, 249, 0.45)`,Ai.lineWidth=1.2;for(let e=0;e<14;e++){let r=(e*97+50)%(t-80)+40+i*(.4+e%3*.25),o=(e*67+120)%(n-90)+60+a*.5;Ai.beginPath(),Ai.moveTo(r-5,o),Ai.lineTo(r+5,o),Ai.moveTo(r,o-5),Ai.lineTo(r,o+5),Ai.stroke()}}function Aa(e){let t=ke(e,`studio`);C=t,document.body.setAttribute(`data-env`,t),D.visible=t===`studio`,de.visible=t===`meadow`,G.visible=t===`highrise`,_i.visible=t===`ar`,T.style.display=t===`highrise`?`block`:`none`,t===`ar`?(bi.scale.set(.35,.35,.35),Ci.scale.set(.35,.35,.35),Mi||ka(0),Da()):(bi.scale.set(1,1,1),Ci.scale.set(1,1,1),Oa());let n=De.find(e=>e.id===t)||De[0];a.color.set(n.keyColor),s.color.set(n.rimColor),n.rimLightPos&&s.position.set(n.rimLightPos[0],n.rimLightPos[1],n.rimLightPos[2]),d.color.set(n.hemiSkyColor),d.groundColor.set(n.hemiGroundColor),d.intensity=n.hemiIntensity,r.toneMappingExposure=n.exposure;let i=g.sharedUniforms;return i.uKeyLightColor.value.set(n.keyColor),i.uRimLightColor.value.set(n.rimColor),n.rimLightPos&&i.uRimLightDir.value.set(n.rimLightPos[0],n.rimLightPos[1],n.rimLightPos[2]).normalize(),i.uAmbientIntensity.value=n.ambientIntensity,i.uEnvSkyColor.value.set(n.envSkyColor),i.uEnvGroundColor.value.set(n.envGroundColor),i.uEnvTintStrength.value=n.envTintStrength,t===`ar`&&Wi&&_a(performance.now()*.001,!0),n}function ja(){let e=De.find(e=>e.id===`ar`)||De[3];a.color.set(e.keyColor),s.color.set(e.rimColor),e.rimLightPos&&s.position.set(e.rimLightPos[0],e.rimLightPos[1],e.rimLightPos[2]),d.color.set(e.hemiSkyColor),d.groundColor.set(e.hemiGroundColor),d.intensity=e.hemiIntensity,r.toneMappingExposure=e.exposure;let t=g.sharedUniforms;t.uKeyLightColor.value.set(e.keyColor),t.uRimLightColor.value.set(e.rimColor),e.rimLightPos&&t.uRimLightDir.value.set(e.rimLightPos[0],e.rimLightPos[1],e.rimLightPos[2]).normalize(),t.uAmbientIntensity.value=e.ambientIntensity,t.uEnvSkyColor.value.set(e.envSkyColor),t.uEnvGroundColor.value.set(e.envGroundColor),t.uEnvTintStrength.value=e.envTintStrength,typeof Gi==`function`&&Gi({isManualReset:!0,keyColor:e.keyColor,lightAngle:e.lightAngle,lightIntensity:e.lightIntensity,rimIntensity:e.rimIntensity,ambientIntensity:e.ambientIntensity,exposure:e.exposure,kelvin:5500,luminancePct:100})}function Ma(){return Ni=!Ni,Ea(),Ni}function Na(){return Pi=Pi===`user`?`environment`:`user`,C===`ar`&&Da(),Pi}function Pa(e){Fi=e}function Fa(e,t,n){let r=1-n.position.y*.45,i=n.position.x*.7;if(C===`studio`)ne.scale.set(r,r,1),ne.position.x=i,ue.rotation.y=e*.04;else if(C===`meadow`){U.uTime.value=e,U.uWindStrength.value=t;let n=g.sharedUniforms.uKeyLightDir.value;U.uSunDir.value.set(n.x,.24,n.z).normalize(),_e.rotation.y=e*.045,_e.position.y=Math.sin(e*.85)*.1}else if(C===`highrise`){let t=Math.max(0,n.position.y+.705);K.uTime.value=e,K.uCreatureXZ.value.set(n.position.x,n.position.z),K.uCreatureLift.value=t,K.uCreatureSquash.value.set(n.scale.x/.25,n.scale.y/.25),K.uCreatureRot.value.set(n.rotation.y,n.rotation.z),K.uShadowScale.value=.25*Math.max(.4,1-t*1.5),hi.intensity=2.25+Math.sin(e*5.8)*.12,gi.intensity=1.65+Math.cos(e*4.9+1.3)*.09,mi.rotation.y=e*.03,mi.position.y=Math.sin(e*.9)*.06}else C===`ar`&&(vi.uTime.value=e,vi.uShadowScale.value=r,bi.position.x=n.position.x,bi.position.z=n.position.z,bi.position.y=Vi,Hi>.001?(Hi*=.92,xi.uPulse.value=1-Hi):(Hi=0,xi.uPulse.value=0),Mi||ka(e),va(e),_a(e))}return{setEnvironment:Aa,getEnvironment:()=>C,toggleMirror:Ma,flipCamera:Na,retryCamera:Da,onARStatusChange:Pa,onPlaneDetected:wa,onLightEstimated:e=>{Gi=e},setLightEstimationEnabled:e=>{Wi=!!e,C===`ar`&&(Wi?_a(performance.now()*.001,!0):ja())},isLightEstimationEnabled:()=>Wi,onSurfaceTracked:()=>{},setSurfaceTrackingEnabled:()=>{},isSurfaceLocked:()=>!1,estimatePlaneAt:ya,triggerPlacementPulse:ba,setARAnchor:xa,resetARAnchor:Sa,updateARCursor:Ca,getPlaneInfo:()=>({surfaceType:Ri,planeY:Li,confidence:zi,featureCount:Bi}),update:Fa}}var lt=/^#[0-9a-fA-F]{6}$/;function ut(e,t,n,r){let i=Number(e);return Number.isFinite(i)?Math.max(t,Math.min(n,i)):r}function dt(e,t){return typeof e==`string`&&lt.test(e.trim())?e.trim():t}var ft=[{name:`Sakura Mochi`,baseColor:`#5e2bff`,tipColor:`#ff9ec7`,furLength:.31,furDensity:.75,roughness:.77,specular:.24,clumping:.35,curliness:.23},{name:`Golden Fluff`,baseColor:`#7c3f14`,tipColor:`#fde68a`,furLength:.38,furDensity:.92,roughness:.77,specular:.24,clumping:.64,curliness:.58},{name:`Midnight Velvet`,baseColor:`#131638`,tipColor:`#67e8f9`,furLength:.29,furDensity:.95,roughness:.77,specular:.24,clumping:.44,curliness:.15},{name:`Matcha Puff`,baseColor:`#1e4631`,tipColor:`#bbf7d0`,furLength:.36,furDensity:.86,roughness:.77,specular:.24,clumping:.62,curliness:.72}];function pt(e,t,n){let r=document.getElementById(`scene-nav`);r||(r=document.createElement(`nav`),r.id=`scene-nav`,r.className=`scene-nav-bar`,r.setAttribute(`aria-label`,`Scene Selection`),document.body.appendChild(r)),r.replaceChildren();let i={};for(let e of De){let a=document.createElement(`button`);a.type=`button`,a.className=`scene-pill`,a.setAttribute(`data-env`,e.id),a.setAttribute(`aria-label`,`${e.name} · ${e.subtitle}`),(t.environment||`studio`)===e.id?(a.classList.add(`active`),a.setAttribute(`aria-selected`,`true`)):a.setAttribute(`aria-selected`,`false`);let o=document.createElement(`span`);o.className=`scene-pill-dot`;let s=document.createElement(`span`);s.className=`scene-pill-label`,s.textContent=e.name,a.appendChild(o),a.appendChild(s),a.addEventListener(`click`,()=>{let r=ke(e.id,`studio`);t.environment=r,Le(r),n(`environment`,r)}),i[e.id]=a,r.appendChild(a)}let a=document.createElement(`span`);a.className=`scene-nav-divider`,a.setAttribute(`aria-hidden`,`true`),r.appendChild(a);let o=document.createElement(`button`);o.type=`button`,o.className=`scene-pill gpu-fur-pill`,o.setAttribute(`aria-label`,`Toggle between default WebGL Fur and full GPU Fur`);let s=document.createElement(`span`);s.className=`scene-pill-dot`;let c=document.createElement(`span`);c.className=`scene-pill-label`,o.appendChild(s),o.appendChild(c),r.appendChild(o),e.replaceChildren();let l=document.getElementById(`mobile-sheet-backdrop`);l||(l=document.createElement(`div`),l.id=`mobile-sheet-backdrop`,l.className=`mobile-sheet-backdrop`,l.setAttribute(`aria-hidden`,`true`),document.body.appendChild(l));let u=document.getElementById(`mobile-controls-btn`);u||(u=document.createElement(`button`),u.id=`mobile-controls-btn`,u.type=`button`,u.className=`mobile-controls-btn`,u.setAttribute(`aria-label`,`Open simulation controls`),u.setAttribute(`aria-expanded`,`false`),document.body.appendChild(u)),u.replaceChildren();let d=document.createElement(`span`);d.className=`mobile-controls-btn-dot`;let f=document.createElement(`span`);f.className=`mobile-controls-btn-label`,f.textContent=`Controls`;let p=document.createElement(`span`);p.className=`mobile-controls-btn-sep`,p.setAttribute(`aria-hidden`,`true`),p.textContent=`·`;let m=document.createElement(`span`);m.className=`mobile-controls-btn-scene`,m.textContent=(De.find(e=>e.id===(t.environment||`studio`))||De[0]).name,u.appendChild(d),u.appendChild(f),u.appendChild(p),u.appendChild(m);let h=document.createElement(`div`);h.className=`mobile-sheet-handle-wrap`,h.setAttribute(`aria-hidden`,`true`);let g=document.createElement(`div`);g.className=`mobile-sheet-handle`,h.appendChild(g),e.appendChild(h);let _=document.createElement(`div`);_.className=`ui-header`;let v=document.createElement(`div`);v.className=`ui-title-wrap`;let y=document.createElement(`span`);y.className=`ui-dot`;let b=document.createElement(`span`);b.className=`ui-title`,b.textContent=`Materials & Lighting`,v.appendChild(y),v.appendChild(b);let x=document.createElement(`button`);x.type=`button`,x.className=`ui-toggle-btn`;function S(){return window.matchMedia(`(max-width: 768px)`).matches}function C(){if(S()){let t=e.classList.contains(`mobile-sheet-open`);x.textContent=t?`Done`:`Controls`,x.setAttribute(`aria-expanded`,String(t)),u.setAttribute(`aria-expanded`,String(t))}else{let t=e.classList.contains(`collapsed`);x.textContent=t?`Expand`:`Collapse`,x.setAttribute(`aria-expanded`,String(!t))}}function w(t){let n=!!t;e.classList.toggle(`mobile-sheet-open`,n),l.classList.toggle(`active`,n),document.body.classList.toggle(`mobile-sheet-active`,n),C()}x.setAttribute(`aria-label`,`Toggle settings panel`),C(),u.addEventListener(`click`,e=>{e.stopPropagation(),w(!0)}),l.addEventListener(`click`,e=>{e.stopPropagation(),w(!1)}),h.addEventListener(`click`,e=>{e.stopPropagation(),S()&&w(!1)});let T=null;function E(e){S()&&e.touches&&e.touches.length===1&&(T=e.touches[0].clientY)}function D(e){T!==null&&S()&&(e.changedTouches&&e.changedTouches.length===1&&e.changedTouches[0].clientY-T>36&&w(!1),T=null)}h.addEventListener(`touchstart`,E,{passive:!0}),h.addEventListener(`touchend`,D,{passive:!0}),_.addEventListener(`touchstart`,E,{passive:!0}),_.addEventListener(`touchend`,D,{passive:!0}),window.addEventListener(`resize`,()=>{!S()&&e.classList.contains(`mobile-sheet-open`)?w(!1):C()}),x.addEventListener(`click`,t=>{if(t.stopPropagation(),S()){w(!e.classList.contains(`mobile-sheet-open`));return}let n=e.classList.toggle(`collapsed`);x.textContent=n?`Expand`:`Collapse`,x.setAttribute(`aria-expanded`,String(!n))}),_.addEventListener(`click`,()=>{S()||e.classList.contains(`collapsed`)&&(e.classList.remove(`collapsed`),x.textContent=`Collapse`,x.setAttribute(`aria-expanded`,`true`))}),_.appendChild(v),_.appendChild(x),e.appendChild(_);let O=document.createElement(`div`);O.className=`ui-body`,e.appendChild(O);let k={},A={},j={};function M(e){let t=document.createElement(`section`);t.className=`ui-section`;let n=document.createElement(`div`);return n.className=`ui-section-title`,n.textContent=e,t.appendChild(n),O.appendChild(t),t}let N=M(`Scene Selection`);N.classList.add(`mobile-scene-section`);let P=document.createElement(`div`);P.className=`preset-grid mobile-scene-grid`;for(let e of De){let r=document.createElement(`button`);r.type=`button`,r.className=`preset-btn mobile-scene-btn`,r.setAttribute(`data-env`,e.id),r.setAttribute(`aria-label`,`${e.name} · ${e.subtitle}`),(t.environment||`studio`)===e.id?(r.classList.add(`active`),r.setAttribute(`aria-selected`,`true`)):r.setAttribute(`aria-selected`,`false`);let i=document.createElement(`span`);i.className=`scene-pill-dot`;let a=document.createElement(`span`);a.className=`preset-label`,a.textContent=e.name,r.appendChild(i),r.appendChild(a),r.addEventListener(`click`,()=>{let r=ke(e.id,`studio`);t.environment=r,Le(r),n(`environment`,r)}),j[e.id]=r,P.appendChild(r)}N.appendChild(P);function F(e,r,i,a,o,s,c){let l=document.createElement(`div`);l.className=`control-row`;let u=document.createElement(`div`);u.className=`control-label-row`;let d=document.createElement(`span`);d.className=`control-label`,d.textContent=i;let f=document.createElement(`span`);f.className=`control-val`,f.textContent=c(t[r]),u.appendChild(d),u.appendChild(f);let p=document.createElement(`input`);p.type=`range`,p.min=String(a),p.max=String(o),p.step=String(s),p.value=String(t[r]),p.setAttribute(`aria-label`,i),p.addEventListener(`input`,()=>{let e=ut(p.value,a,o,t[r]);t[r]=e,f.textContent=c(e),n(r,e)}),l.appendChild(u),l.appendChild(p),e.appendChild(l),k[r]={input:p,valSpan:f,formatFn:c}}let I=M(`Quick Presets`),ee=document.createElement(`div`);ee.className=`preset-grid`;for(let e of ft){let r=document.createElement(`button`);r.type=`button`,r.className=`preset-btn`;let i=document.createElement(`span`);i.className=`preset-dot`,i.style.background=`linear-gradient(135deg, ${e.tipColor} 0%, ${e.baseColor} 100%)`;let a=document.createElement(`span`);a.className=`preset-label`,a.textContent=e.name,r.appendChild(i),r.appendChild(a),r.addEventListener(`click`,()=>{Object.keys(e).forEach(r=>{r!==`name`&&(t[r]=e[r],k[r]&&(k[r].input.value=String(e[r]),k[r].valSpan.textContent=k[r].formatFn(e[r])),A[r]&&(A[r].value=e[r]),n(r,e[r]))})}),ee.appendChild(r)}I.appendChild(ee);let L=M(`Coat Materials`),R=document.createElement(`div`);R.className=`dpr-selector-row engine-mode-row`;let z=document.createElement(`button`);z.type=`button`,z.className=`dpr-pill-btn engine-mode-btn`,z.textContent=`WebGPU (Default)`,z.setAttribute(`aria-label`,`Switch to default 60k WebGPU Fur and GPGPU physics`);let B=document.createElement(`button`);B.type=`button`,B.className=`dpr-pill-btn engine-mode-btn`,B.textContent=`WebGL`,B.setAttribute(`aria-label`,`Switch to lightweight WebGL Fur fallback mode`),R.appendChild(z),R.appendChild(B),L.appendChild(R),F(L,`furLength`,`Fur Length`,.06,.62,.01,e=>`${(e*2).toFixed(2)}" (${Math.round(e*50.8)} mm)`),F(L,`furDensity`,`Fur Density`,.12,1,.01,e=>t.gpuFurEnabled?`${Math.round(e*100)}% (${Math.round(e*60)}k)`:`${Math.round(e*100)}% (WebGL)`),F(L,`curliness`,`Curl / Waviness`,0,1,.01,e=>`${Math.round(e*100)}%`),F(L,`clumping`,`Tuft Clumping`,0,1,.01,e=>`${Math.round(e*100)}%`);let te=M(`Physical Hair Shading`),ne=document.createElement(`div`);ne.className=`color-grid`;function re(e,r){let i=document.createElement(`label`);i.className=`color-cell`;let a=document.createElement(`span`);a.textContent=r;let o=document.createElement(`input`);o.type=`color`,o.value=dt(t[e],`#ff9ec7`),o.setAttribute(`aria-label`,r),o.addEventListener(`input`,()=>{let r=dt(o.value,t[e]);t[e]=r,n(e,r)}),i.appendChild(a),i.appendChild(o),ne.appendChild(i),A[e]=o}re(`baseColor`,`Root Color`),re(`tipColor`,`Tip Color`),te.appendChild(ne),F(te,`roughness`,`Roughness`,.06,.95,.01,e=>e.toFixed(2)),F(te,`specular`,`Specular`,0,2,.02,e=>e.toFixed(2));let V=M(`Lighting & Wind`),ie=document.createElement(`label`);ie.className=`color-cell`,ie.style.marginBottom=`9px`;let ae=document.createElement(`span`);ae.textContent=`Key Light Color`;let H=document.createElement(`input`);H.type=`color`,H.value=dt(t.keyColor,`#fff7ed`),H.setAttribute(`aria-label`,`Key Light Color`),H.addEventListener(`input`,()=>{let e=dt(H.value,t.keyColor||`#fff7ed`);t.keyColor=e,n(`keyColor`,e)}),ie.appendChild(ae),ie.appendChild(H),V.appendChild(ie),A.keyColor=H,F(V,`lightAngle`,`Key Light Angle`,-180,180,1,e=>`${Math.round(e)}°`),F(V,`lightIntensity`,`Key Intensity`,.2,2.5,.05,e=>e.toFixed(2)),F(V,`rimIntensity`,`Rim Scatter`,0,2.5,.05,e=>e.toFixed(2)),F(V,`windStrength`,`Wind Breeze`,0,2.5,.05,e=>e.toFixed(2));let oe=M(`Recording & Performance`);oe.style.display=`none`,oe.setAttribute(`aria-hidden`,`true`);let se=!1,ce=document.createElement(`button`);ce.type=`button`,ce.className=`action-btn perf-toggle-btn`,ce.textContent=`⏺ Record Mode (60 FPS): OFF`,ce.setAttribute(`aria-label`,`Toggle 60 FPS recording optimization`),ce.addEventListener(`click`,()=>{se=!se,ce.textContent=se?`⏺ Record Mode: 60 FPS ON`:`⏺ Record Mode (60 FPS): OFF`,ce.classList.toggle(`active`,se),n(`toggleRecordMode`,se)}),oe.appendChild(ce);let le=document.createElement(`div`);le.className=`dpr-selector-row`;let ue=[{label:`1x (Fast/Record)`,val:`1x`},{label:`1.5x`,val:`1.5x`},{label:`2x (Retina)`,val:`2x`}],de={};ue.forEach(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`dpr-pill-btn`,t.textContent=e.label,e.val===`2x`&&t.classList.add(`active`),t.addEventListener(`click`,()=>{Object.values(de).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),n(`setDPR`,e.val)}),de[e.val]=t,le.appendChild(t)}),oe.appendChild(le);let U=!0,fe=document.createElement(`button`);fe.type=`button`,fe.className=`action-btn active`,fe.textContent=`🛡 Auto-Protect 60 FPS: ON`,fe.addEventListener(`click`,()=>{U=!U,fe.textContent=U?`🛡 Auto-Protect 60 FPS: ON`:`🛡 Auto-Protect 60 FPS: OFF`,fe.classList.toggle(`active`,U),n(`toggleAutoFPSGuard`,U)}),oe.appendChild(fe);let pe=M(`AR Camera Controls`);pe.className=`ui-section ar-section`,pe.style.display=t.environment===`ar`?`block`:`none`;let me=document.createElement(`div`);me.className=`ar-controls-wrap`;let W=document.createElement(`div`);W.className=`ar-status-row`;let he=document.createElement(`span`);he.className=`ar-status-dot`;let ge=document.createElement(`span`);ge.className=`ar-status-text`,ge.textContent=`Ready for AR Camera`,W.appendChild(he),W.appendChild(ge),me.appendChild(W);let _e=document.createElement(`div`);_e.className=`ar-plane-row`;let G=document.createElement(`div`);G.className=`ar-plane-info`;let K=document.createElement(`span`);K.className=`ar-plane-dot`;let ve=document.createElement(`span`);ve.className=`ar-plane-text`,ve.textContent=`Estimating plane from video...`,G.appendChild(K),G.appendChild(ve);let ye=document.createElement(`span`);ye.className=`ar-plane-badge`,ye.textContent=`0 pts`,_e.appendChild(G),_e.appendChild(ye),me.appendChild(_e);let be=document.createElement(`div`);be.className=`ar-plane-row`;let xe=document.createElement(`div`);xe.className=`ar-plane-info`;let Se=document.createElement(`span`);Se.className=`ar-plane-dot`,Se.style.background=`#fffdf7`,Se.style.boxShadow=`0 0 6px rgba(253, 224, 71, 0.8)`;let Ce=document.createElement(`span`);Ce.className=`ar-plane-text`,Ce.textContent=`Light Est: 5200K · 100% · -32°`,xe.appendChild(Se),xe.appendChild(Ce);let we=document.createElement(`span`);we.className=`ar-plane-badge`,we.textContent=`#fffdf7`,be.appendChild(xe),be.appendChild(we),me.appendChild(be);let Te=document.createElement(`div`);Te.className=`action-row`;let Ee=!0,Oe=document.createElement(`button`);Oe.type=`button`,Oe.className=`action-btn active`,Oe.textContent=`Tap to Place: ON`,Oe.addEventListener(`click`,()=>{Ee=!Ee,Oe.textContent=Ee?`Tap to Place: ON`:`Tap to Place: OFF`,Oe.classList.toggle(`active`,Ee),n(`arToggleTapPlace`,Ee)});let Ae=!0,je=document.createElement(`button`);je.type=`button`,je.className=`action-btn active`,je.textContent=`Light Est: ON`,je.addEventListener(`click`,()=>{Ae=!Ae,je.textContent=Ae?`Light Est: ON`:`Light Est: OFF`,je.classList.toggle(`active`,Ae),n(`arToggleLightEst`,Ae)});let Me=document.createElement(`button`);Me.type=`button`,Me.className=`action-btn`,Me.textContent=`Reset`,Me.addEventListener(`click`,()=>{n(`arResetPosition`,!0)}),Te.appendChild(Oe),Te.appendChild(je),Te.appendChild(Me),me.appendChild(Te);let Ne=document.createElement(`div`);Ne.className=`action-row`;let Pe=document.createElement(`button`);Pe.type=`button`,Pe.className=`action-btn`,Pe.textContent=`Mirror: ON`,Pe.addEventListener(`click`,()=>{n(`arToggleMirror`,!0)});let Fe=document.createElement(`button`);Fe.type=`button`,Fe.className=`action-btn`,Fe.textContent=`Flip / Retry Cam`,Fe.addEventListener(`click`,()=>{n(`arFlipCamera`,!0)}),Ne.appendChild(Pe),Ne.appendChild(Fe),me.appendChild(Ne),pe.appendChild(me);function Ie(e){let n=!!e;t.gpuFurEnabled=n,o.classList.toggle(`active`,n),o.setAttribute(`aria-pressed`,String(n)),c.textContent=n?`WebGPU Fur: ON`:`WebGL Mode: ON`,B.classList.toggle(`active`,!n),B.setAttribute(`aria-pressed`,String(!n)),z.classList.toggle(`active`,n),z.setAttribute(`aria-pressed`,String(n)),k.furDensity&&(k.furDensity.valSpan.textContent=k.furDensity.formatFn(t.furDensity))}o.addEventListener(`click`,()=>{let e=!t.gpuFurEnabled;Ie(e),n(`toggleGPUFur`,e)}),B.addEventListener(`click`,()=>{t.gpuFurEnabled&&(Ie(!1),n(`toggleGPUFur`,!1))}),z.addEventListener(`click`,()=>{t.gpuFurEnabled||(Ie(!0),n(`toggleGPUFur`,!0))}),Ie(!!t.gpuFurEnabled);function Le(e){let t=ke(e,`studio`);Object.keys(i).forEach(e=>{let n=e===t;i[e].classList.toggle(`active`,n),i[e].setAttribute(`aria-selected`,String(n))}),Object.keys(j).forEach(e=>{let n=e===t;j[e].classList.toggle(`active`,n),j[e].setAttribute(`aria-selected`,String(n))});let n=De.find(e=>e.id===t);n&&m&&(m.textContent=n.name),pe&&(pe.style.display=t===`ar`?`block`:`none`)}return{syncUI(){Object.keys(k).forEach(e=>{k[e].input.value=String(t[e]),k[e].valSpan.textContent=k[e].formatFn(t[e])}),Object.keys(A).forEach(e=>{A[e].value=t[e]}),Le(t.environment||`studio`),Ie(!!t.gpuFurEnabled)},setGPUFurEnabled(e){Ie(!!e)},setActiveEnvironment(e){let n=ke(e,`studio`);t.environment=n,Le(n)},setARStatus(e,t){ge.textContent=String(e||``),he.classList.toggle(`live`,!!t)},setARPlaneStatus(e,t,n,r){let i=Math.round((n||.9)*100);ve.textContent=`${e} (${i}% conf)`,ye.textContent=`${r||0} pts`},setARLightStatus(e){if(!e)return;let n=dt(e.keyColor,`#fffdf7`);e.isManualReset?(Se.style.background=`#94a3b8`,Se.style.boxShadow=`none`,Ce.textContent=`Light Est: OFF (Manual Studio Light)`,we.textContent=`MANUAL`):(Se.style.background=n,Se.style.boxShadow=`0 0 8px ${n}`,Ce.textContent=`Webcam Light: ${e.kelvin||5200}K · ${e.luminancePct||100}% · ${Math.round(e.lightAngle||0)}°`,we.textContent=n),A.keyColor&&(A.keyColor.value=n),[`lightAngle`,`lightIntensity`,`rimIntensity`].forEach(e=>{k[e]&&t[e]!==void 0&&(k[e].input.value=String(t[e]),k[e].valSpan.textContent=k[e].formatFn(t[e]))})},setLightEstActive(e){Ae=!!e,je.textContent=Ae?`Light Est: ON`:`Light Est: OFF`,je.classList.toggle(`active`,Ae)},setSurfaceTrackedStatus(e,t){e?(K.style.background=`#4ade80`,K.style.boxShadow=`0 0 6px rgba(74, 222, 128, 0.8)`,ye.textContent=`${t}% lock`,ye.style.color=`#86efac`,ye.style.borderColor=`#4ade80`):(K.style.background=`#38bdf8`,K.style.boxShadow=`0 0 6px rgba(56, 189, 248, 0.7)`,ye.style.color=`#7dd3fc`,ye.style.borderColor=`rgba(56, 189, 248, 0.35)`)},setTapPlaceActive(e){Ee=!!e,Oe.textContent=Ee?`Tap to Place: ON`:`Tap to Place: OFF`,Oe.classList.toggle(`active`,Ee)},setMirrorLabel(e){Pe.textContent=e?`Mirror: ON`:`Mirror: OFF`}}}var mt=document.getElementById(`canvas-container`),ht=document.getElementById(`ui-root`),gt=document.getElementById(`hud-hint`);gt&&(gt.textContent=`Drag across Mochi-Puff to pet & comb fur · Click creature to boop · Orbit with mouse`);var _t=new URLSearchParams(window.location.search),vt=_t.get(`gpuFur`)!==`0`&&_t.get(`mode`)!==`webgl`,q={...ft[0],keyColor:`#fff7ed`,lightAngle:-74,lightIntensity:1.35,rimIntensity:1.35,windStrength:.95,environment:`studio`,gpuFurEnabled:vt},J=new I({antialias:!0,powerPreference:`high-performance`,alpha:!0});J.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),J.setSize(window.innerWidth,window.innerHeight),J.toneMapping=4,J.toneMappingExposure=1.08,J.shadowMap.enabled=!0,J.shadowMap.type=2,mt.appendChild(J.domElement);var yt=new a,Y=new s(42,window.innerWidth/window.innerHeight,.1,80);Y.position.set(0,.45,6.4);var X=new te(Y,J.domElement);X.enableDamping=!0,X.dampingFactor=.06,X.minDistance=2.6,X.maxDistance=15,X.maxPolarAngle=Math.PI*.62,X.target.set(0,.05,0);var Z=new j(`#fff7ed`,q.lightIntensity*1.4);Z.castShadow=!0,Z.shadow.mapSize.set(1024,1024),Z.shadow.bias=-5e-4,Z.shadow.radius=2.5,Z.shadow.camera.left=-2.2,Z.shadow.camera.right=2.2,Z.shadow.camera.top=2.2,Z.shadow.camera.bottom=-2.2,Z.shadow.camera.near=.5,Z.shadow.camera.far=10,Z.shadow.camera.updateProjectionMatrix(),yt.add(Z);var bt=new j(`#c4b5fd`,q.rimIntensity*1.2);bt.position.set(-2.4,1.8,-3.2),yt.add(bt);var xt=new ae(`#f5d0fe`,`#1e1b4b`,.85);yt.add(xt);var Q=fe();yt.add(Q.root);var St=K(J);q.gpuFurEnabled&&!St.isGPGPUActive&&(q.gpuFurEnabled=!1);var Ct=Ee(Q.bodyGeometry,q);Q.root.add(Ct.shellMesh),Q.root.add(Ct.strandMesh);var wt=ct({scene:yt,renderer:J,container:mt,keyLight:Z,rimLight:bt,hemiLight:xt,furSystem:Ct,camera:Y});function Tt(){let e=q.lightAngle*Math.PI/180,t=Math.sin(e)*2.8,n=2.1,r=Math.cos(e)*2.8;Z.position.set(t,n,r),Z.intensity=q.lightIntensity*1.35,bt.intensity=q.rimIntensity*1.15,q.keyColor&&(Z.color.set(q.keyColor),Ct.sharedUniforms.uKeyLightColor.value.set(q.keyColor)),Ct.sharedUniforms.uKeyLightDir.value.set(t,n,r).normalize(),Ct.sharedUniforms.uKeyLightIntensity.value=q.lightIntensity,Ct.sharedUniforms.uRimIntensity.value=q.rimIntensity,Q.skinMaterial.color.set(q.baseColor).multiplyScalar(.55)}function Et(e){let t=e===`highrise`,n=e===`ar`,r=t||n?.25:1,i=t?-.14:0,a=t?.42:0;Q.setEnvironmentScale(r,i,a);let o=window.matchMedia(`(max-width: 768px)`).matches,s=window.innerWidth/Math.max(1,window.innerHeight),c=o?Math.max(1.45,Math.min(1.95,.82/Math.max(.42,s))):1;if(n){let e=-.94*(1-r)+.05*r;X.target.set(0,e,0),Y.position.set(0,.35,6.2*c),X.minDistance=1.4,X.maxDistance=14*c,X.update()}else{let e=-.94*(1-r)+.05*r;X.target.set(i,e,a),Y.position.set(i,e+.4*r,a+6.4*r*c),X.minDistance=2.6*r,X.maxDistance=15*r*c,X.update()}}function Dt(e){let t=q.environment;q.environment=e,Q!==void 0&&Q.resetPlacement&&(t===`ar`&&e!==`ar`||e!==`ar`&&Q.isPlaced&&Q.isPlaced())&&Q.resetPlacement(!1);let n=wt.setEnvironment(e),r=Ct.sharedUniforms;n&&(n.keyColor!==void 0&&(q.keyColor=n.keyColor),q.lightAngle=n.lightAngle,q.lightIntensity=n.lightIntensity,q.rimIntensity=n.rimIntensity,q.windStrength=n.windStrength,r.uWindStrength.value=n.windStrength),Et(e),Tt(),gt&&(gt.textContent=e===`ar`?`AR Active: Tap screen to place Mochi on detected surface · Pet or boop him · Drag to orbit`:`Drag across Mochi-Puff to pet & comb fur · Click creature to boop · Orbit with mouse`)}var Ot=new Set([`studio`,`meadow`,`highrise`,`ar`]),kt=new URLSearchParams(window.location.search).get(`env`);Dt(kt&&Ot.has(kt)?kt:q.environment);var At=pt(ht,q,(e,t)=>{let n=Ct.sharedUniforms;switch(e){case`environment`:Dt(t),At.syncUI();break;case`toggleGPUFur`:{let e=!!t;q.gpuFurEnabled=e,Ct.setGPUFurEnabled(e),At.setGPUFurEnabled(e),gt&&(gt.textContent=e?`WebGPU Fur ON (Default) · 64 Volumetric Shells + 60,000 3D Strands + GPGPU Verlet Physics`:`WebGL Mode ON · Lightweight Analytical WebGL Fur · Toggle WebGPU Fur anytime`);break}case`arToggleMirror`:{let e=wt.toggleMirror();At.setMirrorLabel(e);break}case`arFlipCamera`:wt.flipCamera();break;case`furLength`:n.uFurLength.value=t;break;case`furDensity`:Ct.updateDensity(t);break;case`clumping`:n.uClumping.value=t;break;case`curliness`:n.uCurliness.value=t;break;case`baseColor`:n.uBaseColor.value.set(t),Q.skinMaterial.color.set(t).multiplyScalar(.55);break;case`tipColor`:n.uTipColor.value.set(t);break;case`roughness`:n.uRoughness.value=t;break;case`specular`:n.uSpecular.value=t;break;case`keyColor`:case`lightAngle`:case`lightIntensity`:case`rimIntensity`:Tt();break;case`windStrength`:n.uWindStrength.value=t;break;case`toggleRecordMode`:Ut=!!t,Ut?(Ht=1,J.setPixelRatio(1),document.body.classList.add(`record-mode`),Ct.updateDensity(.48),gt&&(gt.textContent=`Record Mode ON · 1x DPR · 60 FPS Lock`)):(Ht=Vt,J.setPixelRatio(Vt),document.body.classList.remove(`record-mode`),Ct.updateDensity(q.furDensity||.75));break;case`setDPR`:Vt=t===`1x`?1:t===`1.5x`?1.5:Math.min(window.devicePixelRatio||1,2),Ht=Vt,J.setPixelRatio(Ht);break;case`toggleAutoFPSGuard`:Wt=!!t;break;case`arToggleTapPlace`:jt=!!t;break;case`arToggleLightEst`:{let e=!!t;wt.setLightEstimationEnabled(e),gt&&(gt.textContent=e?`AR Light Estimation ON · Sampling webcam color temperature, key direction & brightness`:`AR Light Estimation OFF · Restored neutral studio AR lighting (sliders unlocked)`);break}case`arResetPosition`:Q.resetPlacement(),wt.resetARAnchor(),gt&&(gt.textContent=`Mochi reset to center position · Tap screen to place on detected surface`)}}),jt=!0;wt.onARStatusChange((e,t)=>{At.setARStatus(e,t)}),wt.onPlaneDetected(e=>{At.setARPlaneStatus(e.surfaceType,e.planeY,e.confidence,e.featureCount)}),wt.onLightEstimated(e=>{q.environment===`ar`&&(e.isManualReset||wt.isLightEstimationEnabled())&&(q.keyColor=e.keyColor,q.lightAngle=e.lightAngle,q.lightIntensity=e.lightIntensity,q.rimIntensity=e.rimIntensity,Tt(),At.setARLightStatus(e))});var Mt=new v,Nt=new e(0,0),Pt=new O(0,0,2),Ft=new O(0,0,2),It=new O(0,0,0),Lt=!1,Rt={x:0,y:0},zt=0;function Bt(e){return!!(e.target&&typeof e.target.closest==`function`&&(e.target.closest(`#ui-root`)||e.target.closest(`#page-nav`)||e.target.closest(`#scene-nav`)||e.target.closest(`#mobile-controls-btn`)||e.target.closest(`#mobile-sheet-backdrop`)))}window.addEventListener(`pointermove`,e=>{if(Bt(e)){Lt=!1;return}Nt.x=e.clientX/window.innerWidth*2-1,Nt.y=-(e.clientY/window.innerHeight)*2+1,Mt.setFromCamera(Nt,Y);let t=Mt.intersectObject(Q.bodyMesh,!1);t.length>0?(Ft.copy(Pt),Pt.copy(t[0].point),Q.root.worldToLocal(Pt),Lt&&It.subVectors(Pt,Ft).multiplyScalar(32),Lt=!0,mt.style.cursor=`pointer`,q.environment===`ar`&&wt.updateARCursor(Nt.x,Nt.y,!1)):(Lt=!1,It.multiplyScalar(.5),mt.style.cursor=`grab`,q.environment===`ar`&&jt&&wt.updateARCursor(Nt.x,Nt.y,!0))}),window.addEventListener(`pointerdown`,e=>{Rt.x=e.clientX,Rt.y=e.clientY,Bt(e)||Lt&&(X.enabled=!1)}),window.addEventListener(`pointerup`,e=>{if(X.enabled=!0,Math.hypot(e.clientX-Rt.x,e.clientY-Rt.y)<6){if(Bt(e))return;if(Lt)Q.triggerBoop(),zt=1;else if(q.environment===`ar`&&jt){let e=wt.estimatePlaneAt(Nt.x,Nt.y);e&&e.point&&(Nt.set(0,0),Q.placeAt(e.point,e.normal,!0,Y.position),wt.triggerPlacementPulse(e.point),gt&&(gt.textContent=`Placed Mochi on ${e.surfaceType} · Estimated Depth: ${e.depth.toFixed(2)}m (${Math.round(e.confidence*100)}% conf)`))}}});var Vt=Math.min(window.devicePixelRatio||1,2),Ht=Vt,Ut=!1,Wt=!1,Gt=0,Kt=0,qt=window.matchMedia(`(max-width: 768px)`).matches;window.addEventListener(`resize`,()=>{Y.aspect=window.innerWidth/window.innerHeight,Y.updateProjectionMatrix(),J.setPixelRatio(Ht),J.setSize(window.innerWidth,window.innerHeight);let e=window.matchMedia(`(max-width: 768px)`).matches;(e||e!==qt)&&(qt=e,Et(q.environment))});var Jt=new re,Yt=0,Xt=new O(0,0,0),Zt=new O(0,0,0),Qt=new O(0,0,0);function $t(){requestAnimationFrame($t);let e=Math.min(Jt.getDelta(),.033);Yt+=e,Wt&&!Ut&&(e>.024?(Gt++,Kt=0,Gt>45&&Ht>1&&(Ht=1,J.setPixelRatio(1),Gt=0,gt&&(gt.textContent=`Auto-60 FPS Guard: Optimized resolution for screen recording / performance`))):e<.018&&(Kt++,Kt>300&&Ht<Vt&&(Ht=Vt,J.setPixelRatio(Vt),Kt=0))),X.update(),zt>.001?zt*=Math.exp(-e*2.8):zt=0,It.multiplyScalar(Math.exp(-e*12)),Q.update(e,Nt,Y.position,q.environment===`ar`),wt.update(Yt,q.windStrength,Q.root);let t=St.fallbackTexture;q.gpuFurEnabled?t=St.step({time:Yt,dt:e,windStrength:q.windStrength,creatureVelocity:Q.animState.velocity,creatureAngularVel:Q.animState.angularVelocity,pointerLocalPos:Pt,pointerVelocity:It,pointerActive:Lt,boopShockwave:zt}):(Qt.set(0,-.32,0),Qt.addScaledVector(Q.animState.velocity,-1.65),Lt&&Qt.addScaledVector(It,.85),Qt.addScaledVector(Xt,-24),Zt.addScaledVector(Qt,e),Zt.multiplyScalar(Math.exp(-5.5*e)),Xt.addScaledVector(Zt,e),Xt.lengthSq()>.64&&Xt.normalize().multiplyScalar(.8));let n=Ct.sharedUniforms;n.uPhysicsTex.value=t,n.uTime.value=Yt,n.uPointerLocalPos.value.copy(Pt),n.uPointerActive.value=+!!Lt,n.uWebGLInertia.value.copy(Xt),n.uBoopShockwave.value=zt,J.render(yt,Y)}$t();