const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./tuningPanel-C9sXuzMc.js","./tuningPanel-Vazf8ufi.css"])))=>i.map(i=>d[i]);
import{$ as e,$t as t,A as n,An as r,B as i,Bn as a,C as o,Cn as s,D as c,Dn as l,E as u,En as d,F as f,Fn as p,G as m,H as h,Hn as g,I as _,In as v,J as y,Jt as b,K as x,L as S,Ln as C,M as w,Mn as T,Nn as E,O as D,On as ee,P as O,Pn as k,Q as A,Qt as j,R as te,Rn as ne,S as re,Sn as ie,T as ae,Tn as M,U as oe,V as N,Vn as P,W as se,X as ce,Xt as le,Y as ue,Yt as de,Z as F,Zt as fe,_ as pe,_n as me,_t as he,a as ge,an as _e,at as ve,b as ye,c as be,cn as xe,ct as Se,d as Ce,dn as we,et as Te,f as Ee,fn as De,ft as Oe,g as ke,gn as Ae,gt as je,h as Me,hn as Ne,i as Pe,in as Fe,it as Ie,j as Le,jn as Re,k as ze,kn as Be,l as Ve,ln as He,lt as Ue,m as I,mn as We,n as Ge,nt as Ke,on as L,ot as qe,p as R,pn as z,q as Je,qt as Ye,r as Xe,rt as Ze,s as Qe,sn as $e,st as et,tt,u as B,ut as nt,v as rt,w as it,wn as at,x as ot,xn as st,y as ct,yn as lt,zn as ut}from"./three-core-CYVLhg1r.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function dt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ft(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var V={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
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
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`},H={common:{diffuse:{value:new B(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new x},alphaMap:{value:null},alphaMapTransform:{value:new x},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new x}},envmap:{envMap:{value:null},envMapRotation:{value:new x},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new x}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new x}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new x},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new x},normalScale:{value:new M(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new x},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new x}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new x}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new x}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new B(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new x},alphaTest:{value:0},uvTransform:{value:new x}},sprite:{diffuse:{value:new B(0xffffff)},opacity:{value:1},center:{value:new M(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new x},alphaMap:{value:null},alphaMapTransform:{value:new x},alphaTest:{value:0}}},pt={basic:{uniforms:ut([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:V.meshbasic_vert,fragmentShader:V.meshbasic_frag},lambert:{uniforms:ut([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:V.meshlambert_vert,fragmentShader:V.meshlambert_frag},phong:{uniforms:ut([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:V.meshphong_vert,fragmentShader:V.meshphong_frag},standard:{uniforms:ut([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:V.meshphysical_vert,fragmentShader:V.meshphysical_frag},toon:{uniforms:ut([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new B(0)}}]),vertexShader:V.meshtoon_vert,fragmentShader:V.meshtoon_frag},matcap:{uniforms:ut([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:V.meshmatcap_vert,fragmentShader:V.meshmatcap_frag},points:{uniforms:ut([H.points,H.fog]),vertexShader:V.points_vert,fragmentShader:V.points_frag},dashed:{uniforms:ut([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:V.linedashed_vert,fragmentShader:V.linedashed_frag},depth:{uniforms:ut([H.common,H.displacementmap]),vertexShader:V.depth_vert,fragmentShader:V.depth_frag},normal:{uniforms:ut([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:V.meshnormal_vert,fragmentShader:V.meshnormal_frag},sprite:{uniforms:ut([H.sprite,H.fog]),vertexShader:V.sprite_vert,fragmentShader:V.sprite_frag},background:{uniforms:{uvTransform:{value:new x},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:V.background_vert,fragmentShader:V.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new x}},vertexShader:V.backgroundCube_vert,fragmentShader:V.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:V.cube_vert,fragmentShader:V.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:V.equirect_vert,fragmentShader:V.equirect_frag},distance:{uniforms:ut([H.common,H.displacementmap,{referencePosition:{value:new d},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:V.distance_vert,fragmentShader:V.distance_frag},shadow:{uniforms:ut([H.lights,H.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:V.shadow_vert,fragmentShader:V.shadow_frag}};pt.physical={uniforms:ut([pt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new x},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new x},clearcoatNormalScale:{value:new M(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new x},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new x},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new x},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new x},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new x},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new x},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new x},transmissionSamplerSize:{value:new M},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new x},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new x},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new x},anisotropyVector:{value:new M},anisotropyMap:{value:null},anisotropyMapTransform:{value:new x}}]),vertexShader:V.meshphysical_vert,fragmentShader:V.meshphysical_frag};var mt={r:0,b:0,g:0},ht=new Je,gt=new x;gt.set(-1,0,0,0,1,0,0,0,1);function _t(e,t,n,r,i,a){let o=new B(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new y(new Xe(1,1,1),new $e({name:`BackgroundCubeMaterial`,uniforms:Re(pt.backgroundCube.uniforms),vertexShader:pt.backgroundCube.vertexShader,fragmentShader:pt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ht.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gt),l.material.toneMapped=Ce.getTransfer(i.colorSpace)!==_e,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new y(new Ue(2,2),new $e({name:`BackgroundMaterial`,uniforms:Re(pt.background.uniforms),vertexShader:pt.background.vertexShader,fragmentShader:pt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(i.colorSpace)!==_e,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(mt,C(e)),n.buffers.color.setClear(mt.r,mt.g,mt.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function vt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function yt(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(P(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&P(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function xt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Se,s=new x,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var St=class extends Be{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Me(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xe(5,5,5),i=new $e({name:`CubemapFromEquirect`,uniforms:Re(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=N),new R(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ct=256,wt=3,Tt=20,Et=256,Dt=16,Ot=3,kt=new d,At=new B,jt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new R(1,10,null),this._boxMesh=new y(new Xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=kt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(At));let h=new R(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ct,p(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ct:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mt(e,!1,!1),n=Math.log2(e)-wt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rt()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lt()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pt(),this._integrationMaterial=Ft());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Dt);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ot)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Et*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=It());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Mt(e,t,n){return new St(e,{minFilter:h,generateMipmaps:t,type:f,colorSpace:se,depthBuffer:n})}function Nt(e,t,n){return new $e({name:e,uniforms:t,vertexShader:V.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Pt(){return Nt(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Et}u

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
	`)}function Ft(){return Nt(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dt}},`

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
	`)}function It(){return Nt(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tt}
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
	`)}function Lt(){return Nt(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Rt(){return Nt(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zt(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new St(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new jt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new jt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Bt(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&g(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Vt(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ne:We)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ht(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ut(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:k(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Wt(e,t,n){let r=new WeakMap,i=new l;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new rt(h,p,m,u);g.type=ze,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new M(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Gt(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Kt={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function qt(e,t,n,r,i,a){let o=new Be(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ge;u.setAttribute(`position`,new D([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new D([0,2,0,0,2,0],2));let d=new de({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new y(u,d),m=new qe(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Be(t,n,{type:f,depthBuffer:!1,stencilBuffer:!1}),c=new Be(t,n,{type:f,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new re(t,n),a===!0&&(l.format=ot,l.type=lt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,d.defines={},Ce.getTransfer(h)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Kt[g];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(p,m),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Jt=new De,Yt=new re(1,1),Xt=new I(1),Zt=new rt,Qt=new pe,$t=new Me,en=[],tn=[],nn=new Float32Array(16),rn=new Float32Array(9),an=new Float32Array(4);function on(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=en[i];if(a===void 0&&(a=new Float32Array(i),en[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function sn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ln(e,t){let n=tn[t];n===void 0&&(n=new Int32Array(t),tn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function un(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function dn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2fv(this.addr,t),cn(n,t)}}function fn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sn(n,t))return;e.uniform3fv(this.addr,t),cn(n,t)}}function pn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4fv(this.addr,t),cn(n,t)}}function mn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cn(n,t)}else{if(sn(n,r))return;an.set(r),e.uniformMatrix2fv(this.addr,!1,an),cn(n,r)}}function hn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cn(n,t)}else{if(sn(n,r))return;rn.set(r),e.uniformMatrix3fv(this.addr,!1,rn),cn(n,r)}}function gn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cn(n,t)}else{if(sn(n,r))return;nn.set(r),e.uniformMatrix4fv(this.addr,!1,nn),cn(n,r)}}function _n(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2iv(this.addr,t),cn(n,t)}}function yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3iv(this.addr,t),cn(n,t)}}function bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4iv(this.addr,t),cn(n,t)}}function xn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Sn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2uiv(this.addr,t),cn(n,t)}}function Cn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3uiv(this.addr,t),cn(n,t)}}function wn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4uiv(this.addr,t),cn(n,t)}}function Tn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function En(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Tn(Yt):Jt,n.setTexture2D(t||a,i)}function Dn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Qt,i)}function On(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Tn(Xt):$t,n.setTextureCube(t||a,i)}function kn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Zt,i)}function An(e){switch(e){case 5126:return un;case 35664:return dn;case 35665:return fn;case 35666:return pn;case 35674:return mn;case 35675:return hn;case 35676:return gn;case 5124:case 35670:return _n;case 35667:case 35671:return vn;case 35668:case 35672:return yn;case 35669:case 35673:return bn;case 5125:return xn;case 36294:return Sn;case 36295:return Cn;case 36296:return wn;case 35678:case 36198:case 36298:case 36306:case 35682:return En;case 35679:case 36299:case 36307:return Dn;case 35680:case 36300:case 36308:case 36293:return On;case 36289:case 36303:case 36311:case 36292:return kn}}function jn(e,t){e.uniform1fv(this.addr,t)}function Mn(e,t){let n=on(t,this.size,2);e.uniform2fv(this.addr,n)}function Nn(e,t){let n=on(t,this.size,3);e.uniform3fv(this.addr,n)}function Pn(e,t){let n=on(t,this.size,4);e.uniform4fv(this.addr,n)}function Fn(e,t){let n=on(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function In(e,t){let n=on(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ln(e,t){let n=on(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Rn(e,t){e.uniform1iv(this.addr,t)}function zn(e,t){e.uniform2iv(this.addr,t)}function Bn(e,t){e.uniform3iv(this.addr,t)}function Vn(e,t){e.uniform4iv(this.addr,t)}function Hn(e,t){e.uniform1uiv(this.addr,t)}function Un(e,t){e.uniform2uiv(this.addr,t)}function Wn(e,t){e.uniform3uiv(this.addr,t)}function Gn(e,t){e.uniform4uiv(this.addr,t)}function Kn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Tn(Yt):Jt;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function qn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Qt,a[e])}function Jn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Tn(Xt):$t;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Yn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Zt,a[e])}function Xn(e){switch(e){case 5126:return jn;case 35664:return Mn;case 35665:return Nn;case 35666:return Pn;case 35674:return Fn;case 35675:return In;case 35676:return Ln;case 5124:case 35670:return Rn;case 35667:case 35671:return zn;case 35668:case 35672:return Bn;case 35669:case 35673:return Vn;case 5125:return Hn;case 36294:return Un;case 36295:return Wn;case 36296:return Gn;case 35678:case 36198:case 36298:case 36306:case 35682:return Kn;case 35679:case 36299:case 36307:return qn;case 35680:case 36300:case 36308:case 36293:return Jn;case 36289:case 36303:case 36311:case 36292:return Yn}}var Zn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=An(t.type)}},Qn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xn(t.type)}},$n=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},er=/(\w+)(\])?(\[|\.)?/g;function tr(e,t){e.seq.push(t),e.map[t.id]=t}function nr(e,t,n){let r=e.name,i=r.length;for(er.lastIndex=0;;){let a=er.exec(r),o=er.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){tr(n,l===void 0?new Zn(s,e,t):new Qn(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new $n(s),tr(n,e)),n=e}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);nr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ir(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ar=37297,or=0;function sr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var cr=new x;function lr(e){Ce._getMatrix(cr,Ce.workingColorSpace,e);let t=`mat3( ${cr.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(e)){case m:return[t,`LinearTransferOETF`];case _e:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ur(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+sr(e.getShaderSource(t),r)}return i}function dr(e,t){let n=lr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var fr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function pr(e,t){let n=fr[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var mr=new d;function hr(){return Ce.getLuminanceCoefficients(mr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mr.x.toFixed(4)}, ${mr.y.toFixed(4)}, ${mr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function gr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yr).join(`
`)}function _r(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function vr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function yr(e){return e!==``}function br(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sr=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cr(e){return e.replace(Sr,wr)}function wr(e,t){let n=V[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Cr(n)}var Tr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Er(e){return e.replace(Tr,Dr)}function Dr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Or(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var kr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ar(e){return kr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var jr={302:`ENVMAP_MODE_REFRACTION`};function Mr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:jr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Nr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Pr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Nr[e.combine]||`ENVMAP_BLENDING_NONE`}function Fr(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ar(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Mr(n),d=Pr(n),f=gr(n),p=_r(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yr).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yr).join(`
`),g.length>0&&(g+=`
`)):(h=[Or(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yr).join(`
`),g=[Or(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:V.tonemapping_pars_fragment,n.toneMapping===0?``:pr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,V.colorspace_pars_fragment,dr(`linearToOutputTexel`,n.outputColorSpace),hr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yr).join(`
`)),o=Cr(o),o=br(o,n),o=xr(o,n),s=Cr(s),s=br(s,n),s=xr(s,n),o=Er(o),s=Er(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ir(i,i.VERTEX_SHADER,v),x=ir(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ur(i,b,`vertex`),n=ur(i,x,`fragment`);k(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new rr(i,m),w=vr(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ar)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=or++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ir=0,Lr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rr(e),t.set(e,n)),n}},Rr=class{constructor(e){this.id=Ir++,this.code=e,this.usedTimes=0}};function zr(e){return e===1030||e===37490||e===36285}function Br(e,t,n,r,a,o){let s=new i,c=new Lr,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(i,a,s,u,d,h){let g=u.fog,_=d.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=p[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&P(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,ee,O;if(x){let e=pt[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=c.getVertexShaderStage(i),t=c.getFragmentShaderStage(i);c.update(i,e,t),ee=e.id,O=t.id}let k=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),j=d.isInstancedMesh===!0,te=d.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!b,ae=ie&&b.isPMREMTexture===!0,M=!!i.aoMap,oe=!!i.lightMap,N=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,F=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=F&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,we=pe&&!!i.diffuseRoughnessMap,Te=ge&&!!i.iridescenceMap,Ee=ge&&!!i.iridescenceThicknessMap,De=_e&&!!i.sheenColorMap,Oe=_e&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ve&&!!i.transmissionMap,Ne=ve&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,Ie=i.alphaTest>0,Le=!!i.alphaHash,Re=!!i.extensions,ze=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ze=e.toneMapping);let Be=ae?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ve={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&d._colorsTexture!==null,instancing:j,instancingColor:j&&d.instanceColor!==null,instancingMorph:j&&d.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&b.mapping,envMapPMREM:ae,envMapMaxLod:ae?Be.length-1:null,envMapSize:ae?Be[0].width:null,aoMap:M,lightMap:oe,bumpMap:N,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&zr(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:F,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:we,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:_e,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ve,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ie,alphaHash:Le,combine:i.combine,mapUv:ne&&m(i.map.channel),aoMapUv:M&&m(i.aoMap.channel),lightMapUv:oe&&m(i.lightMap.channel),bumpMapUv:N&&m(i.bumpMap.channel),normalMapUv:se&&m(i.normalMap.channel),displacementMapUv:ce&&m(i.displacementMap.channel),emissiveMapUv:le&&m(i.emissiveMap.channel),metalnessMapUv:ue&&m(i.metalnessMap.channel),roughnessMapUv:de&&m(i.roughnessMap.channel),anisotropyMapUv:ye&&m(i.anisotropyMap.channel),clearcoatMapUv:be&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&m(i.sheenRoughnessMap.channel),specularMapUv:ke&&m(i.specularMap.channel),specularColorMapUv:Ae&&m(i.specularColorMap.channel),specularIntensityMapUv:je&&m(i.specularIntensityMap.channel),transmissionMapUv:Me&&m(i.transmissionMap.channel),thicknessMapUv:Ne&&m(i.thicknessMap.channel),alphaMapUv:Fe&&m(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||F),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!_.attributes.uv&&(ne||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:A,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:a.sun.length,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numSpotLightMaps:a.spotLightMap.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numSunLightShadows:a.sunShadowMap.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numSpotLightShadowsWithMaps:a.numSpotLightShadowsWithMaps,numLightProbes:a.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&s.length>0,shadowMapType:e.shadowMap.type,toneMapping:ze,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Ce.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Re&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Re&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function y(e){let t=p[e.type],n;if(t){let e=pt[t];n=Ae.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=d.get(n);return r===void 0?(r=new Fr(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){c.remove(e)}function C(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function Vr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Hr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ur(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wr(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Hr),r.length>1&&r.sort(t||Ur),i.length>1&&i.sort(t||Ur)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Gr(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Wr,e.set(t,[i])):n>=r.length?(i=new Wr,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Kr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new d,color:new B};break;case`SpotLight`:n={position:new d,direction:new d,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new d,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new d,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new d,halfWidth:new d,halfHeight:new d}}return e[t.id]=n,n}}}function qr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new M};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new M,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Jr=0;function Yr(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Xr(e){let t=new Kr,n=qr(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new d);let i=new d,a=new Je,o=new Je;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Yr);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Jr++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Zr(e){let t=new Xr(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Qr(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Zr(e),t.set(n,[a])):r>=i.length?(a=new Zr(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var $r=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ei=`uniform sampler2D shadow_pass;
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
}`,ti=[new d(1,0,0),new d(-1,0,0),new d(0,1,0),new d(0,-1,0),new d(0,0,1),new d(0,0,-1)],ni=[new d(0,-1,0),new d(0,-1,0),new d(0,0,1),new d(0,0,-1),new d(0,-1,0),new d(0,-1,0)],ri=new Je,ii=new d,ai=new d;function oi(e,t,n){let r=new Le,i=new M,a=new M,o=new l,s=new ce,c=new F,u={},d=n.maxTextureSize,p={0:1,1:0,2:2},m=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new M},radius:{value:4}},vertexShader:$r,fragmentShader:ei}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new ge;g.setAttribute(`position`,new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new y(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=b!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){P(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let h=u.getFrameExtents();i.multiply(h),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,u.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=g,u.map===null||m===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new Be(i.x,i.y,{format:Ye,type:f,minFilter:N,magFilter:N,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new re(i.x,i.y,ze),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=ye,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=Ke,u.map.depthTexture.magFilter=Ke}else l.isPointLight?(u.map=new St(i.x),u.map.depthTexture=new I(i.x,st)):(u.map=new Be(i.x,i.y),u.map.depthTexture=new re(i.x,i.y,st)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=ye,this.type===1?(u.map.depthTexture.compareFunction=g?518:515,u.map.depthTexture.minFilter=N,u.map.depthTexture.magFilter=N):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=Ke,u.map.depthTexture.magFilter=Ke);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let _=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,s);let v=u.camera.layers.mask&0xfffffffe?u.camera.layers:s.layers;for(let t=0;t<_;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ii.setFromMatrixPosition(l.matrixWorld),e.position.copy(ii),ai.copy(e.position),ai.add(ti[t]),e.up.copy(ni[t]),e.lookAt(ai),e.updateMatrixWorld(),n.makeTranslation(-ii.x,-ii.y,-ii.z),ri.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(ri,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=u.getFrustum(t),C(n,s,i,l,v,this.type)}u.isPointLightShadow!==!0&&this.type===3&&x(u,s),u.needsUpdate=!1}b=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,u)};function x(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Be(i.x,i.y,{format:Ye,type:f}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)C(l[e],i,a,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function si(e,n){function r(){let t=!1,n=new l,r=null,i=new l(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function i(){let r=!1,i=!1,a=null,o=null,s=null;return{setReversed:function(e){if(i!==e){let t=n.get(`EXT_clip_control`);e?t.clipControlEXT(t.LOWER_LEFT_EXT,t.ZERO_TO_ONE_EXT):t.clipControlEXT(t.LOWER_LEFT_EXT,t.NEGATIVE_ONE_TO_ONE_EXT),i=e;let r=s;s=null,this.setClear(r)}},getReversed:function(){return i},setTest:function(t){t?F(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){a!==t&&!r&&(e.depthMask(t),a=t)},setFunc:function(n){if(i&&(n=t[n]),o!==n){switch(n){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}o=n}},setLocked:function(e){r=e},setClear:function(t){s!==t&&(s=t,i&&(t=1-t),e.clearDepth(t))},reset:function(){r=!1,a=null,o=null,s=null,i=!1}}}function a(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let o=new r,s=new i,c=new a,u={},d=new WeakMap,f={},p={},m={},h=new WeakMap,g=[],_=null,v=!1,y=null,b=null,x=null,S=null,C=null,w=null,T=null,E=new B(0,0,0),D=0,ee=!1,O=null,A=null,j=null,te=null,ne=null,re=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,ae=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),ie=ae>=2):(ae=parseFloat(/^WebGL (\d)/.exec(M)[1]),ie=ae>=1);let oe=null,N={},P=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new l().fromArray(P),le=new l().fromArray(se);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),F(e.DEPTH_TEST),s.setFunc(3),be(!1),xe(1),F(e.CULL_FACE),ve(0);function F(t){f[t]!==!0&&(e.enable(t),f[t]=!0)}function fe(t){f[t]!==!1&&(e.disable(t),f[t]=!1)}function pe(t,n){return m[t]!==n&&(e.bindFramebuffer(t,n),m[t]=n,t===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=g,i=!1;if(t){r=h.get(n),r===void 0&&(r=[],h.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return _!==t&&(e.useProgram(t),_=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0)v===!0&&(fe(e.BLEND),v=!1);else if(v===!1&&(F(e.BLEND),v=!0),t!==5){if(t!==y||u!==ee){if((b!==100||C!==100)&&(e.blendEquation(e.FUNC_ADD),b=100,C=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:k(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:k(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:k(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:k(`WebGLState: Invalid blending: `,t)}x=null,S=null,w=null,T=null,E.set(0,0,0),D=0,y=t,ee=u}}else a||=n,o||=r,s||=i,(n!==b||a!==C)&&(e.blendEquationSeparate(ge[n],ge[a]),b=n,C=a),(r!==x||i!==S||o!==w||s!==T)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),x=r,S=i,w=o,T=s),(c.equals(E)===!1||l!==D)&&(e.blendColor(c.r,c.g,c.b,l),E.copy(c),D=l),y=t,ee=!1}function ye(t,n){t.side===2?fe(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),o.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function xe(t){t===0?fe(e.CULL_FACE):(F(e.CULL_FACE),t!==A&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),A=t}function Se(t){t!==j&&(ie&&e.lineWidth(t),j=t)}function Ce(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(te!==n||ne!==r)&&(te=n,ne=r,s.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function we(t){t?F(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Te(t){t===void 0&&(t=e.TEXTURE0+re-1),oe!==t&&(e.activeTexture(t),oe=t)}function Ee(t,n,r){r===void 0&&(r=oe===null?e.TEXTURE0+re-1:oe);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(oe!==r&&(e.activeTexture(r),oe=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)}function De(){let t=N[oe];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(e){k(`WebGLState:`,e)}}function ke(){try{e.compressedTexImage3D(...arguments)}catch(e){k(`WebGLState:`,e)}}function Ae(){try{e.texSubImage2D(...arguments)}catch(e){k(`WebGLState:`,e)}}function je(){try{e.texSubImage3D(...arguments)}catch(e){k(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(e){k(`WebGLState:`,e)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(e){k(`WebGLState:`,e)}}function Pe(){try{e.texStorage2D(...arguments)}catch(e){k(`WebGLState:`,e)}}function Fe(){try{e.texStorage3D(...arguments)}catch(e){k(`WebGLState:`,e)}}function Ie(){try{e.texImage2D(...arguments)}catch(e){k(`WebGLState:`,e)}}function Le(){try{e.texImage3D(...arguments)}catch(e){k(`WebGLState:`,e)}}function Re(t){return p[t]===void 0?e.getParameter(t):p[t]}function ze(t,n){p[t]!==n&&(e.pixelStorei(t,n),p[t]=n)}function Be(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))}function Ve(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))}function He(t,n){let r=d.get(n);r===void 0&&(r=new WeakMap,d.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ue(t,n,r){let i=d.get(n).get(t);u[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),u[i]=r)}function I(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},oe=null,N={},m={},u={},h=new WeakMap,g=[],_=null,v=!1,y=null,b=null,x=null,S=null,C=null,w=null,T=null,E=new B(0,0,0),D=0,ee=!1,O=null,A=null,j=null,te=null,ne=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:F,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:ye,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:Ce,setScissorTest:we,activeTexture:Te,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:Oe,compressedTexImage3D:ke,texImage2D:Ie,texImage3D:Le,pixelStorei:ze,getParameter:Re,updateUBOMapping:He,uniformBlockBinding:Ue,texStorage2D:Pe,texStorage3D:Fe,texSubImage2D:Ae,texSubImage3D:je,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ne,scissor:Be,viewport:Ve,reset:I}}function ci(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new M,u=new WeakMap,d=new Set,f,p=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):E(`canvas`)}function x(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=b(n,a));let o=t?b(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?m:Ce.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function A(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),A(e),ae(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),A(e),ce(e)}function ae(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&se(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function se(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ce(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let le=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,i){let a=r.get(t);if(t.isVideoTexture&&ke(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function F(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[j]:e.REPEAT,[Ve]:e.CLAMP_TO_EDGE,[tt]:e.MIRRORED_REPEAT},pe={[Ke]:e.NEAREST,[Ie]:e.NEAREST_MIPMAP_NEAREST,[Ze]:e.NEAREST_MIPMAP_LINEAR,[N]:e.LINEAR,[oe]:e.LINEAR_MIPMAP_NEAREST,[h]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&P(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),O(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ye(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ge(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ce.getPrimaries(Ce.workingColorSpace),r=o.colorSpace===``?null:Ce.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=x(o.image,!1,i.maxTextureSize);t=Ae(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=T(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);he(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=u.dataReady,w=ee(o,t);if(o.isDepthTexture)m=D(o.format===ot,o.type),y&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&y&&n.texStorage2D(e.TEXTURE_2D,w,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(y&&n.texStorage2D(e.TEXTURE_2D,w,m,t.width,t.height),b&&ve(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(b){if(o.layerUpdates.size>0){let t=v(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&y&&n.texStorage2D(e.TEXTURE_2D,w,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,m,t.width,t.height,t.depth),b){if(o.layerUpdates.size>0){let i=v(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(y&&n.texStorage3D(e.TEXTURE_3D,w,m,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(y){if(_)n.texStorage2D(e.TEXTURE_2D,w,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&y){let t=je(g[0]);n.texStorage2D(e.TEXTURE_2D,w,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(y){let r=je(t);n.texStorage2D(e.TEXTURE_2D,w,m,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);S(o)&&o.mipmapsAutoUpdate===!0&&C(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,o,s){if(o.image.length!==6)return;let c=ge(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ce.getPrimaries(Ce.workingColorSpace),r=o.colorSpace===``?null:Ce.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=x(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ae(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=T(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,w=l.dataReady,E=ee(o,h);he(e.TEXTURE_CUBE_MAP,o);let O;if(o.isDepthTexture){if(v=D(o.format===ot,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,y&&b){O.length>0&&E++;let t=je(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<O.length;r++){let i=O[r];y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}S(o)&&o.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=T(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,De(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=T(o.internalFormat,c,l,o.normalized,o.colorSpace);Oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?F(i.depthTexture,0):de(i.depthTexture,0);let u=c.__webglTexture,d=De(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)we(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(i.__webglFramebuffer[0],t,0):we(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(i.maxSamples,e.samples)}function Oe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ke(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ce.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):k(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=le;return e>=i.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=de,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=F,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&xe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Te(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Oe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=De(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)xe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),he(c,a),xe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),S(a)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else xe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Oe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}g.clear(),d.clear()}}function li(e,t){function n(n,r=``){let i,a=Ce.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ui=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,di=`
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

}`,fi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $e({vertexShader:ui,fragmentShader:di,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new y(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pi=class extends u{constructor(e,t){super();let n=this,i=null,a=1,o=null,s=`local-floor`,u=1,d=null,f=null,p=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,v=new fi,y={},b=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new M,E=null,D=null,ee=new et;ee.viewport=new l;let O=new et;O.viewport=new l;let k=[ee,O],A=new Ge,j=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new r,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new r,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new r,C[e]=t),t.getHandSpace()};function ne(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){i.removeEventListener(`select`,ne),i.removeEventListener(`selectstart`,ne),i.removeEventListener(`selectend`,ne),i.removeEventListener(`squeeze`,ne),i.removeEventListener(`squeezestart`,ne),i.removeEventListener(`squeezeend`,ne),i.removeEventListener(`end`,ie),i.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}j=null,te=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),h=null,m=null,p=null,i=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(r){if(i=r,i!==null){if(x=e.getRenderTarget(),i.addEventListener(`select`,ne),i.addEventListener(`selectstart`,ne),i.addEventListener(`selectend`,ne),i.addEventListener(`squeeze`,ne),i.addEventListener(`squeezestart`,ne),i.addEventListener(`squeezeend`,ne),i.addEventListener(`end`,ie),i.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,r=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?ot:ye,r=b.stencil?lt:st);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:a};p=this.getBinding(),m=p.createProjectionLayer(s),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),S=new Be(m.textureWidth,m.textureHeight,{format:je,type:me,depthTexture:new re(m.textureWidth,m.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new Be(h.framebufferWidth,h.framebufferHeight,{format:je,type:me,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(u),d=null,o=await i.requestReferenceSpace(s),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),A.near=O.near=ee.near=t,A.far=O.far=ee.far=n,(j!==A.near||te!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,te=A.far),A.layers.mask=e.layers.mask|6,ee.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let r=e.parent,a=A.cameras;oe(A,r);for(let e=0;e<a.length;e++)oe(a[e],r);A.projectionMatrix.copy(ee.projectionMatrix),A.projectionMatrixInverse.copy(ee.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),N(e,A,r)};function N(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Oe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(m!==null||h!==null)return u},this.setFoveation=function(e){u=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(A)},this.getCameraTexture=function(e){return y[e]};let se=null;function ce(t,r){if(f=r.getViewerPose(d||o),g=r,f!==null){let t=f.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let r=!1;t.length!==A.cameras.length&&(A.cameras.length=0,r=!0);for(let n=0;n<t.length;n++){let i=t[n],a=null;if(h!==null)a=h.getViewport(i);else{let t=p.getViewSubImage(m,i);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=k[n];o===void 0&&(o=new et,o.layers.enable(n),o.viewport=new l,k[n]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),r===!0&&A.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){p=n.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),p=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new c,y[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,r,d||o)}se&&se(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),g=null}let le=new dt;le.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},mi=new Je,hi=new x;hi.set(-1,0,0,0,1,0,0,0,1);function gi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,C(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(mi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function _i(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var vi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function bi(){return yi===null&&(yi=new ct(vi,16,16,Ye,f),yi.name=`DFG_LUT`,yi.minFilter=N,yi.magFilter=N,yi.wrapS=Ve,yi.wrapT=Ve,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var xi=class{constructor(e={}){let{canvas:t=T(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:p=!1,powerPreference:m=`default`,failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:v=me}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);y=n.getContextAttributes().alpha}else y=o;let x=v,S=new Set([he,b,fe]),C=new Set([me,st,at,lt,ie,s]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[]},A=null,j=null,te=[],re=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,N=null,se=null,ce=null,le=null;this._outputColorSpace=Fe;let ue=0,de=0,F=null,pe=-1,ge=null,_e=new l,ve=new l,ye=null,be=new B(0),xe=0,Se=t.width,we=t.height,Te=1,Ee=null,De=null,Oe=new l(0,0,Se,we),ke=new l(0,0,Se,we),Ae=!1,je=new Le,Me=new w,Ne=!1,Pe=!1,Ie=new Je,Re=new d,ze=new l,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Ue(){return F===null?Te:1}let I=n;function We(e,n){return t.getContext(e,n)}let Ge,Ke,L,qe,R,z,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,ot,ct,ut,V,H,pt,mt;try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:g};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,St,!1),t.addEventListener(`webglcontextrestored`,Ct,!1),t.addEventListener(`webglcontextcreationerror`,wt,!1),I===null){let t=`webgl2`;if(I=We(t,e),I===null)throw We(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ht()}catch(e){throw t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),k(`WebGLRenderer: `+e.message),e}function ht(){Ge=new Bt(I),Ge.init(),H=new li(I,Ge),Ke=new bt(I,Ge,e,H),L=new si(I,Ge),Ke.reversedDepthBuffer&&_&&L.buffers.depth.setReversed(!0),se=I.createFramebuffer(),ce=I.createFramebuffer(),le=I.createFramebuffer(),qe=new Ut(I),R=new Vr,z=new ci(I,Ge,L,R,Ke,H,qe),Ye=new zt(M),Xe=new ft(I),pt=new vt(I,Xe),Ze=new Vt(I,Xe,qe,pt),Qe=new Gt(I,Ze,Xe,pt,qe),ct=new Wt(I,Ke,z),rt=new xt(R),$e=new Br(M,Ye,Ge,Ke,pt,rt),et=new gi(M,R),tt=new Gr,nt=new Qr(Ge),ot=new _t(M,Ye,L,Qe,y,u),it=new oi(M,Qe,Ke),mt=new _i(I,qe,Ke,L),ut=new yt(I,Ge,qe),V=new Ht(I,Ge,qe),qe.programs=$e.programs,M.capabilities=Ke,M.extensions=Ge,M.properties=R,M.renderLists=tt,M.shadowMap=it,M.state=L,M.info=qe}x!==1009&&(ae=new qt(x,t.width,t.height,c,r,i));let gt=new pi(M,I);this.xr=gt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Ge.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ge.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(e){e!==void 0&&(Te=e,this.setSize(Se,we,!1))},this.getSize=function(e){return e.set(Se,we)},this.setSize=function(e,n,r=!0){gt.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,we=n,t.width=Math.floor(e*Te),t.height=Math.floor(n*Te),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*Te,we*Te).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,we=n,Te=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(x===1009)k(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(Oe)},this.setViewport=function(e,t,n,r){e.isVector4?Oe.set(e.x,e.y,e.z,e.w):Oe.set(e,t,n,r),L.viewport(_e.copy(Oe).multiplyScalar(Ue()).round())},this.getScissor=function(e){return e.copy(ke)},this.setScissor=function(e,t,n,r){e.isVector4?ke.set(e.x,e.y,e.z,e.w):ke.set(e,t,n,r),L.scissor(ve.copy(ke).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(e){L.setScissorTest(Ae=e)},this.setOpaqueSort=function(e){Ee=e},this.setTransparentSort=function(e){De=e},this.getClearColor=function(e){return e.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=S.has(t)}if(e){let e=F.texture.type,t=C.has(e),n=ot.getClearColor(),r=ot.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferuiv(I.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,I.clearBufferiv(I.COLOR,0,D))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),ot.dispose(),tt.dispose(),nt.dispose(),z.dispose(),R.dispose(),Ye.dispose(),Qe.dispose(),Ze.dispose(),pt.dispose(),mt.dispose(),$e.dispose(),gt.dispose(),gt.removeEventListener(`sessionstart`,jt),gt.removeEventListener(`sessionend`,Mt),Nt.stop()};function St(e){e.preventDefault(),ne(`WebGLRenderer: Context Lost.`),oe=!0}function Ct(){ne(`WebGLRenderer: Context Restored.`),oe=!1;let e=qe.autoReset,t=it.enabled,n=it.autoUpdate,r=it.needsUpdate,i=it.type;ht(),qe.autoReset=e,it.enabled=t,it.autoUpdate=n,it.needsUpdate=r,it.type=i}function wt(e){k(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Tt(e){let t=e.target;t.removeEventListener(`dispose`,Tt),Et(t)}function Et(e){Dt(e),R.remove(e)}function Dt(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){$e.releaseProgram(e)}),e.isShaderMaterial&&$e.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Qt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;pt.setup(i,r,s,n,c);let h,g=ut;if(c!==null&&(h=Xe.get(c),g=V,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ue()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ue()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Ge.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Xe.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ot(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),Ne===!0&&rt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Jt(e,t,r),e.side=0,e.needsUpdate=!0,Jt(e,t,r),e.side=2):Jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),j=nt.get(n),j.init(t),re.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),N!==null&&N.updateLights(j.state.lightsArray),Pe=this.localClippingEnabled,Ne=rt.init(this.clippingPlanes,Pe),Ne===!0&&rt.setGlobalState(this.clippingPlanes,t),N!==null&&it.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ot(o,n,t,e),r.add(o)}else Ot(i,n,t,e),r.add(i)}}),j=re.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ge.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let kt=null;function At(e){kt&&kt(e)}function jt(){Nt.stop()}function Mt(){Nt.start()}let Nt=new dt;Nt.setAnimationLoop(At),typeof self<`u`&&Nt.setContext(self),this.setAnimationLoop=function(e){kt=e,gt.setAnimationLoop(e),e===null?Nt.stop():Nt.start()},gt.addEventListener(`sessionstart`,jt),gt.addEventListener(`sessionend`,Mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){k(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;N!==null&&N.renderStart(e,t);let n=gt.enabled===!0&&gt.isPresenting===!0,r=ae!==null&&(F===null||n)&&ae.begin(M,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(t),t=gt.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,F),j=nt.get(e,re.length),j.init(t),j.state.textureUnits=z.getTextureUnits(),re.push(j),Ie.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Me.setFromArrayCamera(t):je.setFromProjectionMatrix(Ie,ee,t.reversedDepth),Pe=this.localClippingEnabled,Ne=rt.init(this.clippingPlanes,Pe),A=tt.get(e,te.length),A.init(),te.push(A),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&Pt(e,t,-1/0,M.sortObjects)}Pt(e,t,0,M.sortObjects),A.finish(),N!==null&&N.updateLights(j.state.lightsArray),M.sortObjects===!0&&A.sort(Ee,De),He=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,He&&ot.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&rt.beginShadows();let i=j.state.shadowsArray;if(it.render(i,e,t),Ne===!0&&rt.endShadows(),(r&&ae.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)It(n,r,e,i[t]);He&&ot.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ft(A,e,n,n.viewport)}}else r.length>0&&It(n,r,e,t),He&&ot.render(e),Ft(A,e,t)}F!==null&&de===0&&(z.updateMultisampleRenderTarget(F),z.updateRenderTargetMipmap(F)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),pt.resetDefaultState(),pe=-1,ge=null,re.pop(),re.length>0?(j=re[re.length-1],z.setTextureUnits(j.state.textureUnits),Ne===!0&&rt.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,te.pop(),A=te.length>0?te[te.length-1]:null,N!==null&&N.renderEnd()};function Pt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Me:je;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ze.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ie);let i=Qe.update(e),a=e.material;a.visible&&A.push(e,i,a,n,ze.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Me:je;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Qe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ze.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ze.copy(e.boundingSphere.center)),ze.applyMatrix4(e.matrixWorld).applyMatrix4(Ie)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,ze.z,s,t)}}else a.visible&&A.push(e,i,a,n,ze.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Pt(i[e],t,n,r)}function Ft(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ne===!0&&rt.setGlobalState(M.clippingPlanes,n),r&&L.viewport(_e.copy(r)),i.length>0&&Lt(i,t,n),a.length>0&&Lt(a,t,n),o.length>0&&Lt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function It(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ge.has(`EXT_color_buffer_half_float`)||Ge.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Be(1,1,{generateMipmaps:!0,type:e?f:me,minFilter:h,samples:Math.max(4,Ke.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(be),xe=M.getClearAlpha(),xe<1&&M.setClearColor(0xffffff,.5),M.clear(),He&&ot.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ne===!0&&rt.setGlobalState(M.clippingPlanes,r),Lt(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),Ge.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Rt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(be,xe),d!==void 0&&(r.viewport=d),M.toneMapping=u}function Lt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Rt(o,t,n,s,l,c)}}function Rt(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Kt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Jt(e,t,n){t.isScene!==!0&&(t=Ve);let r=R.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=$e.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=$e.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ye.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Tt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Zt(e,s),d}else s.uniforms=$e.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=$e.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rt.uniform),Zt(e,s),r.needsLights=en(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Kt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Yt(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Jt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Xt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=rr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Zt(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Qt(e,t,n,r,i){t.isScene!==!0&&(t=Ve),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ce.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ye.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=j.state.lights;if(Ne===!0&&(Pe===!0||e!==ge)){let t=e===ge&&r.id===pe;rt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==rt.numPlanes||v.numIntersection!==rt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Kt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Yt(r,t,i,s,h):Jt(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(L.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==pe&&(pe=r.id,w=!0),C||ge!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,Re.setFromMatrixPosition(e.matrixWorld)),Ke.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,z),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,z),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,z),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,z)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,z),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,z),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ct.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=bi()),w){if(E.setValue(I,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&$t(D,T),a&&r.fog===!0&&et.refreshFogUniforms(D,a),et.refreshMaterialUniforms(D,r,Te,we,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=O,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}rr.upload(I,Xt(v),D,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(rr.upload(I,Xt(v),D,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mt.update(n,S),mt.bind(n,S)}}return S}function $t(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function en(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,L.viewport(_e),L.scissor(ve),L.setScissorTest(ye),pe=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(Oe).multiplyScalar(Te).floor(),ve.copy(ke).multiplyScalar(Te).floor(),ye=Ae;if(n!==0&&(r=se),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(_e),L.scissor(ve),L.setScissorTest(ye),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}pe=-1};function tn(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ke.textureFormatReadable(e.format),t.__typeReadable=Ke.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){k(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=tn(o);if(u.__formatReadable===!1){k(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){k(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,H.convert(c),H.convert(l),a)}finally{let e=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,o,s,c=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let l=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&s!==void 0&&(l=l[s],Array.isArray(l)&&(l=l[0])),l){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,l);let s=e.textures[c],u=s.format,d=s.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+c);let f=tn(s);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,o.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,H.convert(u),H.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let m=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,m);let h=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await a(I,h,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,o),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(h),o}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=H.convert(t.format),_=H.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ce),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ue=0,de=0,F=null,L.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ee}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ce._getUnpackColorSpace()}},U={seed:7429,size:4e3,step:5,tile:250,octaves:4,seaLevel:0,grip:{asphalt:1,grass:.62,sand:.5,rock:.75},sandHeight:4.2,rockSlope:.56,rockHeight:265,boundary:1990,fog:0xffd9c1,density:99e-5,groundSamples:1.32,shadowRange:52,hemiSky:0xe4edff,hemiGround:9600384,ambient:1.42,foliageRepeat:13,tileRange:1600},W={width:12,sideWidth:10,shoulder:1.25,spacing:2,gradeRange:81,gradeStart:15,bedDepth:.16,junctionFlat:14,junctionRadius:96,cell:40,dashPeriod:12,crest:{x:-1084.60516,z:972.93806,yaw:4.44874},views:{coast:[0,132,!1],mountain:[1,2268,!1],plain:[0,6640,!1],festival:[0,6980,!1]},texture:1024,arcSteps:5e3,waterReset:-.38,spawnLane:.235},Si={hazeHeight:240,sunRadius:.031,seaSpan:12500,cloudSize:512,ring:2900,ringSteps:540,surfSpeed:.055,skySize:6e3,shadowsBias:-1e-4,shadowsNormal:.035},Ci={trees:3e3,treeRange:1020,scatterRange:410,vergeRange:270,cluster:580,treeGap:3.2,nearRoad:.55,coastTrees:38,roadsideRocks:1800,grassClumps:23e3},wi={railOffset:.81,fenceOffset:4.4,postOffset:1.14,vergeRange:515,curve:.0058,tight:.009,warning:.0044,signInterval:18,postInterval:22,railingStep:4,junctionGap:24,cluster:420},Ti={beacon:[-1655,160],turbineRpm:9,range:1600,mills:[[615,1148],[505,1075],[381,1035],[261,1017],[140,1032],[212,1540],[332,1580],[455,1600],[551,1690],[681,1660]],farms:[[699,1114],[473,1320],[1093,824],[1231,557],[292,735]],bales:390,coastRockCount:60},Ei=[{id:1,name:`海岸冲刺`,type:`点到点`,kind:`time`,meters:3200,start:132,targets:[140,125,115]},{id:2,name:`山道爬坡`,type:`爬坡赛`,kind:`time`,meters:4500,start:0,targets:[220,195,180]},{id:3,name:`环湾环线`,type:`环道赛`,kind:`time`,meters:4200,start:0,targets:[210,190,175]},{id:4,name:`崖口测速`,type:`测速照相`,kind:`speed`,meters:830,start:1710,targets:[180,210,235]},{id:5,name:`断崖飞跃`,type:`危险标志`,kind:`jump`,meters:330,start:3970,targets:[60,85,110]},{id:6,name:`灯塔折返`,type:`折返赛`,kind:`time`,meters:5e3,start:2950,targets:[250,230,210]}],G={center:7040,distance:640,audience:336,tents:12,gate:25,clearance:7.75,pink:0xf82568,cyan:1296846,ink:1316649,amber:0xff9121,stageX:-29,stageZ:-14,stageAngle:.55,reserve:69},K={bayX:-802,bayZ:1580,bayRadius:440,bayDepth:178,bayY:25,spacing:4,gateStep:100,halfGate:9,nearStart:42,miss:18,timeout:90,rewards:[0,500,1e3,2e3],storage:`apex.progress.v1`,lookAhead:52,rampLength:27,rampRise:5,rampHalf:6,launchSlope:.198,landingLimit:6,nitroTime:4,refill:14,boost:5.8,boostLimit:82},q={minSpeed:20,minGrade:.035,probeTime:.14,gap:.034,axleGap:.024,maxRise:18,settle:.28,airYawDecay:2.8,pitchResponse:7,pitchKick:1.25,pitchFollow:.82,landingLoss:.085,pitchLimit:.55,blendHeight:.42,shadowFade:.48,shadowSpread:.42,shadowBias:.022,suspension:.065,hardLanding:10,spring:17,cameraLift:.18,cameraDip:2.55,cameraRange:4,cameraFloor:.55,cameraPull:1.85,cameraResponse:8,landingBlend:.085},Di={seconds:3,cap:5,driftMin:15,driftSpeed:40,driftTime:.6,driftRate:10,flightTime:.4,flightRate:200,speed:250,sustain:1.5,fast:150,near:1.5,passSpeed:80,pass:120,break:80,carRadius:1.02,cell:24,passDelay:.6,restore:18,hudMs:32,fade:1.3},J={axle:1.28,treeRadius:.29,rockRadius:.85,rockMin:.72,clearance:3.8,materials:{rail:[1.6,.155,.84],tree:[3.6,.36,10],fence:[1.1,.105,1.08],sign:[.6,.065,2.35],marker:[.4,.035,.91],bale:[1.3,.125,2.05],stone:[1/0,1,.68],building:[1/0,1,8],mast:[1/0,1,60],wall:[1/0,1,1.2]},graze:.22,hardStop:.94,feedbackMin:1,feedbackGap:.075,kick:1.22,deflect:.17,maxDeflect:.1,maxKick:.76,capacity:24,shards:320,pieces:26,gravity:19,stay:4.6,fall:.47,toss:.82,shift:5.1,treeSlide:.34,treeCarry:.78,treeSide:3.2,treeAngle:1.34,treeLength:8,lift:.42,fragmentSpeed:50,fragmentSpread:12,fragmentLifetime:1.25,sparkLifetime:.4,bounce:.36,drag:.6,thumpHz:93,clangHz:142,bassHz:37,ringHz:7800,woodHz:2900,cutoffHz:310,shake:.064,decay:13,frequency:96,loudness:.16,soundLength:.22,fullImpact:23},Oi={texture:1280,span:720,markerRange:360},Y=1/120,ki={mass:1380,power:320,rearGrip:1,stiffness:190,grip:1.26,brake:10.35,steering:11.25,response:8,driftAngle:.56,handGrip:.48},Ai={mass:[800,2400,10],power:[100,700,5],rearGrip:[.55,1.6,.01],stiffness:[90,320,1],grip:[.85,1.8,.01],brake:[6,14,.05],steering:[7,16,.05],response:[3,18,.1],driftAngle:[.32,.8,.01],handGrip:[.25,.85,.01]},X={gravity:9.81,wheelbase:2.68,radius:.35,rearLoad:.53,drag:.559,rolling:.145,coast:.55,cornerLoss:.055,efficiency:.92,powerFloor:.74,idle:900,redline:7800,downshift:.91,gears:[84,130,176,217,258,307].map(e=>e/3.6),reverseMax:14,reverseAccel:4.5,reverseDelay:.28,steerAngle:.54,lowSpeed:5,maxYaw:1.55,yawResponse:12,yawMoment:.028,driftRate:3.7,handBrake:4.5,slideLoss:2.6,driftDrive:.68,driftBrake:.16,recovery:6,driftIn:10,driftOut:4.6,driftMin:5,driftFull:13,counter:.42,maxFrame:.1,fpsWindow:.4},Z={frontHalfTrack:.873,rearHalfTrack:.89,cgHeight:.47,gradeScale:.86,climbAssist:.56,steepLimit:.49,rolling:{asphalt:0,grass:.15,sand:.86,rock:.46},terrainDrag:24e-5,frequency:19,damping:.79,travel:.078,droop:.046,preload:.102,driveTransfer:.6467,maxTransfer:.215,maxRoll:.38,tireLoadLoss:.18,landingUnload:.23,landingDecay:7,highSpeed:75,aeroLoad:.105,yawDecay:7,splitYaw:.15,driftSteer:1.15,driftTorque:.16,counterRate:1.55,driftHold:.3,returnRate:1.22,shiftTime:.086,shiftCut:.44,rpmDrop:.09,driftSpin:.14,bankAssist:.35,maxWheelTurn:.55,brakeBias:.04,driftFade:.83,tirePeak:.87,handLock:.81},ji={paint:0xff6303,fill:7740416,tail:0xff2930,brake:0xffaea6,rollGain:1.25,pitchGain:1.3},Mi={distance:6.15,height:2.46,yawSpeed:6.8,slipFollow:.86,maxFov:78},Ni={distance:[5.8,9,.05],height:[1.8,3.4,.01],yawSpeed:[3,16,.1],slipFollow:[0,1,.01],maxFov:[60,90,1]},Pi={intervalMs:80,width:308},Fi={farOffset:2.05,farLift:.89,lookAhead:5.8,aimHeight:1.35,fovSpeed:275/3.6,fovResponse:4.6,offsetResponse:7,pull:.34},Ii={location:224,angle:.72,eye:1.48,radius:7.48,fov:33,offset:.162,frontOffset:.106},Li=[{code:`A`,name:`海岸`,golds:0,drive:`RWD`,top:285,high:307,drag:X.drag,front:0,tune:{...ki},paint:ji.paint,fill:ji.fill,rim:6710897,wing:0,stripe:0},{code:`B`,name:`山脊`,golds:3,drive:`AWD`,top:310,high:330,drag:.56032,front:.345,tune:{...ki,power:410,mass:1520,rearGrip:1.15},paint:1215194,fill:9555,rim:0xaa865a,wing:1.24,stripe:0xe9f5ff},{code:`C`,name:`弧线`,golds:6,drive:`RWD`,top:270,high:307,drag:.59725,front:0,tune:{...ki,power:290,mass:1250,rearGrip:.88},paint:0xbaff16,fill:3299328,rim:2630956,wing:.985,stripe:1579048}],Ri={model:Li[0],car:{...ki},chase:{...Mi},render:{maxPixelRatio:2,camera:{fov:60,near:.1,far:7800},light:{color:0xffdfad,intensity:3.15,position:[-94,22,-73],shadowSize:2048}}};function zi(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Bi=[4737101,8621460,0xc5c7ce,0xe6e2cf],Vi=[6568486,0xb9854e,0xddb97e,8803115],Hi=[8757292,4809505,9863221,3755046];function Ui(e,t,n,r){let i=new Xe,a=i.getAttribute(`position`);for(let e=0;e<a.count;e++)a.getZ(e)>0&&a.setX(e,a.getX(e)*.32+.22),a.getX(e)<0&&a.setZ(e,a.getZ(e)+.19);i.computeVertexNormals();let o=new Float32Array(a.count*3).fill(1);i.setAttribute(`color`,new Pe(o,3));let s=new te(i,t.shared,J.shards);s.receiveShadow=!0,s.count=0,s.visible=s.frustumCulled=!1,s.instanceMatrix.setUsage(it),e.add(s);let c=new ve,l=new B,u=new Je,f=new Je,p=new Je,m=new d,h=[],g=Array.from({length:J.shards},()=>({age:0,life:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,size:0,shade:0,ground:0,spark:!1})),_=0,v=0,y=0,b=0,x=0;function S({item:e},n,r){t.toggle.get(e.p)?.(n,r),e.mate&&t.toggle.get(e.mate)?.(n,r)}function C(e){let{item:{kind:t,p:i},dx:a,dz:o,x:s,z:c}=e,l=zi(U.seed^Math.floor(i.x*100)^Math.floor(i.z*1e3)),u=Math.min(1,e.force/J.fullImpact),d=t===`tree`||t===`fence`||t===`bale`,f=Math.sign((i.x-s)*-o+(i.z-c)*a)||(l()>.5?1:-1);e.broken&&(h.length===J.capacity&&S(h.shift().hit,!0),h.push({hit:e,age:0,side:f,strength:u})),v=Math.max(v,u),y>=b&&(r(u,!d),b=y+J.feedbackGap);let p=n(s,c);for(let n=0;n<J.pieces*(1+u);n++){let r=g[_];_=(_+1)%g.length,r.age=0,r.spark=!d&&n%2==0;let i=t===`tree`&&n%3==0,f=i?Hi:d?Vi:Bi;r.shade=f[Math.floor(l()*f.length)],r.ground=p,r.x=s,r.z=c,r.y=p+(i?2.2:.6)+l()*.65,r.life=(r.spark?J.sparkLifetime:J.fragmentLifetime)*(.4+.6*l());let m=(l()-.5)*(9+u*J.fragmentSpread),h=(e.broken?.36:-.1)*Math.min(e.force,J.fragmentSpeed)+l()*5;r.vx=a*h-o*m,r.vz=o*h+a*m,r.vy=1+l()*(4+u*5),r.spin=(l()-.5)*32,r.size=r.spark?.016:d?.025+l()*.071:.024+l()*.054,x=Math.max(x,r.life)}}function w(){y+=Y,v*=Math.exp(-J.decay*Y);for(let e=h.length-1;e>=0;e--){let t=h[e],{hit:r,side:i,strength:a}=t,{item:{p:o,kind:s},dx:c,dz:l}=r,d=s===`tree`,g=d?J.fall:J.toss,_=t.age+=Y;if(_>J.stay){S(r,!0),h.splice(e,1);continue}if(_>g+.008333333333333333)continue;let v=Math.min(1,_/g),y=1-(1-v)**2,b=1-(1-Math.min(1,_/J.treeSlide))**2,x=d?b*J.treeSlide*r.exitSpeed*J.treeCarry/2:y*J.shift*(.6+a),C=i*(d?b*J.treeSide:x*.58),w=o.x+x*c-C*l,T=o.z+x*l+C*c,E=n(w,T)+(d?.13*v+J.lift*4*v*(1-v):4*v*(1-v)*(1+a*1.9)+.24*v);m.set(l+i*c*J.treeAngle,0,-c+i*l*J.treeAngle).normalize();let D=J.treeLength*o.scale,ee=d?Math.atan2(n(w-m.z*D,T+m.x*D)-E,D):0,O=d?(Math.PI/2-ee)*v:Math.PI*(s===`bale`?2:1.5)*y;u.makeTranslation(-o.x,-o.y,-o.z),p.makeRotationY(d?0:i*y*1.84),f.makeRotationAxis(m,O).multiply(p).setPosition(w,E,T).multiply(u),S(r,!1,f)}if(x<=0&&!s.visible)return;x-=Y;let e=0;for(let t of g){if(t.age>=t.life)continue;t.age+=Y,t.vy-=J.gravity*Y,t.x+=t.vx*Y,t.y+=t.vy*Y,t.z+=t.vz*Y,t.y<t.ground&&(t.y=t.ground,t.vy*=-J.bounce,t.vx*=J.drag,t.vz*=J.drag);let n=t.size*Math.min(1,(t.life-t.age)*5);n<=0||(c.position.set(t.x,t.y,t.z),t.spark?(c.rotation.set(Math.atan2(t.vy,Math.hypot(t.vx,t.vz)),Math.atan2(-t.vx,-t.vz),0,`YXZ`),l.setRGB(9,2.3,.18)):(c.rotation.set(t.age*t.spin,t.spin,t.age*t.spin*.6),l.set(t.shade)),c.scale.set(n,n*.48,n*(t.spark?12:3.5)),c.updateMatrix(),s.setColorAt(e,l),s.setMatrixAt(e++,c.matrix))}s.count=e,s.visible=e>0,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}function T(){h.length=0;for(let e of g)e.life=0;x=v=b=s.count=0,s.visible=!1}return{step:w,hit:C,reset:T,get jolt(){return v*J.shake*Math.cos(y*J.frequency)}}}var Wi=e=>Math.min(1,Math.max(0,e)),Q=(e,t,n)=>e+(t-e)*n;function Gi(e,t,n){let r=Wi((n-e)/(t-e));return r*r*(3-2*r)}var Ki=zi(U.seed),qi=Float32Array.from({length:65536},()=>Ki()*2-1);function Ji(e,t){let n=Math.floor(e),r=Math.floor(t),i=Gi(0,1,e-n),a=Gi(0,1,t-r),o=(r&255)<<8,s=(r+1&255)<<8,c=n&255,l=n+1&255;return Q(Q(qi[o+c],qi[o+l],i),Q(qi[s+c],qi[s+l],i),a)}function Yi(e,t){let n=0,r=.55;for(let i=0;i<U.octaves;i++){n+=r*Ji(e,t);let i=1.6*e+1.22*t;t=1.6*t-1.22*e,e=i,r*=.52}return n}function Xi(e,t,n,r,i,a){return Math.exp(-(((e-n)/i)**2+((t-r)/a)**2))}function Zi(e){return-1460+85*Math.sin((e-300)/220)+55*Math.sin((e-370)/135)-45*Math.cos((e-270)/132)}function Qi(e,t){let n=e-Zi(t),r=Yi(e/320,t/320),i=Yi(e/92,t/92),a=n*.102+Gi(22,84,n)*(9+6*i),o=Xi(e,t,40,-530,750,560),s=Gi(550,-1150,t),c=Gi(0,800,e)*Gi(-600,430,t),l=119*Xi(e,t,-310,-780,260,235)+124*Xi(e,t,560,-475,240,275)+214*Xi(e,t,270,-1430,420,185)+166*Xi(e,t,-935,-240,205,265),u=(1-c)*(.21+s+o),d=13+12*r+3*i+(1-c)*(8+s*98+o*130+l)+u*(67*r+19*i)+Gi(100,280,l+o*220)*Yi(e/46,t/46)*24,f=Xi(e,t,-1100,410,125,300)*83,p=150*Gi(1640,2020,Math.max(Math.abs(t),e)),m=Q(a,d+f+p,Gi(45,205,n));return n<0?Math.max(-55,n*.17):Math.max(.02,m)}function $i(e,t){return e<U.sandHeight?`sand`:t>U.rockSlope||e>U.rockHeight?`rock`:`grass`}function ea(e,t){let n=0,r=e.length-1;for(;r-n>1;){let i=n+r>>1;e[i].s<=t?n=i:r=i}let i=e[n],a=e[r],o=Wi((t-i.s)/(a.s-i.s)),s=a.yaw-i.yaw;return{x:Q(i.x,a.x,o),y:Q(i.y,a.y,o),z:Q(i.z,a.z,o),yaw:i.yaw+Math.atan2(Math.sin(s),Math.cos(s))*o,s:t}}function ta(e){let[t,n,r]=[e[0],e[1],e[4]],i=n.nodes[0],a=e=>Math.hypot(e.x-i.x,e.z-i.z),o=t.nodes.reduce((e,t)=>a(e)<a(t)?e:t).s;return Ei.map(e=>{let{id:i,start:a,meters:s}=e,c=s/2,l=s-n.length;function u(e){if(i===2)return e<l?ea(t.nodes,o-l+e):ea(n.nodes,e-l);if(i===3)return ea(r.nodes,e%c*r.length/c);if(i===6){let n=ea(t.nodes,a-c+Math.abs(e-c));return e<=c&&(n.yaw+=Math.PI),n}return ea(t.nodes,a+e)}let d=[];for(let e=0;e<s;e+=K.spacing)d.push({...u(e),s:e});d.push({...u(s),s});let f=[];for(let e=K.gateStep;e<s;e+=K.gateStep)f.push(ea(d,e));return f.push(d.at(-1)),{spec:e,nodes:d,gates:f,start:d[0],end:d.at(-1)}})}function na(e){let t=ea(e.roads[0].nodes,G.center),n=Math.cos(t.yaw),r=Math.sin(t.yaw);function i(e,i){return{x:t.x+n*e-r*i,z:t.z+r*e+n*i}}let a=zi(U.seed+256),o=Array.from({length:G.tents},(e,t)=>({x:t<8?20:-40,z:t<8?t*10-34:10+(t-8)*10})),s=Array.from({length:G.audience},(e,t)=>{let n=t%2?1:-1;return{x:n*(9.3+Math.floor(t/2)%4*.96+a()*.3),z:Math.floor(t/8)*1.68-29+a()*.6,yaw:(n>0?-1.55:1.55)+(a()-.5)*1.2,size:.88+a()*.23,kind:Math.floor(a()*8)}});function c(e,n){return Math.abs(e-t.x)<G.reserve&&Math.abs(n-t.z)<G.reserve}return{p:t,place:i,tents:o,people:s,inside:c}}function ra(){let e=[],t=[],n=new d;function r(r,i,a=0,o=0,s=0,c=[1,1,1],l=[0,0,0]){let u=r.index?r.toNonIndexed():r,f=u.getAttribute(`position`),p=new B(i),m=new Je().makeRotationFromEuler(new ae(...l,`YXZ`)).scale(new d(...c)).setPosition(a,o,s);for(let r=0;r<f.count;r++)n.fromBufferAttribute(f,r).applyMatrix4(m),e.push(n.x,n.y,n.z),t.push(p.r,p.g,p.b);u.dispose(),r.dispose()}function i(e,t,n,i,a,o,s,c=[0,0,0]){r(new Xe(a,o,s),e,t,n,i,[1,1,1],c)}function a(){let n=new ge;return n.setAttribute(`position`,new D(e,3)),n.setAttribute(`color`,new D(t,3)),n.computeVertexNormals(),n}return{add:r,box:i,geo:a}}function ia(e){let t=new WeakMap,n=new Je,r=new Je().makeScale(0,0,0),i=[],a=new A({vertexColors:!0,side:2});function o(o,s,c,l=!0,u=Ci.cluster,d=a){let f=new Map;for(let e of s){let t=Math.floor(e.x/u)*1e3+Math.floor(e.z/u);f.has(t)||f.set(t,[]),f.get(t).push(e)}for(let a of f.values()){let s=new te(o,d,a.length),u=new ve,f=new B;a.forEach((e,i)=>{if(u.position.set(e.x,e.y,e.z),u.rotation.set(e.pitch??0,-e.yaw,0,`YXZ`),u.scale.set(e.width??e.scale,e.tall??e.scale,e.length??e.scale),u.updateMatrix(),s.setMatrixAt(i,u.matrix),e.breakable){let a=u.matrix.clone(),o=t.get(e);t.set(e,(e,t)=>{o?.(e,t),s.setMatrixAt(i,e?r:t?n.multiplyMatrices(t,a):a),s.instanceMatrix.addUpdateRange(i*16,16),s.instanceMatrix.needsUpdate=!0})}s.setColorAt(i,f.set(e.tint??0xffffff))}),s.computeBoundingSphere(),s.receiveShadow=l,e.add(s),i.push({mesh:s,range:c,shadow:l})}}function s(e,t){for(let{mesh:n,range:r,shadow:a}of i){let{center:i,radius:o}=n.boundingSphere,s=(i.x-e)**2+(i.z-t)**2;n.visible=s<(r+o)**2,n.castShadow=a&&s<(o+130)**2}}return{add:o,update:s,toggle:t,shared:a}}function aa(e,t,n){let r=[];for(let[i,a]of[G.pink,1581366,0xede8dc,2393478,5399471,G.amber,9841218,2171435].entries()){let o=ra(),s=[0xc98150,0xedb585,8931887][i%3],c=i%2?3422022:4675188,l=i%3?3416097:8474930;function u(e,t,n,r,i,a,s=0){o.add(new ke(t,t*.81,n,6),e,r,i,a,[1,1,1],[0,0,s])}u(a,.256,.63,0,1.16,0),u(s,.089,.16,0,1.51,0),o.add(new we(.153,8,6),s,0,1.67,0,[.92,1.17,1]),o.add(new we(.166,8,4,0,Math.PI*2,0,1.43),l,0,1.69,-.016),i%3==1&&o.box(l,0,1.52,-.11,.27,.43,.132),i%4==2&&o.box(a,0,1.74,.15,.27,.024,.23);for(let e of[-1,1]){u(c,.113,.89,e*.135,.48,0,e*.071),o.box(0xeae6d4,e*.164,.06,.035,.16,.125,.268);let t=i%3==0||i%2==0&&e>0;u(a,.09,.26,e*.26,1.345,0,e*.38),u(s,.069,.35,e*.352,1.25,0,e*.44),u(s,.061,.39,e*(t?.53:.43),t?1.31:1.015,.07,-e*.48),t&&(u(s,.057,.45,e*.63,1.68,.09,-e*.09),o.add(new we(.079,6,4),s,e*.656,1.93,.09))}let d=t.filter(e=>e.kind===i),f=new te(o.geo(),new A({vertexColors:!0}),d.length),p=new ve;d.forEach((e,t)=>{p.position.set(e.x,n(e.x,e.z)-.025,e.z),p.rotation.y=e.yaw,p.scale.setScalar(e.size),p.updateMatrix(),f.setMatrixAt(t,p.matrix)}),f.castShadow=f.receiveShadow=!0,r.push(f),e.add(f)}return e=>r.forEach((t,n)=>{t.position.y=n%2?0:.14*Math.max(0,Math.sin(e*.007+n))})}function oa(e){let t=new O;for(let[e,[n=0,r=0,i=0,a=1]]of[[-65,65,-128,1],[58,41,-101,.75],[-9,46,-272,.86]].entries()){let o=ra(),s=new we(1,96,32).toNonIndexed(),c=s.getAttribute(`position`),l=[];for(let t=0;t<c.count;t++){let n=c.getY(t),r=Math.atan2(c.getZ(t),c.getX(t)),i=10*(1+.017*Math.cos(16*r))*(n<0?1+.45*n:1);c.setXYZ(t,c.getX(t)*i,n*(n<0?17:10),c.getZ(t)*i);let a=Math.floor(Math.floor(t<288?t/3:(t-288)/6)%96/6),o=new B(n<-.7?G.ink:Math.abs(n+.15)<.24?0xfff3cb:a%2?G.pink:[G.amber,G.cyan,6895532][e]);l.push(o.r,o.g,o.b)}s.computeVertexNormals(),s.setAttribute(`color`,new D(l,3));let u=new y(s,new A({vertexColors:!0}));o.box(6568993,0,-19,0,2.8,2,2.8);for(let e of[-1,1])for(let t of[-1,1])o.box(G.ink,e*1.3,-17,t*1.3,.08,4,.08);u.add(new y(o.geo(),new A({vertexColors:!0}))),u.position.set(n,r,i),u.scale.setScalar(a),t.add(u)}return e.add(t),e=>{t.position.y=Math.sin(e*32e-5)*2}}function sa(e,t=!1){let n=document.createElement(`canvas`),r=n.width=e?2048:1024,i=n.height=e?256:512,a=n.getContext(`2d`),o=a.createLinearGradient(0,i,r,0);for(let[e,t]of[`#381274`,`#eb146b`,`#ff5135`,`#ffb722`].entries())o.addColorStop(e/3,t);a.fillStyle=o,a.fillRect(0,0,r,i),a.save(),a.scale(r,i);for(let e=0;e<26;e++)a.strokeStyle=`#ffdc9999`,a.lineWidth=.002,a.beginPath(),a.moveTo(-.1,.18+e*.034),a.bezierCurveTo(.38,-.64+e*.086,.6,1.65-e*.05,1.1,.44-e*.016),a.stroke();a.restore(),a.fillStyle=`#120e2945`;for(let e=0;e<i;e+=4)a.fillRect(0,e,r,1);a.fillStyle=`#fff`,a.shadowColor=`#6d0026`,a.shadowBlur=14,a.font=`italic 1000 `+(e?168:242)+`px Arial`,a.textAlign=`center`,a.fillText(e?`APEX   /   HORIZON      FESTIVAL`:t?`///`:`APEX`,r/2,e?190:315,r*.9),!e&&!t&&(a.font=`bold 45px Arial`,a.fillText(`H O R I Z O N    /    L I V E`,r/2,410));let s=new Qe(n);return s.colorSpace=Fe,s.anisotropy=8,new ue({map:s,side:2})}function ca(e,t){let{p:n,place:r,people:i,tents:a}=na(t),o=new O;o.position.set(n.x,n.y,n.z),o.rotation.y=-n.yaw,e.add(o);function s(e,i){let a=r(e,i);return t.height(a.x,a.z)-n.y}let c=ra(),l=ra(),u=ra(),d=3552321,f=0xf7f6ef,p=G.ink;function m(e,t=o,n=!1){let r=n?new ue({vertexColors:!0}):new A({vertexColors:!0,side:2}),i=new y(e.geo(),r);i.castShadow=i.receiveShadow=!n,t.add(i)}function h(e,t,n,r,i,a,o){let s=new y(new Ue(a,o),t);s.position.set(n,r,i),e.add(s)}function g(e,t,n,r,i){for(let a of[-1,1])for(let o of[-1,1])e.box(d,t+a*.38,n+i/2,r+o*.38,.085,i,.085);for(let a=0;a<i;a++)for(let i of[-1,1]){let o=(a%2?1:-1)*.65;e.box(d,t,n+a+.5,r+i*.38,.06,1.26,.06,[0,0,o]),e.box(d,t+i*.38,n+a+.5,r,.06,1.26,.06,[o,0,0])}}let _=new O;_.position.set(G.stageX,s(G.stageX,G.stageZ),G.stageZ),_.rotation.y=G.stageAngle,o.add(_),u.box(p,0,0,0,33,5,11),u.box(d,0,16.4,0,27,.57,10),u.box(p,0,9,-3.4,21,12,.6),u.box(p,0,3.6,2,8,2.5,2.4);let v=sa(!1),b=sa(!1,!0);h(_,v,0,9.2,-3,20.7,11.4),h(_,b,0,3.65,3.23,7.7,2.1);for(let e of[-1,1]){for(let t of[-4,4])g(u,e*11.5,2,t,14);g(u,e*16,0,1,13);for(let t=0;t<9;t++)u.box(526612,e*9.6,14-t*.87,4,1.19,.81,1.3,[.04*t,0,0]),u.box(3749956,e*9.6,14-t*.87,4.67,1,.56,.06);for(let t=0;t<3;t++)u.box(p,e*(12.43+t*1.14),7.5,1,1,11-t*1.8,1),u.box(t===0?G.pink:t===1?G.amber:G.cyan,e*(12.43+t*1.14),7.5,1.52,.83,10.8-t*1.8,.06);for(let t of[-1,1])u.box(G.pink,e*10.72,9,3.9,.21,13,.21,[0,0,t*.22])}let x=ra();for(let e=-10;e<=10;e++)u.box(d,e,15.58,4,.6,.7,.9),x.add(new ke(.22,.22,.18,12),e%3?0xfff4bd:G.pink,e,15.56,4.5,[1,1,1],[Math.PI/2,0,0]),x.box(G.cyan,e,2.42,5.54,.95,.13,.16);m(u,_),m(x,_,!0);let S=s(0,G.gate);for(let e of[-1,1]){let t=9*e;g(c,t,S-.3,G.gate,11),c.box(p,t,S+2,G.gate,1.28,5,1.31);for(let n=0;n<5;n++)l.box(n>2?G.amber:G.pink,t,S+1+n*.63,G.gate+.69,1.3,.31,.09,[0,0,e*.27]);for(let t=0;t<10;t++){let n=33-t*8;if(e<0&&t<4)continue;let r=s(e*8,n);c.box(d,e*8,r+3.4,n,.06,7.4,.06);let i=t%2?G.pink:G.cyan;c.box(i,e*8.56,r+4.4,n,1.11,5.1,.05,[0,0,-e*.055]);for(let t=0;t<3;t++)l.box(f,e*8.57,r+4+t*.58,n+.031,.68,.21,.04,[0,0,.39])}for(let t=0;t<37;t++){let n=t*2-32,r=e*8.18,i=s(r,n);c.box(t%4<2?p:G.pink,r,i+.45,n,.31,1.16,2.04),c.box(f,r,i+1.05,n,.35,.08,2.04),c.box(d,r,i+.49,n+1,.36,1.19,.08)}}c.box(d,0,S+9.18,G.gate,20,2.91,1.46),l.box(G.cyan,0,S+7.67,G.gate,19.94,.12,1.38),h(o,sa(!0),0,S+9.18,G.gate+.75,19.8,2.69);for(let[e,{x:t,z:n}]of a.entries()){let r=s(t,n),i=e%3==1?G.pink:e%3?G.cyan:f;for(let e of[-1,1])for(let i of[-1,1])c.box(d,t+e*3.4,r+1.36,n+i*3.4,.09,4.18,.09);c.box(i,t,r+3.26,n,7.43,.49,7.43),c.add(new Ee(5.27,2.82,4),i,t,r+4.9,n,[1,1,1],[0,Math.PI/4,0]),c.box(p,t,r+.41,n,5,1.64,3),c.box(f,t,r+1.25,n,5.3,.09,3.24);for(let e of[-1,1]){c.box(d,t+e*2.8,r+1.46,n,.06,3.5,6.12),c.box(p,t+e*2.8,r+1.46,n,.09,3.5,5.68);for(let a=-4;a<=4;a++)c.box(a%2?i:p,t+e*2.87,r+1.5,n+a*.6,.1,2.85,.24),l.add(new we(.075,6,4),0xffefac,t+e*3.15,r+2.96,n+a*.76)}}for(let e=0;e<4;e++){let t=15-e*14,n=s(0,t)+8;for(let e of[-1,1])c.box(d,e*8.35,n-4,t,.095,9.4,.095);for(let e=-12;e<12;e++){let r=(e+.5)/12;c.box(d,r*8.35,n-1.42+1.86*r*r,t,.72,.03,.03,[0,0,Math.atan(r*.446)]),l.add(new we(.077,8,5),0xfff6cc,r*8.35,n-1.54+1.86*r*r,t)}}m(c),m(l,o,!0);let C=aa(o,i,s),w=oa(o);return(e,t,r)=>{o.visible=Math.hypot(e-n.x,t-n.z)<G.distance,o.visible&&(C(r),w(r))}}function la({box:e,bead:t,add:n,surface:r},i,a){if(!a.wing)return;let o=a.code===`B`,{paint:s,carbon:c,tail:l,lens:u}=i,d=new Te({color:a.stripe,metalness:.36,roughness:.29,side:2}),f=a.wing,p=o?2.061:2.124;e(o?c:s,0,f,p,o?2.16:1.85,.054,o?.343:.203,.019,[-.13,0,0]),e(c,0,f+.033,p+.096,o?2.14:1.86,.027,.064,.013,[-.24,0,0]),o&&e(l,0,f+.02,p+.17,.46,.013,.015),o&&e(c,0,.745,2.204,1.806,.225,.05,.025);for(let a of[-1,1]){if(o){e(c,.54*a,1.057,p-.048,.04,.362,.136,.009,[.27,0,0]),e(c,.54*a,.926,p-.08,.11,.062,.245),e(c,a*1.06,f+.014,p,.049,.196,.43,.017,[-.14,0,0]),e(s,a*1.087,f+.023,p,.012,.122,.36,.004,[-.14,0,0]);for(let e=0;e<2;e++){let t=a*(.423+e*.316);n(i.black,new ke(.11,.11,.031,32),[t,.746,2.257],[Math.PI/2,0,0]),n(u,new z(.085,.024,8,36),[t,.746,2.26]),n(l,new z(.083,.011,8,36),[t,.746,2.28])}}else{e(c,a*.69,.924,p-.033,.14,.132,.172,.018),t(l,[[0,.817,2.264],[a*.9,.817,2.269],[a*.836,.704,2.252],[a*.323,.704,2.271]],.012);for(let t=0;t<5;t++)e(c,a*(.35+.103*t),.754,2.254,.028,.096,.029,.006,[0,0,-a*.48])}e(c,a*1.002,.158,.04,.078,.071,1.937,.013),e(d,a*1.039,.17,.04,.012,.016,1.82);let m=e=>e.map(([e=0,t=0])=>[.032,.154].map(n=>[n*a,t,e]));if(r(d,m([[-2.29,.49],[-2.1,.53],[-1.84,.591],[-1.49,.623],[-1.28,.65]])),r(d,m([[-.27,1.145],[-.18,1.179],[.09,1.202],[.46,1.184]])),o)for(let t of[0,1,2])e(c,a*.88,.606+t*.04,-2.08+t*.074,.224,.022,.08,.008,[.22,0,0])}}var ua=new d;function da(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ua.copy(t),ua[r]=0,ua.normalize();let l=.5*o/(o+s),u=1-ua.angleTo(e)/c;return Math.sign(ua[n])===1?u*l:s/(o+s)+l+l*(1-u)}var fa=class e extends Xe{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new d,c=new d,l=new d(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,h=new d,g=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,f[r+0]=c.x,f[r+1]=c.y,f[r+2]=c.z,Math.floor(r/m)){case 0:h.set(1,0,0),p[a+0]=da(h,c,`z`,`y`,i,n),p[a+1]=1-da(h,c,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),p[a+0]=1-da(h,c,`z`,`y`,i,n),p[a+1]=1-da(h,c,`y`,`z`,i,t);break;case 2:h.set(0,1,0),p[a+0]=1-da(h,c,`x`,`z`,i,e),p[a+1]=da(h,c,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),p[a+0]=1-da(h,c,`x`,`z`,i,e),p[a+1]=1-da(h,c,`z`,`x`,i,n);break;case 4:h.set(0,0,1),p[a+0]=1-da(h,c,`x`,`y`,i,e),p[a+1]=1-da(h,c,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),p[a+0]=da(h,c,`x`,`y`,i,e),p[a+1]=1-da(h,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function pa(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ge;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ma(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ma(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ma(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Pe(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function ha(e){let t=new Map;function n(e,n,r=[0,0,0],i=[0,0,0]){n.applyMatrix4(new Je().makeRotationFromEuler(new ae(...i,`YXZ`)).setPosition(...r)),n.hasAttribute(`normal`)||n.computeVertexNormals();let a=n.index?n.toNonIndexed():n;a.hasAttribute(`uv`)||a.setAttribute(`uv`,new Pe(new Float32Array(a.getAttribute(`position`).count*2),2)),t.has(e)||t.set(e,[]),t.get(e).push(a)}function r(e,t,r=!1){let i=[],a=[],o=[],s=t[0].length;t.forEach((e,n)=>e.forEach((e,r)=>{if(i.push(...e),o.push(r/(s-1),1-n/(t.length-1)),!n||!r)return;let c=n*s+r;a.push(c-s-1,c-1,c,c-s-1,c,c-s)}));let c=new ge;c.setAttribute(`position`,new D(i,3)),c.setAttribute(`uv`,new D(o,2)),c.setIndex(r?a.reverse():a),n(e,c)}function i(e,t,r,i,a,o,s,c=.005,l=[0,0,0]){n(e,new fa(a,o,s,2,c),[t,r,i],l)}function a(e,t,r,i=6){for(let a=1;a<t.length;a++){let o=new d(...t[a-1]),s=new d(...t[a]),c=s.clone().sub(o),l=new ke(r,r,c.length()+r,i);l.applyQuaternion(new nt().setFromUnitVectors(new d(0,1,0),c.normalize())),n(e,l,o.lerp(s,.5).toArray())}}function o(){for(let[n,r]of t){let t=pa(r);if(n.vertexColors){let e=t.getAttribute(`position`),n=[];for(let t=0;t<e.count;t++){let r=Math.max(0,Math.min(1,e.getY(t))),i=.48+.61*r+.095*Math.cos(19*r+e.getZ(t)*.63);n.push(i,i*r,i*r)}t.setAttribute(`color`,new D(n,3))}let i=new y(t,n);i.castShadow=!0,i.receiveShadow=!0,e.add(i);for(let e of r)e.dispose()}}return{add:n,box:i,surface:r,bead:a,build:o}}var ga=[[-2.35,.76,.43,.445],[-2.28,.91,.48,.5],[-2.1,.985,.52,.64],[-1.84,1.018,.581,.746],[-1.49,1.03,.612,.815],[-1.24,1.02,.642,.82],[-1.04,.997,.671,.79],[-.76,.958,.719,.738],[-.25,.944,.735,.746],[.32,.973,.736,.78],[.68,1.009,.745,.832],[.99,1.055,.76,.897],[1.33,1.078,.786,.932],[1.57,1.075,.812,.941],[1.83,1.048,.83,.922],[2.04,1.011,.84,.901],[2.17,.97,.856,.865],[2.22,.898,.853,.841]];function _a(e,t){let{surface:n,box:r,bead:i}=e,{paint:a,glass:o,carbon:s,black:c}=t;for(let e of[-1,1]){let t=[],l=[],u=[];for(let n=0;n<ga.length-1;n++){let r=ga[n],i=ga[n+1],a=Math.ceil((i[0]-r[0])/.025);for(let o=0;o<a+Number(n===ga.length-2);o++){let s=e=>{let t=ga[Math.max(0,n-1)],s=ga[Math.min(ga.length-1,n+2)],c=o/a,l=i[0]-r[0],u=l*(i[e]-t[e])/(i[0]-t[0]),d=l*(s[e]-r[e])/(s[0]-r[0]);return r[e]+(i[e]-r[e])*c*c*(3-2*c)+c*(1-c)*((1-c)*u-c*d)},c=s(0),d=s(1),f=s(2),p=s(3),m=Math.abs(Math.abs(c)-X.wheelbase/2),h=m<.406?.345+Math.sqrt(.406**2-m**2):.124+.221*Math.max(0,1-(m-.406)/.034),g=Math.max(h+.023,p-.059),_=Math.max(.122,h),v=m<.41?.008:.055,y=m<.41?0:Math.min(1,(m-.41)*4);t.push([[0,f,c],[e*d*.36,f-.009,c],[e*d*.61,f+.01+Math.max(0,1-m/.42)*.064,c],[e*d*.78,p-.015,c],[e*d*.89,p,c],[e*d*.952,p-.006,c],[e*d,g,c]]),l.push([[e*d,g,c],[e*(d-.012),g*.9+_*.1,c],[e*(d-.044*y),g*.28+_*.72,c],[e*(d-v),_,c]]),u.push([[e*(d-v),_,c],[e*(d-.38),_-(m<.41?.16:.005),c]])}}n(a,t,e<0),n(a,l,e<0),n(c,u,e<0);for(let t of[-1.34,1.34])r(c,e*.728,.359,t,.059,.607,.8,.1);r(s,e*.89,.125,1.97,.161,.065,.48),r(s,e*.881,.164,2.037,.101,.087,.25,.021),r(s,e*.948,.135,.02,.132,.076,1.875,.018);let d=(t,n,r)=>[e*t,n,r];n(c,[[d(.982,.328,.382),d(1.04,.738,.8)],[d(.992,.267,.52),d(1.024,.3,.896)]]),i(a,[d(.945,.201,-.8),d(.972,.23,.36),d(1.044,.717,.81)],.013),i(s,[d(.983,.718,-.885),d(.958,.36,-.76),d(.947,.212,-.683),d(.969,.25,.296),d(.994,.731,.505)],.004),r(s,e*.975,.713,.282,.015,.025,.154),n(a,[[d(.817,.716,-1.16),d(.837,.725,-1.15)],[d(.586,1.126,-.28),d(.661,1.109,-.256)],[d(.57,1.17,.09),d(.654,1.14,.102)],[d(.559,1.163,.463),d(.653,1.127,.47)],[d(.519,1.052,1.03),d(.832,.926,1.08)],[d(.55,.893,1.818),d(.935,.91,1.8)]],e<0),n(o,[[d(.841,.731,-1.16),d(.85,.725,-1.12)],[d(.659,1.106,-.26),d(.882,.744,-.31)],[d(.649,1.141,.11),d(.902,.766,.14)],[d(.65,1.126,.47),d(.905,.796,.578)],[d(.83,.926,1.08),d(.907,.885,1.05)]],e<0),n(s,[[d(.666,1.109,.4),d(.678,1.092,.47)],[d(.92,.768,.48),d(.921,.78,.55)]],e<0),n(a,[[d(.82,.92,1.05),d(.657,1.116,.48)],[d(.95,.86,1.16),d(.923,.788,.608)]],e>0),i(s,[d(.859,.754,-.74),d(1.024,.845,-.625)],.032),r(s,e*1.055,.86,-.64,.224,.105,.127,.042,[0,-e*.21,0]),r(a,e*1.06,.902,-.646,.219,.046,.13,.022,[0,-e*.21,0])}function l(e){return e.map(([e=0,t=0,n=0,r=0])=>[-1,-.85,-.5,0,.5,.85,1].map(i=>[i*n,t+r*(1-i*i),e]))}n(o,l([[-1.29,.667,.665,.013],[-1.16,.704,.793,.069],[-.62,.971,.701,.044],[-.28,1.128,.6,.009]])),n(a,l([[-.28,1.128,.6,.01],[-.18,1.148,.61,.025],[.09,1.171,.58,.027],[.47,1.164,.58,.016]])),n(o,l([[.46,1.161,.58,.008],[1.83,.876,.576,.007]]));for(let e=0;e<7;e++){let n=.63+e*.182,i=1.17-(n-.46)*.205;r(s,0,i,n,1.119,.035,.155,.012,[.111,0,0]),r(t.rim,0,i+.008,n+.076,1.07,.012,.008)}for(let e of[-1,1])r(s,e*.408,1.021,1.14,.026,.027,1.33,.005,[.205,0,0]);r(c,0,.246,0,1.56,.22,4.22,.08)}function va(){let e=document.createElement(`canvas`);e.width=512,e.height=96;let t=e.getContext(`2d`);t.font=`italic bold 59px Georgia`,t.textAlign=`center`,t.fillStyle=`white`,t.fillText(`A p e x`,256,67);let n=new Qe(e);return n.colorSpace=Fe,new ue({map:n,transparent:!0,depthWrite:!1})}function ya(e,t,n,r=!0){let{surface:i,box:a,bead:o,add:s}=e,{paint:c,black:l,carbon:u,grille:d,tail:f,lens:p,silver:m}=t;function h(e,t){i(e,t.map(([e=0,t=0,n=0,r=0])=>[-1,-.86,-.5,0,.5,.86,1].map(i=>[e*i,t,n-r*i*i])))}h(c,[[.62,.887,1.789,0],[.935,.895,1.94,.061],[1,.913,2.12,.132],[.981,.91,2.214,.129],[.962,.87,2.25,.113],[.914,.818,2.236,.085]]),h(u,[[.97,.905,2.225,.121],[.968,.885,2.261,.107]]),h(u,[[.945,.866,2.246,.025],[.935,.783,2.236,.019]]),h(l,[[.92,.85,2.216,.048],[.974,.653,2.21,.049],[.88,.32,2.22,.06]]),h(d,[[.894,.656,2.236,.048],[.764,.385,2.231,.034]]),h(u,[[.872,.416,2.23,.058],[.9,.24,2.188,.07],[.86,.152,2.264,.062],[.806,.114,2.271,.065]]),s(va(),new Ue(.47,.092),[0,.75,2.232]),a(u,0,.386,2.239,.55,.179,.061,.015),s(n,new Ue(.48,.118),[0,.392,2.273]),a(f,0,.851,2.25,.444,.012,.011);for(let e of[-1,1]){let n=(t,n,r)=>[t*e,n,r];if(i(c,[[n(.89,.84,2.235),n(1.022,.836,1.995)],[n(.946,.681,2.19),n(1.011,.668,2.042)],[n(.764,.416,2.216),n(.976,.453,2.072)],[n(.623,.34,2.208),n(.95,.308,2.061)]]),i(c,[[n(.196,.675,2.24),n(.965,.671,2.206)],[n(.292,.621,2.253),n(.932,.636,2.226)]]),i(u,[[n(.922,.561,2.224),n(.949,.55,2.162)],[n(.737,.259,2.223),n(.86,.179,2.183)]]),r&&a(p,e*.572,.757,2.215,.68,.141,.053,.019,[0,.043*e,0]),r)for(let e=0;e<3;e++){let t=.29+e*.194,r=2.272-.047*t,i=n(t+.094,.756,r-.004),a=[[n(t-.025,.756,r),i,n(t+.146,.804,r-.008),n(t+.175,.804,r-.01)],[i,n(t+.143,.705,r-.006),n(t+.168,.705,r-.01)]];for(let e of a)o(p,e,.021),o(f,e.map(([e,t,n])=>[e,t,n+.016]),.011)}for(let t=0;t<3;t++)a(u,e*(.248+.185*t),.19,2.215,.027,.174,.256,.008,[-.305,0,0]);a(f,e*.763,.327,2.235,.169,.019,.012);for(let[t,n,r]of[[.092,2.262,u],[.083,2.294,m],[.069,2.304,l]])s(r,new ke(t,t,.086,8),[e*.106,.583,n],[Math.PI/2,0,0]);i(l,[[n(.553,.526,-2.279),n(.882,.556,-2.265)],[n(.748,.717,-1.93),n(.971,.752,-1.947)]]),i(c,[[n(.768,.429,-2.345),n(.87,.414,-2.333)],[n(.917,.458,-2.285),n(.986,.482,-2.11)],[n(.94,.165,-2.257),n(.981,.156,-2.088)]]),o(u,[n(.615,.571,-2.266),n(.788,.648,-2.185),n(.946,.756,-2.017)],.046),o(t.white,[n(.62,.598,-2.292),n(.788,.684,-2.212),n(.946,.79,-2.034)],.016),o(t.white,[n(.788,.684,-2.212),n(.771,.756,-2.069)],.012),a(u,e*.887,.25,-2.302,.053,.248,.109,.012,[0,.25*e,-.22*e]),i(d,[[n(.38,.398,-2.357),n(.917,.406,-2.309)],[n(.545,.18,-2.383),n(.931,.203,-2.29)]]),o(c,[n(.377,.41,-2.35),n(.572,.153,-2.385),n(.895,.157,-2.32)],.029)}a(u,0,.131,-2.252,1.921,.051,.285,.024),i(d,[[[-.37,.396,-2.383],[.37,.396,-2.383]],[[-.54,.164,-2.402],[.54,.164,-2.402]]]),a(l,0,.28,-2.31,1.782,.31,.081,.039),a(c,0,.442,-2.305,1.668,.096,.118,.034)}function ba(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=new Qe(n);return r.colorSpace=Fe,{ctx:n.getContext(`2d`),map:r}}function xa(){let{ctx:e,map:t}=ba(1024,512),n=zi(U.seed+101),r=e.createLinearGradient(0,0,0,512);for(let[e,t]of[[0,`#769ed9`],[.32,`#c5daed`],[.45,`#fff3e1`],[.5,`#ffcb8a`],[.52,`#594839`],[.58,`#554a50`],[.75,`#2b2931`],[1,`#17151e`]])r.addColorStop(e,t);e.fillStyle=r,e.fillRect(0,0,1024,512);for(let t=0;t<1024;t++){let r=28+Math.sin(t*.051)*16+Math.sin(t*.135)*8+n()*14;e.fillStyle=`#443f47`,e.fillRect(t,260-r,1,r+8),n()<.03&&(e.fillStyle=`#181f26`,e.fillRect(t,135+n()*46,3,118))}e.fillStyle=`#fff3de`,e.fillRect(65,169,260,8),e.fillRect(627,184,211,16);for(let t=0;t<320;t++){let t=n()*1024,r=n()*130+40;e.fillStyle=`rgba(255,232,191,`+n()*.25+`)`,e.beginPath(),e.ellipse(t,r,20+n()*100,n()*5,.07,0,Math.PI*2),e.fill()}return e.fillStyle=`#ffbf79`,e.fillRect(0,207,1024,6),t.mapping=303,t}function Sa(){let t=xa();function n(n,r,i,a,o=0){return new e({color:n,metalness:r,roughness:i,envMap:t,envMapIntensity:a,clearcoat:o,clearcoatRoughness:.09,side:2})}let r=n(ji.paint,.68,.146,1.23,1);r.emissive.set(ji.fill),r.vertexColors=!0;let i=n(2308433,.84,.054,1.08,1),a=n(6710897,.91,.21,1.15),o=n(0xd7d4ca,.95,.17,1.4),s=n(1316123,.57,.345,.5,.24),c=new Te({color:1052691,roughness:.87,side:2}),l=new ue({color:328711,side:2}),u=new ue({color:ji.tail}),d=new ue({color:0xfff6df}),f=n(6292229,.23,.19,.22,.5),{ctx:p,map:m}=ba(512,128);p.fillStyle=`#08080a`,p.fillRect(0,0,512,128),p.strokeStyle=`#424147`,p.lineWidth=1.5;for(let e=0;e<13;e++)for(let t=0;t<37;t++){p.beginPath();for(let n=0;n<=6;n++)p.lineTo(14*t+e%2*7+8*Math.sin(n*Math.PI/3),12*e+8*Math.cos(n*Math.PI/3));p.stroke()}return m.anisotropy=8,{paint:r,glass:i,rim:a,silver:o,carbon:s,rubber:c,black:l,tail:u,white:d,lens:f,grille:new ue({map:m,side:2})}}function Ca(e,t){let n=[],r=new Te({color:0xff6205});for(let i of[-1,1])for(let a of[-1,1]){let o=new O,s=new O,c=a>0,l=c?.331:.27,{add:u,box:d,build:f}=ha(s);o.position.set(i*(c?Z.rearHalfTrack:Z.frontHalfTrack),X.radius,a*X.wheelbase/2),e.add(o),o.add(s),n.push({hub:o,wheel:s,rear:c,side:i});let p=l/2;function m(e,t,n,r){u(e,new z(t,n,8,48),[i*r,0,0],[0,Math.PI/2,0])}function h(e,t,n,r){u(e,new ke(t,t,n,56),[i*r,0,0],[0,0,Math.PI/2])}h(t.rubber,X.radius,l-.056,0),m(t.rubber,X.radius-.04,.04,p-.039),h(t.rubber,.313,l,0);for(let e of[.295,.309,.276])m(t.rubber,e,.002,p);h(t.black,.262,.08,p-.059),h(t.silver,.196,.008,p-.009),m(t.carbon,.194,.005,p-.003);for(let e=0;e<24;e++){let n=e*Math.PI/12;u(t.black,new ke(.007,.007,.006,6),[i*(p-.002),.166*Math.cos(n),.166*Math.sin(n)],[0,0,Math.PI/2])}m(t.rim,.252,.013,p+.003),m(t.silver,.258,.004,p+.014),h(t.carbon,.052,.043,p+.022),h(t.rim,.031,.046,p+.023);for(let e=0;e<5;e++)for(let n of[-1,1]){let r=e*2*Math.PI/5+n*.171;d(t.rim,i*(p+.027),.144*Math.cos(r),.144*Math.sin(r),.027,.218,.021,.006,[r+n*.165,0,0])}f();let g=new y(new Xe(.017,.159,.077),r);g.position.copy(s.position),g.position.x+=i*(p+.01),g.position.z+=.144,o.add(g)}return n}var wa=(e,t)=>Math.min(t,Math.max(-t,e)),Ta=Z.frontHalfTrack+Z.rearHalfTrack;function Ea(e,t){let{x:n,z:r,yaw:i}=t,a=Math.sin(i),o=Math.cos(i),s=(t,i)=>e(n+t*a+i*o,r-t*o+i*a),c=X.wheelbase/2,l=s(c,-Z.frontHalfTrack),u=s(c,Z.frontHalfTrack),d=s(-c,-Z.rearHalfTrack),f=s(-c,Z.rearHalfTrack),p=(l+u-d-f)/(2*X.wheelbase),m=(u+f-l-d)/(2*Ta),h=wa((l-u+2*Z.frontHalfTrack*m)/2,Z.travel);return{y:(l+u+d+f)/4,grade:p,bank:m,twist:h}}function Da(e,t){let n=[],r=0;return{...Ea((t,i)=>{let a=e.surface(t,i);return r+=Z.rolling[a]/4,n.push(U.grip[a]),e.height(t,i)},t),fl:n[0],fr:n[1],rl:n[2],rr:n[3],resistance:r}}function Oa(e,t){let n=Math.tan(wa(e,Z.maxWheelTurn));return Math.atan2(X.wheelbase*n,X.wheelbase-t*Z.frontHalfTrack*n)}var ka={fl:0,fr:0,rl:0,rr:0,vfl:0,vfr:0,vrl:0,vrr:0};function Aa(e,t,n,r,i){let a=`v${t}`,o=wa((n-r)*2*Z.preload+i,Z.travel),s=Z.frequency*(Z.frequency*(o-e[t])-2*Z.damping*e[a]);return e[a]+=s*Y,e[t]=wa(e[t]+e[a]*Y,Z.travel),Math.max(0,r+e[t]/(2*Z.preload))}function ja(e,t){let n=typeof t==`number`,r=n?0:t.grade,i=n?0:t.bank,a=Math.sin(e.slip),o=Math.cos(e.slip),s=wa(r*o+i*a,Z.steepLimit),c=X.gravity*Z.gradeScale*s/Math.hypot(1,s),l=wa(i*o-r*a,Z.steepLimit),u=X.rearLoad+wa((e.acceleration+c)*Z.cgHeight/(X.gravity*X.wheelbase),Z.maxTransfer),d=.5+wa((e.lateralG+l)*Z.cgHeight/Ta,Z.maxRoll),f=n?0:t.twist,p=(1-X.rearLoad)/2,m=X.rearLoad/2,h=Aa(e,`fl`,(1-u)*d,p,f),g=Aa(e,`fr`,(1-u)*(1-d),p,-f),_=Aa(e,`rl`,u*d,m,-f),v=Aa(e,`rr`,u*(1-d),m,f),y=1+Z.aeroLoad*Math.min(1,(e.speed/Z.highSpeed)**2),b=y/(h+g+_+v);e.loadFL=h*b,e.loadFR=g*b,e.loadRL=_*b,e.loadRR=v*b;let x=n?t:t.fl,S=n?t:t.fr,C=n?t:t.rl,w=n?t:t.rr,T=(h*x+g*S)/Math.max(2**-52,h+g),E=(_*C+v*w)/Math.max(2**-52,_+v),D=(_+v)/(h+g+_+v),ee=E*D+T*(1-D),O=(y-Z.tireLoadLoss*(d-.5)**2)*(1-Z.landingUnload*e.landing);return{hill:c,cross:l,twist:f,resistance:n?0:t.resistance*(1+Z.terrainDrag*e.speed*e.speed),mu:ee,rearShare:D,front:T*O,rear:E*O,split:(x+C-S-w)/2}}function Ma(e=0,t=0){return{x:e,z:t,speed:0,yaw:0,yawRate:0,slip:0,steer:0,slide:0,wheel:0,...ka,twist:0,gripFront:1,gripRear:1,grade:0,rearWheel:0,steerAngle:0,shift:0,impactYaw:0,landing:0,loadFL:(1-X.rearLoad)/2,loadFR:(1-X.rearLoad)/2,loadRL:X.rearLoad/2,loadRR:X.rearLoad/2,gear:1,rpm:X.idle,lateralG:0,acceleration:0,reversing:0,brake:0}}function Na(e,t=0,n=1){return Math.max(t,Math.min(n,e))}function Pa(e,t,n,r=Y){return e+(t-e)*(1-Math.exp(-n*r))}function Fa(e,t){let[n,r]=Ai[e];return Number.isFinite(t)?Na(t,n,r):ki[e]}function Ia(e){return Number.isFinite(e)?Na(e,-1,1):0}function La(e,t){return Math.sqrt(Math.max(0,e**2-t**2))}function Ra(e,t){let n=t*Z.tirePeak,r=Math.abs(e);if(!t)return 0;if(r<=n)return e;let i=t-n;return Math.sign(e)*(n+i*Math.tanh((r-n)/i))}function za(e){let t=Math.abs(e.speed),n=Math.max(1,e.gear);for(;n<X.gears.length&&t>X.gears[n-1];)n++;for(;n>1&&t<X.gears[n-2]*X.downshift;)n--;e.gear=e.speed<0?-1:n;let r=e.gear<0?X.reverseMax:n===X.gears.length?Ri.model.high/3.6:X.gears[n-1];e.rpm=Na(X.redline*t/r,X.idle,X.redline)}function Ba(e,t,n=Ri.car,r=1){let i=e=>Fa(e,n[e]),a=ja(e,r);e.twist=a.twist,e.gripFront=a.front,e.gripRear=a.rear,e.grade=typeof r==`number`?0:r.grade;let o=a.mu,s=i(`mass`),c=i(`grip`)*X.gravity,l=c*a.front,u=Math.abs(e.speed),d=Ia(t.drive),f=Math.sign(e.speed)||Math.sign(d)||1,p=e.yaw+e.slip,m=Na(u/X.lowSpeed),h=Ia(t.steer),g=h*e.slip>0,_=g?Z.counterRate:h===0?Z.returnRate:1;e.steer=Pa(e.steer,h,i(`response`)*_),e.landing=Pa(e.landing,0,Z.landingDecay),e.shift=Math.max(0,e.shift-Y);let v=t.handbrake&&f>0?Na((u-X.driftMin)/(X.driftFull-X.driftMin)):0,y=d>0&&!g?Math.abs(e.steer)*Z.driftHold:0,b=X.driftOut*(g?Z.counterRate:1-y);e.slide=Pa(e.slide,v,v>e.slide?X.driftIn:b);let x=e.slide*Math.abs(e.steer),S=Math.tan(X.steerAngle)/X.wheelbase,C=e.steer*Math.min(S,i(`steering`)*o*(1+(Z.driftSteer-1)*x)/Math.max(1,u*u)),w=Na(C*e.speed,-X.maxYaw,X.maxYaw),T=Math.atan(C*X.wheelbase);e.steerAngle=T;let E=c*a.rear*i(`rearGrip`)*(1-e.slide*(1-i(`handGrip`))),D=1-a.rearShare,ee=X.wheelbase*e.yawRate/Math.max(u,X.lowSpeed),O=f*T-e.slip-X.rearLoad*ee,k=(1-X.rearLoad)*ee-e.slip,A=i(`stiffness`),j=Ra(O*A,l),te=Ra(k*A,E),ne=Ri.model;za(e);let re=X.powerFloor+(1-X.powerFloor)*Math.sin(Math.PI/2*e.rpm/X.redline),ie=(1-Z.shiftCut*Math.sin(Math.PI*e.shift/Z.shiftTime))*i(`power`)*1e3*X.efficiency*re/s/Math.max(1,u),ae=Math.max(La(E,te),E*X.driftDrive*x),M=X.rearLoad+(a.rearShare-X.rearLoad)*Z.driveTransfer,oe=ae*M,N=Math.min(D,ne.front)*La(l,j)*(1-e.slide),P=oe+N,se=d*f>0,ce=d*e.speed<0;e.brake=ce||t.handbrake?1:0,e.reversing=d<0&&e.speed===0?e.reversing+Y:0;let le=e.speed<0||e.reversing>=X.reverseDelay,ue=f>0?Math.min(P,ie):le?Math.min(P,X.reverseAccel):0,de=ce?i(`brake`)*Math.abs(d):0,F=Math.min(l,de*a.front*(1+Z.brakeBias)),fe=Math.min(E,de*a.rear*(1-Z.brakeBias)),pe=F*D+fe*a.rearShare,me=t.handbrake?X.handBrake*(1-(1-X.driftBrake)*x):0,he=La(l,F),ge=se&&f>0?Math.min(N,ue*ne.front):0,_e=se?Math.min(oe,ue-ge):0,ve=Math.min(N,ge+Math.max(0,(se?ue:0)-ge-_e)),ye=La(E,Math.max(fe+me,_e*Math.abs(d)/M)),be=D*Na(j,-La(he,ve),La(he,ve))+a.rearShare*Na(te,-ye,ye)-a.cross*X.gravity*Z.bankAssist*m,xe=ne.drag*u*u/s+X.rolling+(d===0?X.coast:0),Se=X.cornerLoss*Math.abs(be)+X.slideLoss*Math.abs(e.slip),Ce=a.hill*f,we=Ce>0&&se?Z.climbAssist*Math.abs(d):0,Te=u||se&&ue?Ce*(1-we):0,Ee=Na(u+((se?ue*Math.abs(d):0)-xe-Se-pe-me-Te-a.resistance)*Y,0,f<0?X.reverseMax:ne.high/3.6),De=(u+Ee)/2;e.acceleration=(Ee-u)*f/Y,e.speed=Ee===0?0:f*Ee;let Oe=be/Math.max(u,X.lowSpeed),ke=-e.steer*e.slide*i(`driftAngle`)*(Z.driftFade+Z.driftTorque*Math.max(0,d)),Ae=Oe+(e.slip-ke)*(e.slide*X.driftRate+(1-e.slide)*X.recovery),je=Z.splitYaw*a.split*(se?d:ce?-f:0)*m,Me=w+(j-te)*X.yawMoment+je,Ne=Math.max(x,Na(Math.abs(e.slip)/i(`driftAngle`))),Pe=Me+(Ae-Me)*Ne;e.yawRate=Pa(e.yawRate,Na(Pe,-X.maxYaw,X.maxYaw),X.yawResponse),e.yawRate=w*(1-m)+e.yawRate*m;let Fe=e.yawRate+e.impactYaw;e.impactYaw=Pa(e.impactYaw,0,Z.yawDecay),e.yaw+=Fe*Y,e.slip=(e.slip+(Oe-Fe)*Y)*m,e.lateralG=be*m*f/X.gravity;let Ie=(p+e.yaw+e.slip)/2;e.x+=Math.sin(Ie)*De*f*Y,e.z-=Math.cos(Ie)*De*f*Y;let Le=De*f*Y/X.radius;e.wheel+=Le;let Re=t.handbrake?Z.handLock*(1-x):0;e.rearWheel+=Le*(1-Re+Z.driftSpin*x*Math.max(0,d));let ze=e.gear;za(e),ze>0&&e.gear>ze&&(e.shift=Z.shiftTime),e.rpm=Math.max(X.idle,e.rpm*(1-Z.rpmDrop*e.shift/Z.shiftTime))}function Va(e){let t=document.createElement(`canvas`);t.width=256,t.height=64;let n=t.getContext(`2d`);n.fillStyle=`#fff6d2`,n.fillRect(0,0,256,64),n.fillStyle=`#1c1b22`,n.font=`italic 900 46px Arial`,n.textAlign=`center`,n.fillText(`APEX 0`+(Li.indexOf(e)+1),128,49);let r=new Qe(t);return r.colorSpace=Fe,new ue({map:r})}function Ha(e=Li[0]){let t=new O,n=new O,r=new O;t.add(r),r.add(n);let i=Sa();i.paint.color.set(e.paint),i.paint.emissive.set(e.fill),i.rim.color.set(e.rim);let{tail:a}=i,o=ha(n);_a(o,i),ya(o,i,Va(e),e.code===`A`),la(o,i,e),o.build();let s=Ca(r,i),c=document.createElement(`canvas`);c.width=c.height=128;let l=c.getContext(`2d`),u=l.createRadialGradient(64,64,19,64,64,64);u.addColorStop(0,`#100b16ef`),u.addColorStop(.62,`#170f1ce5`),u.addColorStop(1,`#100a1500`),l.fillStyle=u,l.fillRect(0,0,128,128);let d=new y(new Ue(3.42,6.09),new ue({color:1577753,map:new Qe(c),transparent:!0,depthWrite:!1}));d.geometry.rotateX(-Math.PI/2),t.add(d);function f(e,r=0,i=0,o=0){d.material.opacity=1/(1+r*q.shadowFade),d.scale.setScalar(1+(1-d.material.opacity)*q.shadowSpread),n.position.y=-i,t.position.set(e.x,0,e.z),n.rotation.z=(1-o)*ji.rollGain*(e.fl+e.rl-e.fr-e.rr)/(2*(Z.frontHalfTrack+Z.rearHalfTrack)),n.rotation.x=(1-o)*ji.pitchGain*(e.rl+e.rr-e.fl-e.fr)/(2*X.wheelbase),a.color.set(e.brake?ji.brake:ji.tail);let c=e.steerAngle+e.slip*X.counter;for(let{hub:t,wheel:n,rear:r,side:i}of s)t.position.y=X.radius+e.twist*i*(r?1:-1)*(1-o)-Z.droop*o,t.rotation.y=r?0:-Oa(c,i),n.rotation.x=r?-e.rearWheel:-e.wheel}return{root:t,rig:r,contact:d,update:f}}function Ua(e,t){let n=new Map,r;function i(t){if(!n.has(t)){let r=Ha(Li[t]);n.set(t,r),e.add(r.root)}return r&&(r.root.visible=!1),r=n.get(t),r.root.visible=!0,r}let a=t.location(0,Ii.location),o={...Ma(a.x,a.z),yaw:a.yaw};function s(e,t,n){let r=o.yaw+(n?Math.PI+Ii.angle:-Ii.angle),i=window.innerWidth,a=window.innerHeight;e.fov=Ii.fov*Math.max(1,1.7*a/i),e.setViewOffset(i,a,-i*(n?Ii.frontOffset:Ii.offset),0,i,a),e.position.set(o.x-Math.sin(r)*Ii.radius,t+Ii.eye,o.z+Math.cos(r)*Ii.radius),e.lookAt(o.x,t+(n?.44:.69),o.z)}return{show:i,photo:s,pose:o}}function Wa(e){for(let t of Object.keys(ki)){let n=e[t];n!==void 0&&Number.isFinite(n)&&(Ri.car[t]=Fa(t,n))}for(let t of Object.keys(Mi)){let n=e[t],[r,i]=Ni[t];n!==void 0&&Number.isFinite(n)&&(Ri.chase[t]=Na(n,r,i))}}function Ga(e){Ri.model=e,Wa(e.tune)}function Ka(){Wa({...Ri.model.tune,...Mi})}var qa=U.size/U.step,Ja=qa+1,Ya=U.size/2;function Xa(){let e=new Float32Array(Ja*Ja);for(let t=0;t<=qa;t++)for(let n=0;n<=qa;n++)e[n+t*Ja]=Qi(n*U.step-Ya,t*U.step-Ya);let t=(t,n)=>e[t+n*Ja];function n(e,n){let r=Wi((e+Ya)/U.size)*qa,i=Wi((n+Ya)/U.size)*qa,a=Math.min(qa-1,Math.floor(r)),o=Math.min(qa-1,Math.floor(i)),s=r-a,c=i-o,l=t(a+1,o),u=t(a,o+1);return s+c<=1?Q(t(a,o),l,s)+(u-t(a,o))*c:Q(t(a+1,o+1),u,1-s)+(l-t(a+1,o+1))*(1-c)}function r(e,t){let r=n(e,t);return $i(r,Math.hypot(n(e+U.step,t)-r,n(e,t+U.step)-r)/U.step)}return{stride:Ja,heights:e,height:n,at:t,surface:r}}function Za(){let e=Si.cloudSize,t=new Uint8Array(e*e),n=zi(U.seed+4);for(let r=4;r<=e;r*=2){let i=Float32Array.from({length:r*r},()=>n()),a=(4/r)**.69;for(let n=0;n<e;n++)for(let o=0;o<e;o++){let s=o*r/e,c=n*r/e,l=Math.floor(s),u=Math.floor(c),d=Gi(0,1,s-l),f=Gi(0,1,c-u),p=l,m=(l+1)%r,h=u*r,g=(u+1)%r*r,_=(i[h+p]*(1-d)+i[h+m]*d)*(1-f)+(i[g+p]*(1-d)+i[g+m]*d)*f,v=o+n*e;t[v]=Math.min(255,t[v]+Math.round(108*a*_))}}let r=new ct(t,e,e,le);return r.generateMipmaps=!0,r.wrapS=r.wrapT=j,r.minFilter=h,r.magFilter=N,r.needsUpdate=!0,r}function Qa(e,t){let n=Math.cos(e),r=Math.sin(e),i=Gi(-.8,-.35,n),a=Yi(n*8+t*6,r*8+t*7),o=196+t*126+340*a+103*Math.cos(e*7+t);return(1-i)*Math.max(-70,8+114*a)+i*Math.max(90,o)}function $a(e){for(let t=0;t<2;t++){let n=[],r=[],i=[],a=new B(t?0xd1a6bb:0xb097b4),o=new B(t?0xffccab:0xe7a99f),s=new B;for(let e=0;e<=Si.ringSteps;e++){let c=e*2*Math.PI/Si.ringSteps,l=Qa(c,t);for(let e of[0,.52,1]){let i=Si.ring+t*730-310*(1-e)+76*Math.sin(21*c+e*2);n.push(Math.cos(c)*i,-12+e*l,Math.sin(c)*i);let u=Wi(.85*(1-e)+.14*Math.sin(c*31+e)+.12);s.copy(a).lerp(o,u),r.push(s.r,s.g,s.b)}if(e)for(let t=0;t<2;t++){let n=3*(e-1)+t;i.push(n,n+1,n+3,n+1,n+4,n+3)}}let c=new ge;c.setAttribute(`position`,new D(n,3)),c.setAttribute(`color`,new D(r,3)),c.setIndex(i),e.add(new y(c,new ue({side:2,vertexColors:!0,fog:!1})))}}function eo(){let e=new S(1,2),t=e.getAttribute(`position`),n=[],r=[],i=new B;for(let e=0;e<t.count;e++){let a=t.getX(e),o=t.getY(e),s=t.getZ(e),c=Yi(a*2+s,o*3-s*.23),l=Math.sign(o)*Math.abs(o)**.78*(.67+c*.31)+a*.17,u=.85+.21*c;t.setXYZ(e,a*u,l,s*u),r.push(.56*a+s*.38,l*.7+s*.13),i.set(0xb0a7a0).lerp(new B(5654347),Wi(.51+.43*c-l*.69)),i.multiplyScalar(.93+.2*Math.sin(43*l+8*a+s)+.29*Yi(a*5,o*6)),n.push(i.r,i.g,i.b)}return e.computeVertexNormals(),e.setAttribute(`color`,new D(n,3)),e.setAttribute(`uv`,new D(r,2)),e}function to(e,t=!1){let n=zi(e),r=Za(),i=r.image.data,a=r.image.width,o=new Uint8Array(a*a*4),s=(e,t)=>i[(e&a-1)+a*(t&a-1)]/255-.5;for(let e=0;e<a;e++)for(let r=0;r<a;r++){let i=s(r,e),c=s(r*4,e*4),l=(r+e*a)*4,u=t?.12*Math.sin(.23*e+3*i+.6*c):0,d=.69+.52*i+.35*c+u+.35*(n()+n()-1);o[l]=255*Wi(d+c*.12),o[l+1]=255*Wi(d),o[l+2]=255*Wi(d-i*.19),o[l+3]=255}let c=new ct(o,a,a);return c.wrapS=c.wrapT=j,c.magFilter=N,c.minFilter=h,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,r.dispose(),c}function no(e,t,n){let r=new Float32Array(e).fill(1);for(let i of n){let n=(i.x+U.size/2)/U.step,a=(i.z+U.size/2)/U.step,o=Math.min(2.7,.7+i.scale*.34);for(let i=Math.floor(a)-3;i<=a+3;i++)for(let s=Math.floor(n)-3;s<=n+3;s++){let c=s+t*i;if(c<0||c>=e)continue;let l=(n-s)**2+(a-i)**2;r[c]=Math.min(r[c],1-.59*Math.exp(-l/(o*o)))}}return r}function ro(e){let t=ra(),n=0xfff2d9,r=0xb22e20,i=2170920,[a,o]=Ti.beacon,s={x:a,z:o,y:9,yaw:0,scale:1};for(let e=0;e<6;e++){let i=5-e*.38;t.add(new ke(i-.38,i,7.01,24),e%2?r:n,0,e*7+3,0)}t.add(new ke(4.41,2.57,1.44,20),n,0,41.7,0),t.add(new ke(4.49,4.49,.43,20),i,0,42.5,0),t.add(new ke(2.44,2.44,4.54,12),0xffd473,0,44.82,0),t.add(new Ee(3.4,2.8,16),r,0,48.12,0),t.add(new ke(.075,.15,3.9,6),i,0,50,0);for(let e=0;e<16;e++){let n=e*Math.PI/8;t.box(i,Math.sin(n)*2.44,44.83,Math.cos(n)*2.44,.19,4.53,.19),t.box(i,Math.sin(n)*4.3,43.17,Math.cos(n)*4.3,.1,1.32,.1)}t.add(new z(4.31,.09,5,24),i,0,43.84,0,[1,1,1],[Math.PI/2,0,0]);for(let e=0;e<6;e++)t.box(i,0,4+e*6.5,4.9-e*.38,.99,1.88,.36);t.box(n,-8,1.3,0,10,6,6.04);for(let e of[-1,1])t.box(r,-8,5.26,e*1.77,11,.5,4.44,[e*.55,0,0]);e.add(t.geo(),[s],Ti.range);let c=zi(U.seed+479),l=[{x:a,y:-1,z:o,yaw:0,scale:20,width:36,length:27}];for(let e=0;e<Ti.coastRockCount;e++){let e=(c()-.5)*206,t=2+c()*15*(1-Math.abs(e)/106);l.push({x:a+e,y:-.36,z:o+e*.52+(c()-.5)*30,scale:t,width:t*1.94,yaw:c()*Math.PI})}let u=to(U.seed+31,!0);e.add(eo(),l,Ti.range,!1,520,new Te({map:u,vertexColors:!0}))}function io(e,t){let n=zi(U.seed+714),{inside:r}=na(t),i=[],a=[],o=[];function s(n,i,a,o,s,c){if(r(i,a))return;let l=t.nearest(i,a);l&&l.d<o+l.road.width/2||n.push({x:i,y:e.height(i,a),z:a,scale:s,yaw:c})}for(let[e,t]of Ti.mills)s(o,e,t,32,.92+n()*.28,1.24);for(let[e,t]of Ti.farms)s(a,e,t,25,1,n()*Math.PI);for(let t=0;t<Ti.bales;t++){let t=340+n()*1180,r=628+n()*885;e.height(t,r)<24&&s(i,t,r,18,.74+n()*.43,n()*Math.PI)}return{bales:i,sheds:a,turbines:o}}function ao(e,t,n,r,i=io(n,r)){ro(e);let{bales:a,sheds:o,turbines:s}=i;for(let e of a)e.breakable=!0;let c=ra(),l=ra(),u=ra(),d=ra(),f=0xfff7e4;c.box(9188902,0,2,0,19,7.8,11);for(let e of[-1,1]){c.box(4539476,0,7.25,e*2.94,20,.48,7.06,[e*.54,0,0]),c.box(f,e*9.51,2.9,0,.24,5.95,5.27),c.box(5252638,e*9.7,2.7,0,.14,5.48,4.82);for(let t=0;t<6;t++)c.box(2567214,t*3-7.44,3.62,e*5.54,1.38,1.98,.14)}c.add(new ke(2.58,2.58,13,16),0xb9b2a3,13,5,-6),c.add(new Ee(2.85,2,16),6638912,13,12.4,-6),c.add(new ke(1.96,1.96,11,16),0xc7c0b5,18,4,-6),c.add(new Ee(2.11,1.7,16),6638912,18,10.3,-6),e.add(c.geo(),o,1120),l.add(new ke(1.1,1.1,2.15,16),0xc69845,0,.93,0,[1,1,1],[Math.PI/2,0,0]);for(let e of[-1,1])l.add(new ke(1.11,1.11,.03,16),8804145,0,.93,e*.68,[1,1,1],[Math.PI/2,0,0]);e.add(l.geo(),a,530),u.add(new ke(1.15,2.61,65,12),f,0,31.57,0),u.box(f,0,64,-1,3.83,3.53,7.22),e.add(u.geo(),s,Ti.range),d.add(new we(1.97,12,8),f);for(let e=0;e<3;e++){let t=new xe;t.moveTo(-.47,0),t.lineTo(-1.56,8.3),t.lineTo(.78,30),t.lineTo(1.07,30),t.lineTo(1.08,6.4),t.lineTo(.58,0),t.closePath(),d.add(new He(t),f,0,0,0,[1,1,1],[0,0,e*2*Math.PI/3])}let p=new te(d.geo(),new A({vertexColors:!0,side:2}),s.length),m=new ve;return p.frustumCulled=!1,t.add(p),e=>{s.forEach((t,n)=>{m.position.set(t.x,t.y+64*t.scale,t.z),m.rotation.set(0,t.yaw,0),m.translateZ(3.2*t.scale),m.rotateZ(n*.37+e/6e4*Math.PI*2*Ti.turbineRpm),m.scale.setScalar(t.scale),m.updateMatrix(),p.setMatrixAt(n,m.matrix)}),p.instanceMatrix.needsUpdate=!0}}var oo=[-1260,-80,22],so=[800,-850,164],co=[-480,1300,26],lo=[1370,-430,80],uo=[20,-455,242],fo=[490,495,24],po=[oo,so,co,lo,uo,fo],mo=[[[-1280,620,44],[-1357,453,36],[-1410,285,21],[-1398,130,11],oo,[-1180,-340,48],[-1230,-650,60],[-1120,-995,70],[-750,-1260,95],[-325,-1320,117],[15,-1170,145],[300,-1250,167],[622,-1120,182],so,[1180,-705,124],lo,[1370,-70,43],[1470,225,19],[1420,580,12],[1270,840,10],[970,1130,12],[640,1240,14],[220,1230,21],[-115,1360,29],co,[-820,1190,20],[-1060,1e3,21],[-1190,820,32]],[oo,[-1080,-89,48],[-845,-167,78],[-708,-365,115],[-690,-615,161],[-524,-658,194],[-438,-505,216],[-550,-294,194],[-395,-210,208],[-235,-378,238],[-136,-600,262],[-35,-584,260],uo,[230,-335,237],[331,-474,225],[143,-678,212],[296,-823,190],[539,-771,182],so],[co,[-454,1050,31],[-200,872,43],[250,806,27],fo,[710,364,17],[1030,248,13],[1170,37,27],[1080,-208,54],lo],[uo,[-70,-210,200],[130,-126,164],[89,100,124],[-110,280,90],[5,480,64],[230,425,51],fo]];function ho([e,t,n]){let r=Qi(e,t),i=n+Math.tanh((r-n)/24)*3;return new d(e,i,t)}var go=po.map(ho);function _o(e,t){let n=t===0||t===4,r=new be(e.map(ho),n,`centripetal`);r.arcLengthDivisions=W.arcSteps;let i=Math.ceil(r.getLength()/W.spacing),a=r.getSpacedPoints(i),o=a.map((e,t)=>{let r=1/0;for(let t of go){let n=Math.hypot(e.x-t.x,e.z-t.z);r=Math.min(r,n),n<W.junctionRadius&&(e.y=t.y+(e.y-t.y)*Gi(W.junctionFlat,W.junctionRadius,n))}let o=a[t-1]??(n?a[i-1]:e),s=a[t+1]??(n?a[1]:e),c=Math.atan2(s.x-o.x,o.z-s.z);return{x:e.x,y:e.y,z:e.z,yaw:c,rx:Math.cos(c),rz:Math.sin(c),s:0,split:r}}),s=0;for(let e=1;e<=i;e++)s+=a[e].distanceTo(a[e-1]),o[e].s=s;return{nodes:o,length:s,id:t,curve:r,width:n?W.width:W.sideWidth,closed:n}}function vo(e,t){return{x:e.x+e.rx*t,z:e.z+e.rz*t}}function yo(){let e=ra(),t=ra(),n=ra(),r=ra(),i=ra(),a=0xa2a6a7;e.box(5789531,0,.64,0,.084,.29,1),e.box(a,0,.729,0,.157,.09,1),e.box(9079182,0,.554,0,.158,.083,1),e.box(0xe7e0d4,0,.792,0,.12,.034,1),n.box(5263442,0,.255,0,.116,1.02,.135),n.box(0xff9721,0,.806,0,.09,.07,.076),t.box(7757898,0,.45,0,.151,1.33,.154),t.box(8348485,0,.39,0,.078,.13,4.1),t.box(9467736,0,.91,0,.078,.14,4.1),r.box(0xede6cb,0,.35,0,.14,1.09,.105),r.box(2368553,0,.739,0,.148,.253,.109),r.box(0xff6c1e,0,.737,0,.078,.14,.118),i.box(a,0,.71,0,.082,1.93,.082),i.box(2434346,0,1.71,0,1.09,1.28,.09),i.box(0xffbc15,0,1.71,0,1.033,1.213,.099);for(let e of[-1,1])i.box(1052442,0,1.71+e*.208,0,.253,.734,.105,[0,0,e*.818]);let o=ra();return o.box(0xf4e1c1,0,.021,0,.51,.055,1),o.box(0xba3926,0,.023,.25,.52,.058,.5),{rail:e,fence:t,stake:n,marker:r,chevron:i,curb:o}}function bo(e,t,n){let r=vo(e,n),i=vo(t,n),a=i.x-r.x,o=i.z-r.z,s=t.y-e.y;return{x:(r.x+i.x)/2,y:(e.y+t.y)/2,z:(r.z+i.z)/2,yaw:Math.atan2(a,-o),scale:1,length:Math.hypot(a,o,s)+.033,pitch:Math.atan2(s,Math.hypot(a,o))}}function xo(e){let t={rail:[],fence:[],stake:[],marker:[],chevron:[],curb:[]},n=(e,t)=>e.s%t<wi.railingStep,r=Math.round(wi.railingStep/W.spacing);for(let i of e.roads){let{nodes:a,width:o}=i;for(let s=0;s<a.length-1;s+=r){let c=a[s],l=a[Math.min(a.length-1,s+r)];if(i.id===0&&Math.abs(c.s-G.center)<G.reserve||c.split<wi.junctionGap)continue;let u=a[Math.max(0,s-6)],d=a[Math.min(a.length-1,s+6)],f=Math.sin(d.yaw-u.yaw)/(d.s-u.s),p=o/2,m=c.x<-1110&&c.z>-140,h=c.x>320&&c.z>135&&c.y<40;for(let r of[-1,1]){let i=-f*r,a=vo(c,r*(p+12)),o=c.y-e.height(a.x,a.z)>2.2;if(m&&r<0||o||i>wi.curve||c.y>92&&i>.0015){let e=r*(p+wi.railOffset);t.rail.push(bo(c,l,e)),t.stake.push({...vo(c,e+r*.073),y:c.y,yaw:c.yaw,scale:1})}else n(c,wi.postInterval)&&t.marker.push({...vo(c,r*(p+wi.postOffset)),y:c.y-.02,yaw:c.yaw,scale:1});if(h&&Math.sin(c.s/92+r*1.6)>-.3){let e=bo(c,l,r*(p+wi.fenceOffset));e.y-=W.bedDepth,e.length/=4,t.fence.push(e)}i>wi.warning&&n(c,wi.signInterval)&&t.chevron.push({...vo(c,r*(p+1.78)),y:c.y-.08,yaw:c.yaw+(r>0?Math.PI:0)+r*.22,scale:1}),-i>wi.tight&&t.curb.push(bo(c,l,r*(p-.1)))}}}return t}function So(e,t){let n=yo(),r=xo(t);for(let t of Object.keys(n)){if(t!==`curb`)for(let e of r[t])e.breakable=!0;e.add(n[t].geo(),r[t],wi.vergeRange,!0,wi.cluster)}return r}function Co(e,t,n){return e<-1070&&t>-290&&n<85?`palm`:n>82||t<-640?`pine`:`oak`}function wo(e,t){let n=zi(U.seed+17),r=[],{inside:i}=na(t),a=new Set;function o(o,s,c,l){if(i(o,s)||r.length>=Ci.trees||Math.max(Math.abs(o),Math.abs(s))>=U.boundary)return;let u=e.height(o,s);if(u<2||u>330||Math.abs(e.height(o+2,s)-u)>2.5)return;let d=t.nearest(o,s);if(d&&d.d<d.road.width/2+Ci.treeGap)return;let f=Math.round(o/5)*1e4+Math.round(s/5);if(a.has(f))return;a.add(f),c??=Co(o,s,u),c===`oak`&&n()<.26&&(c=`cypress`);let p=n()<.5?0xfffadb:n()<.5?0xd4efc0:0xffd880;r.push({x:o,y:u,z:s,kind:c,scale:l??.75+n()*.88,yaw:n()*Math.PI*2,tint:p})}function s(e,t,n,r){let{x:i,z:a}=vo(e,t);o(i,a,n,r)}for(let e of t.roads)for(let t of e.nodes){if(t.split<22)continue;let e=Math.floor(t.s/To);if(t.s%To>=2)continue;let r=Co(t.x,t.z,t.y);if(r===`palm`)s(t,10+n()*5,`palm`,1.07+n()*.44),e%3==0&&s(t,-10.2,`palm`,.94+n()*.46);else if(r===`pine`&&n()<.72){let e=n()<.5?-1:1;for(let r=0;r<3;r++)s(t,e*(10+r*6+n()*3),`pine`,.8+n()*.75)}else r===`oak`&&e%9<3&&s(t,n()<.5?-13:15,e%9==0?`oak`:`cypress`,.88+n()*.47)}for(let e=0;r.length<Ci.trees&&e<Ci.trees*5;e++){let e=(n()-.5)*U.size,i=(n()-.5)*U.size,a=e,s=i;if(r.length<Ci.trees*Ci.nearRoad){let e=t.roads[Math.floor(n()*t.roads.length)],r=e.nodes[Math.floor(n()*e.nodes.length)];a=r.x+(n()-.5)*210,s=r.z+(n()-.5)*210}for(let e=0;e<4;e++)o(a+(n()-.5)*65,s+(n()-.5)*65)}return r}var To=Ci.coastTrees;function Eo(e,t,n,r){let i=zi(U.seed+(r?28:61)),{inside:a}=na(e),o=[];for(let s=0;s<n;s++){let n=i()<.55?e.roads[0]:e.roads[1+Math.floor(i()*3)],s=n.nodes[Math.floor(i()*n.nodes.length)],c=i()<.5?-1:1,l=r?75:21,{x:u,z:d}=vo(s,c*(n.width/2+(r?5:2.1)+i()**2*l)),f=t.height(u,d);if(a(u,d)||f<.3||s.split<22)continue;let p=e.nearest(u,d);if(p&&p.d<p.road.width/2+(r?4:2))continue;let m=Co(u,d,f);if(r&&m===`oak`&&i()<.86)continue;let h=r?i()<.5?0xc1a5a0:0xffecd0:m===`oak`?i()<.65?0xffda8a:0xeac064:i()<.5?9940324:7702354,g=r?Math.min((p?.d??50)-n.width/2-1,m===`pine`?13:4):1,_=r?.4+i()**2*g:.52+i()*.79;o.push({x:u,y:f-.07,z:d,scale:_,yaw:i()*Math.PI*2,tint:h})}return o}function Do(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`)}function Oo(e,t,n,r,i,a,o){e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.lineWidth=a,e.strokeStyle=o,e.stroke()}function ko(e){let t=new Qe(e.canvas);return t.colorSpace=Fe,t.anisotropy=2,new ue({map:t,side:2,alphaTest:.28,alphaToCoverage:!0})}function Ao(e,t,n,r=0){return pa(Array.from({length:n},(i,a)=>new Ue(e,t).translate(0,t/2+r,0).rotateY(a*Math.PI/n)))}function jo(){let e=Do(512,1024),t=zi(U.seed+30),n=[[`#101e1c`,`#142820`,`#23392c`],[`#243c2a`,`#314938`,`#46552a`],[`#425d34`,`#566333`,`#727836`]];Oo(e,256,1024,255,51,13,`#413224`),Oo(e,261,1024,256,44,3,`#785c43`);for(let r=0;r<3;r++){let i=n[r];for(let n=0;n<106;n++){let a=n/106,o=859-a*788+t()*26,s=n%2?1:-1,c=(8+225*(1-a)**1.13)*(.32+t()*.68)*(1-r*.16);if(r===2&&t()<.47)continue;let l=256,u=o;for(let n=1;n<=20;n++){let r=n/20,d=256+r*s*c,f=o+(Math.sin(r*2.35)*.6-.17*r)*c-33*r;Oo(e,l,u,d,f,3.8-r*2.8,i[0]),l=d,u=f;let p=(.35+t()*.77)*(49-16*r-21*a),m=i[Math.floor(t()*3)],h=f-p*(a*.7+.42)+t()*10,g=d+s*(t()*6+.38*p);Oo(e,d,f,g,h,2,m);for(let n=0;n<8;n++){let r=n/8,i=d+(g-d)*r,a=f+(h-f)*r;Oo(e,i,a,i+t()*22-10,a+t()*21-13,1.2+t()*1.7,m)}}}}Oo(e,257,218,256,10,4,`#223127`);for(let n=0;n<100;n++){let n=12+t()*156;Oo(e,256,n,256+(t()-.5)*n*.93,n+t()*36,3,`#364523`)}return ko(e)}function Mo(e){let t=Do(e?320:768,832),n=zi(U.seed+(e?21:22)),r=t.canvas.width/2,i=Do(120,112),a=(e?[`#112c24`,`#193626`,`#2d4e29`,`#436031`,`#6c783e`]:[`#1e3319`,`#394622`,`#59652d`,`#889035`,`#b6ab44`]).map(e=>{i.clearRect(0,0,120,112);for(let t=0;t<550;t++){let t=n()*Math.PI*2,r=Math.sqrt(n()),a=60+Math.sin(t)*r*53,o=56+Math.cos(t)*r*42;Oo(i,a,o,a+(n()-.5)*11,o+6,1+n()*4,e)}let t=Do(120,112);return t.drawImage(i.canvas,0,0),t.canvas});Oo(t,r,832,r+2,372,e?14:31,`#352620`),Oo(t,r+10,832,r+2,360,5,`#926e49`);for(let i=0;i<34;i++){let o=i/34,s=o*2.4,c=e?r+Math.sin(s)*41*(1-o*.54):r+Math.sin(s)*212*Math.sqrt(1-o*o)*(.66+n()*.51),l=e?728-610*o:515-317*o+(n()-.5)*98,u=575+n()*48,d=r+(c-r)*.65;i%4==0&&Oo(t,r,u,d,l+63,e?3:12,`#36261b`),Oo(t,d,l+63,c,l,e?2:4,`#392b1b`);for(let r=0;r<19;r++){let r=n()*6.283,i=Math.sqrt(n()),s=c+Math.cos(r)*i*(e?42:71),u=l+Math.sin(r)*i*52,d=e?41+n()*32:41+n()*64,f=Math.min(4,Math.max(0,Math.floor(.5+o*1.21+(l-u)/36+n()*1.85)));t.drawImage(a[f],s-d/2,u-d/2,d,d)}}return ko(t)}function No(){let e=Do(512,256),t=zi(U.seed+65),n=[`#19201a`,`#283418`,`#4a5826`,`#7f852f`,`#aaab4b`];for(let r=0;r<140;r++){let r=36+t()*443,i=241-(30+t()*154)*Math.sin(r*Math.PI/512)**.9;Oo(e,256,257,r,i,3,`#43301b`);for(let a=0;a<86;a++){let a=t()*Math.PI*2,o=Math.sqrt(t()),s=r+Math.sin(a)*o*38,c=i+Math.cos(a)*o*39,l=Math.min(4,Math.max(0,Math.floor(.6+(i-c)/29+(213-i)/102+t()*.82)));Oo(e,s,c,s+(t()-.5)*11,c-6,2+t()*4,n[l])}}return ko(e)}function Po(){let e=Do(768,240),t=zi(U.seed+5);for(let n=0;n<640;n++){let n=t()*698+32,r=(27+t()**2*164)*Math.sin(n*Math.PI/768)**.72,i=t()*41-14,a=t()*.52+.34;e.beginPath(),e.moveTo(n,241),e.quadraticCurveTo(n-1,211-r*.5,n+i,241-r),e.lineTo(n+1.1+t()*1.7,241),e.fillStyle=`hsl(54, 27%, `+a*90+`%)`,e.fill(),r>105&&t()<.24&&Oo(e,n+i,241-r,n+i+2,218-r,2,`#fff4bc`)}return ko(e)}function Fo(){let e=Do(384,768),t=zi(U.seed+58);Oo(e,192,768,192,0,6,`#756c32`);for(let n=0;n<160;n++)for(let r of[-1,1]){let i=n/160,a=764-i*744,o=(18+Math.sin(Math.PI*i**.71)*164)*(.64+t()*.36),s=t()*19+13+8*i;e.beginPath(),e.moveTo(192,a),e.quadraticCurveTo(192+r*o*.84,a-.42*o,192+r*o,a-o*(.16+i*.48)),e.lineTo(192,a+7),e.fillStyle=`hsl(`+(77+t()*20)+`, 42%, `+s+`%)`,e.fill()}let n=ko(e);return n.alphaTest=.2,n}function Io(){let e=ra(),t=zi(U.seed+12);for(let n=0;n<52;n++){let r=n/52,i=.93*Math.sin(r*2.24),a=.62+.41*t(),o=new B(7492416).multiplyScalar(a).getHex();e.add(new ke(.247-r*.116,.265-r*.116,.222,9),o,i,n*.189-.57,0,[1,1,1],[0,0,-.213*Math.cos(r*2.24)])}let n=[],r=[],i=[];for(let e=0;e<29;e++){let a=e*2.4+t()*.17,o=e/29,s=3.25+t()*1.75-o**3*2.4,c=(t()-.5)*.59;for(let e=0;e<=9;e++){let t=e/9;for(let l of[-1,0,1]){let u=.84*l,d=9.08+Math.sin(t*2.73)*1.28+(o*5.4-3.02)*t-Math.abs(u)*.58+c*u;n.push(.76+Math.sin(a)*s*t+Math.cos(a)*u,d,Math.cos(a)*s*t-Math.sin(a)*u),r.push(l/2+.5,t);let f=n.length/3-1;e&&l!==-1&&i.push(f-4,f-1,f,f-4,f,f-3)}}}let a=new ge;return a.setAttribute(`position`,new D(n,3)),a.setAttribute(`uv`,new D(r,2)),a.setIndex(i),{trunk:e.geo(),leaves:a}}function Lo(e,t,n){let r=wo(n,t);for(let e of r)e.breakable=!0;let i=r.filter(e=>e.kind===`palm`),{trunk:a,leaves:o}=Io();e.add(a,i,Ci.treeRange),e.add(o,i,Ci.treeRange,!0,Ci.cluster,Fo()),e.add(Ao(8.2,14.1,3,-.27),r.filter(e=>e.kind===`pine`),Ci.treeRange,!0,Ci.cluster,jo()),e.add(Ao(9.4,10,3,-.25),r.filter(e=>e.kind===`oak`),Ci.treeRange,!0,Ci.cluster,Mo(!1)),e.add(Ao(3.8,11,3,-.25),r.filter(e=>e.kind===`cypress`),Ci.treeRange,!0,Ci.cluster,Mo(!0));let s=eo(),c=to(U.seed+1,!0),l=new Te({vertexColors:!0,map:c,bumpMap:c,bumpScale:.06}),u=Eo(t,n,Ci.roadsideRocks,!0);e.add(s,u,Ci.scatterRange,!0,Ci.cluster,l);let d=Eo(t,n,Ci.grassClumps,!1),f=d.filter((e,t)=>t%7==0&&e.y>2).map(e=>({...e,scale:e.scale*.85,tint:e.y>45?9678744:0xffdfad}));return e.add(Ao(3.45,2.12,3,-.19),f,Ci.scatterRange,!0,340,No()),e.add(Ao(2.36,.66,2,-.06),d,Ci.vergeRange,!1,240,Po()),{trees:r.length,stones:u,props:[...r,...u,...f]}}function Ro(){function e(e){return _o(Array.from({length:16},(t,n)=>{let r=n*Math.PI/8;return[K.bayX+Math.sin(r)*K.bayRadius*e,K.bayZ-Math.cos(r)*K.bayDepth*e,K.bayY+Math.sin(2*r)*3]}),4)}let t=e(1);return t=e(Ei[2].meters/2/t.length)}var zo=e=>Math.floor((e+Ya)/W.cell),Bo=(e,t)=>(e+1e3)*4096+t;function Vo(e){let t=[],n=new Map;for(let r of e)for(let e=1;e<r.nodes.length;e++){let i=r.nodes[e-1],a=r.nodes[e],o=a.x-i.x,s=a.z-i.z,c={road:r,a:i,b:a,dx:o,dz:s,inv:1/(o*o+s*s)};t.push(c);for(let e=zo(i.x)-1;e<=zo(i.x)+1;e++)for(let t=zo(i.z)-1;t<=zo(i.z)+1;t++){let r=Bo(e,t);n.has(r)||n.set(r,[]),n.get(r).push(c)}}function r(e,r,i=!1){let a=i?t:n.get(Bo(zo(e),zo(r)));if(!a)return;let o=1/0,s=1/0,c=0,l=0,u=a[0];for(let t of a){let n=e-t.a.x,i=r-t.a.z,a=Wi((n*t.dx+i*t.dz)*t.inv),d=(n-t.dx*a)**2+(i-t.dz*a)**2,f=d<=(t.road.width/2+1e-5)**2?d-100:d;f>=s||(s=f,u=t,o=d,l=(i*t.dx-n*t.dz)*Math.sqrt(t.inv),c=a)}let{road:d,a:f,b:p}=u;return{x:Q(f.x,p.x,c),y:Q(f.y,p.y,c),z:Q(f.z,p.z,c),s:Q(f.s,p.s,c),yaw:f.yaw,side:l,road:d,d:Math.sqrt(o)}}return r}function Ho(e,t){let{heights:n,stride:r}=e,i=new Float32Array(n.length).fill(1/0),a=new Uint8Array(n.length),o=new Float32Array(n.length),s=Math.ceil(W.gradeRange/U.step);for(let e of t)for(let t=1;t<e.nodes.length;t++){let n=e.nodes[t-1],c=e.nodes[t],l=Math.round((n.x+Ya)/U.step),u=Math.round((n.z+Ya)/U.step),d=c.x-n.x,f=c.z-n.z,p=1/(d*d+f*f);for(let t=u-s;t<=u+s;t++)for(let u=l-s;u<=l+s;u++){let s=u+t*r,l=u*U.step-Ya-n.x,m=t*U.step-Ya-n.z,h=Wi((l*d+m*f)*p),g=(l-d*h)**2+(m-f*h)**2;g>=i[s]||(i[s]=g,a[s]=Number(e.closed&&n.x<-1170&&n.z>25&&n.z<1010&&l*f-m*d>0),o[s]=Q(n.y,c.y,h))}}for(let e=0;e<n.length;e++)if(i[e]<W.gradeRange**2){let t=Math.sqrt(i[e]),r=a[e]===1,s=r?Q(Math.min(n[e],2),n[e],Gi(40,62,t)):n[e];n[e]=Q(o[e]-W.bedDepth,s,Gi(r?13:W.gradeStart,r?40:W.gradeRange,t))}}function Uo(e,t=!1){let n=mo.map(_o);t&&n.push(Ro()),Ho(e,n);let r=Vo(n);function i(t,n){let i=r(t,n);return!i||i.d>i.road.width/2+W.shoulder?e.height(t,n):Q(i.y,e.height(t,n),Wi((i.d-i.road.width/2)/W.shoulder))}function a(t,n){let i=r(t,n);return i&&i.d<=i.road.width/2?`asphalt`:e.surface(t,n)}function o(e,t,r=!1){let i=n[e],a=i.nodes[Math.round(Wi(t/i.length)*(i.nodes.length-1))];return{...vo(a,W.spawnLane*i.width*(r?-1:1)),yaw:a.yaw+(r?Math.PI:0)}}return{roads:n,nearest:r,height:i,surface:a,location:o}}function Wo(e,t){let n=document.createElement(`canvas`),r=n.height=n.width=W.texture,i=n.getContext(`2d`),a=zi(U.seed+e),o=r/(e+2*W.shoulder),s=e/2;function c(e,t,n,a=0,s=1){i.fillStyle=n,i.fillRect(r/2+(e-t/2)*o,a*r,t*o,r*s)}if(i.fillStyle=`#505057`,i.fillRect(0,0,r,r),!t){for(let t of[-1,1]){c(t*(s+.58),1.36,`#a18e74`),c(t*(s-.14),.61,`#68616a`),c(t*(s-.45),.17,`#fff5d8`),c(t*(s-.65),.045,`#dfc7a9`);for(let n of[t*(e/4-.84),t*(e/4+.84)]){let e=i.createLinearGradient(r/2+(n-.76)*o,0,r/2+(n+.76)*o,0);e.addColorStop(0,`#17162800`),e.addColorStop(.5,`#11151a55`),e.addColorStop(1,`#17162800`),i.fillStyle=e,i.fillRect(0,0,r,r)}for(let e=0;e<20;e++)c(t*(s-.12),.16,`#38353b99`,e/20,.021);for(let e=0;e<750;e++)c(t*(s+.7-a()*1.12),a()*.04,`#16152028`,a(),a()*.17)}c(0,.21,`#ffbb3d`,.2,.42),c(0,.11,`#fff1b0`,.87,.012)}for(let e=0;e<6500;e++)i.fillStyle=a()<.5?`#12131718`:`#deddbd16`,i.fillRect(a()*r,a()*r,.45+a()*1.8,2+a()*24);for(let e=0;e<13;e++){i.strokeStyle=`#17171d55`,i.lineWidth=.55+a();let e=a()*r,t=a()*r;i.beginPath(),i.moveTo(e,t);for(let n=0;n<13;n++)e+=a()*12-5,t+=a()*10,i.lineTo(e,t);i.stroke()}let l=i.getImageData(0,0,r,r),u=l.data;for(let e=0;e<u.length;e+=4){let t=(a()+a()-1)*43-(u[e]>145&&a()<.12?a()*112:0);for(let n=0;n<3;n++)u[e+n]=u[e+n]+t}i.putImageData(l,0,0);let d=new Qe(n);return d.wrapT=j,d.colorSpace=Fe,d.anisotropy=8,new Te({map:d,bumpMap:d,bumpScale:.008,roughness:.7})}function Go(e,t,n,r,i){let{width:a,nodes:o,id:s,length:c}=t,l=Math.round(c/W.dashPeriod),u=a/2,d=[],f=[],p=[],m=[],h=[-u-W.shoulder,-u,u,u+W.shoulder];for(let e=0;e<o.length;e++){let t=o[e];for(let e of h){let{x:r,z:i}=vo(t,e),o=Math.abs(e)>u?n.height(r,i)-.035:t.y+s*.006;d.push(r,o,i),f.push(.5+e/(a+2*W.shoulder),t.s*l/c)}if(!e)continue;let r=t.split<W.junctionFlat?m:p;for(let t=0;t<3;t++){let n=(e-1)*4+t;r.push(n,n+1,n+4,n+1,n+5,n+4)}}let g=new ge;g.setAttribute(`position`,new D(d,3)),g.setAttribute(`uv`,new D(f,2)),g.setIndex(p.concat(m)),g.addGroup(0,p.length,0),g.addGroup(p.length,m.length,1),g.computeVertexNormals();let _=new y(g,[r,i]);_.receiveShadow=!0,e.add(_)}function Ko(e,t,n){let r=Wo(W.width,!1),i=Wo(W.sideWidth,!1),a=Wo(W.width,!0);for(let o of t)Go(e,o,n,o.closed?r:i,a)}var qo=`
varying vec3 direction;
void main(){
  direction = position;
  vec4 clip = projectionMatrix * vec4(mat3(viewMatrix)*position,1.);
  gl_Position = clip.xyww;
}`,Jo=`
varying vec3 direction;
uniform vec3 sun;
uniform float radius;
uniform sampler2D noiseTex;
void main(){
  vec3 d = normalize(direction);
  float h = max(0.,d.y);
  float delta = length(sun-d);
  float hot = exp(-1.9*delta);
  vec3 horizon = mix(vec3(1.,.775,.61),vec3(1.,.853,.673),hot);
  vec3 base = mix(horizon,vec3(.887,.697,.702),smoothstep(.01,.14,h));
  base = mix(base,vec3(.26,.52,.766),smoothstep(.02,.42,h));
  base = mix(base,vec3(.14,.29,.49),smoothstep(.42,1.,h));
  vec2 p = d.xz / (.09+h)*vec2(.127,.195)+vec2(.35,.51);
  float mist = texture2D(noiseTex,p).r;
  float detail = texture2D(noiseTex,p*3.29).r;
  float wisps = texture2D(noiseTex,p*10.3+mist*.09).r;
  float edge = mist+.25*(detail-.5)+.1*(wisps-.5);
  float cover = smoothstep(.47,.66,edge)*smoothstep(.0,.06,h);
  float backlight = texture2D(noiseTex,p+normalize(sun.xz)*.018).r;
  float shade = clamp(.25+(edge-.53)*2.4+.72*(mist-backlight),0.,1.);
  vec3 clouds = mix(vec3(1.,.87,.73),vec3(.49,.51,.627),shade);
  clouds += vec3(.26,.093,.012)*(1.-smoothstep(.10,.54,h))*shade;
  base = mix(base,clouds,cover*.89);
  base = mix(base,vec3(1.,.726,.42),hot*.53);
  base += vec3(1.,.57,.19)*(.27*exp(-4.*delta)+.37*exp(-14.*delta));
  base += vec3(1.,.8,.49)*.39*exp(-28.*delta);
  vec3 eyeSun = mat3(viewMatrix)*sun;
  vec3 eyeRay = mat3(viewMatrix)*d;
  if(eyeSun.z < -.05){
    float disc = length(eyeSun.xy/eyeSun.z - eyeRay.xy/eyeRay.z);
    base = mix(base,vec3(1.,1.,.89),1.-smoothstep(radius,radius+.002,disc));
  }
  gl_FragColor = vec4(base,1.);
}`,Yo=`
varying vec3 pos;
void main(){
  pos = (modelMatrix*vec4(position,1.)).xyz;
  gl_Position = projectionMatrix*viewMatrix*vec4(pos,1.);
}`,Xo=`
varying vec3 pos;
uniform vec3 sun;
uniform sampler2D noiseTex;
uniform float clock;
void main(){
  vec3 ray = pos-cameraPosition;
  vec3 d = normalize(ray);
  float dist = length(ray);
  vec2 uv = vec2(dot(pos.xz,sun.zx*vec2(-1.,1.)),dot(pos.xz,sun.xz));
  uv.y += 1.8*texture2D(noiseTex,uv*.02).r;
  float ripples = texture2D(noiseTex,uv*vec2(.047,.15)+vec2(0.,clock)).r;
  float chop = texture2D(noiseTex,uv*vec2(.006,.044)-vec2(clock*.1,clock*.42)).r;
  float swell = texture2D(noiseTex,pos.xz*.009).r;
  float spec = dot(normalize(d.xz),normalize(sun.xz));
  float beam = pow(max(.0,spec),52.);
  float wave = .63*ripples+.37*chop;
  vec3 sea = mix(vec3(.08,.39,.51),vec3(.235,.667,.668),smoothstep(.23,.87,swell));
  sea = mix(sea,vec3(.22,.36,.58),smoothstep(85.,800.,dist));
  sea += (wave-.5)*vec3(.37,.38,.32);
  // Sample wave crests in world coordinates, never against the screen grid.
  float fleck = texture2D(noiseTex,uv*vec2(.017,.081)+vec2(clock*.4,clock*.1),-2.).r;
  float glint = smoothstep(.60,.76,wave+.67*(fleck-.5))*(.19+1.45*beam);
  sea += (fleck-.5)*.22;
  sea += vec3(1.,.65,.32)*beam*(.26+1.12*smoothstep(.45,.65,wave+.11*(fleck-.5)))+glint;
  sea = mix(sea,vec3(1.,.83,.69),.88*smoothstep(570.,4400.,dist));
  gl_FragColor=vec4(sea,1.);
}`;function Zo(e){let t=new Set;e.traverse(e=>{if(e instanceof y)for(let n of[e.material].flat())t.has(n)||n instanceof $e||!(`fog`in n)||!n.fog||(t.add(n),n.userData.rockDetail&&(n.customProgramCacheKey=()=>`stratified-rock`),n.onBeforeCompile=e=>{n.userData.rockDetail&&(e.vertexShader=`varying vec3 groundPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 groundPoint = position;`),e.fragmentShader=`varying vec3 groundPoint;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
            #include <map_fragment>
            vec2 st = vec2(groundPoint.x+.47*groundPoint.z,groundPoint.y-.18*groundPoint.z);
            vec3 layer = texture2D(map,st/59.).rgb;
            float veins = sin(st.y*.61+layer.r*13.);
            float rock = smoothstep(165.,282.,groundPoint.y);
            float grain = texture2D(map,st/26. + layer.r*.16).g;
            vec3 mineral = (vec3(.42,.39,.36)+veins*.063)*(.45+.74*layer.r)*(.21+grain);
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*(.28+mineral*2.4),rock);
          `)),e.vertexShader=e.vertexShader.replace(`#include <fog_vertex>`,`
          #include <fog_vertex>
          #ifdef USE_FOG
            float altitude = cameraPosition.y + dot(mvPosition.xyz,viewMatrix[1].xyz);
            float h = max(0.,.5*(cameraPosition.y+altitude));
            vFogDepth *= .67+.45*exp(-h/${Si.hazeHeight.toFixed(1)});
          #endif`)})})}function Qo(e){let t={sun:{value:new d(...Ri.render.light.position).normalize()},noiseTex:{value:Za()},radius:{value:Si.sunRadius},clock:{value:0}},r=new y(new we(Si.skySize,32,16),new $e({vertexShader:qo,fragmentShader:Jo,uniforms:t,side:1,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=10;let i=new y(new Ue(Si.seaSpan,Si.seaSpan),new $e({vertexShader:Yo,fragmentShader:Xo,uniforms:t}));return i.rotation.x=-Math.PI/2,i.position.set(-Si.seaSpan/2-980,U.seaLevel,0),e.add(r,i),$a(e),e.fog=new n(U.fog,U.density),e.add(new _(U.hemiSky,U.hemiGround,U.ambient)),e=>{t.clock.value=e/1e3*Si.surfSpeed}}var $o=new B(5137451),es=new B(0x9c933e),ts=new B(0xd3a24e),ns=new B(0xffd794),rs=new B(7559530),is=new B(0xa77d64);function as(e,t){let n=no(e.heights.length,e.stride,t),{stride:r,at:i}=e,a=new Float32Array(r*r*3),o=new Float32Array(a.length),s=new B,c=new B,l=new d;for(let e=0;e<r;e++)for(let t=0;t<r;t++){let u=t*U.step-Ya,d=e*U.step-Ya,f=i(t,e),p=i(Math.max(0,t-1),e),m=i(Math.min(r-1,t+1),e),h=i(t,Math.max(0,e-1)),g=i(t,Math.min(r-1,e+1));l.set(p-m,2*U.step,h-g).normalize();let _=Math.hypot(p-m,h-g)/(2*U.step),v=Yi(u/102,d/102),y=Gi(0,600,u)*Gi(70,650,d);s.copy($o).lerp(es,Wi(v+.51)).lerp(ts,y*Wi(.8+.25*Math.sin(u/43+d/24)+v)),c.copy(rs).lerp(is,Wi(.65+v)),c.multiplyScalar(.98+Math.sin(f*.72+4*v)*.088+.16*Yi(u/30,d/30)),s.lerp(c,Math.max(Gi(.31,.76,_+.13*v),Gi(215,316,f+45*v))),s.lerp(ns,Gi(7,2,f+v*2)).multiplyScalar(.91+v*.36+Yi(u/22,d/22)*.22);let b=(t+e*r)*3;s.multiplyScalar(n[t+e*r]),s.toArray(a,b),l.toArray(o,b)}return{colors:a,normals:o}}function os(e,t,n){let{colors:r,normals:i}=as(t,n),a=to(U.seed),o=new Te({vertexColors:!0,map:a,bumpMap:a,bumpScale:.043,roughness:1});o.userData.rockDetail=!0;let s=U.tile/U.step,c=(s+1)**2,l=[];for(let e=0;e<s;e++)for(let t=0;t<s;t++){let n=t+e*(s+1);l.push(n,n+s+1,n+1,n+1,n+s+1,n+s+2)}let u=new We(l,1),d=[];for(let n=0;n<U.size/U.tile;n++)for(let a=0;a<U.size/U.tile;a++){let l=new ge,f=new Float32Array(c*3),p=new Float32Array(c*2),m=new Float32Array(c*3),h=new Float32Array(c*3),g=0;for(let e=0;e<=s;e++)for(let o=0;o<=s;o++,g++){let c=o+a*s,l=e+n*s,u=c*U.step-Ya,d=l*U.step-Ya;f[g*3]=u,f[g*3+1]=t.at(c,l),f[g*3+2]=d,p[g*2]=(u+t.at(c,l)*.33)/U.foliageRepeat,p[g*2+1]=(d+t.at(c,l)*.65)/U.foliageRepeat;let _=(c+l*t.stride)*3;for(let e=0;e<3;e++)m[g*3+e]=r[_+e],h[g*3+e]=i[_+e]}l.setIndex(u),l.setAttribute(`position`,new Pe(f,3)),l.setAttribute(`uv`,new Pe(p,2)),l.setAttribute(`color`,new Pe(m,3)),l.setAttribute(`normal`,new Pe(h,3)),l.computeBoundingSphere();let _=new y(l,o);_.receiveShadow=!0,d.push(_),e.add(_)}return(e,t)=>{for(let n of d){let{center:r}=n.geometry.boundingSphere;n.visible=(e-r.x)**2+(t-r.z)**2<U.tileRange**2}}}function ss(e){let t=(t,n)=>Number(e.has(t)||e.has(n));return{drive:t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`),steer:t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`),handbrake:e.has(`Space`)}}var cs=[`x`,`z`,`yaw`,`speed`,`slip`,`steer`,`wheel`,`rearWheel`,`fl`,`fr`,`rl`,`rr`,`twist`,`steerAngle`,`landing`,`lateralG`,`acceleration`];function ls(e){let t=Ma(),n=Ma(),r=Ma(),i=0;function a(e=0,a=0,o=0){Number.isFinite(e)&&Number.isFinite(a)&&(i=0,Object.assign(t,Ma(e,a),{yaw:o}),Object.assign(n,t),Object.assign(r,t))}function o(a,o,s){for(i+=Math.min(X.maxFrame,Math.max(0,a));i+2**-52>=Y;){Object.assign(n,t);let r=typeof e==`function`?e(t.x,t.z):e&&Da(e,t);Ba(t,o,void 0,r),s?.(t,n),i-=Y}let c=Math.max(0,i/Y);Object.assign(r,t);for(let e of cs)r[e]=n[e]+(t[e]-n[e])*c;return r}return{state:t,reset:a,update:o,get alpha(){return Math.max(0,i/Y)}}}function us(e,t=()=>{}){let n=0,r=0,i=0,a=0,o={name:``,points:0,multiplier:0,remaining:0,payout:0,fade:0,serial:0,cash(){o.points&&(o.payout=Math.round(o.points*o.multiplier),e(o.payout),o.fade=Di.fade,t(0)),o.remaining=o.points=o.multiplier=0},reset(){o.cash(),n=r=i=a=o.fade=0},add(e,n,r=!1){r&&o.multiplier||(o.multiplier=Math.min(Di.cap,o.multiplier+1),t(o.multiplier),o.serial++),o.fade=0,o.name=e,o.points+=n,o.remaining=Di.seconds},step(e,t,s){o.fade=Math.max(0,o.fade-Y),o.remaining>0&&(o.remaining-=.008333333333333333)<=1e-8&&o.cash();let c=Math.abs(t);if(!s&&e>Di.driftSpeed&&c>Di.driftMin){n++,r+=c*Y;let e=Math.round(Di.driftTime/Y);n>e&&o.add(`漂移`,(n===e+1?r:c*Y)*Di.driftRate,n>e+1)}else n=r=0;if(s){i++;let e=Math.round(Di.flightTime/Y);i>e&&o.add(`腾空`,(i===e+1?i:1)*Y*Di.flightRate,i>e+1)}else i=0;e>Di.speed?++a===Math.round(Di.sustain/.008333333333333333)+1&&o.add(`极速`,Di.fast):a=0}};return o}var ds=Di.carRadius,fs=[0,J.axle,-J.axle];function ps(e,t){let{p:n,halfX:r,halfZ:i,round:a}=t,o=Math.cos(n.yaw),s=Math.sin(n.yaw),c=Math.sin(e.yaw),l=-Math.cos(e.yaw),u=1/0,d=0,f=0,p=0,m=0;for(let t of fs){let h=e.x+c*t,g=e.z+l*t,_=h-n.x,v=g-n.z,y=_*o+v*s,b=v*o-_*s,x=a?y:y-Na(y,-r,r),S=a?b:b-Na(b,-i,i),C=Math.hypot(x,S),w=C-ds-(a?r:0);C?(x/=C,S/=C):a?x=1:r-Math.abs(y)<i-Math.abs(b)?(w-=r-Math.abs(y),x=Math.sign(y)||1):(w-=i-Math.abs(b),S=Math.sign(b)||1),w>=u-2**-52||(u=w,d=x*o-S*s,f=x*s+S*o,p=h-d*ds,m=g-f*ds)}return{gap:u,nx:d,nz:f,x:p,z:m}}function ms(e,t,n){if(n.gap>0)return;let{nx:r,nz:i,x:a,z:o}=n,[s,c]=J.materials[t.kind],l=Math.sign(e.speed),u=Math.abs(e.speed),d=e.yaw+e.slip,f=Math.sin(d)*l,p=-Math.cos(d)*l,m=Na(-r*f-i*p),h=Fa(`mass`,Ri.car.mass)/ki.mass,g=u*m,_=g+J.graze*(u-g),v=m>2**-52&&_*Math.sqrt(h)>=s,y=(v?_:g)*Math.sqrt(h),b=((a-e.x)*i-(o-e.z)*r)/J.axle,x=g;if(v){x=_*c/(c+h*(1-c));let t=u-x;e.speed=l*t;let n=f*i-p*r;e.slip+=Na(Math.atan2(J.deflect*x*n,t),-J.maxDeflect,J.maxDeflect)}else{if(e.x-=r*n.gap,e.z-=i*n.gap,m<=2**-52)return;let t=f+r*m,a=p+i*m;m>=J.hardStop?e.speed=e.slip=e.yawRate=e.impactYaw=e.slide=0:(e.speed*=Math.min(1,Math.hypot(t,a)),e.slip+=Math.atan2(f*a-p*t,f*t+p*a))}if(e.speed&&g>=J.feedbackMin){let t=J.kick*b*x/J.fullImpact;e.impactYaw=Na(e.impactYaw+t,-J.maxKick,J.maxKick)}return{item:t,dx:f,dz:p,x:a,z:o,force:y,broken:v,exitSpeed:Math.abs(e.speed)}}function hs(e,t,n,r,i={}){let a=new Map,o=new Map,s={hits:0,broken:0,kind:``,before:0,after:0,trees:0,rails:0},c={...s},l=(e,t)=>Math.floor(e/Di.cell)*1e3+Math.floor(t/Di.cell);function u(e,t,n,r=n,i,o=!1){let s=l(e.x,e.z);a.has(s)||a.set(s,[]),a.get(s).push({p:e,kind:t,halfX:n,halfZ:r,mate:i,round:o})}let d=(e,t,n)=>u(e,t,n,n,void 0,!0);if(e.forEach(e=>d(e,`tree`,J.treeRadius*e.scale)),t.forEach(e=>{u(e,`building`,9.5,5.5);for(let[t,n]of[[13,2.58],[18,1.96]])d({...e,x:e.x+t*Math.cos(e.yaw)+6*Math.sin(e.yaw),z:e.z+t*Math.sin(e.yaw)-6*Math.cos(e.yaw)},`building`,n)}),n.rail.forEach((e,t)=>u(e,`rail`,.08,e.length/2,n.stake[t])),n.fence.forEach(e=>u(e,`fence`,.08,2.05*e.length)),n.chevron.forEach(e=>u(e,`sign`,.55,.08)),n.marker.forEach(e=>u(e,`marker`,.08,.08)),i.stones?.forEach(e=>{e.scale>=J.rockMin&&d(e,`stone`,e.scale*J.rockRadius)}),i.turbines?.forEach(e=>d(e,`mast`,e.scale*2.61)),i.bales?.forEach(e=>u(e,`bale`,1.1*e.scale,1.075*e.scale)),i.festival){let{p:e,place:t,tents:n}=i.festival,r=(n,r)=>({...t(n,r),y:e.y,yaw:e.yaw,scale:1});for(let e of[-1,1]){for(let t of[-15,22])u(r(e*10.7,t),`wall`,2.7,18.5);u(r(e*9,G.gate),`building`,.64,.66)}u({...r(G.stageX,G.stageZ),yaw:e.yaw-G.stageAngle},`building`,16.5,5.5);for(let{x:e,z:t}of n)u(r(e,t),`building`,2.85,1.6)}function f(e,t){r.toggle.get(e.p)?.(t),e.mate&&r.toggle.get(e.mate)?.(t)}let p=0,m=-1/0,h=-1/0;return{stats:s,reset(){for(let e of o.keys())f(e,!1);o.clear(),i.effects?.reset(),Object.assign(s,c),m=h=-1/0},step(e,t,n){let{x:r,z:c}=e,u=Math.abs(e.speed)*3.6;i.effects?.step(),p+=Y;for(let[t,n]of o)p>n&&ps(e,t).gap>J.clearance&&(f(t,!1),o.delete(t));let d=1/0,g=!1,_=l(r,c);for(let r=-1;r<=1;r++)for(let c=-1;c<=1;c++){let l=a.get(_+r*1e3+c);if(l)for(let r of l){let{p:a,kind:c}=r;if(o.has(r)||t>J.materials[c][2]*a.scale)continue;let l=r.halfX+r.halfZ+J.axle+Di.carRadius+Di.near;if(Math.abs(a.x-e.x)>l||Math.abs(a.z-e.z)>l)continue;let u=ps(e,r);if(u.gap>0){let t=e.yaw+e.slip;(u.nx*Math.sin(t)-u.nz*Math.cos(t))*e.speed>=0&&(d=Math.min(d,u.gap));continue}g=!0;let m=Math.abs(e.speed),_=ms(e,r,u);if(_){if(_.broken)o.set(r,p+Di.restore),i.effects||f(r,!0),n.add(`破坏`,Di.break),s.broken++,c===`tree`&&s.trees++,c===`rail`&&s.rails++;else if(_.force<J.feedbackMin||p-h<J.feedbackGap)continue;h=p,s.hits++,s.kind=c,s.before=m*3.6,s.after=Math.abs(e.speed)*3.6,i.effects?.hit(_)}}}!g&&u>Di.passSpeed&&d>0&&d<Di.near&&(p-m>Di.passDelay&&n.add(`擦身`,Di.pass),m=p)}}}function gs(e,t,n){let r=Oi.texture,i=r/U.size,a=document.createElement(`canvas`);a.width=a.height=r,a.style.width=a.style.height=U.size/Oi.span*100+`%`;let o=a.getContext(`2d`);o.translate(r/2,r/2),o.scale(i,i),o.lineCap=`round`,e.append(a);let s=document.createElement(`canvas`);s.width=s.height=r;let c=U.size/2;function l(e,t,n){o.beginPath(),e.forEach(({x:e,z:t})=>o.lineTo(e,t)),o.strokeStyle=t,o.lineWidth=n,o.stroke()}o.fillStyle=`#14212cc9`,o.fillRect(-c,-c,U.size,U.size),o.fillStyle=`#2584a3b0`,o.beginPath(),o.moveTo(-c,-c);for(let e=-c;e<=c;e+=10)o.lineTo(Zi(e),e);o.lineTo(-c,c),o.fill();for(let e of t.roads)l(e.nodes,`#101320`,29);for(let e of t.roads)l(e.nodes,`#fbfaf1`,18);s.getContext(`2d`).drawImage(a,0,0);let u=-1;return(t,r,i)=>{let d=n.active?.course.spec.id??0;if(d!==u){u=d,o.clearRect(-c,-c,U.size,U.size),o.drawImage(s,-c,-c,U.size,U.size),n.active&&l(n.active.course.nodes,`#cfff30`,12);for(let e of n.active?[n.active.course]:n.list){let t=n.active?e.end:e.start;o.fillStyle=`#141425`,o.beginPath(),o.arc(t.x,t.z,36,0,2*Math.PI),o.fill(),o.font=`bold 47px Arial`,o.textAlign=`center`,o.fillStyle=`#ffce49`,o.fillText(String(e.spec.id),t.x,t.z+16)}}a.style.transform=`translate(-50%,-50%) rotate(`+-i+`rad) translate(`+-t/U.size*100+`%,`+-r/U.size*100+`%)`,e.style.setProperty(`--heading`,-i+`rad`)}}var _s=e=>String(e).padStart(2,`0`);function vs(e){let t=Math.round(e*1e3);return _s(Math.floor(t/6e4))+`:`+_s(Math.floor(t/1e3)%60)+`.`+String(t%1e3).padStart(3,`0`)}function ys(e,t){return e.kind===`time`?vs(t):t.toFixed(1)+(e.kind===`jump`?` m`:` km/h`)}var bs=e=>Math.round(e).toLocaleString(`en-US`);function xs(e,t,n){let r=e=>[120+n*Math.sin(e*Math.PI/180),120-n*Math.cos(e*Math.PI/180)].join(`,`);return`M`+r(e)+` A`+n+`,`+n+` 0 `+Number(t-e>180)+` 1 `+r(t)}var Ss=[`未获奖`,`铜牌`,`银牌`,`金牌`];function Cs(e,t){return 1+e.targets.filter(n=>e.kind===`time`?n<t:n>t).length}function ws(e,t,n){return t===void 0?n:e.kind===`time`?Math.min(t,n):Math.max(t,n)}function Ts(e,t){let n=e.x-t.x,r=e.z-t.z;return{side:n*Math.cos(t.yaw)+r*Math.sin(t.yaw),along:n*Math.sin(t.yaw)-r*Math.cos(t.yaw)}}function Es(e){let{spec:t,gates:n,start:r}=e,i=r,a=0,o={course:e,status:`running`,next:0,elapsed:0,meters:0,miss:!1,score:0,place:4,delta:0,earned:0,best:!1,get gate(){return n[o.next]??e.end},get previous(){return n[o.next-1]??r},get lap(){return t.id===3&&o.next>=n.length/2?2:1},respawn(){let e=o.previous;return i=e,o.miss=!1,{...e,yaw:e.yaw+(t.id===6&&e.s===t.meters/2?Math.PI:0)}},step(r,c){if(o.status===`done`)return;if(o.elapsed=++a*Y,o.status===`air`){o.elapsed>K.timeout&&s(0);return}let l=o.gate,u=o.previous,d=Ts(r,l),f=d.along>=-1e-6&&Ts(i,l).along<0;i={x:r.x,z:r.z};let p=t.kind===`jump`&&l===e.end?K.rampHalf:K.halfGate;if(f&&Math.abs(d.side)<=p&&Math.abs(d.along)<=K.spacing){if(o.next++,o.meters=l.s,o.miss=!1,o.next===n.length){t.kind===`jump`?o.status=`air`:s(t.kind===`time`?o.elapsed:Math.abs(c)*3.6);return}}else{o.miss=d.along>K.miss;let e=Math.hypot(u.x-l.x,u.z-l.z),t=Math.hypot(r.x-l.x,r.z-l.z);o.meters=u.s+(l.s-u.s)*Wi(1-t/e)}let m=o.meters/t.meters;t.kind===`time`?(o.delta=o.elapsed-t.targets[2]*m,o.place=m>0?Cs(t,o.elapsed/m):4):t.kind===`speed`&&(o.delta=Math.abs(c)*3.6-t.targets[2],o.place=Cs(t,Math.abs(c)*3.6)),t.kind!==`time`&&o.elapsed>K.timeout&&s(0)},land(e){o.status===`air`&&s(e)},guide(){return ea(e.nodes,Math.min(o.gate.s,o.meters+K.lookAhead))}};function s(e){o.score=e,o.place=Cs(t,e),o.earned=K.rewards[4-o.place],o.delta=e-t.targets[2],o.status=`done`}return o}function Ds(e){return Ei.filter(t=>{let n=e.bests[t.id];return n!==void 0&&n>0&&Cs(t,n)===1}).length}function Os(e,t){let n=Li[t];return!!n&&n.golds<=Ds(e)}function ks(e,t){return Li.findIndex(n=>n.golds>e&&n.golds<=t)}function As(e,t,n){let r=Math.max(0,t-e);return{total:r,skills:Math.max(0,r-n)}}function js(e){return`<header class="brand"><strong>APEX<span> HORIZON</span></strong>
    <div>金牌　<b>${e.golds} / 6</b>　　 <i>CR</i>　${bs(e.profile.cr)}</div></header>`}function Ms(e){let t=Li[e.preview],n=Os(e.profile,e.preview),{mass:r,power:i,rearGrip:a}=t.tune,o=[[`最高时速`,t.top,`km/h`],[`最大功率`,i,`kW`],[`整车质量`,bs(r),`kg`],[`后轮抓地`,a.toFixed(2),`×`]],s=Li.map((t,n)=>`<button data-car="${n}" style="--paint:#${t.paint.toString(16).padStart(6,`0`)}" class="${e.preview===n?`focus`:``}">
    <i>${t.code}</i> <b>${t.name}</b><small>${n===e.profile.car?`驾驶中`:e.golds>=t.golds?`可驾驶`:t.golds+` 金解锁`}</small></button>`).join(``);return`${js(e)}<section class="collection">
    <label>我的车库　 /　 ${_s(e.preview+1)}　—　03</label>
    <h1>${t.name}</h1><p>${t.drive===`AWD`?`四轮驱动`:`后轮驱动`}　 /　${t.drive}</p>
    <div class="spec">${o.map(([e,t,n])=>`<div>`+e+`<strong>`+t+` <em>`+n+`</em></strong></div>`).join(``)}</div>
    <button class="go" data-key="Enter" ${n?``:`disabled`}>${n?`驾驶此车　↗`:`还需 `+(t.golds-e.golds)+` 枚金牌`}</button>
    </section>
    <div class="lineup">${s}</div>
    <footer class="shortcuts"><button data-key="Escape"><kbd>Esc</kbd> 返回</button>
    <button data-key="ArrowLeft"><kbd>←</kbd></button> <button data-key="ArrowRight"><kbd>→</kbd> 切换车型</button>
    <button data-key="KeyC"><kbd>C</kbd> ${e.front?`车尾`:`车头`}视角</button>
    <button data-key="Enter" ${n?``:`disabled`}><kbd>Enter</kbd> 驾驶</button></footer>`}var Ns={Escape:`M8 4L21 12 8 20Z`,Tab:`M4 21V4M4 4Q8 1 13 4T22 4V15Q18 18 13 15T4 15`,KeyG:`M2 11L12 3 22 11M5 10V21H19V10M9 21V14H15V21`,KeyF:`M7 17V6L20 3V16M7 10L20 7M7 17A3 3 0 1 1 6.99 16.99M20 16A3 3 0 1 1 19.99 15.99`,KeyR:`M3 12A9 9 0 1 0 6 5L3 9M3 3V9H9`,KeyQ:`M12 4H4V20H12M9 12H22L17 7M22 12L17 17`},Ps={Escape:`继续驾驶`,Tab:`赛事列表`,KeyG:`我的车库`,KeyF:`前往音乐节`,KeyR:`重新挑战`,KeyQ:`退出赛事`};function Fs(e){let t=Li[e.profile.car],n=Li.find(t=>t.golds>e.golds),r=e.menuKeys.map((t,n)=>`<button data-key="${t}" class="${e.menuIndex===n?`current`:``}">
    <svg viewBox="0 0 24 24"><path d="${Ns[t]}"/></svg>${Ps[t]}
    <span>${t.replace(`Key`,``).replace(`Escape`,`Esc`)}</span></button>`).join(``);return`${js(e)}<div class="home">
    <label>${e.active?`赛事暂停　 /　`+e.active.course.spec.name:`自由驾驶　 /　主菜单`}</label>
    <h1>地平线<span> · </span>海岸线</h1>
    ${r}
    <div class="milestone">${Array.from({length:6},(t,n)=>`<i class="`+(n<e.golds?`won`:``)+`"></i>`).join(``)}</div>
    <div>${n?`再获 `+(n.golds-e.golds)+` 枚金牌，解锁「`+n.name+`」`:`全部车辆已解锁`}</div>
    </div><div class="currentcar"><strong>${t.code}　${t.name}</strong><br>${t.drive}　 /　 ${t.tune.power} kW</div>
    <footer class="shortcuts"><span><kbd>↑ ↓</kbd> 选择</span> <span><kbd>Enter</kbd> 确认</span>
      <span><kbd>WASD</kbd> 驾驶</span><span><kbd>Space</kbd> 手刹</span><span><kbd>Shift</kbd> 氮气</span></footer>`}function Is(e){let t=``;for(let e of[1,-1])for(let n=0;n<8;n++)t+=`<path transform="translate(60 54) scale(`+e+` 1) rotate(`+(-70+n*15)+`)" d="M43 0Q41 -9 51 -16Q52 -5 43 0" />`;return`<svg class="award a`+e+`" viewBox="0 0 120 120" fill="currentColor">`+t+`<path d="M40 78L26 109 41 105 49 116 60 86 73 116 80 105 94 109 79 76Z"/><circle cx="60" cy="52" r="39" stroke="#151927" stroke-width="4"/><circle cx="60" cy="52" r="32" fill="none" stroke="#181d2c" stroke-width="1.5"/><path fill="#171923" d="M60 27L67 43 85 45 72 57 76 75 60 66 44 75 48 57 35 45 53 43Z"/></svg>`}function Ls(e,t){e.onclick=e=>{let n=e.target.closest(`button`);n?.dataset.car===void 0?n?.dataset.id?t.start(+n.dataset.id):n?.dataset.key&&t.key(n.dataset.key):t.preview=Number(n.dataset.car),n?.blur()};let n=``;return()=>{let r=t.active,i=t.overlay||(r?.status===`done`?`finish`:``),a=i+t.menuIndex+t.preview+t.front+t.profile.car+t.selection+(r?.score??``)+t.profile.cr;if(a===n||(n=a,e.hidden=!i,!i))return;let o=`<div class="actions">`+(r?`<button data-key="KeyR"><kbd>R</kbd> 重新挑战</button>`:``)+`<button data-key="Tab"><kbd>Tab</kbd> 赛事</button><button data-key="KeyQ"><kbd>Q</kbd> 自由驾驶</button></div>`,s=``;if(i===`garage`)s=Ms(t);else if(i===`events`){let e=t.list.map(({spec:e},n)=>{let r=t.profile.bests[e.id];return`<button class="entry ${t.selection===n?`picked`:``}" data-id="${e.id}">
          <b>${_s(e.id)}</b><strong>${e.name}</strong><span>${e.type}　${e.kind===`time`?(e.id===3?`2 × 2.1`:(e.meters/1e3).toFixed(1))+` km`:e.id===4?`单点`:`单跳`}</span>
          <small>${r?Ss[4-Cs(e,r)]+`　`+ys(e,r):`尚无纪录`}</small></button>`}).join(``),n=t.list[t.selection].spec;s=`<div class="picker"><h1><i class="flag"></i> 赛事列表 <small>${t.golds} / 6　金牌</small></h1>
        ${e}<div class="targets">${n.targets.map((e,t)=>Ss[t+1]+` `+ys(n,e)).join(`　　 `)}</div>
        <footer>↑ ↓　选择　　Enter　传送并开始　　1 – 6　快速开始　　Esc　返回</footer></div>`}else if(i===`pause`)s=Fs(t);else if(r){let e=r.course.spec,n=Li[t.profile.car],i=Li[t.newCar],a=Li.find(e=>e.golds>t.golds),c=As(t.baseline,t.profile.cr,r.earned),l=e.kind===`time`?t.prior-r.score:r.score-t.prior,u=r.best?t.prior?`刷新纪录　↑ `+ys(e,l):`首次纪录`:`个人最佳　`+(t.prior?ys(e,t.prior):`—`),d=i?`新车解锁　`+i.code+` / `+i.name:a?`再获 `+(a.golds-t.golds)+` 金解锁「`+a.name+`」`:`全部车辆已解锁`;s=`<article class="result a${r.place}">
        <label><i class="flag"></i>　${_s(e.id)}　/　${e.name}　　${n.code} / ${n.name}</label>
        <div class="honor">${r.place<4?Is(r.place):``}<div><h1>${Ss[4-r.place]}</h1>
        <span>${e.kind===`time`?(e.meters/1e3).toFixed(1)+` KM　·　`:``}${r.next} / ${r.course.gates.length} 检查点</span></div></div>
        <div class="finishTime">${ys(e,r.score)}</div>
        <div class="target">金牌目标　${ys(e,e.targets[2])}　<b>${u}</b></div>
        <div class="ledger">
          <div>赛事奖励 <b>+ ${bs(r.earned)} CR</b></div>
          <div>技能收入 <b>+ ${bs(c.skills)} CR</b></div>
          <div>本场合计 <strong>+ ${bs(c.total)} CR</strong></div>
          <div>余额　${t.saved?`已保存`:`仅本次有效`} <b>${bs(t.profile.cr)} CR</b></div>
        </div>
        <button data-key="KeyG" class="unlock ${i?`fresh`:``}">
          <span>${d}</span><span><kbd>G</kbd> 车库</span></button>
        ${o}</article>
        <aside class="after"><span>金牌　${t.golds} / 6</span>
          <button data-key="KeyN"><kbd>N</kbd> 下一场　${t.list[e.id%t.list.length].spec.name}　↗</button></aside>`}e.innerHTML=s}}var Rs=`<svg viewBox="0 0 40 40"><path fill="currentColor" d="M20 1L38 38 20 30 2 38Z"/></svg>`;function zs(){let e=``;for(let t=0;t<=40;t++){let n=-119+t*6;e+=`<path d="`+xs(n,n+1,102)+`" stroke-width="`+(t%5?5:12)+`" stroke="`+(t>33?`#ff6743`:`white`)+`"/>`,t%5==0&&(e+=`<text transform="translate(120 120) rotate(`+n+`) translate(0 -87) rotate(`+-n+`)">`+t/5+`</text>`)}let t=xs(-119,121,114);return`<svg viewBox="0 0 240 240"><g fill="none" stroke-width="6"><path d="`+t+`" stroke="#ffffff55"/><path id="tach" d="`+t+`" pathLength="1" stroke="var(--lime)" stroke-dasharray="1"/></g>`+e+`</svg>`}function Bs(e,t,n,r){let i=document.createElement(`div`);i.id=`race-ui`,i.innerHTML=`
  <section id="instruments">
    <div id="location"><i class="flag"></i><strong></strong><span></span></div>
    <div id="progress"><i></i></div>
    <div id="clock"></div>
    <div id="balance"></div>
    <div id="nav">${Rs}<b></b></div>
    <div id="chain"><b></b><div></div><i></i></div>
    <div id="radar"><span>N</span>${Rs}</div>
    <div id="controls"><kbd>Tab</kbd> 赛事　<kbd>Esc</kbd> 菜单</div>
    <div id="dial">${zs()}<div id="speed"></div><small>KM/H</small><b id="gear"></b>
      <div id="nitro"><i></i></div><label>SHIFT　氮气</label></div>
    <div id="prompt"></div>
    <div id="pin"></div>
  </section><section id="panels"></section>`,document.body.append(i);let a=e=>i.querySelector(`#`+e),o=a(`location strong`),s=a(`location span`),c=a(`progress`),l=a(`clock`),u=a(`balance`),f=a(`nav`),p=a(`chain`),m=a(`prompt`),h=a(`pin`),g=a(`speed`),_=a(`gear`),v=a(`tach`),y=a(`nitro i`),b=gs(a(`radar`),e,t),x=Ls(a(`panels`),t),S=-1/0,C=-1,w=new d;function T(i,d){if(i-S<Di.hudMs)return;S=i,x();let T=t.active;if(a(`instruments`).hidden=t.frozen,t.frozen)return;let{x:E,z:D,yaw:ee}=d;if(b(E,D,ee),g.textContent=String(Math.round(Math.abs(d.speed)*3.6)).padStart(3,`0`),_.textContent=d.gear<0?`R`:String(d.gear),v.style.strokeDashoffset=String(1-d.rpm/X.redline),v.style.stroke=d.rpm>X.redline*.9?`#ff6543`:`var(--lime)`,y.style.transform=`scaleX(`+t.nitro+`)`,y.style.background=t.boost?`white`:`#53eaff`,T||(u.innerHTML=`<b>CR</b> `+bs(t.profile.cr)),f.hidden=c.hidden=l.hidden=!T,m.hidden=h.hidden=!0,T){let{spec:e,gates:n}=T.course,r=T.status===`air`?100:Math.min(99,Math.floor(100*T.meters/e.meters));o.textContent=e.name,s.textContent=(e.id===3?T.lap+` / 2 圈　`:``)+r+`%`,c.firstElementChild.setAttribute(`style`,`width:`+r+`%`);let i=(T.delta>0?`+`:``)+T.delta.toFixed(2),a=e.kind===`time`?i+` s`:e.kind===`speed`?i+` km/h`:t.distance.toFixed(1)+` m`;l.innerHTML=`<b>`+vs(T.elapsed)+`</b>　`+(e.kind===`jump`?`飞跃距离`:`距金牌`)+` <em>`+a+`</em>`,u.innerHTML=`<span>目标排名</span> <strong>`+T.place+`</strong> / 4`,e.kind===`jump`&&(u.innerHTML=`<b>金牌</b> `+ys(e,e.targets[2]));let d=T.guide(),p=Math.atan2(d.x-E,D-d.z)-ee;f.querySelector(`svg`).style.transform=`rotate(`+p+`rad)`;let h=Math.ceil(Math.hypot(T.gate.x-E,T.gate.z-D)),g=T.status===`air`?`落地测距`:T.next===n.length-1?e.kind===`jump`?`起跳`:e.kind===`speed`?`测速`:`终点`:e.id===6&&T.next===n.length/2-1?`掉头`:`检查点`;f.querySelector(`b`).textContent=g+(T.status===`air`?``:`　`+h+` m`),T.status===`running`&&(T.miss||Math.cos(p)<-.45)&&(m.hidden=!1,m.innerHTML=T.miss?`错过检查点　<kbd>R</kbd> 回到上一站`:`请掉头`)}else{o.textContent=Li[t.profile.car].name+`  /  自由驾驶`;let n=e.roads[0].nodes[Math.round(G.center/e.roads[0].length*(e.roads[0].nodes.length-1))];s.textContent=Math.hypot(E-n.x,D-n.z)<G.reserve*2?`音乐节`:E<-1100?`西海岸`:e.height(E,D)>95?`山脊`:`谷地平原`,t.near&&(m.hidden=!1,m.innerHTML=`<kbd>Enter</kbd> 参加　`+t.list[t.near-1].spec.name);let i=Oi.markerRange;for(let e of t.list){let t=e.start,n=Math.hypot(t.x-E,t.z-D);n>=i||n<K.nearStart||(w.set(t.x,t.y+6,t.z).project(r),Math.abs(w.x)>.88||Math.abs(w.y)>.65||w.z>1||(i=n,h.hidden=!1,h.textContent=`⚑ `+e.spec.name+`　`+Math.round(n)+` m`,h.style.left=(1+w.x)*50+`%`,h.style.top=(1-w.y)*50+`%`))}}if(p.hidden=!n.multiplier&&!n.fade,!p.hidden){let e=n.multiplier;p.style.opacity=String(e?1:Math.min(1,n.fade*2)),p.style.setProperty(`--scale`,String(1+e*.085)),p.style.filter=`brightness(`+(1+e*.09)+`)`,p.querySelector(`b`).textContent=e?bs(n.points)+` × `+e:`+`+bs(n.payout)+` CR`,p.querySelector(`div`).textContent=e?n.name:`技能入账`,p.querySelector(`i`).style.transform=`scaleX(`+n.remaining/Di.seconds+`)`,n.serial!==C&&(p.animate([{scale:`.82`},{scale:`1.12`},{scale:`1`}],{duration:230}),C=n.serial)}}return T}function Vs(){let e,t=()=>{window.AudioContext&&(e??=new AudioContext,e.state===`suspended`&&e.resume())};window.addEventListener(`keydown`,t,{once:!0}),window.addEventListener(`pointerdown`,t,{once:!0});function n(t){if(!e||e.state!==`running`)return;let n=e.createOscillator(),r=e.createGain(),i=e.currentTime,a=t?330*2**(t/6):660;n.frequency.setValueAtTime(a,i),n.frequency.exponentialRampToValueAtTime(a*(t?1.5:.5),i+.13),r.gain.setValueAtTime(.048,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.23),n.connect(r).connect(e.destination),n.start(i),n.stop(i+.25)}let r;function i(t,n){if(!e||e.state!==`running`)return;if(!r){let t=zi(U.seed);r=e.createBuffer(1,Math.floor(e.sampleRate*J.soundLength),e.sampleRate);let n=r.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=t()*2-1}let i=e.currentTime,a=e.createGain(),o=e.createBufferSource(),s=e.createBiquadFilter(),c=e.createOscillator();c.frequency.setValueAtTime(n?J.clangHz:J.thumpHz,i),c.frequency.exponentialRampToValueAtTime(J.bassHz,i+J.soundLength),o.buffer=r,s.type=`lowpass`,s.frequency.setValueAtTime(n?J.ringHz:J.woodHz,i),s.frequency.exponentialRampToValueAtTime(J.cutoffHz,i+J.soundLength),a.gain.setValueAtTime(J.loudness*(.3+t),i),a.gain.exponentialRampToValueAtTime(1e-4,i+J.soundLength),o.connect(s).connect(a),c.connect(a),a.connect(e.destination),o.start(i),c.start(i),c.stop(i+J.soundLength)}return{tone:n,crash:i}}function Hs(e){let t=document.createElement(`canvas`);t.width=128,t.height=512;let n=t.getContext(`2d`);n.fillStyle=e?`#ffbd2b`:`#d7ff37`,n.fillRect(0,0,128,512),n.fillStyle=`#141926`;for(let e=0;e<16;e++)n.fillRect(e%4*32,Math.floor(e/4)*32,32,32);n.fillStyle=`#fff`;for(let e=0;e<16;e++)(e+Math.floor(e/4))%2&&n.fillRect(e%4*32,Math.floor(e/4)*32,32,32);n.fillStyle=`#151923`,n.translate(82,489),n.rotate(-Math.PI/2),n.font=`italic 900 47px Arial`,n.fillText(e?`FINISH`:`CHECKPOINT`,0,0,340);let r=new Qe(t);return r.colorSpace=Fe,new ue({map:r,side:2})}function Us(e,t){let n=new O,r=Hs(!1),i=Hs(!0),a=[-1,1].map(e=>{let t=new y(new Ue(1.26,5.4),r);return t.position.set(e*K.halfGate,2.6,0),n.add(t),t}),o=t.list[4].end,s=new O,c=new y(new Xe(K.rampHalf*2,.2,K.rampLength),new Te({color:2631734}));s.add(c);let l=new ue({color:0xffbf24});for(let e of[-1,1])for(let t=-2;t<=2;t++){let n=new y(new Xe(5.7,.03,.86),l);n.position.set(e*2.42,.12,t*5),n.rotation.y=-e*.55,s.add(n)}let u=t.list[4].nodes.find(e=>e.s>=o.s-K.rampLength);return s.position.set(o.x,(o.y+K.rampRise+u.y)/2,o.z),s.rotation.order=`YXZ`,s.rotation.y=-o.yaw,s.translateZ(K.rampLength/2),s.rotation.x=Math.atan2(o.y+K.rampRise-u.y,K.rampLength),e.add(n,s),()=>{let e=t.active;if(s.visible=e?.course.spec.kind===`jump`,n.visible=e?.status===`running`,!e||!n.visible)return;let c=e.gate;n.position.set(c.x,c.y,c.z),n.rotation.y=-c.yaw;for(let t of a)t.material=c===e.course.end?i:r,t.position.x=Math.sign(t.position.x)*(c===o?K.rampHalf:K.halfGate),t.position.y=2.6+(c===o?K.rampRise:0)}}var Ws=X.gravity,Gs=Math.exp(-Y*q.airYawDecay),Ks=q.airYawDecay?(1-Gs)/q.airYawDecay:Y;function qs(e){e.loadFL=e.loadFR=e.loadRL=e.loadRR=0}function Js(e,t){let n=t*Math.cos(e.slip);return Math.atan2(n,Math.max(X.lowSpeed,Math.abs(e.speed)))}function Ys(e,t){let n=e.speed;if(n<q.minSpeed)return;let r=e.yaw+e.slip,i=Math.sin(r),a=-Math.cos(r),o=n=>t(e.x+n*i,e.z+n*a),s=o(0),c=X.wheelbase,l=(s-o(-c))/c;if(l<q.minGrade)return;let u=Math.min(q.maxRise,n*l),d=q.probeTime,f=e=>s+u*e-Ws*e*e/2-o(n*e);if(!(f(d)<q.gap||f(d/2)<q.axleGap))return{y:s,vertical:u}}function Xs(e){let t={air:0,lift:0,vertical:0,distance:0},n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0;function h(){t.air=t.lift=t.vertical=t.distance=0,c=l=u=d=0,a=o=s=0,f=p=m=0}function g(e,a,o){n=e.x,r=e.z,c=i=a,u=t.vertical=o,p=f=Na(Js(e,o),-q.pitchLimit,q.pitchLimit),m=f*q.pitchKick,t.distance=0}function _(e,n){g(e,n+K.rampRise,e.speed*K.launchSlope),qs(e),t.lift=K.rampRise,t.air=Y}function v(h,_,v){l=t.lift,u=t.vertical,c=i,d=o,p=f,s-=(2*q.spring*s+q.spring*q.spring*o)*Y,o+=s*Y,a=Math.max(0,a-Y);let y=t.air>0;if(y){let e=_.yaw+_.slip,t=_.speed*Y,n=_.yawRate+_.impactYaw,r=_.yaw+n*Ks;Object.assign(h,_,{x:_.x+t*Math.sin(e),z:_.z-t*Math.cos(e),yaw:r,slip:e-r,yawRate:n*Gs,impactYaw:0,loadFL:h.loadFL,loadFR:h.loadFR,loadRL:h.loadRL,loadRR:h.loadRR,wheel:_.wheel+t/X.radius,rearWheel:_.rearWheel+t/X.radius,acceleration:0,lateralG:0})}else{if(v||a||h===_)return;let t=Ys(_,e);if(!t)return;g(_,t.y,t.vertical)}i+=t.vertical*Y-Ws*Y*Y/2,t.vertical-=Ws*Y;let b=e(h.x,h.z),x=i-b;if(x<=0||v&&t.air>=K.landingLimit){if(y){let e=b-(c-l),i=Math.hypot(h.x-_.x,h.z-_.z),o=i>0?i/Math.hypot(i,e):1,u=x<=0?Na(o*(l-x)/(Y*q.hardLanding)):0;h.landing=u,h.speed*=1-q.landingLoss*u*u,s=u*q.suspension*q.spring*Math.E,a=q.settle;let d=x<0?l/(l-x):1;t.distance=Math.hypot(Q(_.x,h.x,d)-n,Q(_.z,h.z,d)-r)}t.air=t.lift=t.vertical=0,f=m=0,i=b;return}qs(h);let S=q.pitchFollow*Js(h,t.vertical);m+=q.pitchResponse*(q.pitchResponse*(S-f)-2*m)*Y,f=Na(f+m*Y,-q.pitchLimit,q.pitchLimit),t.lift=x,t.air+=Y,t.distance=Math.hypot(h.x-n,h.z-r)}function y(e,n){let r=Q(l,t.lift,e),s=t.air>0||l>0&&a>0,m=Math.max(0,(l-t.lift)/Y),h=s?Gi(0,q.blendHeight+q.landingBlend*m,r):0;return{lift:r,mixAir:h,altitude:Q(n+r,Q(c,i,e),h),pitch:Q(p,f,e),vertical:Q(u,t.vertical,e),compression:Q(d,o,e)}}return{state:t,step:v,ramp:_,reset:h,frame:y}}function Zs(e){let t={cr:0,bests:{},car:0};try{let n=JSON.parse(e||`{}`);Number.isSafeInteger(n.cr)&&n.cr>0&&(t.cr=n.cr);for(let{id:e}of Ei){let r=n.bests?.[e];Number.isFinite(r)&&r>0&&(t.bests[e]=r)}Number.isInteger(n.car)&&Os(t,n.car)&&(t.car=n.car)}catch{}return t}function Qs(e,t,n){let r=ta(e.roads),i=Xs(e.height),a=i.state,o=null;try{o=localStorage.getItem(K.storage)}catch{}let s=Zs(o),c={onRestart:()=>{},profile:s,list:r,active:null,overlay:``,selection:0,preview:s.car,baseline:s.cr,prior:0,newCar:-1,front:!1,onModel:e=>{},menuIndex:0,backToMenu:!1,get menuKeys(){return c.active?[`Escape`,`KeyR`,`Tab`,`KeyQ`]:[`Escape`,`Tab`,`KeyG`,`KeyF`]},nitro:1,boost:!1,saved:!0,near:0,flightFrame:i.frame,get lift(){return a.lift},get vertical(){return a.vertical},get air(){return a.air},get distance(){return a.distance},get frozen(){return!!c.overlay||c.active?.status===`done`},get golds(){return Ds(s)},bank(e){s.cr+=e;try{localStorage.setItem(K.storage,JSON.stringify(s))}catch{c.saved=!1}},start(e){let t=r[e-1];if(!t)throw RangeError(`赛事编号超出范围`);c.onRestart(),c.prior=s.bests[e]??0,c.baseline=s.cr,c.newCar=-1,c.active=Es(t),c.overlay=``,c.selection=e-1,c.nitro=1,n.clear(),c.recover()},leave(){c.overlay=``,n.clear(),c.onRestart(),c.active=null,c.clear()},clear(){i.reset(),c.boost=!1},recover(){let e=c.active;if(!e)return;if(e.status!==`running`){c.start(e.course.spec.id);return}c.clear();let n=e.respawn();t(n.x,n.z,n.yaw)},garage(e=s.car){c.active?.status!==`running`&&c.active?.status!==`air`&&Li[e]&&(c.backToMenu=c.overlay===`pause`,c.preview=e,c.overlay=`garage`,c.front=!1,n.clear())},festival(){c.leave();let n=e.location(...W.views.festival);t(n.x,n.z,n.yaw)},key(e){return e===`KeyN`&&!c.overlay&&c.active?.status===`done`?(c.start(c.active.course.spec.id%c.list.length+1),!0):c.overlay===`garage`?e===`Escape`||e===`KeyG`?(c.overlay=c.backToMenu?`pause`:``,!0):((e===`ArrowRight`||e===`ArrowLeft`)&&(c.preview=(c.preview+(e===`ArrowRight`?1:-1)+Li.length)%Li.length),e===`KeyC`&&(c.front=!c.front),e===`Enter`&&Os(s,c.preview)&&(c.leave(),s.car=c.preview,c.onModel(s.car),c.bank(0)),!0):c.overlay===`pause`&&(e===`Enter`&&(e=c.menuKeys[c.menuIndex]),e===`ArrowUp`||e===`ArrowDown`)?(c.menuIndex=(c.menuIndex+(e===`ArrowUp`?-1:1)+c.menuKeys.length)%c.menuKeys.length,!0):e===`KeyG`?(c.garage(c.newCar>=0&&c.active?c.newCar:s.car),!0):e===`KeyF`&&(!c.active||c.active.status===`done`)?(c.festival(),!0):e===`Tab`?(c.overlay===`events`?c.overlay=c.backToMenu?`pause`:``:(c.backToMenu=c.overlay===`pause`,c.overlay=`events`),n.clear(),!0):e===`Escape`?(c.overlay?c.overlay=c.overlay===`events`&&c.backToMenu?`pause`:``:c.active?.status===`done`?c.leave():(c.menuIndex=0,c.overlay=`pause`),n.clear(),!0):c.overlay===`events`?(/^Digit[1-6]$/.test(e)?c.start(Number(e.slice(-1))):e===`Enter`?c.start(c.selection+1):e.startsWith(`Arrow`)&&(c.selection=(c.selection+(/Up|Left/.test(e)?-1:1)+r.length)%r.length),!0):c.overlay||c.active?.status===`done`?(e===`KeyR`&&c.active&&c.start(c.active.course.spec.id),e===`Enter`&&(c.overlay=``),e===`KeyQ`&&c.leave(),!0):!c.active&&c.near&&e===`Enter`?(c.start(c.near),!0):!1},step(e,t){if(c.frozen){Object.assign(e,t);return}let o=c.active;if(c.boost=(n.has(`ShiftLeft`)||n.has(`ShiftRight`))&&e.speed>0&&!e.brake&&c.nitro>0&&!c.air,c.boost?(e.speed=Math.min(K.boostLimit,e.speed+K.boost*Y),c.nitro=Math.max(0,c.nitro-Y/K.nitroTime)):!n.has(`ShiftLeft`)&&!n.has(`ShiftRight`)&&(c.nitro=Math.min(1,c.nitro+Y/K.refill)),i.step(e,t,o?.course.spec.kind===`jump`),!o){c.near=r.find(t=>Math.hypot(e.x-t.start.x,e.z-t.start.z)<K.nearStart)?.spec.id??0;return}let{spec:l,end:u}=o.course,d=o.status===`air`;if(o.step(e,e.speed),l.kind===`jump`){let{along:t,side:n}=Ts(e,u);o.status===`running`?a.lift=Math.abs(n)<=K.rampHalf&&t<0?Math.max(0,1+t/K.rampLength)*K.rampRise:0:!d&&o.status===`air`?i.ramp(e,u.y):d&&!c.air&&o.land(c.distance)}if(o.status===`done`){let e=c.golds,t=s.bests[l.id];o.score>0&&t!==o.score&&ws(l,t,o.score)===o.score&&(s.bests[l.id]=o.score,o.best=!0),c.newCar=ks(e,c.golds),c.bank(o.earned)}}};return c}function $s(){let e=Ri.render.camera.fov,t,n=e,r=!1,i=0,a=0;function o(){t=void 0,n=e,a=0,i=Number(r)}function s(o,s,c=0){let l=Ri.chase,u=o.yaw+o.slip*l.slipFollow;t??=u;let d=u-t;t+=Pa(0,Math.atan2(Math.sin(d),Math.cos(d)),l.yawSpeed,s),i=Pa(i,Number(r),Fi.offsetResponse,s);let f=Na(Math.abs(o.speed)/Fi.fovSpeed);n=Pa(n,e+f*(l.maxFov-e),Fi.fovResponse,s),a=Pa(a,Na(c/q.cameraRange),q.cameraResponse,s);let p=l.distance+i*Fi.farOffset+f*Fi.pull+a*q.cameraPull,m=Math.sin(t),h=Math.cos(t);return{x:o.x-m*p,y:l.height+i*Fi.farLift,z:o.z+h*p,lookX:o.x+m*Fi.lookAhead,lookY:Fi.aimHeight,lookZ:o.z-h*Fi.lookAhead,fov:n,arc:a}}return{update:s,reset:o,toggle:()=>{r=!r}}}var ec=`modulepreload`,tc=function(e,t){return new URL(e,t).href},nc={},rc={},ic=function(e){return e.pathname.endsWith(`.css`)},ac=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},oc=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=tc(t,n);let r=s(t),i=ic(r);return ac(nc,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?rc[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ec,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete rc[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(rc[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},{camera:sc,light:cc,maxPixelRatio:lc}=Ri.render,uc=new xi({canvas:document.querySelector(`canvas`),antialias:!0});uc.shadowMap.enabled=!0,uc.shadowMap.type=1;var dc=new L,fc=new et(sc.fov,1,sc.near,sc.far),pc=$s(),mc=Xa(),hc=Uo(mc,!0),{height:gc,surface:_c}=hc;Ko(dc,hc.roads,mc);var vc=new URL(location.href).searchParams.get(`view`),yc=vc===`mountain`||vc===`plain`||vc===`festival`?vc:`coast`,[bc,xc,Sc]=W.views[yc],Cc=vc===`crest`?W.crest:hc.location(bc,xc,Sc),wc=Qo(dc),Tc=ia(dc),{trees:Ec,props:Dc,stones:Oc}=Lo(Tc,hc,mc),kc=os(dc,mc,Dc),Ac=So(Tc,hc),jc=ca(dc,hc),Mc=io(mc,hc),Nc=ao(Tc,dc,mc,hc,Mc),Pc=new o(cc.color,cc.intensity);Pc.position.set(...cc.position),Pc.castShadow=!0,Pc.shadow.mapSize.setScalar(cc.shadowSize);var Fc=U.shadowRange;Object.assign(Pc.shadow.camera,{left:-Fc,right:Fc,top:Fc,bottom:-Fc}),Pc.shadow.camera.updateProjectionMatrix(),Pc.shadow.normalBias=Si.shadowsNormal,Pc.shadow.bias=Si.shadowsBias,dc.add(Pc,Pc.target);var Ic=Ua(dc,hc),Lc=Ic.show(0);Zo(dc);var Rc=ls(hc);function zc(e=Cc.x,t=Cc.z,n=Cc.yaw){Rc.reset(e,t,n),pc.reset(),Lc.update(Rc.state)}function Bc(){if($.active){$.recover();return}$.clear();let e=Rc.state,t=hc.nearest(e.x,e.z,!0),n=hc.location(t.road.id,t.s,Math.cos(t.yaw-e.yaw)<0);zc(n.x,n.z,n.yaw)}zc();var Vc=new Set,$=Qs(hc,zc,Vc);$.onModel=e=>{Ga(Li[e]),Lc=Ic.show(e),zc(Rc.state.x,Rc.state.z,Rc.state.yaw),Zc?.refresh()},Ga(Li[$.profile.car]),Lc=Ic.show($.profile.car);var Hc=Vs(),Uc=us($.bank,Hc.tone),Wc=Ui(dc,Tc,gc,Hc.crash),Gc=hs(Dc.slice(0,Ec),Mc.sheds,Ac,Tc,{...Mc,stones:Oc,festival:na(hc),effects:Wc});$.onRestart=()=>{Uc.reset(),Gc.reset()};var Kc=Bs(hc,$,Uc,fc),qc=Us(dc,$),Jc=Number(new URL(location.href).searchParams.get(`event`));$.list[Jc-1]?$.start(Jc):vc===`garage`?$.garage():vc===`menu`&&$.key(`Escape`),window.addEventListener(`keydown`,e=>{e.code===`F3`?(e.preventDefault(),e.repeat||el()):e.target instanceof HTMLInputElement||e.ctrlKey||e.altKey||e.metaKey||(e.code===`Tab`&&e.preventDefault(),!e.repeat&&$.key(e.code)?e.preventDefault():$.frozen||(e.code===`KeyR`&&!e.repeat&&Bc(),e.code===`KeyC`&&!e.repeat&&pc.toggle(),(e.code.startsWith(`Arrow`)||e.code===`Space`)&&e.preventDefault(),Vc.add(e.code)))},!0),window.addEventListener(`keyup`,e=>Vc.delete(e.code),!0),window.addEventListener(`focusin`,e=>{e.target instanceof HTMLInputElement&&Vc.clear()}),window.addEventListener(`blur`,()=>Vc.clear());function Yc(){uc.setPixelRatio(Math.min(window.devicePixelRatio,lc)),uc.setSize(window.innerWidth,window.innerHeight,!1),fc.aspect=window.innerWidth/window.innerHeight,fc.updateProjectionMatrix()}window.addEventListener(`resize`,Yc),Yc();var Xc={telemetry:{get model(){return Ri.model.name},get golds(){return $.golds},get air(){return $.air},get lift(){return $.lift},get vertical(){return $.vertical},get jumpDistance(){return $.distance},get load(){let e=Rc.state;return[e.loadFL,e.loadFR,e.loadRL,e.loadRR]},get suspension(){let e=Rc.state;return[e.fl,e.fr,e.rl,e.rr]},get grade(){return Rc.state.grade},get landing(){return Rc.state.landing},get grip(){return $.air?[0,0]:[Rc.state.gripFront,Rc.state.gripRear]},get shift(){return Rc.state.shift},get impactYaw(){return Rc.state.impactYaw},collisions:Gc.stats,combo:Uc,get race(){return $.active},get credits(){return $.profile.cr},get nitro(){return $.nitro},trees:Ec,yaw:0,surface:``,speed:0,slipAngle:0,yawRate:0,gear:1,rpm:X.idle,lateralG:0,pos:{x:0,y:0,z:0},fps:0,calls:0,triangles:0,fov:sc.fov},teleport(e,t,n=0){Number.isFinite(n)&&($.leave(),zc(e,t,n))},startEvent:$.start,setTuning(e){Wa(e),Zc?.refresh()}};window.__game=Xc;var Zc,Qc=()=>new URL(location.href).searchParams.get(`debug`)===`1`;async function $c(){if(Qc()&&!Zc){let{mountPanel:e}=await oc(async()=>{let{mountPanel:e}=await import(`./tuningPanel-C9sXuzMc.js`);return{mountPanel:e}},__vite__mapDeps([0,1]),import.meta.url);Zc??=e(Xc.telemetry)}Zc?.show(Qc())}function el(){let e=new URL(location.href);Qc()?e.searchParams.delete(`debug`):e.searchParams.set(`debug`,`1`),history.replaceState(history.state,``,e),$c()}$c();var tl,nl=0,rl=0,il=0;uc.setAnimationLoop(e=>{let t=Math.max(0,(e-(tl??e))/1e3),n=$.frozen?0:t;il+=n*1e3,tl=e;let r=Rc.update(n,ss(Vc),(e,t)=>{if($.frozen){Object.assign(e,t);return}$.step(e,t);let n=Math.abs(e.speed)*3.6;Uc.step(n,e.slip*180/Math.PI,$.air>0),Gc.step(e,$.lift,Uc),$.active?.status===`done`&&Uc.cash()}),i=$.overlay===`garage`,a=i?Ic.pose:r;Lc=Ic.show(i?$.preview:$.profile.car),qc(),(Math.max(Math.abs(a.x),Math.abs(a.z))>U.boundary||!$.air&&gc(a.x,a.z)<W.waterReset)&&Bc();let{x:o,z:s}=a,c=Ea(gc,a),l={y:c.y,pitch:Math.atan(c.grade),roll:Math.atan(c.bank)},u=$.flightFrame(Rc.alpha,l.y),{lift:d,altitude:f,pitch:p,mixAir:m,compression:h}=i?{lift:0,altitude:l.y,pitch:0,mixAir:0,compression:0}:u;Lc.update(a,d,h,m),Lc.rig.position.y=f;let g=$.active?.course.spec.kind===`jump`&&$.active.status===`running`&&d>0?K.launchSlope:0;Lc.contact.position.y=l.y+q.shadowBias+(g?d:0),Lc.contact.rotation.set(l.pitch+g,-a.yaw,l.roll,`YXZ`),Lc.rig.rotation.set(Q(l.pitch+g,p,m),-a.yaw,l.roll*(1-m),`YXZ`),kc(o,s),Tc.update(o,s),jc(o,s,il),Pc.target.position.set(o,f,s),Pc.position.set(...cc.position).add(Pc.target.position);let _=pc.update(a,n,d*m),v=gc(_.x,_.z),y=gc(_.lookX,_.lookZ),b=Q(v+d,f,m)+_.y+Wc.jolt-h+_.arc*q.cameraLift,x=Q(y+d,f,m)+_.lookY-_.arc*q.cameraDip;fc.position.set(_.x,Math.max(b,v+q.cameraFloor),_.z),fc.lookAt(_.lookX,x,_.lookZ),_.fov!==fc.fov&&(fc.fov=_.fov,fc.updateProjectionMatrix()),i?Ic.photo(fc,l.y,$.front):fc.view?.enabled&&fc.clearViewOffset(),wc(il),Nc(il),uc.render(dc,fc);let S=Xc.telemetry,C=Rc.state;S.speed=Math.abs(C.speed)*3.6,S.slipAngle=C.slip,S.yaw=C.yaw,S.yawRate=C.yawRate+C.impactYaw,S.gear=C.gear,S.rpm=C.rpm,S.lateralG=C.lateralG,S.fov=fc.fov,S.pos.x=C.x,S.pos.z=C.z,S.pos.y=gc(C.x,C.z)+$.lift,S.surface=_c(C.x,C.z),S.calls=uc.info.render.calls,S.triangles=uc.info.render.triangles,nl++,rl+=t,rl>=X.fpsWindow&&(S.fps=Math.round(nl/rl),nl=0,rl=0),Kc(e,C),Zc?.update(e)});export{Ri as a,Ni as i,Wa as n,Pi as o,Ai as r,Ka as t};