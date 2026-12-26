(()=>{const l=THREE,E="#0b0910";GB.encreU={uRes:{value:new l.Vector2(1280,720)}};const C=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`,N=e=>{const o=e.name||"";return o==="peau"?0:/^(oeil)$/.test(o)?4:/^(cils|sourcils)$/.test(o)?5:/^(dents|langue)$/.test(o)?6:/cheveux|poil|meche|natte|tresse|barbe|chignon|duvet/.test(o)?2:e.metalness>.5||/gant|botte|bottine|chauss|soulier|cuir|casque|kote|metal|orf|orp|_or/.test(o)?3:1},B=(e,o,a,r,f)=>{const u=N(e),g=o.kit.u,b=e.emissive&&e.emissiveIntensity*Math.max(e.emissive.r,e.emissive.g,e.emissive.b)>.3,v=new l.MeshPhongMaterial({color:e.color?e.color.clone():"#888",map:e.map||null,side:e.side,transparent:u===5?!0:e.transparent,opacity:e.opacity,alphaTest:u===5?.22:e.alphaTest,depthWrite:e.depthWrite,vertexColors:e.vertexColors,shininess:1});u===0&&e.normalMap&&(v.normalMap=e.normalMap,v.normalScale.setScalar(2.4)),v.name=e.name,v.fog=!1,b&&u!==4&&(v.emissive.copy(e.emissive),v.emissiveMap=e.emissiveMap,v.emissiveIntensity=1);const y=/^poil/.test(e.name||"")?e.userData.av0||e.onBeforeCompile:null;return v.onBeforeCompile=(t,i)=>{y&&y(t,i),Object.assign(t.uniforms,{uFlash:g.uFlash,uFlashCol:g.uFlashCol,uE:{value:new l.Vector4(u,a,b&&u!==4?1:0,0)},uTe:{value:r},uL:o.encL,uIr:o.encI},f,GB.encreU,GB.evUni?GB.evUni(g):{}),t.vertexShader=`varying vec3 vOP;varying float vTe;uniform vec4 uE,uTe;uniform vec3 uY0,uY1;uniform float uYk;
`+t.vertexShader.replace("#include <morphtarget_vertex>",`#include <morphtarget_vertex>
if(uE.x<.5||uE.x>3.5&&uE.x<5.5){vec3 pw=transformed*uE.y;for(int i=0;i<2;i++){vec3 ce=i==0?uY0:uY1;vec3 dv=pw-ce;float w=exp(-dot(dv,dv)/(.026*.026));pw+=dv*vec3(uYk*.8,uYk,0.)*w;}transformed=pw/uE.y;}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vTe=0.;if(uE.x<.5){vec3 dt=(position*uE.y-uTe.xyz);float lt=length(dt/vec3(.092,.135,.115));vTe=1.-smoothstep(1.05,1.25,lt);objectNormal=normalize(mix(objectNormal,normalize(dt/vec3(.8,1.3,1.)),.58*vTe));}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOP=position*uE.y;`);const c=/uniform float uFlash/.test(t.fragmentShader);t.fragmentShader=(c?"":"uniform float uFlash;uniform vec3 uFlashCol;")+`uniform vec4 uE,uIr;uniform vec3 uL,uY0,uY1;uniform vec2 uRes;varying vec3 vOP;varying float vTe;
`+C+`
`+(GB.evGL||"")+t.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
        vec4 tx=texture2D(map,vMapUv);float lb=log2(float(textureSize(map,0).x)/2048.);vec3 dou=uE.x<.5?mix(texture2D(map,vMapUv,max(.5,4.+lb)).rgb,texture2D(map,vMapUv,max(1.,7.5+lb)).rgb,.72):texture2D(map,vMapUv,max(.4,3.2+lb)).rgb;float det=dot(tx.rgb,vec3(.33))/max(.004,dot(dou,vec3(.33)));
        diffuseColor.a*=tx.a;if(uE.x<1.5||uE.x>2.5&&uE.x<3.5){vec3 mi=texture2D(map,vMapUv,max(0.,.7+lb)).rgb;float ec=length(mi-dou)/(.05+length(dou));if(uE.x>.5){float ml=max(mi.r,max(mi.g,mi.b))+.004,mq=pow(floor(pow(ml,.45)*5.+.5)/5.,2.22);mi=mix(mi,mi*mq/ml,.7);}diffuseColor.rgb*=uE.x<.5?dou:mix(dou,mi,smoothstep(.16,.34,ec));}else diffuseColor.rgb*=tx.rgb;
        #endif`).replace("#include <color_fragment>","").replace("#include <opaque_fragment>",`{
        float ao=1.;
        #if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)
        ao=vColor.g;
        #endif
        #ifndef USE_MAP
        #define det 1.
        #endif
        vec3 c=diffuseColor.rgb;float G=uE.x,H=uRes.y;vec2 fc=gl_FragCoord.xy;vec3 N=normalize(normal),V=normalize(vViewPosition);float ndv=dot(N,V),h=dot(N,normalize(uL))*.5+.5;
        float l=dot(c,vec3(.3,.59,.11));vec3 INKC=vec3(.0034,.0026,.0052),o;
        /* points de trame à 45°, hachures en biseau au bord des ombres */
        float pas=max(3.2,H/168.);vec2 q=mat2(.7071,-.7071,.7071,.7071)*fc/pas;float pt=length(fract(q)-.5);float ha=abs(fract(dot(fc,vec2(.86,.5))/(pas*1.7)+n3(vOP*9.)*.8)-.5)*2.;
        float br=n3(vOP*13.),bg=n3(vOP*4.5+7.);
        if(G<.5){ /* peau */
          c=pow(max(c,vec3(0.)),vec3(.80))*1.16;l=dot(c,vec3(.3,.59,.11));c=max(vec3(0.),mix(vec3(l),c,1.18));vec3 om=c*vec3(.70,.50,.46);float k=h-(1.-ao)*.35;k=mix(k+(br-.5)*.05,k+.05,vTe);
          float s1=mix(.60,.47,vTe),s0=mix(.35,.22,vTe);o=c;if(k<s1){float t=(s1-k)/(s1-s0);o=pt<.20+.34*t?om:c;if(t>.62)o=pt<.46?om:mix(c,om,.55);}if(k+(ha-.5)*.10<s0)o=INKC;
          #ifdef USE_NORMALMAP
          {float mu=dot(normalize(vNormal)-N,normalize(uL))*(1.-vTe);if(mu>.11&&k<.86)o=pt<.42?om:mix(c,om,.5);if(mu+(ha-.5)*.05>.24&&k<.80)o=INKC;}
          #endif
          #ifdef USE_MAP
          if(vTe<.6){float lo=dot(textureLod(map,vMapUv,max(1.6,6.2+lb)).rgb,vec3(.33)),mi=dot(textureLod(map,vMapUv,max(0.,3.4+lb)).rgb,vec3(.33))/max(.004,lo);if(mi<.90&&k<.95)o=pt<.40?om:o;if(mi<.70)o=mix(c,om,.8);if(mi<.55)o=INKC;}
          #endif
          float fr=mix(.30+.12*bg,.17,vTe);if(ndv<fr*.72&&uE.w<.5)o=INKC;
          if(det<mix(.62,.60,vTe))o=mix(o,INKC,smoothstep(mix(.62,.60,vTe),mix(.45,.46,vTe),det)*.92);
        }else if(G<1.5){ /* tissu : plis à la plume */
          c=pow(max(c,vec3(0.)),vec3(.86))*1.22;l=dot(c,vec3(.3,.59,.11));c=max(vec3(0.),mix(vec3(l),c,1.25));if(l<.02)c=mix(c,vec3(.020,.021,.030),.75);vec3 om=l<.05?c*.42:c*vec3(.50,.46,.58);
          vec3 p=vOP*vec3(8.5,3.1,8.5);p+=1.6*vec3(n3(vOP*3.),n3(vOP*3.+5.),n3(vOP*3.+9.));float na=n3(p),nb=n3(p*1.9+3.),a=1.-abs(2.*na-1.),b=1.-abs(2.*nb-1.);vec2 ga=vec2(dFdx(na),dFdy(na)),gb=vec2(dFdx(nb),dFdy(nb));float va=smoothstep(.45,.95,abs(dot(normalize(ga+1e-7),vec2(.92,.39)))),vb=smoothstep(.55,.95,abs(dot(normalize(gb+1e-7),vec2(.92,.39))));float zone=smoothstep(.34,.62,bg);
          float k=h-(1.-ao)*.45-(a-.6)*.16*zone;float s1=.60,s0=.36;o=c;if(k<s1){float t=(s1-k)/(s1-s0);o=pt<.22+.34*t?om:c;if(t>.5)o=om;}
          if(k+(ha-.5)*.11<s0)o=INKC;float ta=mix(1.0,.945-.05*(1.-h),va),tb=mix(1.0,.965,vb);float tr=max(smoothstep(ta,ta+.015,a),smoothstep(tb,tb+.015,b)*step(.5,bg));o=mix(o,INKC,tr*zone*step(h,.86));
          if(ndv<.24+.16*bg)o=INKC;if(l>.35&&k>s1&&det<.8)o=mix(o,om,.6);
        }else if(G<2.5){ /* cheveux : noir, mèches en reflet */
          float S=0.;
          #ifdef USE_MAP
          S=n3(vec3(vMapUv.x*46.,vMapUv.y*2.2,3.));
          #else
          S=n3(vOP*vec3(60.,8.,60.));
          #endif
          bool fonce=l<.12;vec3 cl=fonce?mix(vec3(.10,.125,.19),c*3.2,.35):pow(c,vec3(.8))*1.25;o=fonce?INKC*1.2:cl*vec3(.42,.38,.46);float k=h+(S-.5)*.62;if(k>(fonce?.97:.55))o=cl;if(k>(fonce?1.10:.93))o=fonce?vec3(.42,.48,.62):min(vec3(1.),cl*1.5);if(S<.22||ndv<.16)o=INKC;
        }else if(G<3.5){ /* cuir, métal : reflet net */
          c=pow(max(c,vec3(0.)),vec3(.86))*1.2;l=dot(c,vec3(.3,.59,.11));vec3 om=c*vec3(.45,.42,.52);float k=h-(1.-ao)*.35;o=c;if(k<.60)o=pt<.3+.3*(.6-k)*4.?om:c;if(k<.48)o=om;if(k+(ha-.5)*.10<.34)o=INKC;float sp=dot(reflect(-V,N),normalize(uL));if(sp>.90)o=mix(c,vec3(1.),.72);if(ndv<.27+.1*bg)o=INKC;
        }else if(G<4.5){ /* œil */
          vec3 e0=vOP-uY0,e1=vOP-uY1,e=dot(e0,e0)<dot(e1,e1)?e0:e1;vec2 y=e.xy+vec2(uIr.w,.0006);float d=length(y*vec2(1.,.86));o=vec3(.92,.91,.88);if(e.y>.0030)o*=.42;if(d<.0068)o=INKC;if(d<.0059)o=mix(uIr.rgb*1.25,uIr.rgb*.22,step(-.0004,y.y));if(d<.0027)o=INKC;if(length(y-vec2(-.0024,.0022))<.0016)o=vec3(1.);
        }else if(G<5.5){o=INKC;}else{o=b_(c);}
        if(uE.z>.5)o=max(o,emissive*1.05);
        ${GB.evOut||""}
        o*=1.+uFlashCol*uFlash*.35;if(G>4.5&&G<5.5)diffuseColor.a=smoothstep(.12,.42,diffuseColor.a);outgoingLight=max(o,vec3(0.));}
        #include <opaque_fragment>`).replace("o=b_(c)","o=l>.25?vec3(.93,.91,.86):c*.7")},v.customProgramCacheKey=()=>"encre"+(y?"p":""),v},z=(e,o,a)=>{const r=new l.MeshBasicMaterial({color:E,side:l.BackSide,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:8});return r.onBeforeCompile=f=>{Object.assign(f.uniforms,GB.encreU,{uS:{value:o},uE:{value:new l.Vector4(0,o,0,0)}},a||{}),f.vertexShader=`uniform vec2 uRes;uniform float uS;uniform vec4 uE;uniform vec3 uY0,uY1;uniform float uYk;
`+C+`
varying float vPr;float pre=0.;
`+(a?f.vertexShader.replace("#include <morphtarget_vertex>",`#include <morphtarget_vertex>
{vec3 pw=transformed*uE.y;for(int i=0;i<2;i++){vec3 ce=i==0?uY0:uY1;vec3 dv=pw-ce;float w=exp(-dot(dv,dv)/(.026*.026));pre=max(pre,exp(-dot(dv,dv)/(.030*.030)));pw+=dv*vec3(uYk*.8,uYk,0.)*w;}transformed=pw/uE.y;}`):f.vertexShader).replace("#include <project_vertex>",`#include <project_vertex>
    {vec3 nn=normalMatrix*objectNormal;vec2 d=(projectionMatrix*vec4(nn,0.)).xy*uRes;float w=gl_Position.w,ep=uRes.y*.0031*clamp(3.4/w,.55,2.2)*(.55+.95*n3(position*uS*7.));vPr=pre;gl_Position.xy+=d/max(length(d),1e-5)*2.*ep/uRes*w;}`).replace(/#if defined \( ?USE_ENVMAP ?\) \|\| defined \( ?USE_SKINNING ?\)/,"#if 1"),f.fragmentShader=`varying float vPr;
`+f.fragmentShader.replace("void main() {",`void main() {
if(vPr>.38)discard;`)},r.customProgramCacheKey=()=>"coque2"+(a?"y":""),r};GB.solEncre=(e,o)=>{const a=new l.MeshLambertMaterial({color:"#fff"});return a.onBeforeCompile=r=>{Object.assign(r.uniforms,o,GB.encreU,{s1:{value:new l.Color(e.sol)},s2:{value:new l.Color(e.sol2)},dl:{value:e.d||0}}),r.vertexShader=`varying vec3 wP;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wP=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`uniform vec3 s1,s2,eCol;uniform float dl,fl;uniform vec2 uRes;varying vec3 wP;
`+C+`
  float ns(vec2 p){return n3(vec3(p,1.7));}
`+r.fragmentShader.replace("#include <opaque_fragment>",`{
    vec2 p=wP.xz,fc=gl_FragCoord.xy;float D=length(wP-cameraPosition),px=D/uRes.y*1.35,sm=getShadowMask();float pas=max(3.2,uRes.y/168.);vec2 q=mat2(.7071,-.7071,.7071,.7071)*fc/pas;float pt=length(fract(q)-.5);
    vec3 INKC=vec3(.0034,.0026,.0052),c=s1;float z=ns(p*.22+3.)*.7+ns(p*.6)*.3;float zz=smoothstep(.50,.62,z);if(zz>.98)c=s2;else if(zz>.02&&pt<.12+.5*zz)c=s2;
    float ink=0.;
    if(dl>0.){vec2 g=p/dl;g+=.012*vec2(ns(p*1.3),ns(p*1.3+9.));vec2 fr=abs(fract(g)-.5);vec2 e=(.5-fr)*dl;float w=(.003+.009*ns(p*2.1+4.))+px*.45;ink=max(ink,max(step(e.x,w),step(e.y,w)));}
    {vec2 r=p*.55+1.3*vec2(ns(p*.7),ns(p*.7+5.));float a=abs(2.*ns(r*1.6)-1.),b=ns(p*.45+20.);float w=(.002+.011*ns(p*3.))+px*.35;ink=max(ink,step(a,w*1.5)*step(.60,b));}
    {float b=ns(p*.5+40.);vec2 d=vec2(.93,.36);float t=abs(fract(dot(p,vec2(-d.y,d.x))*7.+.5*ns(p*.8))-.5),k=ns(vec2(dot(p,d)*1.1,floor(dot(p,vec2(-d.y,d.x))*7.)*3.));ink=max(ink,step(t,.05+px*2.4)*step(.68,b)*step(.45,k)*step(D,16.));}
    ink*=1.-smoothstep(15.,23.,length(p));c=mix(c,INKC,ink);if(sm<.5)c=mix(INKC,c*vec3(.30,.26,.36),step(.42,pt)*.55);c=mix(c,eCol,smoothstep(17.,23.5,length(p)));outgoingLight=c*(1.+fl*.5);}
    #include <opaque_fragment>`).replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`)},a};const S=new Map;GB.encreObjet=e=>{if(GB.look!==2||!e||e.userData.enc)return e;if(S.has(e))return S.get(e);const o=new l.MeshBasicMaterial({color:e.color?e.color.clone():"#fff",map:e.map||null,vertexColors:e.vertexColors,side:e.side,transparent:e.transparent,opacity:e.opacity});o.userData.enc=1;const a=e.flatShading;return o.onBeforeCompile=r=>{Object.assign(r.uniforms,GB.encreU),r.vertexShader=`varying vec3 vP,vNn;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vP=-mvPosition.xyz;vNn=normalMatrix*normal;`),r.fragmentShader=`uniform vec2 uRes;varying vec3 vP,vNn;
`+r.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
vec4 tx=texture2D(map,vMapUv,2.5);diffuseColor*=tx;float det=dot(texture2D(map,vMapUv).rgb,vec3(.33))/max(.01,dot(tx.rgb,vec3(.33)));
#else
float det=1.;
#endif`).replace("#include <opaque_fragment>",`{vec3 N=${a?"normalize(cross(dFdx(vP),dFdy(vP)))*-1.":"normalize(vNn)"};if(dot(N,vP)<0.)N=-N;float h=dot(N,normalize(vec3(.4,.75,.55)))*.5+.5,pas=max(3.2,uRes.y/168.);vec2 q=mat2(.7071,-.7071,.7071,.7071)*gl_FragCoord.xy/pas;float pt=length(fract(q)-.5);vec3 c=pow(max(diffuseColor.rgb,vec3(0.)),vec3(.85))*1.25,o=c;vec3 om=c*vec3(.48,.42,.55),I=vec3(.0034,.0026,.0052);if(h<.72)o=pt<.34?om:c;if(h<.56)o=om;if(h<.36)o=I;if(det<.62)o=I;outgoingLight=o;}
    #include <opaque_fragment>`)},o.customProgramCacheKey=()=>"encobj"+(a?1:0),S.set(e,o),o};let P=null;GB.encreGroupe=e=>{if(GB.look!==2)return;const o=[];e.traverse(a=>{a.isMesh&&a.material&&(a.material.isMeshPhongMaterial||a.material.isMeshStandardMaterial||a.material.isMeshLambertMaterial)&&o.push(a)}),P=P||z(null,1);for(const a of o){if(a.material=GB.encreObjet(a.material),a.isInstancedMesh||a.geometry.attributes.position.count>6e3)continue;const r=new l.Mesh(a.geometry,P);r.userData.coque=1,r.castShadow=!1,a.add(r)}};const G={ivana:"#4f8fc4",victor:"#7fa3b8",kenza:"#a8641e",samia:"#7a4a1c",nina:"#4f9a5a",yuna:"#3f5a8a",brutus:"#5b8fa8",hikaru:"#46515e",lino:"#4f8f6a",sephora:"#c9a23a",marcel:"#6d8da0",lagz:"#38b6c9",kage:"#a02a22"};GB.encre=e=>{const o=e.body;if(!o.real_)return;o.root.updateMatrixWorld(!0),GB.unir&&o.model&&GB.unir(o),e.encL={value:new l.Vector3(.4,.7,.6)};{const t=new l.Color(G[e.id]||"#5a3a22");e.encI={value:new l.Vector4(t.r,t.g,t.b,0)}}const a=new Map,r=new l.Matrix4,f=new Map,u=[];o.root.updateMatrixWorld(!0),o.root.traverse(t=>{t.isMesh&&t.material&&!Array.isArray(t.material)&&(t.material.isMeshStandardMaterial||t.material.isMeshPhongMaterial)&&u.push(t)});const g=t=>{const i=Math.max(0,t.skeleton.bones.findIndex(c=>/head/i.test(c.name)));return new l.Matrix4().multiplyMatrices(t.skeleton.bones[i].matrixWorld,t.skeleton.boneInverses[i]).multiply(t.bindMatrix)};let b=null;{const t=u.find(i=>i.material.name==="oeil");if(t&&t.isSkinnedMesh){const i=t.geometry.attributes.position,c=[[9e9,-9e9],[9e9,-9e9]],p=[[9e9,-9e9],[9e9,-9e9]],d=[[9e9,-9e9],[9e9,-9e9]];let x=0;const s=i.count;for(let n=0;n<s;n++)x+=i.getX(n)/s;for(let n=0;n<s;n++){const M=i.getX(n)<x?0:1;[[c,i.getX(n)],[p,i.getY(n)],[d,i.getZ(n)]].forEach(([h,w])=>{h[M][0]=Math.min(h[M][0],w),h[M][1]=Math.max(h[M][1],w)})}const m=g(t);b=[0,1].map(n=>new l.Vector3((c[n][0]+c[n][1])/2,(p[n][0]+p[n][1])/2,(d[n][0]+d[n][1])/2).applyMatrix4(m))}}const v=(t,i)=>{const c={uY0:{value:new l.Vector3(9,9,9)},uY1:{value:new l.Vector3(9,9,9)},uYk:{value:.34}};if(b&&t.isSkinnedMesh){const p=g(t).invert();b.forEach((d,x)=>c["uY"+x].value.copy(d).applyMatrix4(p).multiplyScalar(i))}return c};for(const t of u){const i=t.material;let c=1;if(t.isSkinnedMesh&&t.geometry.attributes.skinIndex){r.multiplyMatrices(t.skeleton.bones[0].matrixWorld,t.skeleton.boneInverses[0]);const s=r.elements;c=Math.hypot(s[0],s[1],s[2])||1}let p=new l.Vector4(0,-99,0,0);if(i.name==="peau"){const s=t.geometry;s.computeBoundingBox();const m=s.attributes.position,n=s.boundingBox.max.y,M=.235/c;let h=0,w=0,_=9e9,I=-9e9;for(let k=0;k<m.count;k++)m.getY(k)>n-M&&(w+=m.getX(k),h++,_=Math.min(_,m.getZ(k)),I=Math.max(I,m.getZ(k)));p.set(w/h*c,n*c-.125,(_+I)/2*c,1)}const d=i.uuid;a.has(d)||a.set(d,B(i,e,c,p,v(t,c))),t.material=a.get(d);const x=N(i);if(x<4&&!/^poil/.test(i.name||"")&&!(i.alphaTest>0&&x===2)){const s=x===0,m=s?t.uuid:c.toFixed(4);f.has(m)||f.set(m,z(e,c,s?v(t,c):null));const n=t.isSkinnedMesh?new l.SkinnedMesh(t.geometry,f.get(m)):new l.Mesh(t.geometry,f.get(m));t.isSkinnedMesh&&n.bind(t.skeleton,t.bindMatrix),t.morphTargetInfluences&&(n.morphTargetInfluences=t.morphTargetInfluences,n.morphTargetDictionary=t.morphTargetDictionary),n.frustumCulled=t.frustumCulled,n.castShadow=!1,n.userData.coque=1,t.add(n)}}const y=u.find(t=>t.material.name==="peau")||u[0];y&&(y.onBeforeRender=(t,i,c)=>{const p=Math.sin(e.dir)*(c.matrixWorld.elements[0]||1)>=0?1:-1;e.encL.value.set(.52*p,.72,.62)}),e.encre=!0}})();
