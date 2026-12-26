import{$,Bt as D,Ct as O,E,Ht as i,Q as a,R as o,Rt as s,St as c,Tt as l,Vt as u,Wt as d,b as f,c as p,d as m,dt as h,g,ht as _,k as v,l as y,p as b,pt as x,rt as S,t as C,wt as w}from"./BufferGeometryUtils-Cvbp_v7t.js";var T=(e,t,n)=>e<t?t:e>n?n:e,e=(e,t,n)=>{let r=T((n-e)/(t-e),0,1);return r*r*(3-2*r)};function t(e){e=e.slice().sort((e,t)=>e[0]-t[0]);let t=e.length,n=e.map(e=>e[0]),r=e.map(e=>e[1]),i=[],a=[],o=Array(t);for(let e=0;e<t-1;e++)i[e]=n[e+1]-n[e],a[e]=(r[e+1]-r[e])/i[e];o[0]=a[0],o[t-1]=a[t-2];for(let e=1;e<t-1;e++)if(a[e-1]*a[e]<=0)o[e]=0;else{let t=2*i[e]+i[e-1],n=i[e]+2*i[e-1];o[e]=(t+n)/(t/a[e-1]+n/a[e])}return e=>{if(e<=n[0])return r[0];if(e>=n[t-1])return r[t-1];let a=0;for(;a<t-2&&e>n[a+1];)a++;let s=(e-n[a])/i[a],c=s*s,l=c*s;return(2*l-3*c+1)*r[a]+(l-2*c+s)*i[a]*o[a]+(-2*l+3*c)*r[a+1]+(l-c)*i[a]*o[a+1]}}function n(e,t,n=!1){let r=e.length,i=new Float64Array(r),a=0;for(let t=1;t<r;t++)a+=Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]),i[t]=a;let o=[];for(let s=0;s<t;s++){let c=n?s/t:s/(t-1);if(a<1e-9){o.push(e[Math.min(r-1,Math.floor(c*(r-1)))]);continue}let l=c*a,u=1;for(;u<r-1&&i[u]<l;)u++;let d=(l-i[u-1])/Math.max(1e-12,i[u]-i[u-1]);o.push([e[u-1][0]+(e[u][0]-e[u-1][0])*d,e[u-1][1]+(e[u][1]-e[u-1][1])*d])}return o}function r(e,t=32,n=!0){let r=new o(e.map(([e,t])=>new u(e,t)),t);return r.rotateX(Math.PI/2),n&&r.computeBoundingBox(),r}function A(e,t,n=6,r=!1){let a=new b(e.map(e=>new i(e[0],e[1],e[2])),r,`centripetal`);return new s(a,Math.max(8,e.length*2),t,n,r)}function j(e,t,n,{répéter:r=!1,couleur:i=!0,anisotropie:a=4}={}){let o=document.createElement(`canvas`);o.width=e,o.height=t,n(o.getContext(`2d`),e,t);let s=new m(o);return i&&(s.colorSpace=O),r&&(s.wrapS=s.wrapT=c),s.anisotropy=a,s}function M(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function N(e){let t=e.filter(Boolean).map(e=>(e.index,e));if(!t.length)return null;let n=t.map(e=>{let t=e.clone();for(let e of Object.keys(t.attributes))[`position`,`normal`,`uv`].includes(e)||t.deleteAttribute(e);return t.attributes.uv||t.setAttribute(`uv`,new y(new Float32Array(t.attributes.position.count*2),2)),t.index?t.toNonIndexed():t});return C(n,!1)}var P=Math.PI/180,F=Math.PI*2,I={asphalte:{nom:`asphalte`,adhérence:1,roulement:0},vibreur:{nom:`vibreur`,adhérence:.9,roulement:.012},herbe:{nom:`herbe`,adhérence:.5,roulement:.06},gravier:{nom:`gravier`,adhérence:.4,roulement:.12}},L=1.3,R={id:`cimes`,nom:`Circuit des Cimes`,échelle:1.2,points:[[-150,300,0,14,0],[30,300,0,14,0],[200,300,-2,14,0],[292,296,-4,14,0],[352,270,-6,13,2],[388,214,-8,12,4],[396,138,-8,12,3],[386,60,-6,13,0],[354,-10,-4,12,0],[363,-91,0,11,-3],[317,-158,4,11,3],[312,-236,8,13,5],[232,-302,12,13,5],[128,-332,14,13,5],[18,-326,14,13,3],[-92,-300,12,13,0],[-192,-268,8,13,0],[-272,-216,5,12,3],[-302,-138,3,12,3],[-304,-48,2,12,0],[-276,14,0,11,3],[-200,30,-2,11,0],[-112,14,-4,11,0],[-30,4,-5,11,-4],[12,52,-5,11,-5],[-22,104,-4,11,-4],[-96,124,-2,11,0],[-182,144,0,12,3],[-234,196,0,12,3],[-240,254,0,13,2],[-214,292,0,14,0]]};function z(e,t,n,r,i){let a=(e,t)=>Math.max(1e-4,Math.hypot(t[0]-e[0],t[1]-e[1])**.5),o=0+a(e,t),s=o+a(t,n),c=s+a(n,r),l=o+(s-o)*i,u=(e,t,n,r)=>{let i=(l-n)/(r-n);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i,e[2]+(t[2]-e[2])*i]},d=u(e,t,0,o),f=u(t,n,o,s),p=u(n,r,s,c);return u(u(d,f,0,s),u(f,p,o,c),o,s)}var B=e=>e*e*(3-2*e),V=(e,t)=>(e%t+t)%t,H=e=>((e=(e+Math.PI)%F)<0&&(e+=F),e-Math.PI);function U(e=R,{pas:t=2}={}){let n=e.échelle||1,r=e.points.map(([e,t,r,i,a])=>[e*n,t*n,r*n,i,a]),i=r.length,a=[];for(let e=0;e<i;e++){let t=r[V(e-1,i)],n=r[e],o=r[(e+1)%i],s=r[(e+2)%i],c=[t[0],t[1],t[2]],l=[n[0],n[1],n[2]],u=[o[0],o[1],o[2]],d=[s[0],s[1],s[2]];for(let e=0;e<64;e++){let t=e/64,r=z(c,l,u,d,t),i=B(t);a.push([r[0],r[1],r[2],n[3]+(o[3]-n[3])*i,n[4]+(o[4]-n[4])*i])}}let o=a.length,s=new Float64Array(o+1);for(let e=0;e<o;e++){let t=a[e],n=a[(e+1)%o];s[e+1]=s[e]+Math.hypot(n[0]-t[0],n[1]-t[1])}let c=s[o],l=Math.max(8,Math.round(c/t)),u=c/l,d=new Float64Array(l),f=new Float64Array(l),p=new Float64Array(l),m=new Float64Array(l),h=new Float64Array(l);for(let e=0,t=0;e<l;e++){let n=e*u;for(;t<o-1&&s[t+1]<n;)t++;let r=(n-s[t])/Math.max(1e-9,s[t+1]-s[t]),i=a[t],c=a[(t+1)%o];d[e]=i[0]+(c[0]-i[0])*r,f[e]=i[1]+(c[1]-i[1])*r,p[e]=i[2]+(c[2]-i[2])*r,m[e]=(i[3]+(c[3]-i[3])*r)/2,h[e]=(i[4]+(c[4]-i[4])*r)*P}let g=new Float64Array(l),_=new Float64Array(l),v=new Float64Array(l),y=new Float64Array(l),b=new Float64Array(l),x=new Float64Array(l),S=new Float64Array(l);for(let e=0;e<l;e++){let t=V(e-1,l),n=(e+1)%l,r=d[n]-d[t],i=f[n]-f[t],a=Math.hypot(r,i)||1;g[e]=r/a,_[e]=i/a,v[e]=_[e],y[e]=-g[e],b[e]=Math.atan2(-_[e],g[e]),S[e]=(p[n]-p[t])/a}let C=new Float64Array(l);for(let e=0;e<l;e++){let t=V(e-1,l);C[e]=H(b[e]-b[t])/u}for(let e=0;e<l;e++)x[e]=(C[V(e-1,l)]+2*C[e]+C[(e+1)%l])/4;let w=Math.round(25/u),T=new Uint8Array(l),$=new Uint8Array(l),D=new Uint8Array(l),O=new Uint8Array(l);for(let e=0;e<l;e++)x[e]>.006?T[e]=1:x[e]<-.006&&($[e]=1),x[e]>.01?O[e]=1:x[e]<-.01&&(D[e]=1);let E=e=>{let t=e.slice();for(let n=0;n<l;n++)if(e[n])for(let e=-w;e<=w;e++)t[V(n+e,l)]=1;return t},A=E(T),j=E($),M=E(D),N=E(O),F=l*u,I=new Map,L=(e,t)=>e*73856+t*19349+5e6;for(let e=0;e<l;e++){let t=L(Math.floor(d[e]/40),Math.floor(f[e]/40));(I.get(t)||I.set(t,[]).get(t)).push(e)}return{définition:e,nom:e.nom,n:l,pas:u,longueur:F,X:d,Y:p,Z:f,TX:g,TZ:_,NX:v,NZ:y,CAP:b,K:x,PENTE:S,LARG:m,DEV:h,VIB_G:A,VIB_D:j,GRAV_G:M,GRAV_D:N,à(e){let t=V(e,F)/u,n=Math.floor(t)%l,r=(n+1)%l,i=t-Math.floor(t),a=e=>e[n]+(e[r]-e[n])*i,o=a(g),s=a(_),c=Math.hypot(o,s)||1;return{i:n,t:i,s:V(e,F),x:a(d),y:a(p),z:a(f),tx:o/c,tz:s/c,nx:s/c,nz:-o/c,cap:b[n]+H(b[r]-b[n])*i,k:a(x),hw:a(m),dev:a(h),pente:a(S)}},point(e,t=0){let n=this.à(e);return{x:n.x+n.nx*t,y:n.y-t*Math.tan(n.dev),z:n.z+n.nz*t,cap:n.cap}},projeter(e,t,n=-1){let r=-1,i=1/0,a=n=>{let a=e-d[n],o=t-f[n],s=a*a+o*o;s<i&&(i=s,r=n)};if(n>=0)for(let e=-30;e<=30;e++)a(V(n+e,l));if(r<0||i>900){let n=Math.floor(e/40),o=Math.floor(t/40);for(let e=0;e<=25;e++){for(let t=n-e;t<=n+e;t++)for(let r=o-e;r<=o+e;r++){if(Math.max(Math.abs(t-n),Math.abs(r-o))!==e)continue;let i=I.get(L(t,r));if(i)for(let e of i)a(e)}if(r>=0&&Math.sqrt(i)<=e*40)break}if(r<0)for(let e=0;e<l;e++)a(e)}let o=r,s=0,c=1/0;for(let n of[V(r-1,l),r]){let r=(n+1)%l,i=d[r]-d[n],a=f[r]-f[n],u=i*i+a*a||1,p=Math.max(0,Math.min(1,((e-d[n])*i+(t-f[n])*a)/u)),m=d[n]+i*p,h=f[n]+a*p,g=(e-m)**2+(t-h)**2;g<c&&(c=g,o=n,s=p)}let v=(o+1)%l,y=g[o]+(g[v]-g[o])*s,x=_[o]+(_[v]-_[o])*s,S=Math.hypot(y,x)||1,C=x/S,w=-y/S,T=d[o]+(d[v]-d[o])*s,$=f[o]+(f[v]-f[o])*s,D=(e-T)*C+(t-$)*w,O=m[o]+(m[v]-m[o])*s,E=h[o]+(h[v]-h[o])*s,A=p[o]+(p[v]-p[o])*s;return{i:o,t:s,s:(o+s)*u,d:D,hw:O,dev:E,y:A,tx:y/S,tz:x/S,nx:C,nz:w,cap:b[o]+H(b[v]-b[o])*s}},surface(e){let t=Math.abs(e.d),n=e.i;if(t<=e.hw)return`asphalte`;let r=e.d>0,i=r?A[n]:j[n],a=r?M[n]:N[n];return i&&t<=e.hw+1.3?`vibreur`:a&&t<=e.hw+1.3+9?`gravier`:`herbe`},altitude(e,t,n=-1){let r=this.projeter(e,t,n),i=Math.max(-r.hw-3,Math.min(r.hw+3,r.d));return r.y-i*Math.tan(r.dev)},gradient(e){return{longitudinal:S[e.i],transversal:-Math.tan(e.dev)}},grille(e){let t=e%2,n=Math.floor(e/2),r=F-7-n*9-t*4.5,i=(t?-1:1)*3.2,a=this.point(r,i);return{s:r,d:i,x:a.x,y:a.y,z:a.z,cap:a.cap}},replacer(e,t=0){let n=this.point(e,t);return{s:e,x:n.x,y:n.y,z:n.z,cap:n.cap}}}}function W(e,{marge:t=2.2,pas:n=10}={}){let{n:r,X:i,Z:a,NX:o,NZ:s,LARG:c,longueur:l}=e,u=Math.max(16,Math.round(l/n)),d=r/u,f=new Float64Array(u),p=new Float64Array(u),m=new Float64Array(u),h=new Float64Array(u),g=new Float64Array(u);for(let e=0;e<u;e++){let n=Math.floor(e*d)%r;f[e]=i[n],p[e]=a[n],m[e]=o[n],h[e]=s[n],g[e]=Math.max(0,c[n]-t)}let _=new Float64Array(u*u),v=new Float64Array(u),y=new Float64Array(u*u),b=new Float64Array(u);for(let e=0;e<u;e++){let t=(e-1+u)%u,n=(e+1)%u,r=f[t]-2*f[e]+f[n],i=p[t]-2*p[e]+p[n],a=[t,e,n],o=[[m[t],h[t]],[-2*m[e],-2*h[e]],[m[n],h[n]]];for(let e=0;e<3;e++){b[a[e]]-=o[e][0]*r+o[e][1]*i;for(let t=0;t<3;t++)y[a[e]*u+a[t]]+=o[e][0]*o[t][0]+o[e][1]*o[t][1]}}let x=new Float64Array(u),S=new Float64Array(u),C=new Float64Array(u),w=new Float64Array(u*u),T=new Float64Array(u),$=()=>{_.set(y),v.set(b);for(let e=0;e<u;e++)_[e*u+e]+=.001,S[e]&&(_[e*u+e]+=1e5,v[e]+=1e5*C[e]);for(let e=0;e<u;e++)for(let t=0;t<=e;t++){let n=_[e*u+t];for(let r=0;r<t;r++)n-=w[e*u+r]*w[t*u+r];e===t?w[e*u+e]=Math.sqrt(Math.max(n,1e-12)):w[e*u+t]=n/w[t*u+t]}for(let e=0;e<u;e++){let t=v[e];for(let n=0;n<e;n++)t-=w[e*u+n]*T[n];T[e]=t/w[e*u+e]}for(let e=u-1;e>=0;e--){let t=T[e];for(let n=e+1;n<u;n++)t-=w[n*u+e]*x[n];x[e]=t/w[e*u+e]}};for(let e=0;e<14;e++){$();let e=0;for(let t=0;t<u;t++)!S[t]&&Math.abs(x[t])>g[t]+.01&&(S[t]=1,C[t]=Math.sign(x[t])*g[t],e++);if(!e)break}let D=new Float64Array(r);for(let e=0;e<r;e++){let t=e/d,n=Math.floor(t)%u,r=(n+1)%u,i=t-Math.floor(t),a=i*i*(3-2*i);D[e]=x[n]+(x[r]-x[n])*a}let O=new Float64Array(r);for(let e=0;e<r;e++){let n=0;for(let t=-4;t<=4;t++)n+=D[V(e+t,r)];let i=Math.max(0,c[e]-t);O[e]=Math.max(-i,Math.min(i,n/9))}return O}function ee(e,t){let{n,X:r,Z:i,NX:a,NZ:o,pas:s}=e,c=new Float64Array(n),l=new Float64Array(n),u=new Float64Array(n);for(let e=0;e<n;e++)c[e]=r[e]+a[e]*t[e],l[e]=i[e]+o[e]*t[e];for(let e=0;e<n;e++){let t=V(e-1,n),r=(e+1)%n,i=Math.atan2(-(l[e]-l[t]),c[e]-c[t]),a=Math.atan2(-(l[r]-l[e]),c[r]-c[e]);u[e]=H(a-i)/s}let d=new Float64Array(n);for(let e=0;e<n;e++)d[e]=(u[V(e-1,n)]+2*u[e]+u[(e+1)%n])/4;return d}var G=class e extends a{constructor(){let t=e.SkyShader,n=new l({name:t.name,uniforms:D.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new p(1,1,1),n),this.isSky=!0}};G.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new i},up:{value:new i(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var K={basse:{nom:`Basse`,ratio:1,ombres:0,antialias:!1},moyenne:{nom:`Moyenne`,ratio:1.5,ombres:1024,antialias:!0},haute:{nom:`Haute`,ratio:2,ombres:2048,antialias:!0}};function te(e,{qualité:t=`moyenne`,soleil:{élévation:n=38,azimut:r=215}={},ciel:a=!0,exposition:o=.62}={}){let s=K[t]||K.moyenne,c=new d({canvas:e,antialias:s.antialias,powerPreference:`high-performance`,alpha:!1});c.outputColorSpace=O,c.toneMapping=4,c.toneMappingExposure=o,c.shadowMap.enabled=s.ombres>0,c.shadowMap.type=2;let l=new w,u=new g(0xc4d6e8);l.fog=new E(u,380,2300);let p=new i().setFromSphericalCoords(1,Math.PI/180*(90-n),Math.PI/180*r),m=e=>{e.scale.setScalar(2600);let t=e.material.uniforms;t.turbidity.value=3.6,t.rayleigh.value=1.5,t.mieCoefficient.value=.0035,t.mieDirectionalG.value=.86,t.sunPosition.value.copy(p)},_=new G;m(_),l.add(_),a||(_.visible=!1,l.background=u);let y=new h(c),b=new w,S=new G;m(S),b.add(S);let C=y.fromScene(b,0,1,6e3,{size:256});l.environment=C.texture,l.environmentIntensity=1,y.dispose();let T=new f(0xfff0d6,3.1);if(s.ombres){T.castShadow=!0,T.shadow.mapSize.set(s.ombres,s.ombres);let e=T.shadow.camera;e.left=-60,e.right=60,e.top=60,e.bottom=-60,e.near=10,e.far=500,T.shadow.bias=-4e-4,T.shadow.normalBias=.04}l.add(T,T.target);let $=new v(0xb8d0ff,5399354,.55);l.add($);let D=new x(62,16/9,.3,3200),A={ratio:s.ratio,largeur:0,hauteur:0};return{renderer:c,scène:l,caméra:D,soleil:T,hémi:$,ciel:_,couleurHorizon:u,qualité:s,dirSoleil:p,taille(e,t,n){let r=Math.min(window.devicePixelRatio||1,n??s.ratio);A.ratio=r,A.largeur=e,A.hauteur=t,c.setPixelRatio(r),c.setSize(e,t,!1),D.aspect=e/t,D.updateProjectionMatrix()},surface:A,suivreOmbres(e,t,n){let r=120/(s.ombres||1024),i=Math.round(e/r)*r,a=Math.round(n/r)*r;T.target.position.set(i,t,a),T.position.set(i+p.x*220,t+p.y*220,a+p.z*220)},dessiner(){_.position.copy(D.position),c.render(l,D)},détruire(){C.dispose(),l.traverse(e=>{e.geometry&&e.geometry.dispose()}),c.dispose(),c.forceContextLoss?.()}}}function ne(e,t,n,r){return e+H(t+H(n-t)*.4-e)*Math.min(1,Math.max(0,r))}var q=new i;function J(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;q.copy(t),q[r]=0,q.normalize();let l=.5*o/(o+s),u=1-q.angleTo(e)/c;return Math.sign(q[n])===1?u*l:s/(o+s)+l+l*(1-u)}var re=class extends p{constructor(e=1,t=1,n=1,r=2,a=.1){if(r=r*2+1,a=Math.min(e/2,t/2,n/2,a),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new i,c=new i,l=new i(e,t,n).divideScalar(2).subScalar(a),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new i,h=.5/r;for(let r=0,i=0;r<u.length;r+=3,i+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*a,u[r+1]=l.y*Math.sign(s.y)+c.y*a,u[r+2]=l.z*Math.sign(s.z)+c.z*a,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[i+0]=J(m,c,`z`,`y`,a,n),f[i+1]=1-J(m,c,`y`,`z`,a,t);break;case 1:m.set(-1,0,0),f[i+0]=1-J(m,c,`z`,`y`,a,n),f[i+1]=1-J(m,c,`y`,`z`,a,t);break;case 2:m.set(0,1,0),f[i+0]=1-J(m,c,`x`,`z`,a,e),f[i+1]=J(m,c,`z`,`x`,a,n);break;case 3:m.set(0,-1,0),f[i+0]=1-J(m,c,`x`,`z`,a,e),f[i+1]=1-J(m,c,`z`,`x`,a,n);break;case 4:m.set(0,0,1),f[i+0]=1-J(m,c,`x`,`y`,a,e),f[i+1]=1-J(m,c,`y`,`x`,a,t);break;case 5:m.set(0,0,-1),f[i+0]=J(m,c,`x`,`y`,a,e),f[i+1]=1-J(m,c,`y`,`x`,a,t)}}},Y=`react-blocs-course-muet`,X=`react-blocs-course-volume`,Z=(e,t)=>{try{let n=localStorage.getItem(e);return n===null?t:n}catch{return t}},Q=(e,t)=>{try{localStorage.setItem(e,String(t))}catch{}};function ie(){let e=null,t=null,n=null,r=null,i=null,a=!1,o=Z(Y,`0`)===`1`,s=Number(Z(X,.7)),c={actif:!1};function l(){let t=e.sampleRate*2,n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<t;e++)r[e]=Math.random()*2-1;return n}function u(n,r,a){let o=e.createBufferSource();o.buffer=i,o.loop=!0;let s=e.createBiquadFilter();s.type=n,s.frequency.value=r,s.Q.value=a;let c=e.createGain();return c.gain.value=0,o.connect(s),s.connect(c),c.connect(t),o.start(),{f:s,g:c}}function d(e){let t=new Float32Array(256);for(let n=0;n<256;n++){let r=n*2/256-1;t[n]=(1+e)*r/(1+e*Math.abs(r))}return t}let f=()=>e.currentTime;return{activer:function(){try{if(!e){let a=window.AudioContext||window.webkitAudioContext;if(!a)return!1;try{navigator.audioSession&&(navigator.audioSession.type=`playback`)}catch{}e=new a,t=e.createGain(),t.gain.value=o?0:s,t.connect(e.destination),i=l();try{let t=e.createBufferSource();t.buffer=e.createBuffer(1,1,22050),t.connect(e.destination),t.start(0)}catch{}let c=e.createGain();c.gain.value=0;let f=e.createOscillator();f.type=`sawtooth`;let p=e.createOscillator();p.type=`sawtooth`;let m=e.createOscillator();m.type=`square`;let h=e.createGain(),g=e.createGain(),_=e.createGain();h.gain.value=.5,g.gain.value=.38,_.gain.value=.16;let v=e.createBiquadFilter();v.type=`lowpass`,v.frequency.value=500,v.Q.value=2.5;let y=e.createWaveShaper();y.curve=d(5);let b=e.createBiquadFilter();b.type=`peaking`,b.frequency.value=120,b.gain.value=6,f.connect(h),p.connect(g),m.connect(_),h.connect(v),g.connect(v),_.connect(v),v.connect(y),y.connect(b),b.connect(c),c.connect(t),f.start(),p.start(),m.start(),n={o1:f,o2:p,o3:m,filtre:v,mix:c,souffle:u(`bandpass`,900,.8)},r={pneus:u(`bandpass`,1900,3),vent:u(`highpass`,700,.4),hors:u(`lowpass`,420,.7)}}return e.state===`suspended`&&!a&&e.resume().catch(()=>{}),c.actif=e.state===`running`,c.actif}catch{return!1}},actif:()=>!!e&&e.state===`running`,contexte:()=>e&&t?{ctx:e,sortie:t,bruit:i}:null,estMuet:()=>o,volume:()=>s,régler(e){o=!!e,Q(Y,o?`1`:`0`),t&&t.gain.setTargetAtTime(o?0:s,f(),.02)},réglerVolume(e){s=Math.max(0,Math.min(1,e)),Q(X,s),t&&!o&&t.gain.setTargetAtTime(s,f(),.02)},maj({rpm:t,gaz:i,vitesse:a,dérapage:o,rugueux:s,cylindres:c=8,actif:l=!0}){if(!e||e.state!==`running`||!n)return;let u=t/60*(c/2),d=f();n.o1.frequency.setTargetAtTime(u,d,.03),n.o2.frequency.setTargetAtTime(u*.5,d,.03),n.o3.frequency.setTargetAtTime(u*2,d,.03),n.filtre.frequency.setTargetAtTime(380+t*.55+i*900,d,.05),n.mix.gain.setTargetAtTime(l?.1+.2*i+t/6e4:0,d,.06),n.souffle.g.gain.setTargetAtTime(l?.03+.14*i:0,d,.08),n.souffle.f.frequency.setTargetAtTime(500+t*.4,d,.08),r.pneus.g.gain.setTargetAtTime(l?Math.min(.28,o*.35)*Math.min(1,a/8):0,d,.04),r.pneus.f.frequency.setTargetAtTime(1500+o*900,d,.05),r.vent.g.gain.setTargetAtTime(l?Math.min(.2,(a/90)**2*.2):0,d,.1),r.hors.g.gain.setTargetAtTime(l?s*.28*Math.min(1,a/10):0,d,.08)},silence(){if(!e||!n)return;let t=f();n.mix.gain.setTargetAtTime(0,t,.05),n.souffle.g.gain.setTargetAtTime(0,t,.05);for(let e of Object.values(r))e.g.gain.setTargetAtTime(0,t,.05)},bip(n=!1){if(!e||e.state!==`running`)return;let r=e.createOscillator(),i=e.createGain();r.type=`sine`,r.frequency.value=n?988:523,i.gain.setValueAtTime(1e-4,f()),i.gain.exponentialRampToValueAtTime(.35,f()+.01),i.gain.exponentialRampToValueAtTime(1e-4,f()+(n?.55:.22)),r.connect(i),i.connect(t),r.start(),r.stop(f()+.6)},choc(n=.5){if(!e||e.state!==`running`)return;let r=e.createBufferSource();r.buffer=i;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=700+n*1400;let o=e.createGain();o.gain.setValueAtTime(1e-4,f()),o.gain.exponentialRampToValueAtTime(.15+n*.5,f()+.005),o.gain.exponentialRampToValueAtTime(1e-4,f()+.35),r.connect(a),a.connect(o),o.connect(t),r.start(f(),Math.random()),r.stop(f()+.4);let s=e.createOscillator();s.type=`sine`,s.frequency.setValueAtTime(110,f()),s.frequency.exponentialRampToValueAtTime(40,f()+.25);let c=e.createGain();c.gain.setValueAtTime(.4*n,f()),c.gain.exponentialRampToValueAtTime(1e-4,f()+.3),s.connect(c),c.connect(t),s.start(),s.stop(f()+.35)},passage(){if(!e||e.state!==`running`)return;let n=e.createBufferSource();n.buffer=i;let r=e.createBiquadFilter();r.type=`bandpass`,r.frequency.value=2600,r.Q.value=1.2;let a=e.createGain();a.gain.setValueAtTime(1e-4,f()),a.gain.exponentialRampToValueAtTime(.09,f()+.01),a.gain.exponentialRampToValueAtTime(1e-4,f()+.1),n.connect(r),r.connect(a),a.connect(t),n.start(f(),Math.random()),n.stop(f()+.12)},suspendre(){a=!0,e&&e.state===`running`&&e.suspend().catch(()=>{})},reprendre(){a=!1,e&&e.state===`suspended`&&e.resume().catch(()=>{})},détruire(){try{e&&e.close()}catch{}e=null,n=null}}}var ae=class extends w{constructor(){super();let e=new p;e.deleteAttribute(`uv`);let t=new S({side:1}),n=new S,r=new _(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new a(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let o=new a(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let s=new a(e,n);s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),this.add(s);let c=new a(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new a(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new a(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new a(e,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let f=new a(e,k(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let m=new a(e,k(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let h=new a(e,k(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let g=new a(e,k(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let v=new a(e,k(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let y=new a(e,k(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function k(e){let t=new $;return t.color.setScalar(e),t}export{r as _,te as a,A as b,ee as c,H as d,M as f,t as g,e as h,ne as i,U as l,N as m,ie as n,L as o,T as p,re as r,I as s,ae as t,W as u,n as v,j as y};