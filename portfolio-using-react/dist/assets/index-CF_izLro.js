(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const o of l.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(i){if(i.ep)return;i.ep=!0;const l=n(i);fetch(i.href,l)}})();function Uf(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var qu={exports:{}},ul={},bu={exports:{}},D={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hr=Symbol.for("react.element"),Vf=Symbol.for("react.portal"),Wf=Symbol.for("react.fragment"),qf=Symbol.for("react.strict_mode"),bf=Symbol.for("react.profiler"),Qf=Symbol.for("react.provider"),Gf=Symbol.for("react.context"),Kf=Symbol.for("react.forward_ref"),Yf=Symbol.for("react.suspense"),Zf=Symbol.for("react.memo"),Xf=Symbol.for("react.lazy"),va=Symbol.iterator;function Jf(e){return e===null||typeof e!="object"?null:(e=va&&e[va]||e["@@iterator"],typeof e=="function"?e:null)}var Qu={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Gu=Object.assign,Ku={};function Qn(e,t,n){this.props=e,this.context=t,this.refs=Ku,this.updater=n||Qu}Qn.prototype.isReactComponent={};Qn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Qn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Yu(){}Yu.prototype=Qn.prototype;function ms(e,t,n){this.props=e,this.context=t,this.refs=Ku,this.updater=n||Qu}var hs=ms.prototype=new Yu;hs.constructor=ms;Gu(hs,Qn.prototype);hs.isPureReactComponent=!0;var ga=Array.isArray,Zu=Object.prototype.hasOwnProperty,vs={current:null},Xu={key:!0,ref:!0,__self:!0,__source:!0};function Ju(e,t,n){var r,i={},l=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(l=""+t.key),t)Zu.call(t,r)&&!Xu.hasOwnProperty(r)&&(i[r]=t[r]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var u=Array(a),f=0;f<a;f++)u[f]=arguments[f+2];i.children=u}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)i[r]===void 0&&(i[r]=a[r]);return{$$typeof:Hr,type:e,key:l,ref:o,props:i,_owner:vs.current}}function ep(e,t){return{$$typeof:Hr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function gs(e){return typeof e=="object"&&e!==null&&e.$$typeof===Hr}function tp(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var _a=/\/+/g;function Rl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?tp(""+e.key):t.toString(36)}function vi(e,t,n,r,i){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(l){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Hr:case Vf:o=!0}}if(o)return o=e,i=i(o),e=r===""?"."+Rl(o,0):r,ga(i)?(n="",e!=null&&(n=e.replace(_a,"$&/")+"/"),vi(i,t,n,"",function(f){return f})):i!=null&&(gs(i)&&(i=ep(i,n+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(_a,"$&/")+"/")+e)),t.push(i)),1;if(o=0,r=r===""?".":r+":",ga(e))for(var a=0;a<e.length;a++){l=e[a];var u=r+Rl(l,a);o+=vi(l,t,n,u,i)}else if(u=Jf(e),typeof u=="function")for(e=u.call(e),a=0;!(l=e.next()).done;)l=l.value,u=r+Rl(l,a++),o+=vi(l,t,n,u,i);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function Kr(e,t,n){if(e==null)return e;var r=[],i=0;return vi(e,r,"","",function(l){return t.call(n,l,i++)}),r}function np(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Se={current:null},gi={transition:null},rp={ReactCurrentDispatcher:Se,ReactCurrentBatchConfig:gi,ReactCurrentOwner:vs};function ec(){throw Error("act(...) is not supported in production builds of React.")}D.Children={map:Kr,forEach:function(e,t,n){Kr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Kr(e,function(){t++}),t},toArray:function(e){return Kr(e,function(t){return t})||[]},only:function(e){if(!gs(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};D.Component=Qn;D.Fragment=Wf;D.Profiler=bf;D.PureComponent=ms;D.StrictMode=qf;D.Suspense=Yf;D.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rp;D.act=ec;D.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Gu({},e.props),i=e.key,l=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,o=vs.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(u in t)Zu.call(t,u)&&!Xu.hasOwnProperty(u)&&(r[u]=t[u]===void 0&&a!==void 0?a[u]:t[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){a=Array(u);for(var f=0;f<u;f++)a[f]=arguments[f+2];r.children=a}return{$$typeof:Hr,type:e.type,key:i,ref:l,props:r,_owner:o}};D.createContext=function(e){return e={$$typeof:Gf,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Qf,_context:e},e.Consumer=e};D.createElement=Ju;D.createFactory=function(e){var t=Ju.bind(null,e);return t.type=e,t};D.createRef=function(){return{current:null}};D.forwardRef=function(e){return{$$typeof:Kf,render:e}};D.isValidElement=gs;D.lazy=function(e){return{$$typeof:Xf,_payload:{_status:-1,_result:e},_init:np}};D.memo=function(e,t){return{$$typeof:Zf,type:e,compare:t===void 0?null:t}};D.startTransition=function(e){var t=gi.transition;gi.transition={};try{e()}finally{gi.transition=t}};D.unstable_act=ec;D.useCallback=function(e,t){return Se.current.useCallback(e,t)};D.useContext=function(e){return Se.current.useContext(e)};D.useDebugValue=function(){};D.useDeferredValue=function(e){return Se.current.useDeferredValue(e)};D.useEffect=function(e,t){return Se.current.useEffect(e,t)};D.useId=function(){return Se.current.useId()};D.useImperativeHandle=function(e,t,n){return Se.current.useImperativeHandle(e,t,n)};D.useInsertionEffect=function(e,t){return Se.current.useInsertionEffect(e,t)};D.useLayoutEffect=function(e,t){return Se.current.useLayoutEffect(e,t)};D.useMemo=function(e,t){return Se.current.useMemo(e,t)};D.useReducer=function(e,t,n){return Se.current.useReducer(e,t,n)};D.useRef=function(e){return Se.current.useRef(e)};D.useState=function(e){return Se.current.useState(e)};D.useSyncExternalStore=function(e,t,n){return Se.current.useSyncExternalStore(e,t,n)};D.useTransition=function(){return Se.current.useTransition()};D.version="18.3.1";bu.exports=D;var M=bu.exports;const F=Uf(M);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ip=M,lp=Symbol.for("react.element"),op=Symbol.for("react.fragment"),sp=Object.prototype.hasOwnProperty,ap=ip.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,up={key:!0,ref:!0,__self:!0,__source:!0};function tc(e,t,n){var r,i={},l=null,o=null;n!==void 0&&(l=""+n),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)sp.call(t,r)&&!up.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:lp,type:e,key:l,ref:o,props:i,_owner:ap.current}}ul.Fragment=op;ul.jsx=tc;ul.jsxs=tc;qu.exports=ul;var s=qu.exports,fo={},nc={exports:{}},Ue={},rc={exports:{}},ic={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(C,z){var $=C.length;C.push(z);e:for(;0<$;){var O=$-1>>>1,R=C[O];if(0<i(R,z))C[O]=z,C[$]=R,$=O;else break e}}function n(C){return C.length===0?null:C[0]}function r(C){if(C.length===0)return null;var z=C[0],$=C.pop();if($!==z){C[0]=$;e:for(var O=0,R=C.length,ne=R>>>1;O<ne;){var K=2*(O+1)-1,le=C[K],ee=K+1,we=C[ee];if(0>i(le,$))ee<R&&0>i(we,le)?(C[O]=we,C[ee]=$,O=ee):(C[O]=le,C[K]=$,O=K);else if(ee<R&&0>i(we,$))C[O]=we,C[ee]=$,O=ee;else break e}}return z}function i(C,z){var $=C.sortIndex-z.sortIndex;return $!==0?$:C.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var o=Date,a=o.now();e.unstable_now=function(){return o.now()-a}}var u=[],f=[],h=1,v=null,m=3,y=!1,_=!1,x=!1,P=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function d(C){for(var z=n(f);z!==null;){if(z.callback===null)r(f);else if(z.startTime<=C)r(f),z.sortIndex=z.expirationTime,t(u,z);else break;z=n(f)}}function g(C){if(x=!1,d(C),!_)if(n(u)!==null)_=!0,ot(N);else{var z=n(f);z!==null&&de(g,z.startTime-C)}}function N(C,z){_=!1,x&&(x=!1,p(k),k=-1),y=!0;var $=m;try{for(d(z),v=n(u);v!==null&&(!(v.expirationTime>z)||C&&!G());){var O=v.callback;if(typeof O=="function"){v.callback=null,m=v.priorityLevel;var R=O(v.expirationTime<=z);z=e.unstable_now(),typeof R=="function"?v.callback=R:v===n(u)&&r(u),d(z)}else r(u);v=n(u)}if(v!==null)var ne=!0;else{var K=n(f);K!==null&&de(g,K.startTime-z),ne=!1}return ne}finally{v=null,m=$,y=!1}}var j=!1,w=null,k=-1,T=5,L=-1;function G(){return!(e.unstable_now()-L<T)}function ve(){if(w!==null){var C=e.unstable_now();L=C;var z=!0;try{z=w(!0,C)}finally{z?Ee():(j=!1,w=null)}}else j=!1}var Ee;if(typeof c=="function")Ee=function(){c(ve)};else if(typeof MessageChannel<"u"){var Me=new MessageChannel,lt=Me.port2;Me.port1.onmessage=ve,Ee=function(){lt.postMessage(null)}}else Ee=function(){P(ve,0)};function ot(C){w=C,j||(j=!0,Ee())}function de(C,z){k=P(function(){C(e.unstable_now())},z)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(C){C.callback=null},e.unstable_continueExecution=function(){_||y||(_=!0,ot(N))},e.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<C?Math.floor(1e3/C):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return n(u)},e.unstable_next=function(C){switch(m){case 1:case 2:case 3:var z=3;break;default:z=m}var $=m;m=z;try{return C()}finally{m=$}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(C,z){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var $=m;m=C;try{return z()}finally{m=$}},e.unstable_scheduleCallback=function(C,z,$){var O=e.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?O+$:O):$=O,C){case 1:var R=-1;break;case 2:R=250;break;case 5:R=1073741823;break;case 4:R=1e4;break;default:R=5e3}return R=$+R,C={id:h++,callback:z,priorityLevel:C,startTime:$,expirationTime:R,sortIndex:-1},$>O?(C.sortIndex=$,t(f,C),n(u)===null&&C===n(f)&&(x?(p(k),k=-1):x=!0,de(g,$-O))):(C.sortIndex=R,t(u,C),_||y||(_=!0,ot(N))),C},e.unstable_shouldYield=G,e.unstable_wrapCallback=function(C){var z=m;return function(){var $=m;m=z;try{return C.apply(this,arguments)}finally{m=$}}}})(ic);rc.exports=ic;var cp=rc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dp=M,He=cp;function S(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var lc=new Set,wr={};function fn(e,t){Mn(e,t),Mn(e+"Capture",t)}function Mn(e,t){for(wr[e]=t,e=0;e<t.length;e++)lc.add(t[e])}var yt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),po=Object.prototype.hasOwnProperty,fp=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ya={},xa={};function pp(e){return po.call(xa,e)?!0:po.call(ya,e)?!1:fp.test(e)?xa[e]=!0:(ya[e]=!0,!1)}function mp(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function hp(e,t,n,r){if(t===null||typeof t>"u"||mp(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ce(e,t,n,r,i,l,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=o}var he={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){he[e]=new Ce(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];he[t]=new Ce(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){he[e]=new Ce(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){he[e]=new Ce(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){he[e]=new Ce(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){he[e]=new Ce(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){he[e]=new Ce(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){he[e]=new Ce(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){he[e]=new Ce(e,5,!1,e.toLowerCase(),null,!1,!1)});var _s=/[\-:]([a-z])/g;function ys(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(_s,ys);he[t]=new Ce(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(_s,ys);he[t]=new Ce(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(_s,ys);he[t]=new Ce(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){he[e]=new Ce(e,1,!1,e.toLowerCase(),null,!1,!1)});he.xlinkHref=new Ce("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){he[e]=new Ce(e,1,!1,e.toLowerCase(),null,!0,!0)});function xs(e,t,n,r){var i=he.hasOwnProperty(t)?he[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(hp(t,n,i,r)&&(n=null),r||i===null?pp(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Nt=dp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Yr=Symbol.for("react.element"),vn=Symbol.for("react.portal"),gn=Symbol.for("react.fragment"),ws=Symbol.for("react.strict_mode"),mo=Symbol.for("react.profiler"),oc=Symbol.for("react.provider"),sc=Symbol.for("react.context"),ks=Symbol.for("react.forward_ref"),ho=Symbol.for("react.suspense"),vo=Symbol.for("react.suspense_list"),Ns=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),ac=Symbol.for("react.offscreen"),wa=Symbol.iterator;function Zn(e){return e===null||typeof e!="object"?null:(e=wa&&e[wa]||e["@@iterator"],typeof e=="function"?e:null)}var X=Object.assign,Ml;function lr(e){if(Ml===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ml=t&&t[1]||""}return`
`+Ml+e}var Dl=!1;function Ol(e,t){if(!e||Dl)return"";Dl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(f){var r=f}Reflect.construct(e,[],t)}else{try{t.call()}catch(f){r=f}e.call(t.prototype)}else{try{throw Error()}catch(f){r=f}e()}}catch(f){if(f&&r&&typeof f.stack=="string"){for(var i=f.stack.split(`
`),l=r.stack.split(`
`),o=i.length-1,a=l.length-1;1<=o&&0<=a&&i[o]!==l[a];)a--;for(;1<=o&&0<=a;o--,a--)if(i[o]!==l[a]){if(o!==1||a!==1)do if(o--,a--,0>a||i[o]!==l[a]){var u=`
`+i[o].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=o&&0<=a);break}}}finally{Dl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?lr(e):""}function vp(e){switch(e.tag){case 5:return lr(e.type);case 16:return lr("Lazy");case 13:return lr("Suspense");case 19:return lr("SuspenseList");case 0:case 2:case 15:return e=Ol(e.type,!1),e;case 11:return e=Ol(e.type.render,!1),e;case 1:return e=Ol(e.type,!0),e;default:return""}}function go(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case gn:return"Fragment";case vn:return"Portal";case mo:return"Profiler";case ws:return"StrictMode";case ho:return"Suspense";case vo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case sc:return(e.displayName||"Context")+".Consumer";case oc:return(e._context.displayName||"Context")+".Provider";case ks:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ns:return t=e.displayName||null,t!==null?t:go(e.type)||"Memo";case Et:t=e._payload,e=e._init;try{return go(e(t))}catch{}}return null}function gp(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return go(t);case 8:return t===ws?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Ut(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function uc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function _p(e){var t=uc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,l.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Zr(e){e._valueTracker||(e._valueTracker=_p(e))}function cc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=uc(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ri(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _o(e,t){var n=t.checked;return X({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ka(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Ut(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function dc(e,t){t=t.checked,t!=null&&xs(e,"checked",t,!1)}function yo(e,t){dc(e,t);var n=Ut(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?xo(e,t.type,n):t.hasOwnProperty("defaultValue")&&xo(e,t.type,Ut(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Na(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function xo(e,t,n){(t!=="number"||Ri(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var or=Array.isArray;function zn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Ut(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function wo(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(S(91));return X({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ja(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(S(92));if(or(n)){if(1<n.length)throw Error(S(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Ut(n)}}function fc(e,t){var n=Ut(t.value),r=Ut(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Sa(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function pc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ko(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?pc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Xr,mc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Xr=Xr||document.createElement("div"),Xr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Xr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function kr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var cr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},yp=["Webkit","ms","Moz","O"];Object.keys(cr).forEach(function(e){yp.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),cr[t]=cr[e]})});function hc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||cr.hasOwnProperty(e)&&cr[e]?(""+t).trim():t+"px"}function vc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=hc(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var xp=X({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function No(e,t){if(t){if(xp[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(S(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(S(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(S(61))}if(t.style!=null&&typeof t.style!="object")throw Error(S(62))}}function jo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var So=null;function js(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Co=null,Tn=null,Ln=null;function Ca(e){if(e=Wr(e)){if(typeof Co!="function")throw Error(S(280));var t=e.stateNode;t&&(t=ml(t),Co(e.stateNode,e.type,t))}}function gc(e){Tn?Ln?Ln.push(e):Ln=[e]:Tn=e}function _c(){if(Tn){var e=Tn,t=Ln;if(Ln=Tn=null,Ca(e),t)for(e=0;e<t.length;e++)Ca(t[e])}}function yc(e,t){return e(t)}function xc(){}var Fl=!1;function wc(e,t,n){if(Fl)return e(t,n);Fl=!0;try{return yc(e,t,n)}finally{Fl=!1,(Tn!==null||Ln!==null)&&(xc(),_c())}}function Nr(e,t){var n=e.stateNode;if(n===null)return null;var r=ml(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(S(231,t,typeof n));return n}var Eo=!1;if(yt)try{var Xn={};Object.defineProperty(Xn,"passive",{get:function(){Eo=!0}}),window.addEventListener("test",Xn,Xn),window.removeEventListener("test",Xn,Xn)}catch{Eo=!1}function wp(e,t,n,r,i,l,o,a,u){var f=Array.prototype.slice.call(arguments,3);try{t.apply(n,f)}catch(h){this.onError(h)}}var dr=!1,Mi=null,Di=!1,Po=null,kp={onError:function(e){dr=!0,Mi=e}};function Np(e,t,n,r,i,l,o,a,u){dr=!1,Mi=null,wp.apply(kp,arguments)}function jp(e,t,n,r,i,l,o,a,u){if(Np.apply(this,arguments),dr){if(dr){var f=Mi;dr=!1,Mi=null}else throw Error(S(198));Di||(Di=!0,Po=f)}}function pn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function kc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ea(e){if(pn(e)!==e)throw Error(S(188))}function Sp(e){var t=e.alternate;if(!t){if(t=pn(e),t===null)throw Error(S(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var l=i.alternate;if(l===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===n)return Ea(i),e;if(l===r)return Ea(i),t;l=l.sibling}throw Error(S(188))}if(n.return!==r.return)n=i,r=l;else{for(var o=!1,a=i.child;a;){if(a===n){o=!0,n=i,r=l;break}if(a===r){o=!0,r=i,n=l;break}a=a.sibling}if(!o){for(a=l.child;a;){if(a===n){o=!0,n=l,r=i;break}if(a===r){o=!0,r=l,n=i;break}a=a.sibling}if(!o)throw Error(S(189))}}if(n.alternate!==r)throw Error(S(190))}if(n.tag!==3)throw Error(S(188));return n.stateNode.current===n?e:t}function Nc(e){return e=Sp(e),e!==null?jc(e):null}function jc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=jc(e);if(t!==null)return t;e=e.sibling}return null}var Sc=He.unstable_scheduleCallback,Pa=He.unstable_cancelCallback,Cp=He.unstable_shouldYield,Ep=He.unstable_requestPaint,te=He.unstable_now,Pp=He.unstable_getCurrentPriorityLevel,Ss=He.unstable_ImmediatePriority,Cc=He.unstable_UserBlockingPriority,Oi=He.unstable_NormalPriority,zp=He.unstable_LowPriority,Ec=He.unstable_IdlePriority,cl=null,dt=null;function Tp(e){if(dt&&typeof dt.onCommitFiberRoot=="function")try{dt.onCommitFiberRoot(cl,e,void 0,(e.current.flags&128)===128)}catch{}}var tt=Math.clz32?Math.clz32:Ip,Lp=Math.log,$p=Math.LN2;function Ip(e){return e>>>=0,e===0?32:31-(Lp(e)/$p|0)|0}var Jr=64,ei=4194304;function sr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Fi(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,l=e.pingedLanes,o=n&268435455;if(o!==0){var a=o&~i;a!==0?r=sr(a):(l&=o,l!==0&&(r=sr(l)))}else o=n&~i,o!==0?r=sr(o):l!==0&&(r=sr(l));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,l=t&-t,i>=l||i===16&&(l&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-tt(t),i=1<<n,r|=e[n],t&=~i;return r}function Rp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Mp(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes;0<l;){var o=31-tt(l),a=1<<o,u=i[o];u===-1?(!(a&n)||a&r)&&(i[o]=Rp(a,t)):u<=t&&(e.expiredLanes|=a),l&=~a}}function zo(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Pc(){var e=Jr;return Jr<<=1,!(Jr&4194240)&&(Jr=64),e}function Al(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ur(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-tt(t),e[t]=n}function Dp(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-tt(n),l=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~l}}function Cs(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-tt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var H=0;function zc(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Tc,Es,Lc,$c,Ic,To=!1,ti=[],Rt=null,Mt=null,Dt=null,jr=new Map,Sr=new Map,zt=[],Op="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function za(e,t){switch(e){case"focusin":case"focusout":Rt=null;break;case"dragenter":case"dragleave":Mt=null;break;case"mouseover":case"mouseout":Dt=null;break;case"pointerover":case"pointerout":jr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sr.delete(t.pointerId)}}function Jn(e,t,n,r,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[i]},t!==null&&(t=Wr(t),t!==null&&Es(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Fp(e,t,n,r,i){switch(t){case"focusin":return Rt=Jn(Rt,e,t,n,r,i),!0;case"dragenter":return Mt=Jn(Mt,e,t,n,r,i),!0;case"mouseover":return Dt=Jn(Dt,e,t,n,r,i),!0;case"pointerover":var l=i.pointerId;return jr.set(l,Jn(jr.get(l)||null,e,t,n,r,i)),!0;case"gotpointercapture":return l=i.pointerId,Sr.set(l,Jn(Sr.get(l)||null,e,t,n,r,i)),!0}return!1}function Rc(e){var t=Zt(e.target);if(t!==null){var n=pn(t);if(n!==null){if(t=n.tag,t===13){if(t=kc(n),t!==null){e.blockedOn=t,Ic(e.priority,function(){Lc(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function _i(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Lo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);So=r,n.target.dispatchEvent(r),So=null}else return t=Wr(n),t!==null&&Es(t),e.blockedOn=n,!1;t.shift()}return!0}function Ta(e,t,n){_i(e)&&n.delete(t)}function Ap(){To=!1,Rt!==null&&_i(Rt)&&(Rt=null),Mt!==null&&_i(Mt)&&(Mt=null),Dt!==null&&_i(Dt)&&(Dt=null),jr.forEach(Ta),Sr.forEach(Ta)}function er(e,t){e.blockedOn===t&&(e.blockedOn=null,To||(To=!0,He.unstable_scheduleCallback(He.unstable_NormalPriority,Ap)))}function Cr(e){function t(i){return er(i,e)}if(0<ti.length){er(ti[0],e);for(var n=1;n<ti.length;n++){var r=ti[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Rt!==null&&er(Rt,e),Mt!==null&&er(Mt,e),Dt!==null&&er(Dt,e),jr.forEach(t),Sr.forEach(t),n=0;n<zt.length;n++)r=zt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<zt.length&&(n=zt[0],n.blockedOn===null);)Rc(n),n.blockedOn===null&&zt.shift()}var $n=Nt.ReactCurrentBatchConfig,Ai=!0;function Bp(e,t,n,r){var i=H,l=$n.transition;$n.transition=null;try{H=1,Ps(e,t,n,r)}finally{H=i,$n.transition=l}}function Hp(e,t,n,r){var i=H,l=$n.transition;$n.transition=null;try{H=4,Ps(e,t,n,r)}finally{H=i,$n.transition=l}}function Ps(e,t,n,r){if(Ai){var i=Lo(e,t,n,r);if(i===null)Kl(e,t,r,Bi,n),za(e,r);else if(Fp(i,e,t,n,r))r.stopPropagation();else if(za(e,r),t&4&&-1<Op.indexOf(e)){for(;i!==null;){var l=Wr(i);if(l!==null&&Tc(l),l=Lo(e,t,n,r),l===null&&Kl(e,t,r,Bi,n),l===i)break;i=l}i!==null&&r.stopPropagation()}else Kl(e,t,r,null,n)}}var Bi=null;function Lo(e,t,n,r){if(Bi=null,e=js(r),e=Zt(e),e!==null)if(t=pn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=kc(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Bi=e,null}function Mc(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Pp()){case Ss:return 1;case Cc:return 4;case Oi:case zp:return 16;case Ec:return 536870912;default:return 16}default:return 16}}var Lt=null,zs=null,yi=null;function Dc(){if(yi)return yi;var e,t=zs,n=t.length,r,i="value"in Lt?Lt.value:Lt.textContent,l=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[l-r];r++);return yi=i.slice(e,1<r?1-r:void 0)}function xi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ni(){return!0}function La(){return!1}function Ve(e){function t(n,r,i,l,o){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=l,this.target=o,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(l):l[a]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?ni:La,this.isPropagationStopped=La,this}return X(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ni)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ni)},persist:function(){},isPersistent:ni}),t}var Gn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ts=Ve(Gn),Vr=X({},Gn,{view:0,detail:0}),Up=Ve(Vr),Bl,Hl,tr,dl=X({},Vr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ls,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==tr&&(tr&&e.type==="mousemove"?(Bl=e.screenX-tr.screenX,Hl=e.screenY-tr.screenY):Hl=Bl=0,tr=e),Bl)},movementY:function(e){return"movementY"in e?e.movementY:Hl}}),$a=Ve(dl),Vp=X({},dl,{dataTransfer:0}),Wp=Ve(Vp),qp=X({},Vr,{relatedTarget:0}),Ul=Ve(qp),bp=X({},Gn,{animationName:0,elapsedTime:0,pseudoElement:0}),Qp=Ve(bp),Gp=X({},Gn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Kp=Ve(Gp),Yp=X({},Gn,{data:0}),Ia=Ve(Yp),Zp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Xp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function em(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Jp[e])?!!t[e]:!1}function Ls(){return em}var tm=X({},Vr,{key:function(e){if(e.key){var t=Zp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=xi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Xp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ls,charCode:function(e){return e.type==="keypress"?xi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?xi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),nm=Ve(tm),rm=X({},dl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ra=Ve(rm),im=X({},Vr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ls}),lm=Ve(im),om=X({},Gn,{propertyName:0,elapsedTime:0,pseudoElement:0}),sm=Ve(om),am=X({},dl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),um=Ve(am),cm=[9,13,27,32],$s=yt&&"CompositionEvent"in window,fr=null;yt&&"documentMode"in document&&(fr=document.documentMode);var dm=yt&&"TextEvent"in window&&!fr,Oc=yt&&(!$s||fr&&8<fr&&11>=fr),Ma=" ",Da=!1;function Fc(e,t){switch(e){case"keyup":return cm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ac(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var _n=!1;function fm(e,t){switch(e){case"compositionend":return Ac(t);case"keypress":return t.which!==32?null:(Da=!0,Ma);case"textInput":return e=t.data,e===Ma&&Da?null:e;default:return null}}function pm(e,t){if(_n)return e==="compositionend"||!$s&&Fc(e,t)?(e=Dc(),yi=zs=Lt=null,_n=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Oc&&t.locale!=="ko"?null:t.data;default:return null}}var mm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Oa(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!mm[e.type]:t==="textarea"}function Bc(e,t,n,r){gc(r),t=Hi(t,"onChange"),0<t.length&&(n=new Ts("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var pr=null,Er=null;function hm(e){Zc(e,0)}function fl(e){var t=wn(e);if(cc(t))return e}function vm(e,t){if(e==="change")return t}var Hc=!1;if(yt){var Vl;if(yt){var Wl="oninput"in document;if(!Wl){var Fa=document.createElement("div");Fa.setAttribute("oninput","return;"),Wl=typeof Fa.oninput=="function"}Vl=Wl}else Vl=!1;Hc=Vl&&(!document.documentMode||9<document.documentMode)}function Aa(){pr&&(pr.detachEvent("onpropertychange",Uc),Er=pr=null)}function Uc(e){if(e.propertyName==="value"&&fl(Er)){var t=[];Bc(t,Er,e,js(e)),wc(hm,t)}}function gm(e,t,n){e==="focusin"?(Aa(),pr=t,Er=n,pr.attachEvent("onpropertychange",Uc)):e==="focusout"&&Aa()}function _m(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return fl(Er)}function ym(e,t){if(e==="click")return fl(t)}function xm(e,t){if(e==="input"||e==="change")return fl(t)}function wm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var it=typeof Object.is=="function"?Object.is:wm;function Pr(e,t){if(it(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!po.call(t,i)||!it(e[i],t[i]))return!1}return!0}function Ba(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ha(e,t){var n=Ba(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ba(n)}}function Vc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Wc(){for(var e=window,t=Ri();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ri(e.document)}return t}function Is(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function km(e){var t=Wc(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Vc(n.ownerDocument.documentElement,n)){if(r!==null&&Is(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,l=Math.min(r.start,i);r=r.end===void 0?l:Math.min(r.end,i),!e.extend&&l>r&&(i=r,r=l,l=i),i=Ha(n,l);var o=Ha(n,r);i&&o&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Nm=yt&&"documentMode"in document&&11>=document.documentMode,yn=null,$o=null,mr=null,Io=!1;function Ua(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Io||yn==null||yn!==Ri(r)||(r=yn,"selectionStart"in r&&Is(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),mr&&Pr(mr,r)||(mr=r,r=Hi($o,"onSelect"),0<r.length&&(t=new Ts("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=yn)))}function ri(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var xn={animationend:ri("Animation","AnimationEnd"),animationiteration:ri("Animation","AnimationIteration"),animationstart:ri("Animation","AnimationStart"),transitionend:ri("Transition","TransitionEnd")},ql={},qc={};yt&&(qc=document.createElement("div").style,"AnimationEvent"in window||(delete xn.animationend.animation,delete xn.animationiteration.animation,delete xn.animationstart.animation),"TransitionEvent"in window||delete xn.transitionend.transition);function pl(e){if(ql[e])return ql[e];if(!xn[e])return e;var t=xn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in qc)return ql[e]=t[n];return e}var bc=pl("animationend"),Qc=pl("animationiteration"),Gc=pl("animationstart"),Kc=pl("transitionend"),Yc=new Map,Va="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Wt(e,t){Yc.set(e,t),fn(t,[e])}for(var bl=0;bl<Va.length;bl++){var Ql=Va[bl],jm=Ql.toLowerCase(),Sm=Ql[0].toUpperCase()+Ql.slice(1);Wt(jm,"on"+Sm)}Wt(bc,"onAnimationEnd");Wt(Qc,"onAnimationIteration");Wt(Gc,"onAnimationStart");Wt("dblclick","onDoubleClick");Wt("focusin","onFocus");Wt("focusout","onBlur");Wt(Kc,"onTransitionEnd");Mn("onMouseEnter",["mouseout","mouseover"]);Mn("onMouseLeave",["mouseout","mouseover"]);Mn("onPointerEnter",["pointerout","pointerover"]);Mn("onPointerLeave",["pointerout","pointerover"]);fn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fn("onBeforeInput",["compositionend","keypress","textInput","paste"]);fn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));fn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ar="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Cm=new Set("cancel close invalid load scroll toggle".split(" ").concat(ar));function Wa(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,jp(r,t,void 0,e),e.currentTarget=null}function Zc(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var o=r.length-1;0<=o;o--){var a=r[o],u=a.instance,f=a.currentTarget;if(a=a.listener,u!==l&&i.isPropagationStopped())break e;Wa(i,a,f),l=u}else for(o=0;o<r.length;o++){if(a=r[o],u=a.instance,f=a.currentTarget,a=a.listener,u!==l&&i.isPropagationStopped())break e;Wa(i,a,f),l=u}}}if(Di)throw e=Po,Di=!1,Po=null,e}function W(e,t){var n=t[Fo];n===void 0&&(n=t[Fo]=new Set);var r=e+"__bubble";n.has(r)||(Xc(t,e,2,!1),n.add(r))}function Gl(e,t,n){var r=0;t&&(r|=4),Xc(n,e,r,t)}var ii="_reactListening"+Math.random().toString(36).slice(2);function zr(e){if(!e[ii]){e[ii]=!0,lc.forEach(function(n){n!=="selectionchange"&&(Cm.has(n)||Gl(n,!1,e),Gl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ii]||(t[ii]=!0,Gl("selectionchange",!1,t))}}function Xc(e,t,n,r){switch(Mc(t)){case 1:var i=Bp;break;case 4:i=Hp;break;default:i=Ps}n=i.bind(null,t,n,e),i=void 0,!Eo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Kl(e,t,n,r,i){var l=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===i||a.nodeType===8&&a.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;o=o.return}for(;a!==null;){if(o=Zt(a),o===null)return;if(u=o.tag,u===5||u===6){r=l=o;continue e}a=a.parentNode}}r=r.return}wc(function(){var f=l,h=js(n),v=[];e:{var m=Yc.get(e);if(m!==void 0){var y=Ts,_=e;switch(e){case"keypress":if(xi(n)===0)break e;case"keydown":case"keyup":y=nm;break;case"focusin":_="focus",y=Ul;break;case"focusout":_="blur",y=Ul;break;case"beforeblur":case"afterblur":y=Ul;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=$a;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Wp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=lm;break;case bc:case Qc:case Gc:y=Qp;break;case Kc:y=sm;break;case"scroll":y=Up;break;case"wheel":y=um;break;case"copy":case"cut":case"paste":y=Kp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Ra}var x=(t&4)!==0,P=!x&&e==="scroll",p=x?m!==null?m+"Capture":null:m;x=[];for(var c=f,d;c!==null;){d=c;var g=d.stateNode;if(d.tag===5&&g!==null&&(d=g,p!==null&&(g=Nr(c,p),g!=null&&x.push(Tr(c,g,d)))),P)break;c=c.return}0<x.length&&(m=new y(m,_,null,n,h),v.push({event:m,listeners:x}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",m&&n!==So&&(_=n.relatedTarget||n.fromElement)&&(Zt(_)||_[xt]))break e;if((y||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,y?(_=n.relatedTarget||n.toElement,y=f,_=_?Zt(_):null,_!==null&&(P=pn(_),_!==P||_.tag!==5&&_.tag!==6)&&(_=null)):(y=null,_=f),y!==_)){if(x=$a,g="onMouseLeave",p="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(x=Ra,g="onPointerLeave",p="onPointerEnter",c="pointer"),P=y==null?m:wn(y),d=_==null?m:wn(_),m=new x(g,c+"leave",y,n,h),m.target=P,m.relatedTarget=d,g=null,Zt(h)===f&&(x=new x(p,c+"enter",_,n,h),x.target=d,x.relatedTarget=P,g=x),P=g,y&&_)t:{for(x=y,p=_,c=0,d=x;d;d=mn(d))c++;for(d=0,g=p;g;g=mn(g))d++;for(;0<c-d;)x=mn(x),c--;for(;0<d-c;)p=mn(p),d--;for(;c--;){if(x===p||p!==null&&x===p.alternate)break t;x=mn(x),p=mn(p)}x=null}else x=null;y!==null&&qa(v,m,y,x,!1),_!==null&&P!==null&&qa(v,P,_,x,!0)}}e:{if(m=f?wn(f):window,y=m.nodeName&&m.nodeName.toLowerCase(),y==="select"||y==="input"&&m.type==="file")var N=vm;else if(Oa(m))if(Hc)N=xm;else{N=_m;var j=gm}else(y=m.nodeName)&&y.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(N=ym);if(N&&(N=N(e,f))){Bc(v,N,n,h);break e}j&&j(e,m,f),e==="focusout"&&(j=m._wrapperState)&&j.controlled&&m.type==="number"&&xo(m,"number",m.value)}switch(j=f?wn(f):window,e){case"focusin":(Oa(j)||j.contentEditable==="true")&&(yn=j,$o=f,mr=null);break;case"focusout":mr=$o=yn=null;break;case"mousedown":Io=!0;break;case"contextmenu":case"mouseup":case"dragend":Io=!1,Ua(v,n,h);break;case"selectionchange":if(Nm)break;case"keydown":case"keyup":Ua(v,n,h)}var w;if($s)e:{switch(e){case"compositionstart":var k="onCompositionStart";break e;case"compositionend":k="onCompositionEnd";break e;case"compositionupdate":k="onCompositionUpdate";break e}k=void 0}else _n?Fc(e,n)&&(k="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(k="onCompositionStart");k&&(Oc&&n.locale!=="ko"&&(_n||k!=="onCompositionStart"?k==="onCompositionEnd"&&_n&&(w=Dc()):(Lt=h,zs="value"in Lt?Lt.value:Lt.textContent,_n=!0)),j=Hi(f,k),0<j.length&&(k=new Ia(k,e,null,n,h),v.push({event:k,listeners:j}),w?k.data=w:(w=Ac(n),w!==null&&(k.data=w)))),(w=dm?fm(e,n):pm(e,n))&&(f=Hi(f,"onBeforeInput"),0<f.length&&(h=new Ia("onBeforeInput","beforeinput",null,n,h),v.push({event:h,listeners:f}),h.data=w))}Zc(v,t)})}function Tr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Hi(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,l=i.stateNode;i.tag===5&&l!==null&&(i=l,l=Nr(e,n),l!=null&&r.unshift(Tr(e,l,i)),l=Nr(e,t),l!=null&&r.push(Tr(e,l,i))),e=e.return}return r}function mn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function qa(e,t,n,r,i){for(var l=t._reactName,o=[];n!==null&&n!==r;){var a=n,u=a.alternate,f=a.stateNode;if(u!==null&&u===r)break;a.tag===5&&f!==null&&(a=f,i?(u=Nr(n,l),u!=null&&o.unshift(Tr(n,u,a))):i||(u=Nr(n,l),u!=null&&o.push(Tr(n,u,a)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Em=/\r\n?/g,Pm=/\u0000|\uFFFD/g;function ba(e){return(typeof e=="string"?e:""+e).replace(Em,`
`).replace(Pm,"")}function li(e,t,n){if(t=ba(t),ba(e)!==t&&n)throw Error(S(425))}function Ui(){}var Ro=null,Mo=null;function Do(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Oo=typeof setTimeout=="function"?setTimeout:void 0,zm=typeof clearTimeout=="function"?clearTimeout:void 0,Qa=typeof Promise=="function"?Promise:void 0,Tm=typeof queueMicrotask=="function"?queueMicrotask:typeof Qa<"u"?function(e){return Qa.resolve(null).then(e).catch(Lm)}:Oo;function Lm(e){setTimeout(function(){throw e})}function Yl(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),Cr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);Cr(t)}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ga(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Kn=Math.random().toString(36).slice(2),ct="__reactFiber$"+Kn,Lr="__reactProps$"+Kn,xt="__reactContainer$"+Kn,Fo="__reactEvents$"+Kn,$m="__reactListeners$"+Kn,Im="__reactHandles$"+Kn;function Zt(e){var t=e[ct];if(t)return t;for(var n=e.parentNode;n;){if(t=n[xt]||n[ct]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ga(e);e!==null;){if(n=e[ct])return n;e=Ga(e)}return t}e=n,n=e.parentNode}return null}function Wr(e){return e=e[ct]||e[xt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function wn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(S(33))}function ml(e){return e[Lr]||null}var Ao=[],kn=-1;function qt(e){return{current:e}}function b(e){0>kn||(e.current=Ao[kn],Ao[kn]=null,kn--)}function V(e,t){kn++,Ao[kn]=e.current,e.current=t}var Vt={},xe=qt(Vt),Le=qt(!1),sn=Vt;function Dn(e,t){var n=e.type.contextTypes;if(!n)return Vt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},l;for(l in n)i[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function $e(e){return e=e.childContextTypes,e!=null}function Vi(){b(Le),b(xe)}function Ka(e,t,n){if(xe.current!==Vt)throw Error(S(168));V(xe,t),V(Le,n)}function Jc(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(S(108,gp(e)||"Unknown",i));return X({},n,r)}function Wi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Vt,sn=xe.current,V(xe,e),V(Le,Le.current),!0}function Ya(e,t,n){var r=e.stateNode;if(!r)throw Error(S(169));n?(e=Jc(e,t,sn),r.__reactInternalMemoizedMergedChildContext=e,b(Le),b(xe),V(xe,e)):b(Le),V(Le,n)}var ht=null,hl=!1,Zl=!1;function ed(e){ht===null?ht=[e]:ht.push(e)}function Rm(e){hl=!0,ed(e)}function bt(){if(!Zl&&ht!==null){Zl=!0;var e=0,t=H;try{var n=ht;for(H=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}ht=null,hl=!1}catch(i){throw ht!==null&&(ht=ht.slice(e+1)),Sc(Ss,bt),i}finally{H=t,Zl=!1}}return null}var Nn=[],jn=0,qi=null,bi=0,We=[],qe=0,an=null,vt=1,gt="";function Kt(e,t){Nn[jn++]=bi,Nn[jn++]=qi,qi=e,bi=t}function td(e,t,n){We[qe++]=vt,We[qe++]=gt,We[qe++]=an,an=e;var r=vt;e=gt;var i=32-tt(r)-1;r&=~(1<<i),n+=1;var l=32-tt(t)+i;if(30<l){var o=i-i%5;l=(r&(1<<o)-1).toString(32),r>>=o,i-=o,vt=1<<32-tt(t)+i|n<<i|r,gt=l+e}else vt=1<<l|n<<i|r,gt=e}function Rs(e){e.return!==null&&(Kt(e,1),td(e,1,0))}function Ms(e){for(;e===qi;)qi=Nn[--jn],Nn[jn]=null,bi=Nn[--jn],Nn[jn]=null;for(;e===an;)an=We[--qe],We[qe]=null,gt=We[--qe],We[qe]=null,vt=We[--qe],We[qe]=null}var Be=null,Fe=null,Q=!1,et=null;function nd(e,t){var n=be(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Za(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Be=e,Fe=Ot(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Be=e,Fe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=an!==null?{id:vt,overflow:gt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=be(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Be=e,Fe=null,!0):!1;default:return!1}}function Bo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ho(e){if(Q){var t=Fe;if(t){var n=t;if(!Za(e,t)){if(Bo(e))throw Error(S(418));t=Ot(n.nextSibling);var r=Be;t&&Za(e,t)?nd(r,n):(e.flags=e.flags&-4097|2,Q=!1,Be=e)}}else{if(Bo(e))throw Error(S(418));e.flags=e.flags&-4097|2,Q=!1,Be=e}}}function Xa(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Be=e}function oi(e){if(e!==Be)return!1;if(!Q)return Xa(e),Q=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Do(e.type,e.memoizedProps)),t&&(t=Fe)){if(Bo(e))throw rd(),Error(S(418));for(;t;)nd(e,t),t=Ot(t.nextSibling)}if(Xa(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Fe=Ot(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Fe=null}}else Fe=Be?Ot(e.stateNode.nextSibling):null;return!0}function rd(){for(var e=Fe;e;)e=Ot(e.nextSibling)}function On(){Fe=Be=null,Q=!1}function Ds(e){et===null?et=[e]:et.push(e)}var Mm=Nt.ReactCurrentBatchConfig;function nr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(S(309));var r=n.stateNode}if(!r)throw Error(S(147,e));var i=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(o){var a=i.refs;o===null?delete a[l]:a[l]=o},t._stringRef=l,t)}if(typeof e!="string")throw Error(S(284));if(!n._owner)throw Error(S(290,e))}return e}function si(e,t){throw e=Object.prototype.toString.call(t),Error(S(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ja(e){var t=e._init;return t(e._payload)}function id(e){function t(p,c){if(e){var d=p.deletions;d===null?(p.deletions=[c],p.flags|=16):d.push(c)}}function n(p,c){if(!e)return null;for(;c!==null;)t(p,c),c=c.sibling;return null}function r(p,c){for(p=new Map;c!==null;)c.key!==null?p.set(c.key,c):p.set(c.index,c),c=c.sibling;return p}function i(p,c){return p=Ht(p,c),p.index=0,p.sibling=null,p}function l(p,c,d){return p.index=d,e?(d=p.alternate,d!==null?(d=d.index,d<c?(p.flags|=2,c):d):(p.flags|=2,c)):(p.flags|=1048576,c)}function o(p){return e&&p.alternate===null&&(p.flags|=2),p}function a(p,c,d,g){return c===null||c.tag!==6?(c=io(d,p.mode,g),c.return=p,c):(c=i(c,d),c.return=p,c)}function u(p,c,d,g){var N=d.type;return N===gn?h(p,c,d.props.children,g,d.key):c!==null&&(c.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Et&&Ja(N)===c.type)?(g=i(c,d.props),g.ref=nr(p,c,d),g.return=p,g):(g=Ei(d.type,d.key,d.props,null,p.mode,g),g.ref=nr(p,c,d),g.return=p,g)}function f(p,c,d,g){return c===null||c.tag!==4||c.stateNode.containerInfo!==d.containerInfo||c.stateNode.implementation!==d.implementation?(c=lo(d,p.mode,g),c.return=p,c):(c=i(c,d.children||[]),c.return=p,c)}function h(p,c,d,g,N){return c===null||c.tag!==7?(c=nn(d,p.mode,g,N),c.return=p,c):(c=i(c,d),c.return=p,c)}function v(p,c,d){if(typeof c=="string"&&c!==""||typeof c=="number")return c=io(""+c,p.mode,d),c.return=p,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Yr:return d=Ei(c.type,c.key,c.props,null,p.mode,d),d.ref=nr(p,null,c),d.return=p,d;case vn:return c=lo(c,p.mode,d),c.return=p,c;case Et:var g=c._init;return v(p,g(c._payload),d)}if(or(c)||Zn(c))return c=nn(c,p.mode,d,null),c.return=p,c;si(p,c)}return null}function m(p,c,d,g){var N=c!==null?c.key:null;if(typeof d=="string"&&d!==""||typeof d=="number")return N!==null?null:a(p,c,""+d,g);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Yr:return d.key===N?u(p,c,d,g):null;case vn:return d.key===N?f(p,c,d,g):null;case Et:return N=d._init,m(p,c,N(d._payload),g)}if(or(d)||Zn(d))return N!==null?null:h(p,c,d,g,null);si(p,d)}return null}function y(p,c,d,g,N){if(typeof g=="string"&&g!==""||typeof g=="number")return p=p.get(d)||null,a(c,p,""+g,N);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Yr:return p=p.get(g.key===null?d:g.key)||null,u(c,p,g,N);case vn:return p=p.get(g.key===null?d:g.key)||null,f(c,p,g,N);case Et:var j=g._init;return y(p,c,d,j(g._payload),N)}if(or(g)||Zn(g))return p=p.get(d)||null,h(c,p,g,N,null);si(c,g)}return null}function _(p,c,d,g){for(var N=null,j=null,w=c,k=c=0,T=null;w!==null&&k<d.length;k++){w.index>k?(T=w,w=null):T=w.sibling;var L=m(p,w,d[k],g);if(L===null){w===null&&(w=T);break}e&&w&&L.alternate===null&&t(p,w),c=l(L,c,k),j===null?N=L:j.sibling=L,j=L,w=T}if(k===d.length)return n(p,w),Q&&Kt(p,k),N;if(w===null){for(;k<d.length;k++)w=v(p,d[k],g),w!==null&&(c=l(w,c,k),j===null?N=w:j.sibling=w,j=w);return Q&&Kt(p,k),N}for(w=r(p,w);k<d.length;k++)T=y(w,p,k,d[k],g),T!==null&&(e&&T.alternate!==null&&w.delete(T.key===null?k:T.key),c=l(T,c,k),j===null?N=T:j.sibling=T,j=T);return e&&w.forEach(function(G){return t(p,G)}),Q&&Kt(p,k),N}function x(p,c,d,g){var N=Zn(d);if(typeof N!="function")throw Error(S(150));if(d=N.call(d),d==null)throw Error(S(151));for(var j=N=null,w=c,k=c=0,T=null,L=d.next();w!==null&&!L.done;k++,L=d.next()){w.index>k?(T=w,w=null):T=w.sibling;var G=m(p,w,L.value,g);if(G===null){w===null&&(w=T);break}e&&w&&G.alternate===null&&t(p,w),c=l(G,c,k),j===null?N=G:j.sibling=G,j=G,w=T}if(L.done)return n(p,w),Q&&Kt(p,k),N;if(w===null){for(;!L.done;k++,L=d.next())L=v(p,L.value,g),L!==null&&(c=l(L,c,k),j===null?N=L:j.sibling=L,j=L);return Q&&Kt(p,k),N}for(w=r(p,w);!L.done;k++,L=d.next())L=y(w,p,k,L.value,g),L!==null&&(e&&L.alternate!==null&&w.delete(L.key===null?k:L.key),c=l(L,c,k),j===null?N=L:j.sibling=L,j=L);return e&&w.forEach(function(ve){return t(p,ve)}),Q&&Kt(p,k),N}function P(p,c,d,g){if(typeof d=="object"&&d!==null&&d.type===gn&&d.key===null&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case Yr:e:{for(var N=d.key,j=c;j!==null;){if(j.key===N){if(N=d.type,N===gn){if(j.tag===7){n(p,j.sibling),c=i(j,d.props.children),c.return=p,p=c;break e}}else if(j.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Et&&Ja(N)===j.type){n(p,j.sibling),c=i(j,d.props),c.ref=nr(p,j,d),c.return=p,p=c;break e}n(p,j);break}else t(p,j);j=j.sibling}d.type===gn?(c=nn(d.props.children,p.mode,g,d.key),c.return=p,p=c):(g=Ei(d.type,d.key,d.props,null,p.mode,g),g.ref=nr(p,c,d),g.return=p,p=g)}return o(p);case vn:e:{for(j=d.key;c!==null;){if(c.key===j)if(c.tag===4&&c.stateNode.containerInfo===d.containerInfo&&c.stateNode.implementation===d.implementation){n(p,c.sibling),c=i(c,d.children||[]),c.return=p,p=c;break e}else{n(p,c);break}else t(p,c);c=c.sibling}c=lo(d,p.mode,g),c.return=p,p=c}return o(p);case Et:return j=d._init,P(p,c,j(d._payload),g)}if(or(d))return _(p,c,d,g);if(Zn(d))return x(p,c,d,g);si(p,d)}return typeof d=="string"&&d!==""||typeof d=="number"?(d=""+d,c!==null&&c.tag===6?(n(p,c.sibling),c=i(c,d),c.return=p,p=c):(n(p,c),c=io(d,p.mode,g),c.return=p,p=c),o(p)):n(p,c)}return P}var Fn=id(!0),ld=id(!1),Qi=qt(null),Gi=null,Sn=null,Os=null;function Fs(){Os=Sn=Gi=null}function As(e){var t=Qi.current;b(Qi),e._currentValue=t}function Uo(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function In(e,t){Gi=e,Os=Sn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ze=!0),e.firstContext=null)}function Ge(e){var t=e._currentValue;if(Os!==e)if(e={context:e,memoizedValue:t,next:null},Sn===null){if(Gi===null)throw Error(S(308));Sn=e,Gi.dependencies={lanes:0,firstContext:e}}else Sn=Sn.next=e;return t}var Xt=null;function Bs(e){Xt===null?Xt=[e]:Xt.push(e)}function od(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,Bs(t)):(n.next=i.next,i.next=n),t.interleaved=n,wt(e,r)}function wt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Pt=!1;function Hs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function sd(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function _t(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Ft(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,A&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,wt(e,n)}return i=r.interleaved,i===null?(t.next=t,Bs(r)):(t.next=i.next,i.next=t),r.interleaved=t,wt(e,n)}function wi(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Cs(e,n)}}function eu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?i=l=o:l=l.next=o,n=n.next}while(n!==null);l===null?i=l=t:l=l.next=t}else i=l=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ki(e,t,n,r){var i=e.updateQueue;Pt=!1;var l=i.firstBaseUpdate,o=i.lastBaseUpdate,a=i.shared.pending;if(a!==null){i.shared.pending=null;var u=a,f=u.next;u.next=null,o===null?l=f:o.next=f,o=u;var h=e.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=f:a.next=f,h.lastBaseUpdate=u))}if(l!==null){var v=i.baseState;o=0,h=f=u=null,a=l;do{var m=a.lane,y=a.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:y,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=e,x=a;switch(m=t,y=n,x.tag){case 1:if(_=x.payload,typeof _=="function"){v=_.call(y,v,m);break e}v=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=x.payload,m=typeof _=="function"?_.call(y,v,m):_,m==null)break e;v=X({},v,m);break e;case 2:Pt=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,m=i.effects,m===null?i.effects=[a]:m.push(a))}else y={eventTime:y,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(f=h=y,u=v):h=h.next=y,o|=m;if(a=a.next,a===null){if(a=i.shared.pending,a===null)break;m=a,a=m.next,m.next=null,i.lastBaseUpdate=m,i.shared.pending=null}}while(!0);if(h===null&&(u=v),i.baseState=u,i.firstBaseUpdate=f,i.lastBaseUpdate=h,t=i.shared.interleaved,t!==null){i=t;do o|=i.lane,i=i.next;while(i!==t)}else l===null&&(i.shared.lanes=0);cn|=o,e.lanes=o,e.memoizedState=v}}function tu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(S(191,i));i.call(r)}}}var qr={},ft=qt(qr),$r=qt(qr),Ir=qt(qr);function Jt(e){if(e===qr)throw Error(S(174));return e}function Us(e,t){switch(V(Ir,t),V($r,e),V(ft,qr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ko(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ko(t,e)}b(ft),V(ft,t)}function An(){b(ft),b($r),b(Ir)}function ad(e){Jt(Ir.current);var t=Jt(ft.current),n=ko(t,e.type);t!==n&&(V($r,e),V(ft,n))}function Vs(e){$r.current===e&&(b(ft),b($r))}var Y=qt(0);function Yi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Xl=[];function Ws(){for(var e=0;e<Xl.length;e++)Xl[e]._workInProgressVersionPrimary=null;Xl.length=0}var ki=Nt.ReactCurrentDispatcher,Jl=Nt.ReactCurrentBatchConfig,un=0,Z=null,oe=null,ae=null,Zi=!1,hr=!1,Rr=0,Dm=0;function ge(){throw Error(S(321))}function qs(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!it(e[n],t[n]))return!1;return!0}function bs(e,t,n,r,i,l){if(un=l,Z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ki.current=e===null||e.memoizedState===null?Bm:Hm,e=n(r,i),hr){l=0;do{if(hr=!1,Rr=0,25<=l)throw Error(S(301));l+=1,ae=oe=null,t.updateQueue=null,ki.current=Um,e=n(r,i)}while(hr)}if(ki.current=Xi,t=oe!==null&&oe.next!==null,un=0,ae=oe=Z=null,Zi=!1,t)throw Error(S(300));return e}function Qs(){var e=Rr!==0;return Rr=0,e}function at(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ae===null?Z.memoizedState=ae=e:ae=ae.next=e,ae}function Ke(){if(oe===null){var e=Z.alternate;e=e!==null?e.memoizedState:null}else e=oe.next;var t=ae===null?Z.memoizedState:ae.next;if(t!==null)ae=t,oe=e;else{if(e===null)throw Error(S(310));oe=e,e={memoizedState:oe.memoizedState,baseState:oe.baseState,baseQueue:oe.baseQueue,queue:oe.queue,next:null},ae===null?Z.memoizedState=ae=e:ae=ae.next=e}return ae}function Mr(e,t){return typeof t=="function"?t(e):t}function eo(e){var t=Ke(),n=t.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=e;var r=oe,i=r.baseQueue,l=n.pending;if(l!==null){if(i!==null){var o=i.next;i.next=l.next,l.next=o}r.baseQueue=i=l,n.pending=null}if(i!==null){l=i.next,r=r.baseState;var a=o=null,u=null,f=l;do{var h=f.lane;if((un&h)===h)u!==null&&(u=u.next={lane:0,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),r=f.hasEagerState?f.eagerState:e(r,f.action);else{var v={lane:h,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null};u===null?(a=u=v,o=r):u=u.next=v,Z.lanes|=h,cn|=h}f=f.next}while(f!==null&&f!==l);u===null?o=r:u.next=a,it(r,t.memoizedState)||(ze=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=u,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do l=i.lane,Z.lanes|=l,cn|=l,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function to(e){var t=Ke(),n=t.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,l=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do l=e(l,o.action),o=o.next;while(o!==i);it(l,t.memoizedState)||(ze=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function ud(){}function cd(e,t){var n=Z,r=Ke(),i=t(),l=!it(r.memoizedState,i);if(l&&(r.memoizedState=i,ze=!0),r=r.queue,Gs(pd.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||ae!==null&&ae.memoizedState.tag&1){if(n.flags|=2048,Dr(9,fd.bind(null,n,r,i,t),void 0,null),ce===null)throw Error(S(349));un&30||dd(n,t,i)}return i}function dd(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Z.updateQueue,t===null?(t={lastEffect:null,stores:null},Z.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function fd(e,t,n,r){t.value=n,t.getSnapshot=r,md(t)&&hd(e)}function pd(e,t,n){return n(function(){md(t)&&hd(e)})}function md(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!it(e,n)}catch{return!0}}function hd(e){var t=wt(e,1);t!==null&&nt(t,e,1,-1)}function nu(e){var t=at();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Mr,lastRenderedState:e},t.queue=e,e=e.dispatch=Am.bind(null,Z,e),[t.memoizedState,e]}function Dr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Z.updateQueue,t===null?(t={lastEffect:null,stores:null},Z.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function vd(){return Ke().memoizedState}function Ni(e,t,n,r){var i=at();Z.flags|=e,i.memoizedState=Dr(1|t,n,void 0,r===void 0?null:r)}function vl(e,t,n,r){var i=Ke();r=r===void 0?null:r;var l=void 0;if(oe!==null){var o=oe.memoizedState;if(l=o.destroy,r!==null&&qs(r,o.deps)){i.memoizedState=Dr(t,n,l,r);return}}Z.flags|=e,i.memoizedState=Dr(1|t,n,l,r)}function ru(e,t){return Ni(8390656,8,e,t)}function Gs(e,t){return vl(2048,8,e,t)}function gd(e,t){return vl(4,2,e,t)}function _d(e,t){return vl(4,4,e,t)}function yd(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function xd(e,t,n){return n=n!=null?n.concat([e]):null,vl(4,4,yd.bind(null,t,e),n)}function Ks(){}function wd(e,t){var n=Ke();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&qs(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function kd(e,t){var n=Ke();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&qs(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Nd(e,t,n){return un&21?(it(n,t)||(n=Pc(),Z.lanes|=n,cn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ze=!0),e.memoizedState=n)}function Om(e,t){var n=H;H=n!==0&&4>n?n:4,e(!0);var r=Jl.transition;Jl.transition={};try{e(!1),t()}finally{H=n,Jl.transition=r}}function jd(){return Ke().memoizedState}function Fm(e,t,n){var r=Bt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Sd(e))Cd(t,n);else if(n=od(e,t,n,r),n!==null){var i=je();nt(n,e,r,i),Ed(n,t,r)}}function Am(e,t,n){var r=Bt(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Sd(e))Cd(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var o=t.lastRenderedState,a=l(o,n);if(i.hasEagerState=!0,i.eagerState=a,it(a,o)){var u=t.interleaved;u===null?(i.next=i,Bs(t)):(i.next=u.next,u.next=i),t.interleaved=i;return}}catch{}finally{}n=od(e,t,i,r),n!==null&&(i=je(),nt(n,e,r,i),Ed(n,t,r))}}function Sd(e){var t=e.alternate;return e===Z||t!==null&&t===Z}function Cd(e,t){hr=Zi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ed(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Cs(e,n)}}var Xi={readContext:Ge,useCallback:ge,useContext:ge,useEffect:ge,useImperativeHandle:ge,useInsertionEffect:ge,useLayoutEffect:ge,useMemo:ge,useReducer:ge,useRef:ge,useState:ge,useDebugValue:ge,useDeferredValue:ge,useTransition:ge,useMutableSource:ge,useSyncExternalStore:ge,useId:ge,unstable_isNewReconciler:!1},Bm={readContext:Ge,useCallback:function(e,t){return at().memoizedState=[e,t===void 0?null:t],e},useContext:Ge,useEffect:ru,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ni(4194308,4,yd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ni(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ni(4,2,e,t)},useMemo:function(e,t){var n=at();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=at();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Fm.bind(null,Z,e),[r.memoizedState,e]},useRef:function(e){var t=at();return e={current:e},t.memoizedState=e},useState:nu,useDebugValue:Ks,useDeferredValue:function(e){return at().memoizedState=e},useTransition:function(){var e=nu(!1),t=e[0];return e=Om.bind(null,e[1]),at().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Z,i=at();if(Q){if(n===void 0)throw Error(S(407));n=n()}else{if(n=t(),ce===null)throw Error(S(349));un&30||dd(r,t,n)}i.memoizedState=n;var l={value:n,getSnapshot:t};return i.queue=l,ru(pd.bind(null,r,l,e),[e]),r.flags|=2048,Dr(9,fd.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=at(),t=ce.identifierPrefix;if(Q){var n=gt,r=vt;n=(r&~(1<<32-tt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Rr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Dm++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Hm={readContext:Ge,useCallback:wd,useContext:Ge,useEffect:Gs,useImperativeHandle:xd,useInsertionEffect:gd,useLayoutEffect:_d,useMemo:kd,useReducer:eo,useRef:vd,useState:function(){return eo(Mr)},useDebugValue:Ks,useDeferredValue:function(e){var t=Ke();return Nd(t,oe.memoizedState,e)},useTransition:function(){var e=eo(Mr)[0],t=Ke().memoizedState;return[e,t]},useMutableSource:ud,useSyncExternalStore:cd,useId:jd,unstable_isNewReconciler:!1},Um={readContext:Ge,useCallback:wd,useContext:Ge,useEffect:Gs,useImperativeHandle:xd,useInsertionEffect:gd,useLayoutEffect:_d,useMemo:kd,useReducer:to,useRef:vd,useState:function(){return to(Mr)},useDebugValue:Ks,useDeferredValue:function(e){var t=Ke();return oe===null?t.memoizedState=e:Nd(t,oe.memoizedState,e)},useTransition:function(){var e=to(Mr)[0],t=Ke().memoizedState;return[e,t]},useMutableSource:ud,useSyncExternalStore:cd,useId:jd,unstable_isNewReconciler:!1};function Xe(e,t){if(e&&e.defaultProps){t=X({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Vo(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:X({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var gl={isMounted:function(e){return(e=e._reactInternals)?pn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=je(),i=Bt(e),l=_t(r,i);l.payload=t,n!=null&&(l.callback=n),t=Ft(e,l,i),t!==null&&(nt(t,e,i,r),wi(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=je(),i=Bt(e),l=_t(r,i);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Ft(e,l,i),t!==null&&(nt(t,e,i,r),wi(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=je(),r=Bt(e),i=_t(n,r);i.tag=2,t!=null&&(i.callback=t),t=Ft(e,i,r),t!==null&&(nt(t,e,r,n),wi(t,e,r))}};function iu(e,t,n,r,i,l,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,o):t.prototype&&t.prototype.isPureReactComponent?!Pr(n,r)||!Pr(i,l):!0}function Pd(e,t,n){var r=!1,i=Vt,l=t.contextType;return typeof l=="object"&&l!==null?l=Ge(l):(i=$e(t)?sn:xe.current,r=t.contextTypes,l=(r=r!=null)?Dn(e,i):Vt),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=gl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=l),t}function lu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&gl.enqueueReplaceState(t,t.state,null)}function Wo(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},Hs(e);var l=t.contextType;typeof l=="object"&&l!==null?i.context=Ge(l):(l=$e(t)?sn:xe.current,i.context=Dn(e,l)),i.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(Vo(e,t,l,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&gl.enqueueReplaceState(i,i.state,null),Ki(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function Bn(e,t){try{var n="",r=t;do n+=vp(r),r=r.return;while(r);var i=n}catch(l){i=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:i,digest:null}}function no(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function qo(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Vm=typeof WeakMap=="function"?WeakMap:Map;function zd(e,t,n){n=_t(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){el||(el=!0,ts=r),qo(e,t)},n}function Td(e,t,n){n=_t(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){qo(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){qo(e,t),typeof r!="function"&&(At===null?At=new Set([this]):At.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function ou(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Vm;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=rh.bind(null,e,t,n),t.then(e,e))}function su(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function au(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=_t(-1,1),t.tag=2,Ft(n,t,1))),n.lanes|=1),e)}var Wm=Nt.ReactCurrentOwner,ze=!1;function ke(e,t,n,r){t.child=e===null?ld(t,null,n,r):Fn(t,e.child,n,r)}function uu(e,t,n,r,i){n=n.render;var l=t.ref;return In(t,i),r=bs(e,t,n,r,l,i),n=Qs(),e!==null&&!ze?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,kt(e,t,i)):(Q&&n&&Rs(t),t.flags|=1,ke(e,t,r,i),t.child)}function cu(e,t,n,r,i){if(e===null){var l=n.type;return typeof l=="function"&&!ra(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,Ld(e,t,l,r,i)):(e=Ei(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!(e.lanes&i)){var o=l.memoizedProps;if(n=n.compare,n=n!==null?n:Pr,n(o,r)&&e.ref===t.ref)return kt(e,t,i)}return t.flags|=1,e=Ht(l,r),e.ref=t.ref,e.return=t,t.child=e}function Ld(e,t,n,r,i){if(e!==null){var l=e.memoizedProps;if(Pr(l,r)&&e.ref===t.ref)if(ze=!1,t.pendingProps=r=l,(e.lanes&i)!==0)e.flags&131072&&(ze=!0);else return t.lanes=e.lanes,kt(e,t,i)}return bo(e,t,n,r,i)}function $d(e,t,n){var r=t.pendingProps,i=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},V(En,Oe),Oe|=n;else{if(!(n&1073741824))return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,V(En,Oe),Oe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,V(En,Oe),Oe|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,V(En,Oe),Oe|=r;return ke(e,t,i,n),t.child}function Id(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function bo(e,t,n,r,i){var l=$e(n)?sn:xe.current;return l=Dn(t,l),In(t,i),n=bs(e,t,n,r,l,i),r=Qs(),e!==null&&!ze?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,kt(e,t,i)):(Q&&r&&Rs(t),t.flags|=1,ke(e,t,n,i),t.child)}function du(e,t,n,r,i){if($e(n)){var l=!0;Wi(t)}else l=!1;if(In(t,i),t.stateNode===null)ji(e,t),Pd(t,n,r),Wo(t,n,r,i),r=!0;else if(e===null){var o=t.stateNode,a=t.memoizedProps;o.props=a;var u=o.context,f=n.contextType;typeof f=="object"&&f!==null?f=Ge(f):(f=$e(n)?sn:xe.current,f=Dn(t,f));var h=n.getDerivedStateFromProps,v=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";v||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||u!==f)&&lu(t,o,r,f),Pt=!1;var m=t.memoizedState;o.state=m,Ki(t,r,o,i),u=t.memoizedState,a!==r||m!==u||Le.current||Pt?(typeof h=="function"&&(Vo(t,n,h,r),u=t.memoizedState),(a=Pt||iu(t,n,a,r,m,u,f))?(v||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),o.props=r,o.state=u,o.context=f,r=a):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,sd(e,t),a=t.memoizedProps,f=t.type===t.elementType?a:Xe(t.type,a),o.props=f,v=t.pendingProps,m=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=Ge(u):(u=$e(n)?sn:xe.current,u=Dn(t,u));var y=n.getDerivedStateFromProps;(h=typeof y=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==v||m!==u)&&lu(t,o,r,u),Pt=!1,m=t.memoizedState,o.state=m,Ki(t,r,o,i);var _=t.memoizedState;a!==v||m!==_||Le.current||Pt?(typeof y=="function"&&(Vo(t,n,y,r),_=t.memoizedState),(f=Pt||iu(t,n,f,r,m,_,u)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,_,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,_,u)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=_),o.props=r,o.state=_,o.context=u,r=f):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),r=!1)}return Qo(e,t,n,r,l,i)}function Qo(e,t,n,r,i,l){Id(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return i&&Ya(t,n,!1),kt(e,t,l);r=t.stateNode,Wm.current=t;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=Fn(t,e.child,null,l),t.child=Fn(t,null,a,l)):ke(e,t,a,l),t.memoizedState=r.state,i&&Ya(t,n,!0),t.child}function Rd(e){var t=e.stateNode;t.pendingContext?Ka(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ka(e,t.context,!1),Us(e,t.containerInfo)}function fu(e,t,n,r,i){return On(),Ds(i),t.flags|=256,ke(e,t,n,r),t.child}var Go={dehydrated:null,treeContext:null,retryLane:0};function Ko(e){return{baseLanes:e,cachePool:null,transitions:null}}function Md(e,t,n){var r=t.pendingProps,i=Y.current,l=!1,o=(t.flags&128)!==0,a;if((a=o)||(a=e!==null&&e.memoizedState===null?!1:(i&2)!==0),a?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),V(Y,i&1),e===null)return Ho(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,l?(r=t.mode,l=t.child,o={mode:"hidden",children:o},!(r&1)&&l!==null?(l.childLanes=0,l.pendingProps=o):l=xl(o,r,0,null),e=nn(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=Ko(n),t.memoizedState=Go,e):Ys(t,o));if(i=e.memoizedState,i!==null&&(a=i.dehydrated,a!==null))return qm(e,t,o,r,a,i,n);if(l){l=r.fallback,o=t.mode,i=e.child,a=i.sibling;var u={mode:"hidden",children:r.children};return!(o&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=u,t.deletions=null):(r=Ht(i,u),r.subtreeFlags=i.subtreeFlags&14680064),a!==null?l=Ht(a,l):(l=nn(l,o,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,o=e.child.memoizedState,o=o===null?Ko(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},l.memoizedState=o,l.childLanes=e.childLanes&~n,t.memoizedState=Go,r}return l=e.child,e=l.sibling,r=Ht(l,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Ys(e,t){return t=xl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ai(e,t,n,r){return r!==null&&Ds(r),Fn(t,e.child,null,n),e=Ys(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function qm(e,t,n,r,i,l,o){if(n)return t.flags&256?(t.flags&=-257,r=no(Error(S(422))),ai(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,i=t.mode,r=xl({mode:"visible",children:r.children},i,0,null),l=nn(l,i,o,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,t.mode&1&&Fn(t,e.child,null,o),t.child.memoizedState=Ko(o),t.memoizedState=Go,l);if(!(t.mode&1))return ai(e,t,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var a=r.dgst;return r=a,l=Error(S(419)),r=no(l,r,void 0),ai(e,t,o,r)}if(a=(o&e.childLanes)!==0,ze||a){if(r=ce,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==l.retryLane&&(l.retryLane=i,wt(e,i),nt(r,e,i,-1))}return na(),r=no(Error(S(421))),ai(e,t,o,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=ih.bind(null,e),i._reactRetry=t,null):(e=l.treeContext,Fe=Ot(i.nextSibling),Be=t,Q=!0,et=null,e!==null&&(We[qe++]=vt,We[qe++]=gt,We[qe++]=an,vt=e.id,gt=e.overflow,an=t),t=Ys(t,r.children),t.flags|=4096,t)}function pu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Uo(e.return,t,n)}function ro(e,t,n,r,i){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=i)}function Dd(e,t,n){var r=t.pendingProps,i=r.revealOrder,l=r.tail;if(ke(e,t,r.children,n),r=Y.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&pu(e,n,t);else if(e.tag===19)pu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(V(Y,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Yi(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),ro(t,!1,i,n,l);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Yi(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}ro(t,!0,n,null,l);break;case"together":ro(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ji(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function kt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),cn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(S(153));if(t.child!==null){for(e=t.child,n=Ht(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ht(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function bm(e,t,n){switch(t.tag){case 3:Rd(t),On();break;case 5:ad(t);break;case 1:$e(t.type)&&Wi(t);break;case 4:Us(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;V(Qi,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(V(Y,Y.current&1),t.flags|=128,null):n&t.child.childLanes?Md(e,t,n):(V(Y,Y.current&1),e=kt(e,t,n),e!==null?e.sibling:null);V(Y,Y.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Dd(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),V(Y,Y.current),r)break;return null;case 22:case 23:return t.lanes=0,$d(e,t,n)}return kt(e,t,n)}var Od,Yo,Fd,Ad;Od=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Yo=function(){};Fd=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,Jt(ft.current);var l=null;switch(n){case"input":i=_o(e,i),r=_o(e,r),l=[];break;case"select":i=X({},i,{value:void 0}),r=X({},r,{value:void 0}),l=[];break;case"textarea":i=wo(e,i),r=wo(e,r),l=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Ui)}No(n,r);var o;n=null;for(f in i)if(!r.hasOwnProperty(f)&&i.hasOwnProperty(f)&&i[f]!=null)if(f==="style"){var a=i[f];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else f!=="dangerouslySetInnerHTML"&&f!=="children"&&f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(wr.hasOwnProperty(f)?l||(l=[]):(l=l||[]).push(f,null));for(f in r){var u=r[f];if(a=i!=null?i[f]:void 0,r.hasOwnProperty(f)&&u!==a&&(u!=null||a!=null))if(f==="style")if(a){for(o in a)!a.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in u)u.hasOwnProperty(o)&&a[o]!==u[o]&&(n||(n={}),n[o]=u[o])}else n||(l||(l=[]),l.push(f,n)),n=u;else f==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,a=a?a.__html:void 0,u!=null&&a!==u&&(l=l||[]).push(f,u)):f==="children"?typeof u!="string"&&typeof u!="number"||(l=l||[]).push(f,""+u):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&(wr.hasOwnProperty(f)?(u!=null&&f==="onScroll"&&W("scroll",e),l||a===u||(l=[])):(l=l||[]).push(f,u))}n&&(l=l||[]).push("style",n);var f=l;(t.updateQueue=f)&&(t.flags|=4)}};Ad=function(e,t,n,r){n!==r&&(t.flags|=4)};function rr(e,t){if(!Q)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function _e(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Qm(e,t,n){var r=t.pendingProps;switch(Ms(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _e(t),null;case 1:return $e(t.type)&&Vi(),_e(t),null;case 3:return r=t.stateNode,An(),b(Le),b(xe),Ws(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(oi(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,et!==null&&(is(et),et=null))),Yo(e,t),_e(t),null;case 5:Vs(t);var i=Jt(Ir.current);if(n=t.type,e!==null&&t.stateNode!=null)Fd(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(S(166));return _e(t),null}if(e=Jt(ft.current),oi(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[ct]=t,r[Lr]=l,e=(t.mode&1)!==0,n){case"dialog":W("cancel",r),W("close",r);break;case"iframe":case"object":case"embed":W("load",r);break;case"video":case"audio":for(i=0;i<ar.length;i++)W(ar[i],r);break;case"source":W("error",r);break;case"img":case"image":case"link":W("error",r),W("load",r);break;case"details":W("toggle",r);break;case"input":ka(r,l),W("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},W("invalid",r);break;case"textarea":ja(r,l),W("invalid",r)}No(n,l),i=null;for(var o in l)if(l.hasOwnProperty(o)){var a=l[o];o==="children"?typeof a=="string"?r.textContent!==a&&(l.suppressHydrationWarning!==!0&&li(r.textContent,a,e),i=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(l.suppressHydrationWarning!==!0&&li(r.textContent,a,e),i=["children",""+a]):wr.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&W("scroll",r)}switch(n){case"input":Zr(r),Na(r,l,!0);break;case"textarea":Zr(r),Sa(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=Ui)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=pc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[ct]=t,e[Lr]=r,Od(e,t,!1,!1),t.stateNode=e;e:{switch(o=jo(n,r),n){case"dialog":W("cancel",e),W("close",e),i=r;break;case"iframe":case"object":case"embed":W("load",e),i=r;break;case"video":case"audio":for(i=0;i<ar.length;i++)W(ar[i],e);i=r;break;case"source":W("error",e),i=r;break;case"img":case"image":case"link":W("error",e),W("load",e),i=r;break;case"details":W("toggle",e),i=r;break;case"input":ka(e,r),i=_o(e,r),W("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=X({},r,{value:void 0}),W("invalid",e);break;case"textarea":ja(e,r),i=wo(e,r),W("invalid",e);break;default:i=r}No(n,i),a=i;for(l in a)if(a.hasOwnProperty(l)){var u=a[l];l==="style"?vc(e,u):l==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&mc(e,u)):l==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&kr(e,u):typeof u=="number"&&kr(e,""+u):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(wr.hasOwnProperty(l)?u!=null&&l==="onScroll"&&W("scroll",e):u!=null&&xs(e,l,u,o))}switch(n){case"input":Zr(e),Na(e,r,!1);break;case"textarea":Zr(e),Sa(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Ut(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?zn(e,!!r.multiple,l,!1):r.defaultValue!=null&&zn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Ui)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return _e(t),null;case 6:if(e&&t.stateNode!=null)Ad(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(S(166));if(n=Jt(Ir.current),Jt(ft.current),oi(t)){if(r=t.stateNode,n=t.memoizedProps,r[ct]=t,(l=r.nodeValue!==n)&&(e=Be,e!==null))switch(e.tag){case 3:li(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&li(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[ct]=t,t.stateNode=r}return _e(t),null;case 13:if(b(Y),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Q&&Fe!==null&&t.mode&1&&!(t.flags&128))rd(),On(),t.flags|=98560,l=!1;else if(l=oi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(S(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(S(317));l[ct]=t}else On(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;_e(t),l=!1}else et!==null&&(is(et),et=null),l=!0;if(!l)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||Y.current&1?se===0&&(se=3):na())),t.updateQueue!==null&&(t.flags|=4),_e(t),null);case 4:return An(),Yo(e,t),e===null&&zr(t.stateNode.containerInfo),_e(t),null;case 10:return As(t.type._context),_e(t),null;case 17:return $e(t.type)&&Vi(),_e(t),null;case 19:if(b(Y),l=t.memoizedState,l===null)return _e(t),null;if(r=(t.flags&128)!==0,o=l.rendering,o===null)if(r)rr(l,!1);else{if(se!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Yi(e),o!==null){for(t.flags|=128,rr(l,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,o=l.alternate,o===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=o.childLanes,l.lanes=o.lanes,l.child=o.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=o.memoizedProps,l.memoizedState=o.memoizedState,l.updateQueue=o.updateQueue,l.type=o.type,e=o.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return V(Y,Y.current&1|2),t.child}e=e.sibling}l.tail!==null&&te()>Hn&&(t.flags|=128,r=!0,rr(l,!1),t.lanes=4194304)}else{if(!r)if(e=Yi(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),rr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!o.alternate&&!Q)return _e(t),null}else 2*te()-l.renderingStartTime>Hn&&n!==1073741824&&(t.flags|=128,r=!0,rr(l,!1),t.lanes=4194304);l.isBackwards?(o.sibling=t.child,t.child=o):(n=l.last,n!==null?n.sibling=o:t.child=o,l.last=o)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=te(),t.sibling=null,n=Y.current,V(Y,r?n&1|2:n&1),t):(_e(t),null);case 22:case 23:return ta(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?Oe&1073741824&&(_e(t),t.subtreeFlags&6&&(t.flags|=8192)):_e(t),null;case 24:return null;case 25:return null}throw Error(S(156,t.tag))}function Gm(e,t){switch(Ms(t),t.tag){case 1:return $e(t.type)&&Vi(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return An(),b(Le),b(xe),Ws(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Vs(t),null;case 13:if(b(Y),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(S(340));On()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return b(Y),null;case 4:return An(),null;case 10:return As(t.type._context),null;case 22:case 23:return ta(),null;case 24:return null;default:return null}}var ui=!1,ye=!1,Km=typeof WeakSet=="function"?WeakSet:Set,E=null;function Cn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){J(e,t,r)}else n.current=null}function Zo(e,t,n){try{n()}catch(r){J(e,t,r)}}var mu=!1;function Ym(e,t){if(Ro=Ai,e=Wc(),Is(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var o=0,a=-1,u=-1,f=0,h=0,v=e,m=null;t:for(;;){for(var y;v!==n||i!==0&&v.nodeType!==3||(a=o+i),v!==l||r!==0&&v.nodeType!==3||(u=o+r),v.nodeType===3&&(o+=v.nodeValue.length),(y=v.firstChild)!==null;)m=v,v=y;for(;;){if(v===e)break t;if(m===n&&++f===i&&(a=o),m===l&&++h===r&&(u=o),(y=v.nextSibling)!==null)break;v=m,m=v.parentNode}v=y}n=a===-1||u===-1?null:{start:a,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Mo={focusedElem:e,selectionRange:n},Ai=!1,E=t;E!==null;)if(t=E,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,E=e;else for(;E!==null;){t=E;try{var _=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var x=_.memoizedProps,P=_.memoizedState,p=t.stateNode,c=p.getSnapshotBeforeUpdate(t.elementType===t.type?x:Xe(t.type,x),P);p.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var d=t.stateNode.containerInfo;d.nodeType===1?d.textContent="":d.nodeType===9&&d.documentElement&&d.removeChild(d.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(S(163))}}catch(g){J(t,t.return,g)}if(e=t.sibling,e!==null){e.return=t.return,E=e;break}E=t.return}return _=mu,mu=!1,_}function vr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var l=i.destroy;i.destroy=void 0,l!==void 0&&Zo(t,n,l)}i=i.next}while(i!==r)}}function _l(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Xo(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Bd(e){var t=e.alternate;t!==null&&(e.alternate=null,Bd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[ct],delete t[Lr],delete t[Fo],delete t[$m],delete t[Im])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Hd(e){return e.tag===5||e.tag===3||e.tag===4}function hu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Hd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Jo(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ui));else if(r!==4&&(e=e.child,e!==null))for(Jo(e,t,n),e=e.sibling;e!==null;)Jo(e,t,n),e=e.sibling}function es(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(es(e,t,n),e=e.sibling;e!==null;)es(e,t,n),e=e.sibling}var fe=null,Je=!1;function St(e,t,n){for(n=n.child;n!==null;)Ud(e,t,n),n=n.sibling}function Ud(e,t,n){if(dt&&typeof dt.onCommitFiberUnmount=="function")try{dt.onCommitFiberUnmount(cl,n)}catch{}switch(n.tag){case 5:ye||Cn(n,t);case 6:var r=fe,i=Je;fe=null,St(e,t,n),fe=r,Je=i,fe!==null&&(Je?(e=fe,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):fe.removeChild(n.stateNode));break;case 18:fe!==null&&(Je?(e=fe,n=n.stateNode,e.nodeType===8?Yl(e.parentNode,n):e.nodeType===1&&Yl(e,n),Cr(e)):Yl(fe,n.stateNode));break;case 4:r=fe,i=Je,fe=n.stateNode.containerInfo,Je=!0,St(e,t,n),fe=r,Je=i;break;case 0:case 11:case 14:case 15:if(!ye&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var l=i,o=l.destroy;l=l.tag,o!==void 0&&(l&2||l&4)&&Zo(n,t,o),i=i.next}while(i!==r)}St(e,t,n);break;case 1:if(!ye&&(Cn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){J(n,t,a)}St(e,t,n);break;case 21:St(e,t,n);break;case 22:n.mode&1?(ye=(r=ye)||n.memoizedState!==null,St(e,t,n),ye=r):St(e,t,n);break;default:St(e,t,n)}}function vu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Km),t.forEach(function(r){var i=lh.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function Ze(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var l=e,o=t,a=o;e:for(;a!==null;){switch(a.tag){case 5:fe=a.stateNode,Je=!1;break e;case 3:fe=a.stateNode.containerInfo,Je=!0;break e;case 4:fe=a.stateNode.containerInfo,Je=!0;break e}a=a.return}if(fe===null)throw Error(S(160));Ud(l,o,i),fe=null,Je=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(f){J(i,t,f)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Vd(t,e),t=t.sibling}function Vd(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ze(t,e),st(e),r&4){try{vr(3,e,e.return),_l(3,e)}catch(x){J(e,e.return,x)}try{vr(5,e,e.return)}catch(x){J(e,e.return,x)}}break;case 1:Ze(t,e),st(e),r&512&&n!==null&&Cn(n,n.return);break;case 5:if(Ze(t,e),st(e),r&512&&n!==null&&Cn(n,n.return),e.flags&32){var i=e.stateNode;try{kr(i,"")}catch(x){J(e,e.return,x)}}if(r&4&&(i=e.stateNode,i!=null)){var l=e.memoizedProps,o=n!==null?n.memoizedProps:l,a=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{a==="input"&&l.type==="radio"&&l.name!=null&&dc(i,l),jo(a,o);var f=jo(a,l);for(o=0;o<u.length;o+=2){var h=u[o],v=u[o+1];h==="style"?vc(i,v):h==="dangerouslySetInnerHTML"?mc(i,v):h==="children"?kr(i,v):xs(i,h,v,f)}switch(a){case"input":yo(i,l);break;case"textarea":fc(i,l);break;case"select":var m=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!l.multiple;var y=l.value;y!=null?zn(i,!!l.multiple,y,!1):m!==!!l.multiple&&(l.defaultValue!=null?zn(i,!!l.multiple,l.defaultValue,!0):zn(i,!!l.multiple,l.multiple?[]:"",!1))}i[Lr]=l}catch(x){J(e,e.return,x)}}break;case 6:if(Ze(t,e),st(e),r&4){if(e.stateNode===null)throw Error(S(162));i=e.stateNode,l=e.memoizedProps;try{i.nodeValue=l}catch(x){J(e,e.return,x)}}break;case 3:if(Ze(t,e),st(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Cr(t.containerInfo)}catch(x){J(e,e.return,x)}break;case 4:Ze(t,e),st(e);break;case 13:Ze(t,e),st(e),i=e.child,i.flags&8192&&(l=i.memoizedState!==null,i.stateNode.isHidden=l,!l||i.alternate!==null&&i.alternate.memoizedState!==null||(Js=te())),r&4&&vu(e);break;case 22:if(h=n!==null&&n.memoizedState!==null,e.mode&1?(ye=(f=ye)||h,Ze(t,e),ye=f):Ze(t,e),st(e),r&8192){if(f=e.memoizedState!==null,(e.stateNode.isHidden=f)&&!h&&e.mode&1)for(E=e,h=e.child;h!==null;){for(v=E=h;E!==null;){switch(m=E,y=m.child,m.tag){case 0:case 11:case 14:case 15:vr(4,m,m.return);break;case 1:Cn(m,m.return);var _=m.stateNode;if(typeof _.componentWillUnmount=="function"){r=m,n=m.return;try{t=r,_.props=t.memoizedProps,_.state=t.memoizedState,_.componentWillUnmount()}catch(x){J(r,n,x)}}break;case 5:Cn(m,m.return);break;case 22:if(m.memoizedState!==null){_u(v);continue}}y!==null?(y.return=m,E=y):_u(v)}h=h.sibling}e:for(h=null,v=e;;){if(v.tag===5){if(h===null){h=v;try{i=v.stateNode,f?(l=i.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(a=v.stateNode,u=v.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,a.style.display=hc("display",o))}catch(x){J(e,e.return,x)}}}else if(v.tag===6){if(h===null)try{v.stateNode.nodeValue=f?"":v.memoizedProps}catch(x){J(e,e.return,x)}}else if((v.tag!==22&&v.tag!==23||v.memoizedState===null||v===e)&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===e)break e;for(;v.sibling===null;){if(v.return===null||v.return===e)break e;h===v&&(h=null),v=v.return}h===v&&(h=null),v.sibling.return=v.return,v=v.sibling}}break;case 19:Ze(t,e),st(e),r&4&&vu(e);break;case 21:break;default:Ze(t,e),st(e)}}function st(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Hd(n)){var r=n;break e}n=n.return}throw Error(S(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(kr(i,""),r.flags&=-33);var l=hu(e);es(e,l,i);break;case 3:case 4:var o=r.stateNode.containerInfo,a=hu(e);Jo(e,a,o);break;default:throw Error(S(161))}}catch(u){J(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Zm(e,t,n){E=e,Wd(e)}function Wd(e,t,n){for(var r=(e.mode&1)!==0;E!==null;){var i=E,l=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||ui;if(!o){var a=i.alternate,u=a!==null&&a.memoizedState!==null||ye;a=ui;var f=ye;if(ui=o,(ye=u)&&!f)for(E=i;E!==null;)o=E,u=o.child,o.tag===22&&o.memoizedState!==null?yu(i):u!==null?(u.return=o,E=u):yu(i);for(;l!==null;)E=l,Wd(l),l=l.sibling;E=i,ui=a,ye=f}gu(e)}else i.subtreeFlags&8772&&l!==null?(l.return=i,E=l):gu(e)}}function gu(e){for(;E!==null;){var t=E;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ye||_l(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ye)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:Xe(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&tu(t,l,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}tu(t,o,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var f=t.alternate;if(f!==null){var h=f.memoizedState;if(h!==null){var v=h.dehydrated;v!==null&&Cr(v)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(S(163))}ye||t.flags&512&&Xo(t)}catch(m){J(t,t.return,m)}}if(t===e){E=null;break}if(n=t.sibling,n!==null){n.return=t.return,E=n;break}E=t.return}}function _u(e){for(;E!==null;){var t=E;if(t===e){E=null;break}var n=t.sibling;if(n!==null){n.return=t.return,E=n;break}E=t.return}}function yu(e){for(;E!==null;){var t=E;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{_l(4,t)}catch(u){J(t,n,u)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(u){J(t,i,u)}}var l=t.return;try{Xo(t)}catch(u){J(t,l,u)}break;case 5:var o=t.return;try{Xo(t)}catch(u){J(t,o,u)}}}catch(u){J(t,t.return,u)}if(t===e){E=null;break}var a=t.sibling;if(a!==null){a.return=t.return,E=a;break}E=t.return}}var Xm=Math.ceil,Ji=Nt.ReactCurrentDispatcher,Zs=Nt.ReactCurrentOwner,Qe=Nt.ReactCurrentBatchConfig,A=0,ce=null,ie=null,me=0,Oe=0,En=qt(0),se=0,Or=null,cn=0,yl=0,Xs=0,gr=null,Pe=null,Js=0,Hn=1/0,pt=null,el=!1,ts=null,At=null,ci=!1,$t=null,tl=0,_r=0,ns=null,Si=-1,Ci=0;function je(){return A&6?te():Si!==-1?Si:Si=te()}function Bt(e){return e.mode&1?A&2&&me!==0?me&-me:Mm.transition!==null?(Ci===0&&(Ci=Pc()),Ci):(e=H,e!==0||(e=window.event,e=e===void 0?16:Mc(e.type)),e):1}function nt(e,t,n,r){if(50<_r)throw _r=0,ns=null,Error(S(185));Ur(e,n,r),(!(A&2)||e!==ce)&&(e===ce&&(!(A&2)&&(yl|=n),se===4&&Tt(e,me)),Ie(e,r),n===1&&A===0&&!(t.mode&1)&&(Hn=te()+500,hl&&bt()))}function Ie(e,t){var n=e.callbackNode;Mp(e,t);var r=Fi(e,e===ce?me:0);if(r===0)n!==null&&Pa(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Pa(n),t===1)e.tag===0?Rm(xu.bind(null,e)):ed(xu.bind(null,e)),Tm(function(){!(A&6)&&bt()}),n=null;else{switch(zc(r)){case 1:n=Ss;break;case 4:n=Cc;break;case 16:n=Oi;break;case 536870912:n=Ec;break;default:n=Oi}n=Xd(n,qd.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function qd(e,t){if(Si=-1,Ci=0,A&6)throw Error(S(327));var n=e.callbackNode;if(Rn()&&e.callbackNode!==n)return null;var r=Fi(e,e===ce?me:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=nl(e,r);else{t=r;var i=A;A|=2;var l=Qd();(ce!==e||me!==t)&&(pt=null,Hn=te()+500,tn(e,t));do try{th();break}catch(a){bd(e,a)}while(!0);Fs(),Ji.current=l,A=i,ie!==null?t=0:(ce=null,me=0,t=se)}if(t!==0){if(t===2&&(i=zo(e),i!==0&&(r=i,t=rs(e,i))),t===1)throw n=Or,tn(e,0),Tt(e,r),Ie(e,te()),n;if(t===6)Tt(e,r);else{if(i=e.current.alternate,!(r&30)&&!Jm(i)&&(t=nl(e,r),t===2&&(l=zo(e),l!==0&&(r=l,t=rs(e,l))),t===1))throw n=Or,tn(e,0),Tt(e,r),Ie(e,te()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(S(345));case 2:Yt(e,Pe,pt);break;case 3:if(Tt(e,r),(r&130023424)===r&&(t=Js+500-te(),10<t)){if(Fi(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){je(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Oo(Yt.bind(null,e,Pe,pt),t);break}Yt(e,Pe,pt);break;case 4:if(Tt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var o=31-tt(r);l=1<<o,o=t[o],o>i&&(i=o),r&=~l}if(r=i,r=te()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Xm(r/1960))-r,10<r){e.timeoutHandle=Oo(Yt.bind(null,e,Pe,pt),r);break}Yt(e,Pe,pt);break;case 5:Yt(e,Pe,pt);break;default:throw Error(S(329))}}}return Ie(e,te()),e.callbackNode===n?qd.bind(null,e):null}function rs(e,t){var n=gr;return e.current.memoizedState.isDehydrated&&(tn(e,t).flags|=256),e=nl(e,t),e!==2&&(t=Pe,Pe=n,t!==null&&is(t)),e}function is(e){Pe===null?Pe=e:Pe.push.apply(Pe,e)}function Jm(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],l=i.getSnapshot;i=i.value;try{if(!it(l(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Tt(e,t){for(t&=~Xs,t&=~yl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-tt(t),r=1<<n;e[n]=-1,t&=~r}}function xu(e){if(A&6)throw Error(S(327));Rn();var t=Fi(e,0);if(!(t&1))return Ie(e,te()),null;var n=nl(e,t);if(e.tag!==0&&n===2){var r=zo(e);r!==0&&(t=r,n=rs(e,r))}if(n===1)throw n=Or,tn(e,0),Tt(e,t),Ie(e,te()),n;if(n===6)throw Error(S(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Yt(e,Pe,pt),Ie(e,te()),null}function ea(e,t){var n=A;A|=1;try{return e(t)}finally{A=n,A===0&&(Hn=te()+500,hl&&bt())}}function dn(e){$t!==null&&$t.tag===0&&!(A&6)&&Rn();var t=A;A|=1;var n=Qe.transition,r=H;try{if(Qe.transition=null,H=1,e)return e()}finally{H=r,Qe.transition=n,A=t,!(A&6)&&bt()}}function ta(){Oe=En.current,b(En)}function tn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,zm(n)),ie!==null)for(n=ie.return;n!==null;){var r=n;switch(Ms(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Vi();break;case 3:An(),b(Le),b(xe),Ws();break;case 5:Vs(r);break;case 4:An();break;case 13:b(Y);break;case 19:b(Y);break;case 10:As(r.type._context);break;case 22:case 23:ta()}n=n.return}if(ce=e,ie=e=Ht(e.current,null),me=Oe=t,se=0,Or=null,Xs=yl=cn=0,Pe=gr=null,Xt!==null){for(t=0;t<Xt.length;t++)if(n=Xt[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,l=n.pending;if(l!==null){var o=l.next;l.next=i,r.next=o}n.pending=r}Xt=null}return e}function bd(e,t){do{var n=ie;try{if(Fs(),ki.current=Xi,Zi){for(var r=Z.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Zi=!1}if(un=0,ae=oe=Z=null,hr=!1,Rr=0,Zs.current=null,n===null||n.return===null){se=1,Or=t,ie=null;break}e:{var l=e,o=n.return,a=n,u=t;if(t=me,a.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var f=u,h=a,v=h.tag;if(!(h.mode&1)&&(v===0||v===11||v===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var y=su(o);if(y!==null){y.flags&=-257,au(y,o,a,l,t),y.mode&1&&ou(l,f,t),t=y,u=f;var _=t.updateQueue;if(_===null){var x=new Set;x.add(u),t.updateQueue=x}else _.add(u);break e}else{if(!(t&1)){ou(l,f,t),na();break e}u=Error(S(426))}}else if(Q&&a.mode&1){var P=su(o);if(P!==null){!(P.flags&65536)&&(P.flags|=256),au(P,o,a,l,t),Ds(Bn(u,a));break e}}l=u=Bn(u,a),se!==4&&(se=2),gr===null?gr=[l]:gr.push(l),l=o;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var p=zd(l,u,t);eu(l,p);break e;case 1:a=u;var c=l.type,d=l.stateNode;if(!(l.flags&128)&&(typeof c.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(At===null||!At.has(d)))){l.flags|=65536,t&=-t,l.lanes|=t;var g=Td(l,a,t);eu(l,g);break e}}l=l.return}while(l!==null)}Kd(n)}catch(N){t=N,ie===n&&n!==null&&(ie=n=n.return);continue}break}while(!0)}function Qd(){var e=Ji.current;return Ji.current=Xi,e===null?Xi:e}function na(){(se===0||se===3||se===2)&&(se=4),ce===null||!(cn&268435455)&&!(yl&268435455)||Tt(ce,me)}function nl(e,t){var n=A;A|=2;var r=Qd();(ce!==e||me!==t)&&(pt=null,tn(e,t));do try{eh();break}catch(i){bd(e,i)}while(!0);if(Fs(),A=n,Ji.current=r,ie!==null)throw Error(S(261));return ce=null,me=0,se}function eh(){for(;ie!==null;)Gd(ie)}function th(){for(;ie!==null&&!Cp();)Gd(ie)}function Gd(e){var t=Zd(e.alternate,e,Oe);e.memoizedProps=e.pendingProps,t===null?Kd(e):ie=t,Zs.current=null}function Kd(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Gm(n,t),n!==null){n.flags&=32767,ie=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{se=6,ie=null;return}}else if(n=Qm(n,t,Oe),n!==null){ie=n;return}if(t=t.sibling,t!==null){ie=t;return}ie=t=e}while(t!==null);se===0&&(se=5)}function Yt(e,t,n){var r=H,i=Qe.transition;try{Qe.transition=null,H=1,nh(e,t,n,r)}finally{Qe.transition=i,H=r}return null}function nh(e,t,n,r){do Rn();while($t!==null);if(A&6)throw Error(S(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(S(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(Dp(e,l),e===ce&&(ie=ce=null,me=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ci||(ci=!0,Xd(Oi,function(){return Rn(),null})),l=(n.flags&15990)!==0,n.subtreeFlags&15990||l){l=Qe.transition,Qe.transition=null;var o=H;H=1;var a=A;A|=4,Zs.current=null,Ym(e,n),Vd(n,e),km(Mo),Ai=!!Ro,Mo=Ro=null,e.current=n,Zm(n),Ep(),A=a,H=o,Qe.transition=l}else e.current=n;if(ci&&(ci=!1,$t=e,tl=i),l=e.pendingLanes,l===0&&(At=null),Tp(n.stateNode),Ie(e,te()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(el)throw el=!1,e=ts,ts=null,e;return tl&1&&e.tag!==0&&Rn(),l=e.pendingLanes,l&1?e===ns?_r++:(_r=0,ns=e):_r=0,bt(),null}function Rn(){if($t!==null){var e=zc(tl),t=Qe.transition,n=H;try{if(Qe.transition=null,H=16>e?16:e,$t===null)var r=!1;else{if(e=$t,$t=null,tl=0,A&6)throw Error(S(331));var i=A;for(A|=4,E=e.current;E!==null;){var l=E,o=l.child;if(E.flags&16){var a=l.deletions;if(a!==null){for(var u=0;u<a.length;u++){var f=a[u];for(E=f;E!==null;){var h=E;switch(h.tag){case 0:case 11:case 15:vr(8,h,l)}var v=h.child;if(v!==null)v.return=h,E=v;else for(;E!==null;){h=E;var m=h.sibling,y=h.return;if(Bd(h),h===f){E=null;break}if(m!==null){m.return=y,E=m;break}E=y}}}var _=l.alternate;if(_!==null){var x=_.child;if(x!==null){_.child=null;do{var P=x.sibling;x.sibling=null,x=P}while(x!==null)}}E=l}}if(l.subtreeFlags&2064&&o!==null)o.return=l,E=o;else e:for(;E!==null;){if(l=E,l.flags&2048)switch(l.tag){case 0:case 11:case 15:vr(9,l,l.return)}var p=l.sibling;if(p!==null){p.return=l.return,E=p;break e}E=l.return}}var c=e.current;for(E=c;E!==null;){o=E;var d=o.child;if(o.subtreeFlags&2064&&d!==null)d.return=o,E=d;else e:for(o=c;E!==null;){if(a=E,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:_l(9,a)}}catch(N){J(a,a.return,N)}if(a===o){E=null;break e}var g=a.sibling;if(g!==null){g.return=a.return,E=g;break e}E=a.return}}if(A=i,bt(),dt&&typeof dt.onPostCommitFiberRoot=="function")try{dt.onPostCommitFiberRoot(cl,e)}catch{}r=!0}return r}finally{H=n,Qe.transition=t}}return!1}function wu(e,t,n){t=Bn(n,t),t=zd(e,t,1),e=Ft(e,t,1),t=je(),e!==null&&(Ur(e,1,t),Ie(e,t))}function J(e,t,n){if(e.tag===3)wu(e,e,n);else for(;t!==null;){if(t.tag===3){wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(At===null||!At.has(r))){e=Bn(n,e),e=Td(t,e,1),t=Ft(t,e,1),e=je(),t!==null&&(Ur(t,1,e),Ie(t,e));break}}t=t.return}}function rh(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=je(),e.pingedLanes|=e.suspendedLanes&n,ce===e&&(me&n)===n&&(se===4||se===3&&(me&130023424)===me&&500>te()-Js?tn(e,0):Xs|=n),Ie(e,t)}function Yd(e,t){t===0&&(e.mode&1?(t=ei,ei<<=1,!(ei&130023424)&&(ei=4194304)):t=1);var n=je();e=wt(e,t),e!==null&&(Ur(e,t,n),Ie(e,n))}function ih(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Yd(e,n)}function lh(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(S(314))}r!==null&&r.delete(t),Yd(e,n)}var Zd;Zd=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Le.current)ze=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return ze=!1,bm(e,t,n);ze=!!(e.flags&131072)}else ze=!1,Q&&t.flags&1048576&&td(t,bi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;ji(e,t),e=t.pendingProps;var i=Dn(t,xe.current);In(t,n),i=bs(null,t,r,e,i,n);var l=Qs();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,$e(r)?(l=!0,Wi(t)):l=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Hs(t),i.updater=gl,t.stateNode=i,i._reactInternals=t,Wo(t,r,e,n),t=Qo(null,t,r,!0,l,n)):(t.tag=0,Q&&l&&Rs(t),ke(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(ji(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=sh(r),e=Xe(r,e),i){case 0:t=bo(null,t,r,e,n);break e;case 1:t=du(null,t,r,e,n);break e;case 11:t=uu(null,t,r,e,n);break e;case 14:t=cu(null,t,r,Xe(r.type,e),n);break e}throw Error(S(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Xe(r,i),bo(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Xe(r,i),du(e,t,r,i,n);case 3:e:{if(Rd(t),e===null)throw Error(S(387));r=t.pendingProps,l=t.memoizedState,i=l.element,sd(e,t),Ki(t,r,null,n);var o=t.memoizedState;if(r=o.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){i=Bn(Error(S(423)),t),t=fu(e,t,r,n,i);break e}else if(r!==i){i=Bn(Error(S(424)),t),t=fu(e,t,r,n,i);break e}else for(Fe=Ot(t.stateNode.containerInfo.firstChild),Be=t,Q=!0,et=null,n=ld(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(On(),r===i){t=kt(e,t,n);break e}ke(e,t,r,n)}t=t.child}return t;case 5:return ad(t),e===null&&Ho(t),r=t.type,i=t.pendingProps,l=e!==null?e.memoizedProps:null,o=i.children,Do(r,i)?o=null:l!==null&&Do(r,l)&&(t.flags|=32),Id(e,t),ke(e,t,o,n),t.child;case 6:return e===null&&Ho(t),null;case 13:return Md(e,t,n);case 4:return Us(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Fn(t,null,r,n):ke(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Xe(r,i),uu(e,t,r,i,n);case 7:return ke(e,t,t.pendingProps,n),t.child;case 8:return ke(e,t,t.pendingProps.children,n),t.child;case 12:return ke(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,l=t.memoizedProps,o=i.value,V(Qi,r._currentValue),r._currentValue=o,l!==null)if(it(l.value,o)){if(l.children===i.children&&!Le.current){t=kt(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var a=l.dependencies;if(a!==null){o=l.child;for(var u=a.firstContext;u!==null;){if(u.context===r){if(l.tag===1){u=_t(-1,n&-n),u.tag=2;var f=l.updateQueue;if(f!==null){f=f.shared;var h=f.pending;h===null?u.next=u:(u.next=h.next,h.next=u),f.pending=u}}l.lanes|=n,u=l.alternate,u!==null&&(u.lanes|=n),Uo(l.return,n,t),a.lanes|=n;break}u=u.next}}else if(l.tag===10)o=l.type===t.type?null:l.child;else if(l.tag===18){if(o=l.return,o===null)throw Error(S(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Uo(o,n,t),o=l.sibling}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===t){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}ke(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,In(t,n),i=Ge(i),r=r(i),t.flags|=1,ke(e,t,r,n),t.child;case 14:return r=t.type,i=Xe(r,t.pendingProps),i=Xe(r.type,i),cu(e,t,r,i,n);case 15:return Ld(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Xe(r,i),ji(e,t),t.tag=1,$e(r)?(e=!0,Wi(t)):e=!1,In(t,n),Pd(t,r,i),Wo(t,r,i,n),Qo(null,t,r,!0,e,n);case 19:return Dd(e,t,n);case 22:return $d(e,t,n)}throw Error(S(156,t.tag))};function Xd(e,t){return Sc(e,t)}function oh(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function be(e,t,n,r){return new oh(e,t,n,r)}function ra(e){return e=e.prototype,!(!e||!e.isReactComponent)}function sh(e){if(typeof e=="function")return ra(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ks)return 11;if(e===Ns)return 14}return 2}function Ht(e,t){var n=e.alternate;return n===null?(n=be(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ei(e,t,n,r,i,l){var o=2;if(r=e,typeof e=="function")ra(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case gn:return nn(n.children,i,l,t);case ws:o=8,i|=8;break;case mo:return e=be(12,n,t,i|2),e.elementType=mo,e.lanes=l,e;case ho:return e=be(13,n,t,i),e.elementType=ho,e.lanes=l,e;case vo:return e=be(19,n,t,i),e.elementType=vo,e.lanes=l,e;case ac:return xl(n,i,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case oc:o=10;break e;case sc:o=9;break e;case ks:o=11;break e;case Ns:o=14;break e;case Et:o=16,r=null;break e}throw Error(S(130,e==null?e:typeof e,""))}return t=be(o,n,t,i),t.elementType=e,t.type=r,t.lanes=l,t}function nn(e,t,n,r){return e=be(7,e,r,t),e.lanes=n,e}function xl(e,t,n,r){return e=be(22,e,r,t),e.elementType=ac,e.lanes=n,e.stateNode={isHidden:!1},e}function io(e,t,n){return e=be(6,e,null,t),e.lanes=n,e}function lo(e,t,n){return t=be(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function ah(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Al(0),this.expirationTimes=Al(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Al(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function ia(e,t,n,r,i,l,o,a,u){return e=new ah(e,t,n,a,u),t===1?(t=1,l===!0&&(t|=8)):t=0,l=be(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Hs(l),e}function uh(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:vn,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Jd(e){if(!e)return Vt;e=e._reactInternals;e:{if(pn(e)!==e||e.tag!==1)throw Error(S(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if($e(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(S(171))}if(e.tag===1){var n=e.type;if($e(n))return Jc(e,n,t)}return t}function ef(e,t,n,r,i,l,o,a,u){return e=ia(n,r,!0,e,i,l,o,a,u),e.context=Jd(null),n=e.current,r=je(),i=Bt(n),l=_t(r,i),l.callback=t??null,Ft(n,l,i),e.current.lanes=i,Ur(e,i,r),Ie(e,r),e}function wl(e,t,n,r){var i=t.current,l=je(),o=Bt(i);return n=Jd(n),t.context===null?t.context=n:t.pendingContext=n,t=_t(l,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Ft(i,t,o),e!==null&&(nt(e,i,o,l),wi(e,i,o)),o}function rl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function ku(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function la(e,t){ku(e,t),(e=e.alternate)&&ku(e,t)}function ch(){return null}var tf=typeof reportError=="function"?reportError:function(e){console.error(e)};function oa(e){this._internalRoot=e}kl.prototype.render=oa.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(S(409));wl(e,t,null,null)};kl.prototype.unmount=oa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dn(function(){wl(null,e,null,null)}),t[xt]=null}};function kl(e){this._internalRoot=e}kl.prototype.unstable_scheduleHydration=function(e){if(e){var t=$c();e={blockedOn:null,target:e,priority:t};for(var n=0;n<zt.length&&t!==0&&t<zt[n].priority;n++);zt.splice(n,0,e),n===0&&Rc(e)}};function sa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Nl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Nu(){}function dh(e,t,n,r,i){if(i){if(typeof r=="function"){var l=r;r=function(){var f=rl(o);l.call(f)}}var o=ef(t,r,e,0,null,!1,!1,"",Nu);return e._reactRootContainer=o,e[xt]=o.current,zr(e.nodeType===8?e.parentNode:e),dn(),o}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var a=r;r=function(){var f=rl(u);a.call(f)}}var u=ia(e,0,!1,null,null,!1,!1,"",Nu);return e._reactRootContainer=u,e[xt]=u.current,zr(e.nodeType===8?e.parentNode:e),dn(function(){wl(t,u,n,r)}),u}function jl(e,t,n,r,i){var l=n._reactRootContainer;if(l){var o=l;if(typeof i=="function"){var a=i;i=function(){var u=rl(o);a.call(u)}}wl(t,o,e,i)}else o=dh(n,t,e,i,r);return rl(o)}Tc=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=sr(t.pendingLanes);n!==0&&(Cs(t,n|1),Ie(t,te()),!(A&6)&&(Hn=te()+500,bt()))}break;case 13:dn(function(){var r=wt(e,1);if(r!==null){var i=je();nt(r,e,1,i)}}),la(e,1)}};Es=function(e){if(e.tag===13){var t=wt(e,134217728);if(t!==null){var n=je();nt(t,e,134217728,n)}la(e,134217728)}};Lc=function(e){if(e.tag===13){var t=Bt(e),n=wt(e,t);if(n!==null){var r=je();nt(n,e,t,r)}la(e,t)}};$c=function(){return H};Ic=function(e,t){var n=H;try{return H=e,t()}finally{H=n}};Co=function(e,t,n){switch(t){case"input":if(yo(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=ml(r);if(!i)throw Error(S(90));cc(r),yo(r,i)}}}break;case"textarea":fc(e,n);break;case"select":t=n.value,t!=null&&zn(e,!!n.multiple,t,!1)}};yc=ea;xc=dn;var fh={usingClientEntryPoint:!1,Events:[Wr,wn,ml,gc,_c,ea]},ir={findFiberByHostInstance:Zt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ph={bundleType:ir.bundleType,version:ir.version,rendererPackageName:ir.rendererPackageName,rendererConfig:ir.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Nt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Nc(e),e===null?null:e.stateNode},findFiberByHostInstance:ir.findFiberByHostInstance||ch,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var di=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!di.isDisabled&&di.supportsFiber)try{cl=di.inject(ph),dt=di}catch{}}Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=fh;Ue.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!sa(t))throw Error(S(200));return uh(e,t,null,n)};Ue.createRoot=function(e,t){if(!sa(e))throw Error(S(299));var n=!1,r="",i=tf;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=ia(e,1,!1,null,null,n,!1,r,i),e[xt]=t.current,zr(e.nodeType===8?e.parentNode:e),new oa(t)};Ue.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(S(188)):(e=Object.keys(e).join(","),Error(S(268,e)));return e=Nc(t),e=e===null?null:e.stateNode,e};Ue.flushSync=function(e){return dn(e)};Ue.hydrate=function(e,t,n){if(!Nl(t))throw Error(S(200));return jl(null,e,t,!0,n)};Ue.hydrateRoot=function(e,t,n){if(!sa(e))throw Error(S(405));var r=n!=null&&n.hydratedSources||null,i=!1,l="",o=tf;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=ef(t,null,e,1,n??null,i,!1,l,o),e[xt]=t.current,zr(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new kl(t)};Ue.render=function(e,t,n){if(!Nl(t))throw Error(S(200));return jl(null,e,t,!1,n)};Ue.unmountComponentAtNode=function(e){if(!Nl(e))throw Error(S(40));return e._reactRootContainer?(dn(function(){jl(null,null,e,!1,function(){e._reactRootContainer=null,e[xt]=null})}),!0):!1};Ue.unstable_batchedUpdates=ea;Ue.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Nl(n))throw Error(S(200));if(e==null||e._reactInternals===void 0)throw Error(S(38));return jl(e,t,n,!1,r)};Ue.version="18.3.1-next-f1338f8080-20240426";function nf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(nf)}catch(e){console.error(e)}}nf(),nc.exports=Ue;var mh=nc.exports,ju=mh;fo.createRoot=ju.createRoot,fo.hydrateRoot=ju.hydrateRoot;var Te=function(){return Te=Object.assign||function(t){for(var n,r=1,i=arguments.length;r<i;r++){n=arguments[r];for(var l in n)Object.prototype.hasOwnProperty.call(n,l)&&(t[l]=n[l])}return t},Te.apply(this,arguments)};function il(e,t,n){if(n||arguments.length===2)for(var r=0,i=t.length,l;r<i;r++)(l||!(r in t))&&(l||(l=Array.prototype.slice.call(t,0,r)),l[r]=t[r]);return e.concat(l||Array.prototype.slice.call(t))}var q="-ms-",yr="-moz-",B="-webkit-",rf="comm",Sl="rule",aa="decl",hh="@import",lf="@keyframes",vh="@layer",of=Math.abs,ua=String.fromCharCode,ls=Object.assign;function gh(e,t){return ue(e,0)^45?(((t<<2^ue(e,0))<<2^ue(e,1))<<2^ue(e,2))<<2^ue(e,3):0}function sf(e){return e.trim()}function mt(e,t){return(e=t.exec(e))?e[0]:e}function I(e,t,n){return e.replace(t,n)}function Pi(e,t,n){return e.indexOf(t,n)}function ue(e,t){return e.charCodeAt(t)|0}function Un(e,t,n){return e.slice(t,n)}function ut(e){return e.length}function af(e){return e.length}function ur(e,t){return t.push(e),e}function _h(e,t){return e.map(t).join("")}function Su(e,t){return e.filter(function(n){return!mt(n,t)})}var Cl=1,Vn=1,uf=0,Ye=0,re=0,Yn="";function El(e,t,n,r,i,l,o,a){return{value:e,root:t,parent:n,type:r,props:i,children:l,line:Cl,column:Vn,length:o,return:"",siblings:a}}function Ct(e,t){return ls(El("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function hn(e){for(;e.root;)e=Ct(e.root,{children:[e]});ur(e,e.siblings)}function yh(){return re}function xh(){return re=Ye>0?ue(Yn,--Ye):0,Vn--,re===10&&(Vn=1,Cl--),re}function rt(){return re=Ye<uf?ue(Yn,Ye++):0,Vn++,re===10&&(Vn=1,Cl++),re}function rn(){return ue(Yn,Ye)}function zi(){return Ye}function Pl(e,t){return Un(Yn,e,t)}function os(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function wh(e){return Cl=Vn=1,uf=ut(Yn=e),Ye=0,[]}function kh(e){return Yn="",e}function oo(e){return sf(Pl(Ye-1,ss(e===91?e+2:e===40?e+1:e)))}function Nh(e){for(;(re=rn())&&re<33;)rt();return os(e)>2||os(re)>3?"":" "}function jh(e,t){for(;--t&&rt()&&!(re<48||re>102||re>57&&re<65||re>70&&re<97););return Pl(e,zi()+(t<6&&rn()==32&&rt()==32))}function ss(e){for(;rt();)switch(re){case e:return Ye;case 34:case 39:e!==34&&e!==39&&ss(re);break;case 40:e===41&&ss(e);break;case 92:rt();break}return Ye}function Sh(e,t){for(;rt()&&e+re!==57;)if(e+re===84&&rn()===47)break;return"/*"+Pl(t,Ye-1)+"*"+ua(e===47?e:rt())}function Ch(e){for(;!os(rn());)rt();return Pl(e,Ye)}function Eh(e){return kh(Ti("",null,null,null,[""],e=wh(e),0,[0],e))}function Ti(e,t,n,r,i,l,o,a,u){for(var f=0,h=0,v=o,m=0,y=0,_=0,x=1,P=1,p=1,c=0,d="",g=i,N=l,j=r,w=d;P;)switch(_=c,c=rt()){case 40:if(_!=108&&ue(w,v-1)==58){Pi(w+=I(oo(c),"&","&\f"),"&\f",of(f?a[f-1]:0))!=-1&&(p=-1);break}case 34:case 39:case 91:w+=oo(c);break;case 9:case 10:case 13:case 32:w+=Nh(_);break;case 92:w+=jh(zi()-1,7);continue;case 47:switch(rn()){case 42:case 47:ur(Ph(Sh(rt(),zi()),t,n,u),u);break;default:w+="/"}break;case 123*x:a[f++]=ut(w)*p;case 125*x:case 59:case 0:switch(c){case 0:case 125:P=0;case 59+h:p==-1&&(w=I(w,/\f/g,"")),y>0&&ut(w)-v&&ur(y>32?Eu(w+";",r,n,v-1,u):Eu(I(w," ","")+";",r,n,v-2,u),u);break;case 59:w+=";";default:if(ur(j=Cu(w,t,n,f,h,i,a,d,g=[],N=[],v,l),l),c===123)if(h===0)Ti(w,t,j,j,g,l,v,a,N);else switch(m===99&&ue(w,3)===110?100:m){case 100:case 108:case 109:case 115:Ti(e,j,j,r&&ur(Cu(e,j,j,0,0,i,a,d,i,g=[],v,N),N),i,N,v,a,r?g:N);break;default:Ti(w,j,j,j,[""],N,0,a,N)}}f=h=y=0,x=p=1,d=w="",v=o;break;case 58:v=1+ut(w),y=_;default:if(x<1){if(c==123)--x;else if(c==125&&x++==0&&xh()==125)continue}switch(w+=ua(c),c*x){case 38:p=h>0?1:(w+="\f",-1);break;case 44:a[f++]=(ut(w)-1)*p,p=1;break;case 64:rn()===45&&(w+=oo(rt())),m=rn(),h=v=ut(d=w+=Ch(zi())),c++;break;case 45:_===45&&ut(w)==2&&(x=0)}}return l}function Cu(e,t,n,r,i,l,o,a,u,f,h,v){for(var m=i-1,y=i===0?l:[""],_=af(y),x=0,P=0,p=0;x<r;++x)for(var c=0,d=Un(e,m+1,m=of(P=o[x])),g=e;c<_;++c)(g=sf(P>0?y[c]+" "+d:I(d,/&\f/g,y[c])))&&(u[p++]=g);return El(e,t,n,i===0?Sl:a,u,f,h,v)}function Ph(e,t,n,r){return El(e,t,n,rf,ua(yh()),Un(e,2,-2),0,r)}function Eu(e,t,n,r,i){return El(e,t,n,aa,Un(e,0,r),Un(e,r+1,-1),r,i)}function cf(e,t,n){switch(gh(e,t)){case 5103:return B+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return B+e+e;case 4789:return yr+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return B+e+yr+e+q+e+e;case 5936:switch(ue(e,t+11)){case 114:return B+e+q+I(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return B+e+q+I(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return B+e+q+I(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return B+e+q+e+e;case 6165:return B+e+q+"flex-"+e+e;case 5187:return B+e+I(e,/(\w+).+(:[^]+)/,B+"box-$1$2"+q+"flex-$1$2")+e;case 5443:return B+e+q+"flex-item-"+I(e,/flex-|-self/g,"")+(mt(e,/flex-|baseline/)?"":q+"grid-row-"+I(e,/flex-|-self/g,""))+e;case 4675:return B+e+q+"flex-line-pack"+I(e,/align-content|flex-|-self/g,"")+e;case 5548:return B+e+q+I(e,"shrink","negative")+e;case 5292:return B+e+q+I(e,"basis","preferred-size")+e;case 6060:return B+"box-"+I(e,"-grow","")+B+e+q+I(e,"grow","positive")+e;case 4554:return B+I(e,/([^-])(transform)/g,"$1"+B+"$2")+e;case 6187:return I(I(I(e,/(zoom-|grab)/,B+"$1"),/(image-set)/,B+"$1"),e,"")+e;case 5495:case 3959:return I(e,/(image-set\([^]*)/,B+"$1$`$1");case 4968:return I(I(e,/(.+:)(flex-)?(.*)/,B+"box-pack:$3"+q+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+B+e+e;case 4200:if(!mt(e,/flex-|baseline/))return q+"grid-column-align"+Un(e,t)+e;break;case 2592:case 3360:return q+I(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(r,i){return t=i,mt(r.props,/grid-\w+-end/)})?~Pi(e+(n=n[t].value),"span",0)?e:q+I(e,"-start","")+e+q+"grid-row-span:"+(~Pi(n,"span",0)?mt(n,/\d+/):+mt(n,/\d+/)-+mt(e,/\d+/))+";":q+I(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(r){return mt(r.props,/grid-\w+-start/)})?e:q+I(I(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return I(e,/(.+)-inline(.+)/,B+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ut(e)-1-t>6)switch(ue(e,t+1)){case 109:if(ue(e,t+4)!==45)break;case 102:return I(e,/(.+:)(.+)-([^]+)/,"$1"+B+"$2-$3$1"+yr+(ue(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~Pi(e,"stretch",0)?cf(I(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return I(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,i,l,o,a,u,f){return q+i+":"+l+f+(o?q+i+"-span:"+(a?u:+u-+l)+f:"")+e});case 4949:if(ue(e,t+6)===121)return I(e,":",":"+B)+e;break;case 6444:switch(ue(e,ue(e,14)===45?18:11)){case 120:return I(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+B+(ue(e,14)===45?"inline-":"")+"box$3$1"+B+"$2$3$1"+q+"$2box$3")+e;case 100:return I(e,":",":"+q)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return I(e,"scroll-","scroll-snap-")+e}return e}function ll(e,t){for(var n="",r=0;r<e.length;r++)n+=t(e[r],r,e,t)||"";return n}function zh(e,t,n,r){switch(e.type){case vh:if(e.children.length)break;case hh:case aa:return e.return=e.return||e.value;case rf:return"";case lf:return e.return=e.value+"{"+ll(e.children,r)+"}";case Sl:if(!ut(e.value=e.props.join(",")))return""}return ut(n=ll(e.children,r))?e.return=e.value+"{"+n+"}":""}function Th(e){var t=af(e);return function(n,r,i,l){for(var o="",a=0;a<t;a++)o+=e[a](n,r,i,l)||"";return o}}function Lh(e){return function(t){t.root||(t=t.return)&&e(t)}}function $h(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case aa:e.return=cf(e.value,e.length,n);return;case lf:return ll([Ct(e,{value:I(e.value,"@","@"+B)})],r);case Sl:if(e.length)return _h(n=e.props,function(i){switch(mt(i,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":hn(Ct(e,{props:[I(i,/:(read-\w+)/,":"+yr+"$1")]})),hn(Ct(e,{props:[i]})),ls(e,{props:Su(n,r)});break;case"::placeholder":hn(Ct(e,{props:[I(i,/:(plac\w+)/,":"+B+"input-$1")]})),hn(Ct(e,{props:[I(i,/:(plac\w+)/,":"+yr+"$1")]})),hn(Ct(e,{props:[I(i,/:(plac\w+)/,q+"input-$1")]})),hn(Ct(e,{props:[i]})),ls(e,{props:Su(n,r)});break}return""})}}var Ih={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},De={},Wn=typeof process<"u"&&De!==void 0&&(De.REACT_APP_SC_ATTR||De.SC_ATTR)||"data-styled",df="active",ff="data-styled-version",zl="6.1.12",ca=`/*!sc*/
`,ol=typeof window<"u"&&"HTMLElement"in window,Rh=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&De!==void 0&&De.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&De.REACT_APP_SC_DISABLE_SPEEDY!==""?De.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&De.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&De!==void 0&&De.SC_DISABLE_SPEEDY!==void 0&&De.SC_DISABLE_SPEEDY!==""&&De.SC_DISABLE_SPEEDY!=="false"&&De.SC_DISABLE_SPEEDY),Tl=Object.freeze([]),qn=Object.freeze({});function Mh(e,t,n){return n===void 0&&(n=qn),e.theme!==n.theme&&e.theme||t||n.theme}var pf=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),Dh=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Oh=/(^-|-$)/g;function Pu(e){return e.replace(Dh,"-").replace(Oh,"")}var Fh=/(a)(d)/gi,fi=52,zu=function(e){return String.fromCharCode(e+(e>25?39:97))};function as(e){var t,n="";for(t=Math.abs(e);t>fi;t=t/fi|0)n=zu(t%fi)+n;return(zu(t%fi)+n).replace(Fh,"$1-$2")}var so,mf=5381,Pn=function(e,t){for(var n=t.length;n;)e=33*e^t.charCodeAt(--n);return e},hf=function(e){return Pn(mf,e)};function Ah(e){return as(hf(e)>>>0)}function Bh(e){return e.displayName||e.name||"Component"}function ao(e){return typeof e=="string"&&!0}var vf=typeof Symbol=="function"&&Symbol.for,gf=vf?Symbol.for("react.memo"):60115,Hh=vf?Symbol.for("react.forward_ref"):60112,Uh={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},Vh={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},_f={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Wh=((so={})[Hh]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},so[gf]=_f,so);function Tu(e){return("type"in(t=e)&&t.type.$$typeof)===gf?_f:"$$typeof"in e?Wh[e.$$typeof]:Uh;var t}var qh=Object.defineProperty,bh=Object.getOwnPropertyNames,Lu=Object.getOwnPropertySymbols,Qh=Object.getOwnPropertyDescriptor,Gh=Object.getPrototypeOf,$u=Object.prototype;function yf(e,t,n){if(typeof t!="string"){if($u){var r=Gh(t);r&&r!==$u&&yf(e,r,n)}var i=bh(t);Lu&&(i=i.concat(Lu(t)));for(var l=Tu(e),o=Tu(t),a=0;a<i.length;++a){var u=i[a];if(!(u in Vh||n&&n[u]||o&&u in o||l&&u in l)){var f=Qh(t,u);try{qh(e,u,f)}catch{}}}}return e}function bn(e){return typeof e=="function"}function da(e){return typeof e=="object"&&"styledComponentId"in e}function en(e,t){return e&&t?"".concat(e," ").concat(t):e||t||""}function Iu(e,t){if(e.length===0)return"";for(var n=e[0],r=1;r<e.length;r++)n+=e[r];return n}function Fr(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function us(e,t,n){if(n===void 0&&(n=!1),!n&&!Fr(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(var r=0;r<t.length;r++)e[r]=us(e[r],t[r]);else if(Fr(t))for(var r in t)e[r]=us(e[r],t[r]);return e}function fa(e,t){Object.defineProperty(e,"toString",{value:t})}function br(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(e," for more information.").concat(t.length>0?" Args: ".concat(t.join(", ")):""))}var Kh=function(){function e(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t}return e.prototype.indexOfGroup=function(t){for(var n=0,r=0;r<t;r++)n+=this.groupSizes[r];return n},e.prototype.insertRules=function(t,n){if(t>=this.groupSizes.length){for(var r=this.groupSizes,i=r.length,l=i;t>=l;)if((l<<=1)<0)throw br(16,"".concat(t));this.groupSizes=new Uint32Array(l),this.groupSizes.set(r),this.length=l;for(var o=i;o<l;o++)this.groupSizes[o]=0}for(var a=this.indexOfGroup(t+1),u=(o=0,n.length);o<u;o++)this.tag.insertRule(a,n[o])&&(this.groupSizes[t]++,a++)},e.prototype.clearGroup=function(t){if(t<this.length){var n=this.groupSizes[t],r=this.indexOfGroup(t),i=r+n;this.groupSizes[t]=0;for(var l=r;l<i;l++)this.tag.deleteRule(r)}},e.prototype.getGroup=function(t){var n="";if(t>=this.length||this.groupSizes[t]===0)return n;for(var r=this.groupSizes[t],i=this.indexOfGroup(t),l=i+r,o=i;o<l;o++)n+="".concat(this.tag.getRule(o)).concat(ca);return n},e}(),Li=new Map,sl=new Map,$i=1,pi=function(e){if(Li.has(e))return Li.get(e);for(;sl.has($i);)$i++;var t=$i++;return Li.set(e,t),sl.set(t,e),t},Yh=function(e,t){$i=t+1,Li.set(e,t),sl.set(t,e)},Zh="style[".concat(Wn,"][").concat(ff,'="').concat(zl,'"]'),Xh=new RegExp("^".concat(Wn,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),Jh=function(e,t,n){for(var r,i=n.split(","),l=0,o=i.length;l<o;l++)(r=i[l])&&e.registerName(t,r)},e1=function(e,t){for(var n,r=((n=t.textContent)!==null&&n!==void 0?n:"").split(ca),i=[],l=0,o=r.length;l<o;l++){var a=r[l].trim();if(a){var u=a.match(Xh);if(u){var f=0|parseInt(u[1],10),h=u[2];f!==0&&(Yh(h,f),Jh(e,h,u[3]),e.getTag().insertRules(f,i)),i.length=0}else i.push(a)}}},Ru=function(e){for(var t=document.querySelectorAll(Zh),n=0,r=t.length;n<r;n++){var i=t[n];i&&i.getAttribute(Wn)!==df&&(e1(e,i),i.parentNode&&i.parentNode.removeChild(i))}};function t1(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var xf=function(e){var t=document.head,n=e||t,r=document.createElement("style"),i=function(a){var u=Array.from(a.querySelectorAll("style[".concat(Wn,"]")));return u[u.length-1]}(n),l=i!==void 0?i.nextSibling:null;r.setAttribute(Wn,df),r.setAttribute(ff,zl);var o=t1();return o&&r.setAttribute("nonce",o),n.insertBefore(r,l),r},n1=function(){function e(t){this.element=xf(t),this.element.appendChild(document.createTextNode("")),this.sheet=function(n){if(n.sheet)return n.sheet;for(var r=document.styleSheets,i=0,l=r.length;i<l;i++){var o=r[i];if(o.ownerNode===n)return o}throw br(17)}(this.element),this.length=0}return e.prototype.insertRule=function(t,n){try{return this.sheet.insertRule(n,t),this.length++,!0}catch{return!1}},e.prototype.deleteRule=function(t){this.sheet.deleteRule(t),this.length--},e.prototype.getRule=function(t){var n=this.sheet.cssRules[t];return n&&n.cssText?n.cssText:""},e}(),r1=function(){function e(t){this.element=xf(t),this.nodes=this.element.childNodes,this.length=0}return e.prototype.insertRule=function(t,n){if(t<=this.length&&t>=0){var r=document.createTextNode(n);return this.element.insertBefore(r,this.nodes[t]||null),this.length++,!0}return!1},e.prototype.deleteRule=function(t){this.element.removeChild(this.nodes[t]),this.length--},e.prototype.getRule=function(t){return t<this.length?this.nodes[t].textContent:""},e}(),i1=function(){function e(t){this.rules=[],this.length=0}return e.prototype.insertRule=function(t,n){return t<=this.length&&(this.rules.splice(t,0,n),this.length++,!0)},e.prototype.deleteRule=function(t){this.rules.splice(t,1),this.length--},e.prototype.getRule=function(t){return t<this.length?this.rules[t]:""},e}(),Mu=ol,l1={isServer:!ol,useCSSOMInjection:!Rh},wf=function(){function e(t,n,r){t===void 0&&(t=qn),n===void 0&&(n={});var i=this;this.options=Te(Te({},l1),t),this.gs=n,this.names=new Map(r),this.server=!!t.isServer,!this.server&&ol&&Mu&&(Mu=!1,Ru(this)),fa(this,function(){return function(l){for(var o=l.getTag(),a=o.length,u="",f=function(v){var m=function(p){return sl.get(p)}(v);if(m===void 0)return"continue";var y=l.names.get(m),_=o.getGroup(v);if(y===void 0||!y.size||_.length===0)return"continue";var x="".concat(Wn,".g").concat(v,'[id="').concat(m,'"]'),P="";y!==void 0&&y.forEach(function(p){p.length>0&&(P+="".concat(p,","))}),u+="".concat(_).concat(x,'{content:"').concat(P,'"}').concat(ca)},h=0;h<a;h++)f(h);return u}(i)})}return e.registerId=function(t){return pi(t)},e.prototype.rehydrate=function(){!this.server&&ol&&Ru(this)},e.prototype.reconstructWithOptions=function(t,n){return n===void 0&&(n=!0),new e(Te(Te({},this.options),t),this.gs,n&&this.names||void 0)},e.prototype.allocateGSInstance=function(t){return this.gs[t]=(this.gs[t]||0)+1},e.prototype.getTag=function(){return this.tag||(this.tag=(t=function(n){var r=n.useCSSOMInjection,i=n.target;return n.isServer?new i1(i):r?new n1(i):new r1(i)}(this.options),new Kh(t)));var t},e.prototype.hasNameForId=function(t,n){return this.names.has(t)&&this.names.get(t).has(n)},e.prototype.registerName=function(t,n){if(pi(t),this.names.has(t))this.names.get(t).add(n);else{var r=new Set;r.add(n),this.names.set(t,r)}},e.prototype.insertRules=function(t,n,r){this.registerName(t,n),this.getTag().insertRules(pi(t),r)},e.prototype.clearNames=function(t){this.names.has(t)&&this.names.get(t).clear()},e.prototype.clearRules=function(t){this.getTag().clearGroup(pi(t)),this.clearNames(t)},e.prototype.clearTag=function(){this.tag=void 0},e}(),o1=/&/g,s1=/^\s*\/\/.*$/gm;function kf(e,t){return e.map(function(n){return n.type==="rule"&&(n.value="".concat(t," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(t," ")),n.props=n.props.map(function(r){return"".concat(t," ").concat(r)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=kf(n.children,t)),n})}function a1(e){var t,n,r,i=qn,l=i.options,o=l===void 0?qn:l,a=i.plugins,u=a===void 0?Tl:a,f=function(m,y,_){return _.startsWith(n)&&_.endsWith(n)&&_.replaceAll(n,"").length>0?".".concat(t):m},h=u.slice();h.push(function(m){m.type===Sl&&m.value.includes("&")&&(m.props[0]=m.props[0].replace(o1,n).replace(r,f))}),o.prefix&&h.push($h),h.push(zh);var v=function(m,y,_,x){y===void 0&&(y=""),_===void 0&&(_=""),x===void 0&&(x="&"),t=x,n=y,r=new RegExp("\\".concat(n,"\\b"),"g");var P=m.replace(s1,""),p=Eh(_||y?"".concat(_," ").concat(y," { ").concat(P," }"):P);o.namespace&&(p=kf(p,o.namespace));var c=[];return ll(p,Th(h.concat(Lh(function(d){return c.push(d)})))),c};return v.hash=u.length?u.reduce(function(m,y){return y.name||br(15),Pn(m,y.name)},mf).toString():"",v}var u1=new wf,cs=a1(),Nf=F.createContext({shouldForwardProp:void 0,styleSheet:u1,stylis:cs});Nf.Consumer;F.createContext(void 0);function Du(){return M.useContext(Nf)}var c1=function(){function e(t,n){var r=this;this.inject=function(i,l){l===void 0&&(l=cs);var o=r.name+l.hash;i.hasNameForId(r.id,o)||i.insertRules(r.id,o,l(r.rules,o,"@keyframes"))},this.name=t,this.id="sc-keyframes-".concat(t),this.rules=n,fa(this,function(){throw br(12,String(r.name))})}return e.prototype.getName=function(t){return t===void 0&&(t=cs),this.name+t.hash},e}(),d1=function(e){return e>="A"&&e<="Z"};function Ou(e){for(var t="",n=0;n<e.length;n++){var r=e[n];if(n===1&&r==="-"&&e[0]==="-")return e;d1(r)?t+="-"+r.toLowerCase():t+=r}return t.startsWith("ms-")?"-"+t:t}var jf=function(e){return e==null||e===!1||e===""},Sf=function(e){var t,n,r=[];for(var i in e){var l=e[i];e.hasOwnProperty(i)&&!jf(l)&&(Array.isArray(l)&&l.isCss||bn(l)?r.push("".concat(Ou(i),":"),l,";"):Fr(l)?r.push.apply(r,il(il(["".concat(i," {")],Sf(l),!1),["}"],!1)):r.push("".concat(Ou(i),": ").concat((t=i,(n=l)==null||typeof n=="boolean"||n===""?"":typeof n!="number"||n===0||t in Ih||t.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return r};function ln(e,t,n,r){if(jf(e))return[];if(da(e))return[".".concat(e.styledComponentId)];if(bn(e)){if(!bn(l=e)||l.prototype&&l.prototype.isReactComponent||!t)return[e];var i=e(t);return ln(i,t,n,r)}var l;return e instanceof c1?n?(e.inject(n,r),[e.getName(r)]):[e]:Fr(e)?Sf(e):Array.isArray(e)?Array.prototype.concat.apply(Tl,e.map(function(o){return ln(o,t,n,r)})):[e.toString()]}function f1(e){for(var t=0;t<e.length;t+=1){var n=e[t];if(bn(n)&&!da(n))return!1}return!0}var p1=hf(zl),m1=function(){function e(t,n,r){this.rules=t,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&f1(t),this.componentId=n,this.baseHash=Pn(p1,n),this.baseStyle=r,wf.registerId(n)}return e.prototype.generateAndInjectStyles=function(t,n,r){var i=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,n,r):"";if(this.isStatic&&!r.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))i=en(i,this.staticRulesId);else{var l=Iu(ln(this.rules,t,n,r)),o=as(Pn(this.baseHash,l)>>>0);if(!n.hasNameForId(this.componentId,o)){var a=r(l,".".concat(o),void 0,this.componentId);n.insertRules(this.componentId,o,a)}i=en(i,o),this.staticRulesId=o}else{for(var u=Pn(this.baseHash,r.hash),f="",h=0;h<this.rules.length;h++){var v=this.rules[h];if(typeof v=="string")f+=v;else if(v){var m=Iu(ln(v,t,n,r));u=Pn(u,m+h),f+=m}}if(f){var y=as(u>>>0);n.hasNameForId(this.componentId,y)||n.insertRules(this.componentId,y,r(f,".".concat(y),void 0,this.componentId)),i=en(i,y)}}return i},e}(),Cf=F.createContext(void 0);Cf.Consumer;var uo={};function h1(e,t,n){var r=da(e),i=e,l=!ao(e),o=t.attrs,a=o===void 0?Tl:o,u=t.componentId,f=u===void 0?function(g,N){var j=typeof g!="string"?"sc":Pu(g);uo[j]=(uo[j]||0)+1;var w="".concat(j,"-").concat(Ah(zl+j+uo[j]));return N?"".concat(N,"-").concat(w):w}(t.displayName,t.parentComponentId):u,h=t.displayName,v=h===void 0?function(g){return ao(g)?"styled.".concat(g):"Styled(".concat(Bh(g),")")}(e):h,m=t.displayName&&t.componentId?"".concat(Pu(t.displayName),"-").concat(t.componentId):t.componentId||f,y=r&&i.attrs?i.attrs.concat(a).filter(Boolean):a,_=t.shouldForwardProp;if(r&&i.shouldForwardProp){var x=i.shouldForwardProp;if(t.shouldForwardProp){var P=t.shouldForwardProp;_=function(g,N){return x(g,N)&&P(g,N)}}else _=x}var p=new m1(n,m,r?i.componentStyle:void 0);function c(g,N){return function(j,w,k){var T=j.attrs,L=j.componentStyle,G=j.defaultProps,ve=j.foldedComponentIds,Ee=j.styledComponentId,Me=j.target,lt=F.useContext(Cf),ot=Du(),de=j.shouldForwardProp||ot.shouldForwardProp,C=Mh(w,lt,G)||qn,z=function(le,ee,we){for(var Qt,Gt=Te(Te({},ee),{className:void 0,theme:we}),Il=0;Il<le.length;Il+=1){var Gr=bn(Qt=le[Il])?Qt(Gt):Qt;for(var jt in Gr)Gt[jt]=jt==="className"?en(Gt[jt],Gr[jt]):jt==="style"?Te(Te({},Gt[jt]),Gr[jt]):Gr[jt]}return ee.className&&(Gt.className=en(Gt.className,ee.className)),Gt}(T,w,C),$=z.as||Me,O={};for(var R in z)z[R]===void 0||R[0]==="$"||R==="as"||R==="theme"&&z.theme===C||(R==="forwardedAs"?O.as=z.forwardedAs:de&&!de(R,$)||(O[R]=z[R]));var ne=function(le,ee){var we=Du(),Qt=le.generateAndInjectStyles(ee,we.styleSheet,we.stylis);return Qt}(L,z),K=en(ve,Ee);return ne&&(K+=" "+ne),z.className&&(K+=" "+z.className),O[ao($)&&!pf.has($)?"class":"className"]=K,O.ref=k,M.createElement($,O)}(d,g,N)}c.displayName=v;var d=F.forwardRef(c);return d.attrs=y,d.componentStyle=p,d.displayName=v,d.shouldForwardProp=_,d.foldedComponentIds=r?en(i.foldedComponentIds,i.styledComponentId):"",d.styledComponentId=m,d.target=r?i.target:e,Object.defineProperty(d,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(g){this._foldedDefaultProps=r?function(N){for(var j=[],w=1;w<arguments.length;w++)j[w-1]=arguments[w];for(var k=0,T=j;k<T.length;k++)us(N,T[k],!0);return N}({},i.defaultProps,g):g}}),fa(d,function(){return".".concat(d.styledComponentId)}),l&&yf(d,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),d}function Fu(e,t){for(var n=[e[0]],r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var Au=function(e){return Object.assign(e,{isCss:!0})};function v1(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];if(bn(e)||Fr(e))return Au(ln(Fu(Tl,il([e],t,!0))));var r=e;return t.length===0&&r.length===1&&typeof r[0]=="string"?ln(r):Au(ln(Fu(r,t)))}function ds(e,t,n){if(n===void 0&&(n=qn),!t)throw br(1,t);var r=function(i){for(var l=[],o=1;o<arguments.length;o++)l[o-1]=arguments[o];return e(t,n,v1.apply(void 0,il([i],l,!1)))};return r.attrs=function(i){return ds(e,t,Te(Te({},n),{attrs:Array.prototype.concat(n.attrs,i).filter(Boolean)}))},r.withConfig=function(i){return ds(e,t,Te(Te({},n),i))},r}var Ef=function(e){return ds(h1,e)},Re=Ef;pf.forEach(function(e){Re[e]=Ef(e)});const Pf=Re.div`
.about__container {
    grid-template-columns: repeat(2, 1fr);
    align-items: center;
    column-gap: 4rem;
}

.about__img {
    width: 350px;
    border-radius: 1.5rem;
    justify-self: center;
}

.about__info {
    grid-template-columns: repeat(3, 140px);
    gap: 0.5rem;
    margin-bottom: var(--mb-2);
}

.about__box {
    background-color: var(--container-color);
    border: 1px solid var(--leaf-border);
    border-radius: 0.75rem;
    text-align: center;
    padding: 1rem 1.25rem;
    box-shadow: var(--card-shadow);
}

.about__icon {
    font-size: 1.5rem;
    color: var(--title-color);
    margin-bottom: var(--mb-0-5);
    margin-top: var(--mb-0-25);
}

.about__title{
    font-size: var(--small-font-size);
    font-weight: var(--font-medium);
}

.about__subtitle{
    font-size: var(--tiny-font-size);
}

.about__description{
    padding: 0 4rem 0 0;
    margin-bottom: var(--mb-2-5);
}

@media screen and (max-width: 992px) {

    .about__container{
        grid-template-columns: 1fr;
        row-gap: 2.5rem;
    }
    
    .about__img{
        width:220px;
    }

    .about__box{
        padding:0 0.75rem 0.5rem;
    }

    .about__data{
        text-align: center;
    }

    .about__info{
        justify-content: center;
    }

    .about__description{
        padding:0 5rem;
        margin-bottom: 2rem;
    }
  }
  

  @media screen and (max-width: 576px) {
    .about__info{
        grid-template-columns: repeat(2, 1fr);
    }

    .about__description{
        padding: 0;
    }
  }
  
  @media screen and (max-width: 350px) {
        body{
            margin: 0 0 var(--header-height);
        }

        .section{
            padding: 2rem 0 4rem;
        }

        .section__subtitle{
            margin-bottom: var(--mb-3);
        }
  }
  
`,g1="/assets/about-BU1jaHu3.jpeg",_1=()=>s.jsx(Pf,{children:s.jsxs("div",{className:"about__info grid",children:[s.jsxs("div",{className:"about__box",children:[s.jsx("i",{className:"bx bx-award about__icon"}),s.jsx("h3",{className:"about__title",children:"Academic Focus"}),s.jsx("span",{className:"about__subtitle",children:"M.Sc. Horticulture"})]}),s.jsxs("div",{className:"about__box",children:[s.jsx("i",{className:"bx bx-briefcase-alt about__icon"}),s.jsx("h3",{className:"about__title",children:"Core Interests"}),s.jsx("span",{className:"about__subtitle",children:"Floriculture & Bonsai"})]}),s.jsxs("div",{className:"about__box",children:[s.jsx("i",{className:"bx bx-support about__icon"}),s.jsx("h3",{className:"about__title",children:"Location"}),s.jsx("span",{className:"about__subtitle",children:"Gujarat, India"})]})]})}),y1=()=>s.jsx(Pf,{children:s.jsxs("section",{className:"about section",id:"about",children:[s.jsx("h2",{className:"section__title",children:"About Darshita"}),s.jsx("span",{className:"section__subtitle",children:"Horticulture & Floriculture Enthusiast"}),s.jsxs("div",{className:"about__container container grid",children:[s.jsx("img",{src:g1,alt:"",className:"about__img"}),s.jsxs("div",{className:"about__data",children:[s.jsx(_1,{}),s.jsx("p",{className:"about__description",children:"Passionate horticulture professional with a B.Sc. in Botany and currently pursuing an M.Sc. in Horticulture Science and Garden Management. Skilled in gardening, kitchen gardening, plant consultancy, flower cultivation, cactus grafting, and sustainable plant care practices."}),s.jsxs("a",{download:!0,href:"/darshita%20cv.pdf",className:"button button--flex",children:["Download CV",s.jsxs("svg",{className:"button__icon",xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",children:[s.jsx("path",{d:"M15.25 22.7502H9.25C3.82 22.7502 1.5 20.4302 1.5 15.0002V9.00024C1.5 3.57024 3.82 1.25024 9.25 1.25024H14.25C14.66 1.25024 15 1.59024 15 2.00024C15 2.41024 14.66 2.75024 14.25 2.75024H9.25C4.64 2.75024 3 4.39024 3 9.00024V15.0002C3 19.6102 4.64 21.2502 9.25 21.2502H15.25C19.86 21.2502 21.5 19.6102 21.5 15.0002V10.0002C21.5 9.59024 21.84 9.25024 22.25 9.25024C22.66 9.25024 23 9.59024 23 10.0002V15.0002C23 20.4302 20.68 22.7502 15.25 22.7502Z",fill:"var(--container-color)"}),s.jsx("path",{d:"M22.25 10.7502H18.25C14.83 10.7502 13.5 9.42023 13.5 6.00023V2.00023C13.5 1.70023 13.68 1.42023 13.96 1.31023C14.24 1.19023 14.56 1.26023 14.78 1.47023L22.78 9.47023C22.99 9.68023 23.06 10.0102 22.94 10.2902C22.82 10.5702 22.55 10.7502 22.25 10.7502ZM15 3.81023V6.00023C15 8.58023 15.67 9.25023 18.25 9.25023H20.44L15 3.81023Z",fill:"var(--container-color)"}),s.jsx("path",{d:"M13.25 13.7502H7.25C6.84 13.7502 6.5 13.4102 6.5 13.0002C6.5 12.5902 6.84 12.2502 7.25 12.2502H13.25C13.66 12.2502 14 12.5902 14 13.0002C14 13.4102 13.66 13.7502 13.25 13.7502Z",fill:"var(--container-color)"}),s.jsx("path",{d:"M11.25 17.7502H7.25C6.84 17.7502 6.5 17.4102 6.5 17.0002C6.5 16.5902 6.84 16.2502 7.25 16.2502H11.25C11.66 16.2502 12 16.5902 12 17.0002C12 17.4102 11.66 17.7502 11.25 17.7502Z",fill:"var(--container-color)"})]})]})]})]})]})}),x1=Re.div`
    .contact__container {
    grid-template-columns: repeat(2, max-content);
    justify-content: center;
    column-gap: 6rem;
    padding-bottom: 3rem;
    }

    .contact__title{
        text-align: center;
        font-size: var(--h3-font-size);
        font-weight: var(--font-medium);
        margin-bottom: var(--mb-1-5);
    }

    .contact__info {
        display: grid;
        row-gap: 1rem;
        grid-template-columns: 300px;
    }

    .contact__card{
        background-color: var(--container-color);
        border: 1px solid var(--leaf-border);
        padding: 1rem;
        border-radius: 0.75rem;
        text-align: center;
        box-shadow: var(--card-shadow);
    }

    .contact__card-icon{
        font-size: 2rem;
        color: var(--title-color);
        margin-bottom: var(--mb-0-25);
    }

    .contact__card-title,
    .contact__card-data {
        font-size: var(--small-font-size);
    }

    .contact__card-title {
        font-weight: var(--font-medium);
    }

    .contact__card-data {
        display: block;
        margin-bottom: var(--mb-0-75);
    }

    .contact__button{
        color: var(--accent-color);
        font-size: var(--small-font-size);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        column-gap: 0.25rem;
    }

    .contact__button-icon{
        font-size: 1rem;
        transition: 0.3s;
    }

    .contact__button-icon:hover .contact__button-icon{
        transform: translate(0.25rem);
    }


    .contact__form {
        width: 360px;
    }

    .contact__form-div{
        position: relative;
        margin-bottom: var(--mb-2);
        height: 4rem;
    }

    .contact__form-input{
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border: 2px solid var(--leaf-border);
        background: none;
        color: var(--text-color);
        outline: none;
        border-radius: 0.75rem;
        z-index: 1;
        padding: 1.5rem;
    }

    .contact__form-tag{
        position: absolute;
        top: -0.75rem;
        left: 1.25rem;
        font-size: var(--smaller-font-size);
        padding: 0.25rem;
        background-color: var(--body-color);
        z-index: 10;
    }

    .contact__form-area{
        height: 11rem;
        
    }

    .contact__form-area textarea{
        resize: none;
    }

    .button__icon{
    position:relative !important; 
    top:5px;
    margin-left: var(--mb-0-25);
    }

 @media screen and (max-width: 992px) {
    .contact__container{
        column-gap: 3rem;
    }
}

/* For medium devices */
@media screen and (max-width: 768px) {
    .contact__container{
        grid-template-columns: 1fr;
        row-gap: 3rem;
    }

    .contact__info{
        justify-content: center;
    }

    .contact__form{
        margin: 0 auto;
    }
}

@media screen and (max-width: 576px) {
    .contact__info{
        grid-template-columns: 1fr;
    }

    .contact__form{
        width: 100%;
    }

    .button{
        position: relative;
        left: 16%;
    }
}

/* For small devices */
@media screen and (max-width: 350px) {
  
}

`;class Qr{constructor(t=0,n="Network Error"){this.status=t,this.text=n}}const w1=()=>{if(!(typeof localStorage>"u"))return{get:e=>Promise.resolve(localStorage.getItem(e)),set:(e,t)=>Promise.resolve(localStorage.setItem(e,t)),remove:e=>Promise.resolve(localStorage.removeItem(e))}},pe={origin:"https://api.emailjs.com",blockHeadless:!1,storageProvider:w1()},pa=e=>e?typeof e=="string"?{publicKey:e}:e.toString()==="[object Object]"?e:{}:{},k1=(e,t="https://api.emailjs.com")=>{if(!e)return;const n=pa(e);pe.publicKey=n.publicKey,pe.blockHeadless=n.blockHeadless,pe.storageProvider=n.storageProvider,pe.blockList=n.blockList,pe.limitRate=n.limitRate,pe.origin=n.origin||t},zf=async(e,t,n={})=>{const r=await fetch(pe.origin+e,{method:"POST",headers:n,body:t}),i=await r.text(),l=new Qr(r.status,i);if(r.ok)return l;throw l},Tf=(e,t,n)=>{if(!e||typeof e!="string")throw"The public key is required. Visit https://dashboard.emailjs.com/admin/account";if(!t||typeof t!="string")throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!n||typeof n!="string")throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"},N1=e=>{if(e&&e.toString()!=="[object Object]")throw"The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/"},Lf=e=>e.webdriver||!e.languages||e.languages.length===0,$f=()=>new Qr(451,"Unavailable For Headless Browser"),j1=(e,t)=>{if(!Array.isArray(e))throw"The BlockList list has to be an array";if(typeof t!="string")throw"The BlockList watchVariable has to be a string"},S1=e=>{var t;return!((t=e.list)!=null&&t.length)||!e.watchVariable},C1=(e,t)=>e instanceof FormData?e.get(t):e[t],If=(e,t)=>{if(S1(e))return!1;j1(e.list,e.watchVariable);const n=C1(t,e.watchVariable);return typeof n!="string"?!1:e.list.includes(n)},Rf=()=>new Qr(403,"Forbidden"),E1=(e,t)=>{if(typeof e!="number"||e<0)throw"The LimitRate throttle has to be a positive number";if(t&&typeof t!="string")throw"The LimitRate ID has to be a string"},P1=async(e,t,n)=>{const r=Number(await n.get(e)||0);return t-Date.now()+r},Mf=async(e,t,n)=>{if(!t.throttle||!n)return!1;E1(t.throttle,t.id);const r=t.id||e;return await P1(r,t.throttle,n)>0?!0:(await n.set(r,Date.now().toString()),!1)},Df=()=>new Qr(429,"Too Many Requests"),z1=async(e,t,n,r)=>{const i=pa(r),l=i.publicKey||pe.publicKey,o=i.blockHeadless||pe.blockHeadless,a=pe.storageProvider||i.storageProvider,u={...pe.blockList,...i.blockList},f={...pe.limitRate,...i.limitRate};return o&&Lf(navigator)?Promise.reject($f()):(Tf(l,e,t),N1(n),n&&If(u,n)?Promise.reject(Rf()):await Mf(location.pathname,f,a)?Promise.reject(Df()):zf("/api/v1.0/email/send",JSON.stringify({lib_version:"4.3.3",user_id:l,service_id:e,template_id:t,template_params:n}),{"Content-type":"application/json"}))},T1=e=>{if(!e||e.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of the form"},L1=e=>typeof e=="string"?document.querySelector(e):e,$1=async(e,t,n,r)=>{const i=pa(r),l=i.publicKey||pe.publicKey,o=i.blockHeadless||pe.blockHeadless,a=pe.storageProvider||i.storageProvider,u={...pe.blockList,...i.blockList},f={...pe.limitRate,...i.limitRate};if(o&&Lf(navigator))return Promise.reject($f());const h=L1(n);Tf(l,e,t),T1(h);const v=new FormData(h);return If(u,v)?Promise.reject(Rf()):await Mf(location.pathname,f,a)?Promise.reject(Df()):(v.append("lib_version","4.3.3"),v.append("service_id",e),v.append("template_id",t),v.append("user_id",l),zf("/api/v1.0/email/send-form",v))},I1={init:k1,send:z1,sendForm:$1,EmailJSResponseStatus:Qr};function Of(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=Of(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function It(){for(var e,t,n=0,r="",i=arguments.length;n<i;n++)(e=arguments[n])&&(t=Of(e))&&(r&&(r+=" "),r+=t);return r}const Ar=e=>typeof e=="number"&&!isNaN(e),on=e=>typeof e=="string",Ae=e=>typeof e=="function",Ii=e=>on(e)||Ae(e)?e:null,fs=e=>M.isValidElement(e)||on(e)||Ae(e)||Ar(e);function R1(e,t,n){n===void 0&&(n=300);const{scrollHeight:r,style:i}=e;requestAnimationFrame(()=>{i.minHeight="initial",i.height=r+"px",i.transition=`all ${n}ms`,requestAnimationFrame(()=>{i.height="0",i.padding="0",i.margin="0",setTimeout(t,n)})})}function Ll(e){let{enter:t,exit:n,appendPosition:r=!1,collapse:i=!0,collapseDuration:l=300}=e;return function(o){let{children:a,position:u,preventExitTransition:f,done:h,nodeRef:v,isIn:m,playToast:y}=o;const _=r?`${t}--${u}`:t,x=r?`${n}--${u}`:n,P=M.useRef(0);return M.useLayoutEffect(()=>{const p=v.current,c=_.split(" "),d=g=>{g.target===v.current&&(y(),p.removeEventListener("animationend",d),p.removeEventListener("animationcancel",d),P.current===0&&g.type!=="animationcancel"&&p.classList.remove(...c))};p.classList.add(...c),p.addEventListener("animationend",d),p.addEventListener("animationcancel",d)},[]),M.useEffect(()=>{const p=v.current,c=()=>{p.removeEventListener("animationend",c),i?R1(p,h,l):h()};m||(f?c():(P.current=1,p.className+=` ${x}`,p.addEventListener("animationend",c)))},[m]),F.createElement(F.Fragment,null,a)}}function Bu(e,t){return e!=null?{content:e.content,containerId:e.props.containerId,id:e.props.toastId,theme:e.props.theme,type:e.props.type,data:e.props.data||{},isLoading:e.props.isLoading,icon:e.props.icon,status:t}:{}}const Ne=new Map;let Br=[];const ps=new Set,M1=e=>ps.forEach(t=>t(e)),Ff=()=>Ne.size>0;function Af(e,t){var n;if(t)return!((n=Ne.get(t))==null||!n.isToastActive(e));let r=!1;return Ne.forEach(i=>{i.isToastActive(e)&&(r=!0)}),r}function Bf(e,t){fs(e)&&(Ff()||Br.push({content:e,options:t}),Ne.forEach(n=>{n.buildToast(e,t)}))}function Hu(e,t){Ne.forEach(n=>{t!=null&&t!=null&&t.containerId?(t==null?void 0:t.containerId)===n.id&&n.toggle(e,t==null?void 0:t.id):n.toggle(e,t==null?void 0:t.id)})}function D1(e){const{subscribe:t,getSnapshot:n,setProps:r}=M.useRef(function(l){const o=l.containerId||1;return{subscribe(a){const u=function(h,v,m){let y=1,_=0,x=[],P=[],p=[],c=v;const d=new Map,g=new Set,N=()=>{p=Array.from(d.values()),g.forEach(k=>k())},j=k=>{P=k==null?[]:P.filter(T=>T!==k),N()},w=k=>{const{toastId:T,onOpen:L,updateId:G,children:ve}=k.props,Ee=G==null;k.staleId&&d.delete(k.staleId),d.set(T,k),P=[...P,k.props.toastId].filter(Me=>Me!==k.staleId),N(),m(Bu(k,Ee?"added":"updated")),Ee&&Ae(L)&&L(M.isValidElement(ve)&&ve.props)};return{id:h,props:c,observe:k=>(g.add(k),()=>g.delete(k)),toggle:(k,T)=>{d.forEach(L=>{T!=null&&T!==L.props.toastId||Ae(L.toggle)&&L.toggle(k)})},removeToast:j,toasts:d,clearQueue:()=>{_-=x.length,x=[]},buildToast:(k,T)=>{if((R=>{let{containerId:ne,toastId:K,updateId:le}=R;const ee=ne?ne!==h:h!==1,we=d.has(K)&&le==null;return ee||we})(T))return;const{toastId:L,updateId:G,data:ve,staleId:Ee,delay:Me}=T,lt=()=>{j(L)},ot=G==null;ot&&_++;const de={...c,style:c.toastStyle,key:y++,...Object.fromEntries(Object.entries(T).filter(R=>{let[ne,K]=R;return K!=null})),toastId:L,updateId:G,data:ve,closeToast:lt,isIn:!1,className:Ii(T.className||c.toastClassName),bodyClassName:Ii(T.bodyClassName||c.bodyClassName),progressClassName:Ii(T.progressClassName||c.progressClassName),autoClose:!T.isLoading&&(C=T.autoClose,z=c.autoClose,C===!1||Ar(C)&&C>0?C:z),deleteToast(){const R=d.get(L),{onClose:ne,children:K}=R.props;Ae(ne)&&ne(M.isValidElement(K)&&K.props),m(Bu(R,"removed")),d.delete(L),_--,_<0&&(_=0),x.length>0?w(x.shift()):N()}};var C,z;de.closeButton=c.closeButton,T.closeButton===!1||fs(T.closeButton)?de.closeButton=T.closeButton:T.closeButton===!0&&(de.closeButton=!fs(c.closeButton)||c.closeButton);let $=k;M.isValidElement(k)&&!on(k.type)?$=M.cloneElement(k,{closeToast:lt,toastProps:de,data:ve}):Ae(k)&&($=k({closeToast:lt,toastProps:de,data:ve}));const O={content:$,props:de,staleId:Ee};c.limit&&c.limit>0&&_>c.limit&&ot?x.push(O):Ar(Me)?setTimeout(()=>{w(O)},Me):w(O)},setProps(k){c=k},setToggle:(k,T)=>{d.get(k).toggle=T},isToastActive:k=>P.some(T=>T===k),getSnapshot:()=>c.newestOnTop?p.reverse():p}}(o,l,M1);Ne.set(o,u);const f=u.observe(a);return Br.forEach(h=>Bf(h.content,h.options)),Br=[],()=>{f(),Ne.delete(o)}},setProps(a){var u;(u=Ne.get(o))==null||u.setProps(a)},getSnapshot(){var a;return(a=Ne.get(o))==null?void 0:a.getSnapshot()}}}(e)).current;r(e);const i=M.useSyncExternalStore(t,n,n);return{getToastToRender:function(l){if(!i)return[];const o=new Map;return i.forEach(a=>{const{position:u}=a.props;o.has(u)||o.set(u,[]),o.get(u).push(a)}),Array.from(o,a=>l(a[0],a[1]))},isToastActive:Af,count:i==null?void 0:i.length}}function O1(e){const[t,n]=M.useState(!1),[r,i]=M.useState(!1),l=M.useRef(null),o=M.useRef({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:a,pauseOnHover:u,closeToast:f,onClick:h,closeOnClick:v}=e;var m,y;function _(){n(!0)}function x(){n(!1)}function P(d){const g=l.current;o.canDrag&&g&&(o.didMove=!0,t&&x(),o.delta=e.draggableDirection==="x"?d.clientX-o.start:d.clientY-o.start,o.start!==d.clientX&&(o.canCloseOnClick=!1),g.style.transform=`translate3d(${e.draggableDirection==="x"?`${o.delta}px, var(--y)`:`0, calc(${o.delta}px + var(--y))`},0)`,g.style.opacity=""+(1-Math.abs(o.delta/o.removalDistance)))}function p(){document.removeEventListener("pointermove",P),document.removeEventListener("pointerup",p);const d=l.current;if(o.canDrag&&o.didMove&&d){if(o.canDrag=!1,Math.abs(o.delta)>o.removalDistance)return i(!0),e.closeToast(),void e.collapseAll();d.style.transition="transform 0.2s, opacity 0.2s",d.style.removeProperty("transform"),d.style.removeProperty("opacity")}}(y=Ne.get((m={id:e.toastId,containerId:e.containerId,fn:n}).containerId||1))==null||y.setToggle(m.id,m.fn),M.useEffect(()=>{if(e.pauseOnFocusLoss)return document.hasFocus()||x(),window.addEventListener("focus",_),window.addEventListener("blur",x),()=>{window.removeEventListener("focus",_),window.removeEventListener("blur",x)}},[e.pauseOnFocusLoss]);const c={onPointerDown:function(d){if(e.draggable===!0||e.draggable===d.pointerType){o.didMove=!1,document.addEventListener("pointermove",P),document.addEventListener("pointerup",p);const g=l.current;o.canCloseOnClick=!0,o.canDrag=!0,g.style.transition="none",e.draggableDirection==="x"?(o.start=d.clientX,o.removalDistance=g.offsetWidth*(e.draggablePercent/100)):(o.start=d.clientY,o.removalDistance=g.offsetHeight*(e.draggablePercent===80?1.5*e.draggablePercent:e.draggablePercent)/100)}},onPointerUp:function(d){const{top:g,bottom:N,left:j,right:w}=l.current.getBoundingClientRect();d.nativeEvent.type!=="touchend"&&e.pauseOnHover&&d.clientX>=j&&d.clientX<=w&&d.clientY>=g&&d.clientY<=N?x():_()}};return a&&u&&(c.onMouseEnter=x,e.stacked||(c.onMouseLeave=_)),v&&(c.onClick=d=>{h&&h(d),o.canCloseOnClick&&f()}),{playToast:_,pauseToast:x,isRunning:t,preventExitTransition:r,toastRef:l,eventHandlers:c}}function F1(e){let{delay:t,isRunning:n,closeToast:r,type:i="default",hide:l,className:o,style:a,controlledProgress:u,progress:f,rtl:h,isIn:v,theme:m}=e;const y=l||u&&f===0,_={...a,animationDuration:`${t}ms`,animationPlayState:n?"running":"paused"};u&&(_.transform=`scaleX(${f})`);const x=It("Toastify__progress-bar",u?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${m}`,`Toastify__progress-bar--${i}`,{"Toastify__progress-bar--rtl":h}),P=Ae(o)?o({rtl:h,type:i,defaultClassName:x}):It(x,o),p={[u&&f>=1?"onTransitionEnd":"onAnimationEnd"]:u&&f<1?null:()=>{v&&r()}};return F.createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":y},F.createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${m} Toastify__progress-bar--${i}`}),F.createElement("div",{role:"progressbar","aria-hidden":y?"true":"false","aria-label":"notification timer",className:P,style:_,...p}))}let A1=1;const Hf=()=>""+A1++;function B1(e){return e&&(on(e.toastId)||Ar(e.toastId))?e.toastId:Hf()}function xr(e,t){return Bf(e,t),t.toastId}function al(e,t){return{...t,type:t&&t.type||e,toastId:B1(t)}}function mi(e){return(t,n)=>xr(t,al(e,n))}function U(e,t){return xr(e,al("default",t))}U.loading=(e,t)=>xr(e,al("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...t})),U.promise=function(e,t,n){let r,{pending:i,error:l,success:o}=t;i&&(r=on(i)?U.loading(i,n):U.loading(i.render,{...n,...i}));const a={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},u=(h,v,m)=>{if(v==null)return void U.dismiss(r);const y={type:h,...a,...n,data:m},_=on(v)?{render:v}:v;return r?U.update(r,{...y,..._}):U(_.render,{...y,..._}),m},f=Ae(e)?e():e;return f.then(h=>u("success",o,h)).catch(h=>u("error",l,h)),f},U.success=mi("success"),U.info=mi("info"),U.error=mi("error"),U.warning=mi("warning"),U.warn=U.warning,U.dark=(e,t)=>xr(e,al("default",{theme:"dark",...t})),U.dismiss=function(e){(function(t){var n;if(Ff()){if(t==null||on(n=t)||Ar(n))Ne.forEach(r=>{r.removeToast(t)});else if(t&&("containerId"in t||"id"in t)){const r=Ne.get(t.containerId);r?r.removeToast(t.id):Ne.forEach(i=>{i.removeToast(t.id)})}}else Br=Br.filter(r=>t!=null&&r.options.toastId!==t)})(e)},U.clearWaitingQueue=function(e){e===void 0&&(e={}),Ne.forEach(t=>{!t.props.limit||e.containerId&&t.id!==e.containerId||t.clearQueue()})},U.isActive=Af,U.update=function(e,t){t===void 0&&(t={});const n=((r,i)=>{var l;let{containerId:o}=i;return(l=Ne.get(o||1))==null?void 0:l.toasts.get(r)})(e,t);if(n){const{props:r,content:i}=n,l={delay:100,...r,...t,toastId:t.toastId||e,updateId:Hf()};l.toastId!==e&&(l.staleId=e);const o=l.render||i;delete l.render,xr(o,l)}},U.done=e=>{U.update(e,{progress:1})},U.onChange=function(e){return ps.add(e),()=>{ps.delete(e)}},U.play=e=>Hu(!0,e),U.pause=e=>Hu(!1,e);const H1=typeof window<"u"?M.useLayoutEffect:M.useEffect,hi=e=>{let{theme:t,type:n,isLoading:r,...i}=e;return F.createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:t==="colored"?"currentColor":`var(--toastify-icon-color-${n})`,...i})},co={info:function(e){return F.createElement(hi,{...e},F.createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))},warning:function(e){return F.createElement(hi,{...e},F.createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))},success:function(e){return F.createElement(hi,{...e},F.createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))},error:function(e){return F.createElement(hi,{...e},F.createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))},spinner:function(){return F.createElement("div",{className:"Toastify__spinner"})}},U1=e=>{const{isRunning:t,preventExitTransition:n,toastRef:r,eventHandlers:i,playToast:l}=O1(e),{closeButton:o,children:a,autoClose:u,onClick:f,type:h,hideProgressBar:v,closeToast:m,transition:y,position:_,className:x,style:P,bodyClassName:p,bodyStyle:c,progressClassName:d,progressStyle:g,updateId:N,role:j,progress:w,rtl:k,toastId:T,deleteToast:L,isIn:G,isLoading:ve,closeOnClick:Ee,theme:Me}=e,lt=It("Toastify__toast",`Toastify__toast-theme--${Me}`,`Toastify__toast--${h}`,{"Toastify__toast--rtl":k},{"Toastify__toast--close-on-click":Ee}),ot=Ae(x)?x({rtl:k,position:_,type:h,defaultClassName:lt}):It(lt,x),de=function(O){let{theme:R,type:ne,isLoading:K,icon:le}=O,ee=null;const we={theme:R,type:ne};return le===!1||(Ae(le)?ee=le({...we,isLoading:K}):M.isValidElement(le)?ee=M.cloneElement(le,we):K?ee=co.spinner():(Qt=>Qt in co)(ne)&&(ee=co[ne](we))),ee}(e),C=!!w||!u,z={closeToast:m,type:h,theme:Me};let $=null;return o===!1||($=Ae(o)?o(z):M.isValidElement(o)?M.cloneElement(o,z):function(O){let{closeToast:R,theme:ne,ariaLabel:K="close"}=O;return F.createElement("button",{className:`Toastify__close-button Toastify__close-button--${ne}`,type:"button",onClick:le=>{le.stopPropagation(),R(le)},"aria-label":K},F.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},F.createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}(z)),F.createElement(y,{isIn:G,done:L,position:_,preventExitTransition:n,nodeRef:r,playToast:l},F.createElement("div",{id:T,onClick:f,"data-in":G,className:ot,...i,style:P,ref:r},F.createElement("div",{...G&&{role:j},className:Ae(p)?p({type:h}):It("Toastify__toast-body",p),style:c},de!=null&&F.createElement("div",{className:It("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!ve})},de),F.createElement("div",null,a)),$,F.createElement(F1,{...N&&!C?{key:`pb-${N}`}:{},rtl:k,theme:Me,delay:u,isRunning:t,isIn:G,closeToast:m,hide:v,type:h,style:g,className:d,controlledProgress:C,progress:w||0})))},$l=function(e,t){return t===void 0&&(t=!1),{enter:`Toastify--animate Toastify__${e}-enter`,exit:`Toastify--animate Toastify__${e}-exit`,appendPosition:t}},V1=Ll($l("bounce",!0));Ll($l("slide",!0));Ll($l("zoom"));Ll($l("flip"));const W1={position:"top-right",transition:V1,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light"};function q1(e){let t={...W1,...e};const n=e.stacked,[r,i]=M.useState(!0),l=M.useRef(null),{getToastToRender:o,isToastActive:a,count:u}=D1(t),{className:f,style:h,rtl:v,containerId:m}=t;function y(x){const P=It("Toastify__toast-container",`Toastify__toast-container--${x}`,{"Toastify__toast-container--rtl":v});return Ae(f)?f({position:x,rtl:v,defaultClassName:P}):It(P,Ii(f))}function _(){n&&(i(!0),U.play())}return H1(()=>{if(n){var x;const P=l.current.querySelectorAll('[data-in="true"]'),p=12,c=(x=t.position)==null?void 0:x.includes("top");let d=0,g=0;Array.from(P).reverse().forEach((N,j)=>{const w=N;w.classList.add("Toastify__toast--stacked"),j>0&&(w.dataset.collapsed=`${r}`),w.dataset.pos||(w.dataset.pos=c?"top":"bot");const k=d*(r?.2:1)+(r?0:p*j);w.style.setProperty("--y",`${c?k:-1*k}px`),w.style.setProperty("--g",`${p}`),w.style.setProperty("--s",""+(1-(r?g:0))),d+=w.offsetHeight,g+=.025})}},[r,u,n]),F.createElement("div",{ref:l,className:"Toastify",id:m,onMouseEnter:()=>{n&&(i(!1),U.pause())},onMouseLeave:_},o((x,P)=>{const p=P.length?{...h}:{...h,pointerEvents:"none"};return F.createElement("div",{className:y(x),style:p,key:`container-${x}`},P.map(c=>{let{content:d,props:g}=c;return F.createElement(U1,{...g,stacked:n,collapseAll:_,isIn:a(g.toastId,g.containerId),style:g.style,key:`toast-${g.key}`},d)}))}))}const b1=()=>{const e=()=>U("Email Sent!,We will reach you soon"),t=M.useRef(),n=r=>{r.preventDefault(),I1.sendForm("service_vvsxrx2","template_jgqto4v",t.current,{publicKey:"r-Yn-5E4hjDIypk1_"}),r.target.reset(),e()};return s.jsx(x1,{children:s.jsxs("section",{className:"contact section",id:"contact",children:[s.jsx("h2",{className:"section__title",children:"Get In Touch"}),s.jsx("span",{className:"section__subtitle",children:"Contact Darshita"}),s.jsxs("div",{className:"contact__container container grid",children:[s.jsxs("div",{className:"contact__content",children:[s.jsx("h3",{className:"contact__title",children:"Reach Out"}),s.jsxs("div",{className:"contact__info",children:[s.jsxs("div",{className:"contact__card",children:[s.jsx("i",{className:"bx bx-mail-send contact__card-icon"}),s.jsx("h3",{className:"contact__card-title",children:"Email"}),s.jsx("span",{className:"contact__card-data",children:"lakhtariyadarshita@gmail.com"}),s.jsxs("a",{href:"mailto:lakhtariyadarshita@gmail.com",className:"contact__button",children:["Write Me ",s.jsx("i",{className:"bx bx-right-arrow-alt contact__button-icon"})]})]}),s.jsxs("div",{className:"contact__card",children:[s.jsx("i",{className:"bx bxl-whatsapp contact__card-icon"}),s.jsx("h3",{className:"contact__card-title",children:"Whatsapp"}),s.jsx("span",{className:"contact__card-data",children:"+91-769894310"}),s.jsxs("a",{href:"https://api.whatsapp.com/send?phone=91769894310&text=Hello%20Darshita,%20I%20would%20like%20to%20connect.",className:"contact__button",children:["Write Me ",s.jsx("i",{className:"bx bx-right-arrow-alt contact__button-icon"})]})]}),s.jsxs("div",{className:"contact__card",children:[s.jsx("i",{className:"bx bx-world contact__card-icon"}),s.jsx("h3",{className:"contact__card-title",children:"Languages"}),s.jsx("span",{className:"contact__card-data",children:"Hindi, English, Gujarati"}),s.jsxs("a",{href:"#about",className:"contact__button",children:["View Profile ",s.jsx("i",{className:"bx bx-right-arrow-alt contact__button-icon"})]})]})]})]}),s.jsxs("div",{className:"contact__content",children:[s.jsx("h3",{className:"contact__title",children:"Send a Message"}),s.jsxs("form",{ref:t,onSubmit:n,className:"contact__form",children:[s.jsxs("div",{className:"contact__form-div",children:[s.jsx("label",{className:"contact__form-tag",children:"Name"}),s.jsx("input",{type:"text",name:"name",className:"contact__form-input",placeholder:"Enter Your Name"})]}),s.jsxs("div",{className:"contact__form-div",children:[s.jsx("label",{className:"contact__form-tag",children:"Mail"}),s.jsx("input",{type:"email",name:"email",className:"contact__form-input",placeholder:"Enter Your email"})]}),s.jsxs("div",{className:"contact__form-div contact__form-area",children:[s.jsx("label",{className:"contact__form-tag",children:"Message"}),s.jsx("textarea",{name:"project",cols:"30",rows:"10",className:"contact__form-input",placeholder:"Write your message"})]}),s.jsxs("button",{className:"button buttton--flex",children:["Send Message",s.jsxs("svg",{className:"button__icon",xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",children:[s.jsx("path",{d:"M14.2199 21.9352C13.0399 21.9352 11.3699 21.1052 10.0499 17.1352L9.32988 14.9752L7.16988 14.2552C3.20988 12.9352 2.37988 11.2652 2.37988 10.0852C2.37988 8.91525 3.20988 7.23525 7.16988 5.90525L15.6599 3.07525C17.7799 2.36525 19.5499 2.57525 20.6399 3.65525C21.7299 4.73525 21.9399 6.51525 21.2299 8.63525L18.3999 17.1252C17.0699 21.1052 15.3999 21.9352 14.2199 21.9352ZM7.63988 7.33525C4.85988 8.26525 3.86988 9.36525 3.86988 10.0852C3.86988 10.8052 4.85988 11.9052 7.63988 12.8252L10.1599 13.6652C10.3799 13.7352 10.5599 13.9152 10.6299 14.1352L11.4699 16.6552C12.3899 19.4352 13.4999 20.4252 14.2199 20.4252C14.9399 20.4252 16.0399 19.4352 16.9699 16.6552L19.7999 8.16525C20.3099 6.62525 20.2199 5.36525 19.5699 4.71525C18.9199 4.06525 17.6599 3.98525 16.1299 4.49525L7.63988 7.33525Z",fill:"var(--container-color)"}),s.jsx("path",{d:"M10.11 14.7052C9.92005 14.7052 9.73005 14.6352 9.58005 14.4852C9.29005 14.1952 9.29005 13.7152 9.58005 13.4252L13.16 9.83518C13.45 9.54518 13.93 9.54518 14.22 9.83518C14.51 10.1252 14.51 10.6052 14.22 10.8952L10.64 14.4852C10.5 14.6352 10.3 14.7052 10.11 14.7052Z",fill:"var(--container-color)"})]})]}),s.jsx(q1,{})]})]})]})]})})},Q1=Re.div`
    .footer{
        background-color: #e9f3df;
        border-top: 1px solid var(--leaf-border);
    }

    .footer__container{
        padding: 2rem 0 6rem;
    }

    .footer__title,
    .footer__link{
        color: var(--title-color);
    }

    .footer__title{
        text-align: center;
        margin-bottom: var(--mb-2);
    }

    .footer__link:hover{
        color: var(--title-color-dark);
    }

    .footer__list{
        display: flex;
        justify-content: center;
        column-gap: 1.5rem;
        margin-bottom: var(--mb-2);
    }

    .footer__social{
        display: flex;
        justify-content: center;
        column-gap: 1.25rem;
    }

    .footer__social-link{
        background-color: var(--title-color);
        color: var(--container-color);
        font-size: 1.25rem;
        padding: 0.5rem 0.5rem;
        border-radius: 0.5rem;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .footer__social-link:hover{
        background-color: var(--title-color-dark);
    }

    .footer__copy{
        display: block;
        margin-top: 4.5rem;
        color: var(--title-color);
        text-align: center;
        font-size: var(--smaller-font-size);
    }

    @media screen and (max-width: 992px){
        .footer__social-link{
            padding: 0.25rem;
            border-radius: 0.25rem;
            font-size: 1rem;
        }
    }
`,G1=()=>s.jsx(Q1,{children:s.jsx("footer",{className:"footer",children:s.jsxs("div",{className:"footer__container container",children:[s.jsx("h1",{className:"footer__title",children:"Darshita Lakhtaria"}),s.jsxs("ul",{className:"footer__list",children:[s.jsx("li",{children:s.jsx("a",{href:"#about",className:"footer__link",children:"About"})}),s.jsx("li",{children:s.jsx("a",{href:"#portfolio",className:"footer__link",children:"Highlights"})})]}),s.jsxs("div",{className:"footer__social",children:[s.jsx("a",{href:"mailto:lakhtariyadarshita@gmail.com",className:"footer__social-link","aria-label":"Email",children:s.jsx("i",{className:"uil uil-envelope"})}),s.jsx("a",{href:"tel:+91769894310",className:"footer__social-link","aria-label":"Call",children:s.jsx("i",{className:"uil uil-phone"})}),s.jsx("a",{href:"https://api.whatsapp.com/send?phone=91769894310&text=Hello%20Darshita",className:"footer__social-link",target:"_blank",rel:"noreferrer","aria-label":"Whatsapp",children:s.jsx("i",{className:"uil uil-whatsapp"})})]}),s.jsx("span",{className:"footer__copy",children:"© Darshita Lakhtaria. All rights reserved."})]})})}),K1=Re.div`

.header{
    width: 100%;
    position: fixed;
    top: 0;
    left: 0;
    z-index: var(--z-fixed);
    background-color: rgba(247, 251, 241, 0.82);
    backdrop-filter: blur(10px);
}

.nav{
    height: calc(var(--header-height) + 1.5rem);
    display: flex;
    align-items: center;
    justify-content: space-between;
    column-gap: 1rem;
}

.nav__logo,
.nav__toggle {
  color: var(--title-color);
  font-weight: var(--font-medium);
}

.nav__icon,
.nav__close,
.nav__toggle{
    display:none;
}

.nav__list {
  display: flex;
  column-gap: 2rem;
}

.nav__link {
  display: flex;
  flex-direction:column;
  align-items:center;
  font-size: var(--small-font-size);
  color:var(--title-color);
  font-weight: var(--font-medium);
    transition: 0.3s;
  border-radius:  1.5rem 1.5rem 0 0;
    transition:0.3s;
}



.active-link,
.nav__link:hover{
    color: var(--title-color-dark);
}


@media screen and (max-width: 768px) {
    .header{
        top:initial;
        bottom:0;
    }

    .nav{
        height: var(--header-height);
    }

    .nav__menu{
        position:fixed;
        bottom:-100%;
        left:0;
        width: 100%;
        background-color: var(--body-color);
        padding: 2rem 1.5rem 4rem;
        box-shadow:0px -1px 4px rgba(0, 0, 0 ,0.15);
    }

    .show-menu{
        bottom:0;
    }

    .nav__list{
        display:grid;
        grid-template-columns: repeat(3 ,1fr);
        gap:2rem;
    }
    
    .nav__icon{
        font-size: 1.2rem;
    }

    .nav__close{
        position: absolute;
        right: 1.3rem;
        bottom:0.5rem;
        font-size: 1.5rem;
        cursor:pointer;
        color: var(--title-color);

    }

    .nav__toggle{
        font-size:1.1rem;
        cursor :pointer;
    }
    
    .nav__close,
    .nav__icon,
    .nav__toggle{
        display:block;
    }
}

.scroll-header{
    box-shadow: 0px -1px 20px rgba(22, 58, 34, 0.14);
}

@media screen and (max-width: 350px) {

    
    .nav__menu{
        padding: 2rem 0.25rem 4rem ;
    }

    .nav__list{
        column-gap:0;
    }
}
`,Y1=()=>{const[e,t]=M.useState(!1),[n,r]=M.useState("#home");M.useEffect(()=>{window.addEventListener("scroll",function(){const l=document.querySelector(".header");this.scrollY>=80?l.classList.add("scroll-header"):l.classList.remove("scroll-header")})},[]);const i=()=>{t(!e)};return s.jsx(K1,{children:s.jsx("header",{className:"header",children:s.jsxs("nav",{className:"nav container",children:[s.jsx("a",{href:"#home",className:"nav__logo",children:"Darshita."}),s.jsxs("div",{className:e?"nav__menu show-menu":"nav__menu",children:[s.jsxs("ul",{className:"nav__list grid",children:[s.jsx("li",{className:"nav__item",children:s.jsxs("a",{href:"#home",className:n==="#home"?"nav__link active-link":"nav__link",onClick:()=>r("#home"),children:[s.jsx("i",{className:"uil uil-estate nav__icon"}),"Home"]})}),s.jsx("li",{className:"nav__item",children:s.jsxs("a",{href:"#about",className:n==="#about"?"nav__link active-link":"nav__link",onClick:()=>r("#about"),children:[s.jsx("i",{className:"uil uil-user nav__icon"}),"About"]})}),s.jsx("li",{className:"nav__item",children:s.jsxs("a",{href:"#skills",className:n==="#skills"?"nav__link active-link":"nav__link",onClick:()=>r("#skills"),children:[s.jsx("i",{className:"uil uil-file-alt nav__icon"}),"Skills"]})}),s.jsx("li",{className:"nav__item",children:s.jsxs("a",{href:"#services",className:n==="#services"?"nav__link active-link":"nav__link",onClick:()=>r("#services"),children:[s.jsx("i",{className:"uil uil-leaf nav__icon"}),"Expertise"]})}),s.jsx("li",{className:"nav__item",children:s.jsxs("a",{href:"#qualification",className:n==="#qualification"?"nav__link active-link":"nav__link",onClick:()=>r("#qualification"),children:[s.jsx("i",{className:"uil uil-graduation-cap nav__icon"}),"Education"]})}),s.jsx("li",{className:"nav__item",children:s.jsxs("a",{href:"#portfolio",className:n==="#portfolio"?"nav__link active-link":"nav__link",onClick:()=>r("#portfolio"),children:[s.jsx("i",{className:"uil uil-flower nav__icon"}),"Highlights"]})}),s.jsx("li",{className:"nav__item",children:s.jsxs("a",{href:"#contact",className:n==="#contact"?"nav__link active-link":"nav__link",onClick:()=>r("#contact"),children:[s.jsx("i",{className:"uil uil-message nav__icon"}),"Contact"]})})]}),s.jsx("i",{className:"uil uil-times nav__close",onClick:i})]}),s.jsx("div",{className:"nav__toggle",children:s.jsx("i",{className:"uil uil-apps",onClick:i})})]})})})},Z1="/assets/photo-DTZtmuv4.jpeg",X1=Re.div`

.home__container {
    row-gap: 4.5rem;
}

.home__content {
        grid-template-columns: 116px repeat(2, 1fr);
    padding-top: 5.5rem;
    column-gap: 2rem;
    align-items: center;
}

.home__img {
    background: url(${Z1});
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    box-shadow: inset 0 0 0 9px rgb(255 255 255 / 40%), 0 20px 45px rgb(31 73 45 / 24%);
    order: 1;
    justify-self: center;
    width: 300px;
    height: 300px;
    animation: profile__animate 8s ease-in-out infinite 1s;
    border: 2px solid var(--leaf-border);
}

@media screen and (max-width: 992px) {
    .home__img {
        width: 250px;
        height: 250px;
        box-shadow: inset 0 0 0 8px rgb(255 255 255 / 30%);
    }
}

@media screen and (max-width: 768px) {
    .home__content {  
        grid-template-columns: 0.5fr 3fr;
        padding-top: 3.5rem;
    }

    .home__img {
        order: initial;
        justify-self: initial;
        box-shadow: inset 0 0 0 6px rgb(255 255 255 / 30%);
        width: 200px;
        height: 200px;
    }
}

@media screen and (max-width: 350px) {
    .home__img {
        width: 180px;
        height: 180px;
    }
}
`,J1=Re.div`


.home__title {
    font-size: var(--big-font-size);
    margin-bottom: var(--mb-1-5);
    letter-spacing: 0.03rem;
}

.home__hand {
    width: 38px;  
    height: 38px;
    margin-left: 0.4rem;
}

.home__subtitle {
    position: relative;
    font-size: var(--h3-font-size);
    padding-left: 5.4rem;
    font-weight: var(--font-normal);
    margin-bottom: var(--mb-1);
}

.home__subtitle::before {
    content: '';
    position: absolute;
    width: 70px;
    height: 1px;
    background-color: var(--text-color);
    left: 0;
    top: 1rem;
}

.home__description {
    max-width: 30rem;
    margin-bottom: var(--mb-3);
}

.button__icon{
    position:relative !important; 
    top:5px;
    margin-left: var(--mb-0-25);
}

@keyframes profile__animate {
    0% {
        border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
    }
    50% {
        border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
    }
    100% {
        border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
    }
}

@media screen and (max-width: 992px) {
    .home__content {
        grid-template-columns: 100px repeat(2, 1fr);
        column-gap: 1.25rem;
    }

    .home__hand {
        width: 26px;
        height: 26px;
    }

    .home__subtitle {
        padding-left: 3.75rem;
        margin-bottom: var(--mb-1);
    }

    .home__subtitle::before {
        width: 42px;
        top: 0.8rem;
    }

    .home__description {
        max-width: initial;
        margin-bottom: var(--mb-2-5);
    }
}

@media screen and (max-width: 768px) {
    display: grid;
    grid-column: span 2;

    .home__data {
        grid-column: 1/3;
    }
}

@media screen and (max-width: 576px) {
    
    .button{
        position: relative;
        left: 25%;
    }
}


@media screen and (max-width: 350px) {
    .home__hand {
        width: 22px;
        height: 22px;
    }

}
`,e0=Re.div`

.home__social {
    display: grid;
    grid-template-columns: max-content;
    row-gap: 1rem;
}

.home__social-icon {
    font-size: 1.25rem;
    color: var(--title-color);
}

.home__social-icon:hover {
    color: var(--title-color-dark);
}


`,t0=Re.div`

.home__scroll {
    margin-left: 9.25rem;
}

.home__scroll-name {
    color: var(--title-color);
    font-weight: var(--font-medium);
    margin-right: var(--mb-0-25);
    margin-left: 2px;
}

.home__scroll-arrow {
    font-size: 1.25rem;
    color: var(--title-color);
}

.wheel {
    animation: scroll 2s ease infinite;
}

@keyframes scroll {
    0% {
        transform: translateY(0);
    }
    30% {
        transform: translateY(3.75rem);
    }
}

@media screen and (max-width: 992px) {
    .home__scroll {
        margin-left: 7.5rem;
    }
}

@media screen and (max-width: 768px) {
    .home__scroll {
        display: none;
    }
}
`,n0=()=>s.jsx(J1,{children:s.jsxs("div",{className:"home__data",children:[s.jsxs("h1",{className:"home__title",children:["Darshita Lakhtaria",s.jsxs("svg",{width:"36",height:"36",viewBox:"0 0 48 48",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"home__hand",children:[s.jsx("path",{d:"M25.4995 32.0305L31.3495 33.1555L36.1495 8.48051C36.4495 6.83051 35.3995 5.18051 33.8245 4.88051C32.1745 4.58051 30.5995 5.70551 30.2995 7.35551L25.4995 32.0305Z",fill:"#FFDD67"}),s.jsx("path",{d:"M33.8996 4.88018C33.6746 4.80518 33.5246 4.80518 33.2996 4.80518C34.6496 5.33018 35.3996 6.75518 35.0996 8.25518L30.2996 32.9302L31.3496 33.1552L36.1496 8.48018C36.5246 6.75518 35.4746 5.18018 33.8996 4.88018Z",fill:"#EBA352"}),s.jsx("path",{d:"M19.4995 32.7802H26.5495V5.55518C26.5495 3.53018 24.9745 1.80518 23.0245 1.80518C21.1495 1.80518 19.4995 3.45518 19.4995 5.55518V32.7802Z",fill:"#FFDD67"}),s.jsx("path",{d:"M23.0995 1.80518C22.9495 1.80518 22.7245 1.80518 22.5745 1.88018C24.2995 2.18018 25.5745 3.68018 25.5745 5.55518V32.8552H26.6245V5.55518C26.6245 3.45518 25.0495 1.80518 23.0995 1.80518Z",fill:"#EBA352"}),s.jsx("path",{d:"M15.7495 32.7054L21.7495 31.1304L15.2245 6.30541C14.7745 4.58041 13.0495 3.53041 11.3995 3.90541C9.74948 4.35541 8.77448 6.08041 9.22448 7.80541L15.7495 32.7054Z",fill:"#FFDD67"}),s.jsx("path",{d:"M11.3995 3.90541L10.9495 4.13041C12.4495 4.05541 13.7995 5.03041 14.2495 6.60541L20.7745 31.4304L21.8245 31.1304L15.2245 6.30541C14.7745 4.58041 13.0495 3.53041 11.3995 3.90541Z",fill:"#EBA352"}),s.jsx("path",{d:"M2.99937 10.355C1.57437 11.03 1.12437 12.83 1.87437 14.33L11.7744 34.055L16.7994 31.505L6.89937 11.78C6.14937 10.28 4.42437 9.68 2.99937 10.355Z",fill:"#FFDD67"}),s.jsx("path",{d:"M2.99956 10.355C2.84956 10.43 2.69956 10.505 2.54956 10.655C3.82456 10.28 5.24956 10.955 5.92456 12.305L15.8246 32.03L16.7996 31.58L6.89956 11.78C6.14956 10.28 4.42456 9.68 2.99956 10.355Z",fill:"#EBA352"}),s.jsx("path",{d:"M46.2744 22.2801C45.0744 19.9551 41.3244 20.1051 37.4994 24.3051C34.7994 27.2301 34.2744 28.2051 31.5744 28.1301V25.0551C31.5744 25.0551 25.7994 20.7801 14.3244 22.7301C14.3244 22.7301 7.79945 23.6301 7.79945 27.0801C7.79945 27.0801 6.67445 35.4051 8.99945 40.6551C12.4494 48.4551 30.1494 50.4801 35.6994 37.2051C36.8244 34.5801 39.0744 32.6301 41.0994 30.1551C43.4244 27.1551 47.5494 24.7551 46.2744 22.2801Z",fill:"#FFDD67"}),s.jsx("path",{d:"M46.2745 22.28C46.0495 21.83 45.7495 21.53 45.3745 21.23C45.4495 21.305 45.5245 21.38 45.5245 21.53C46.7995 24.08 42.6745 26.405 40.1995 29.405C38.1745 31.88 35.9245 33.83 34.7995 36.455C29.9995 47.93 16.0495 47.93 10.1995 42.68C15.5245 48.68 30.5245 49.28 35.5495 37.205C36.6745 34.58 38.9245 32.63 40.9495 30.155C43.4245 27.155 47.5495 24.755 46.2745 22.28ZM32.3245 28.13C27.4495 26.33 18.7495 29.63 19.9495 38.405C19.9495 30.23 27.3745 28.205 31.4245 28.205C32.0245 28.13 32.3245 28.13 32.3245 28.13Z",fill:"#EBA352"})]})]}),s.jsx("h3",{className:"home__subtitle",children:"M.Sc. Horticulture Student"}),s.jsx("p",{className:"home__description",children:"Passionate horticulture learner focused on sustainable cultivation, floriculture, kitchen gardening, and plant advisory practices."}),s.jsxs("a",{href:"mailto:lakhtariyadarshita@gmail.com",className:"button buttton--flex",children:[" Say Hello",s.jsxs("svg",{className:"button__icon",xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",children:[s.jsx("path",{d:"M14.2199 21.9352C13.0399 21.9352 11.3699 21.1052 10.0499 17.1352L9.32988 14.9752L7.16988 14.2552C3.20988 12.9352 2.37988 11.2652 2.37988 10.0852C2.37988 8.91525 3.20988 7.23525 7.16988 5.90525L15.6599 3.07525C17.7799 2.36525 19.5499 2.57525 20.6399 3.65525C21.7299 4.73525 21.9399 6.51525 21.2299 8.63525L18.3999 17.1252C17.0699 21.1052 15.3999 21.9352 14.2199 21.9352ZM7.63988 7.33525C4.85988 8.26525 3.86988 9.36525 3.86988 10.0852C3.86988 10.8052 4.85988 11.9052 7.63988 12.8252L10.1599 13.6652C10.3799 13.7352 10.5599 13.9152 10.6299 14.1352L11.4699 16.6552C12.3899 19.4352 13.4999 20.4252 14.2199 20.4252C14.9399 20.4252 16.0399 19.4352 16.9699 16.6552L19.7999 8.16525C20.3099 6.62525 20.2199 5.36525 19.5699 4.71525C18.9199 4.06525 17.6599 3.98525 16.1299 4.49525L7.63988 7.33525Z",fill:"var(--container-color)"}),s.jsx("path",{d:"M10.11 14.7052C9.92005 14.7052 9.73005 14.6352 9.58005 14.4852C9.29005 14.1952 9.29005 13.7152 9.58005 13.4252L13.16 9.83518C13.45 9.54518 13.93 9.54518 14.22 9.83518C14.51 10.1252 14.51 10.6052 14.22 10.8952L10.64 14.4852C10.5 14.6352 10.3 14.7052 10.11 14.7052Z",fill:"var(--container-color)"})]})]})]})}),r0=()=>s.jsx(t0,{children:s.jsx("div",{className:"home__scroll",children:s.jsxs("a",{href:"#about",className:"home__scroll-button button--flex",children:[s.jsxs("svg",{width:"32px",height:"32px",className:"home__scroll-mouse",viewBox:"0 0 247 390",version:"1.1",xmlns:"http://www.w3.org/2000/svg",xmlnsXlink:"http://www.w3.org/1999/xlink",style:{fillRule:"evenodd",clipRule:"evenodd",strokeLinecap:"round",strokeLinejoin:"round",strokeLiterlimit:"1.5"},children:[s.jsx("path",{className:"wheel",d:"M123.359,79.775l0,72.843",style:{fill:"none",stroke:"var(--title-color)",strokeWidth:"20px"}}),s.jsx("path",{id:"mouse",d:"M236.717,123.359c0,-62.565 -50.794,-113.359 -113.358,-113.359c-62.565,0 -113.359,50.794 -113.359,113.359l0,143.237c0,62.565 50.794,113.359 113.359,113.359c62.564,0 113.358,-50.794 113.358,-113.359l0,-143.237Z",style:{fill:"none",stroke:"var(--title-color)",strokeWidth:"20px"}})]}),s.jsx("span",{className:"home__scroll-name",children:"Scroll Down"}),s.jsx("i",{className:"uil uil-arrow-down home__scroll-arrow"})]})})}),i0=()=>s.jsx(e0,{children:s.jsxs("div",{className:"home__social",children:[s.jsx("a",{href:"mailto:lakhtariyadarshita@gmail.com",className:"home__social-icon","aria-label":"Email Darshita",children:s.jsx("i",{className:"uil uil-envelope"})}),s.jsx("a",{href:"tel:+91769894310",className:"home__social-icon","aria-label":"Call Darshita",children:s.jsx("i",{className:"uil uil-phone"})}),s.jsx("a",{href:"https://api.whatsapp.com/send?phone=91769894310&text=Hello%20Darshita",className:"home__social-icon",target:"_blank",rel:"noreferrer","aria-label":"WhatsApp Darshita",children:s.jsx("i",{className:"uil uil-whatsapp"})})]})}),l0=()=>s.jsx(X1,{children:s.jsx("section",{className:"home section",id:"home",children:s.jsxs("div",{className:"home__container container grid",children:[s.jsxs("div",{className:"home__content grid",children:[s.jsx(i0,{}),s.jsx("div",{className:"home__img"}),s.jsx(n0,{})]}),s.jsx(r0,{})]})})}),o0=Re.div`

.qualification__container {
    max-width: 768px;
}

.qualification__tabs {
    display: flex;
    justify-content: center;
    margin-bottom: var(--mb-2);
}

.qualification__button {
    font-size: var(--h3-font-size);
    font-weight: var(--font-medium);
    color: var(--title-color);
    margin: 0 var(--mb-1);
    cursor: pointer;
}

.qualification__button:hover {
    color: var(--title-dark-color);
}

.qualification__icon{
    font-size: 1.8rem;
    margin-right: var(--mb-0-25);
}

.qualification__active{
    color: var(--title-color-dark);
}

.qualification__sections {
    display: grid;
    grid-template-columns: 0.5fr;
    justify-content: center;
}

.qualification__content {
    display: none;
}

.qualification__content-active {
    display: block;
}

.qualification__data {
    display: grid;
    grid-template-columns: 1fr max-content 1fr;
    column-gap: 1.5rem;
}

.qualification__title {
    font-size: var(--normal-font-size);
    font-weight: var(--font-medium);
}

.qualification__subtitle {
    display: inline-block;
    font-size : var(--small-font-size);
    margin-bottom: var(--mb-1);
}

.qualification__calendar{
    font-size : var(--small-font-size);
}

.qualification__rounder{
    display: inline-block;
    width: 13px;
    height: 13px;
    background-color: var(--text-color);
    border-radius: 50%;
}

.qualification__line{
    display: block;
    width: 1px;
    height: 100%;
    background-color: var(--text-color);
    transform: translate(6px, -7px);
}

@media screen and (max-width: 992px) {
    .qualification__container{
        margin-left: auto;
        margin-right: auto;
    }
   
  }
  
  /* For medium devices */
  @media screen and (max-width: 768px) {
        .qualification__container{
            margin-left: var(--mb-1-5);
            margin-right: var(--mb-1-5);
        }
  }
  
  @media screen and (max-width: 576px) {
        .qualification__sections{
            grid-template-columns: initial;
        }

        .qualification__button{
            margin: 0 var(--mb-0-75);
        }
  }
  

`,s0=()=>{const[e,t]=M.useState(1),n=r=>{t(r)};return s.jsx(o0,{children:s.jsxs("section",{className:"qualification section",id:"qualification",children:[s.jsx("h2",{className:"section__title",children:"Qualification"}),s.jsx("span",{className:"section__subtitle",children:"Academic, Experience & Training Journey"}),s.jsxs("div",{className:"qualification__container container",children:[s.jsxs("div",{className:"qualification__tabs",children:[s.jsxs("div",{className:e===1?"qualification__button qualification__active button--flex":"qualification__button button--flex",onClick:()=>{n(1)},children:[s.jsx("i",{className:"uil uil-graduation-cap qualification__icon"})," Education"]}),s.jsxs("div",{className:e===2?"qualification__button qualification__active button--flex":"qualification__button button--flex",onClick:()=>{n(2)},children:[s.jsx("i",{className:"uil uil-briefcase-alt qualification__icon"})," Experience & Training"]})]}),s.jsxs("div",{className:"qualification__sections",children:[s.jsxs("div",{className:e===1?"qualification__content qualification__content-active":"qualification__content",children:[s.jsxs("div",{className:"qualification__data",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"qualification__title",children:"Master of Science in Horticulture Science & Garden Management"}),s.jsx("span",{className:"qualification__subtitle",children:"Gujarat University"}),s.jsxs("div",{className:"qualification__calendar",children:[s.jsx("i",{className:"uil uil-calendar-alt"}),"2024 - Current"]})]}),s.jsxs("div",{children:[s.jsx("span",{className:"qualification__rounder"}),s.jsx("span",{className:"qualification__line"})]})]}),s.jsxs("div",{className:"qualification__data",children:[s.jsx("div",{}),s.jsxs("div",{children:[s.jsx("span",{className:"qualification__rounder"}),s.jsx("span",{className:"qualification__line"})]}),s.jsxs("div",{children:[s.jsx("h3",{className:"qualification__title",children:"Bachelor of Science in Botany"}),s.jsx("span",{className:"qualification__subtitle",children:"Gujarat Arts & Science College"}),s.jsxs("div",{className:"qualification__calendar",children:[s.jsx("i",{className:"uil uil-calendar-alt"}),"2021 - 2024 (1st Class)"]})]})]}),s.jsxs("div",{className:"qualification__data",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"qualification__title",children:"Horticultural Field Research Visits"}),s.jsx("span",{className:"qualification__subtitle",children:"Sutara, Navsari, Surat (VNGU), Polo, Bonsai Art Gallery"}),s.jsxs("div",{className:"qualification__calendar",children:[s.jsx("i",{className:"uil uil-calendar-alt"}),"Ongoing Academic Engagement"]})]}),s.jsxs("div",{children:[s.jsx("span",{className:"qualification__rounder"}),s.jsx("span",{className:"qualification__line"})]})]})]}),s.jsxs("div",{className:e===2?"qualification__content qualification__content-active":"qualification__content",children:[s.jsxs("div",{className:"qualification__data",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"qualification__title",children:"Horticulture Intern / Field Assistant"}),s.jsx("span",{className:"qualification__subtitle",children:"AMC (Ahmedabad Municipal Corporation) - 1 Month"}),s.jsxs("div",{className:"qualification__calendar",children:[s.jsx("i",{className:"uil uil-check-circle"})," Urban tree census, species documentation, and plant health monitoring"]})]}),s.jsxs("div",{children:[s.jsx("span",{className:"qualification__rounder"}),s.jsx("span",{className:"qualification__line"})]})]}),s.jsxs("div",{className:"qualification__data",children:[s.jsx("div",{}),s.jsxs("div",{children:[s.jsx("span",{className:"qualification__rounder"}),s.jsx("span",{className:"qualification__line"})]}),s.jsxs("div",{children:[s.jsx("h3",{className:"qualification__title",children:"Horticulture Assistant"}),s.jsx("span",{className:"qualification__subtitle",children:"Beyond Green Horticulture - 1 Month"}),s.jsxs("div",{className:"qualification__calendar",children:[s.jsx("i",{className:"uil uil-check-circle"})," Plant maintenance, consultancy support, client guidance, and pest management"]})]})]}),s.jsxs("div",{className:"qualification__data",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"qualification__title",children:"Horticulture Guide"}),s.jsx("span",{className:"qualification__subtitle",children:"Flower Show Event"}),s.jsxs("div",{className:"qualification__calendar",children:[s.jsx("i",{className:"uil uil-check-circle"})," Guided visitors on plant varieties, care techniques, and ornamental gardening"]})]}),s.jsxs("div",{children:[s.jsx("span",{className:"qualification__rounder"}),s.jsx("span",{className:"qualification__line"})]})]}),s.jsxs("div",{className:"qualification__data",children:[s.jsx("div",{}),s.jsxs("div",{children:[s.jsx("span",{className:"qualification__rounder"}),s.jsx("span",{className:"qualification__line"})]}),s.jsxs("div",{children:[s.jsx("h3",{className:"qualification__title",children:"Workshops & Practical Training"}),s.jsx("span",{className:"qualification__subtitle",children:"Cactus Grafting, Kitchen Gardening, Terrace Gardening, Terrarium Making"}),s.jsxs("div",{className:"qualification__calendar",children:[s.jsx("i",{className:"uil uil-check-circle"})," Hands-on exposure to grafting, urban gardening, and indoor ecosystem management"]})]})]}),s.jsxs("div",{className:"qualification__data",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"qualification__title",children:"Certified in The Desert Plants"}),s.jsx("span",{className:"qualification__subtitle",children:"Professional Certification"}),s.jsxs("div",{className:"qualification__calendar",children:[s.jsx("i",{className:"uil uil-calendar-alt"}),"2023"]})]}),s.jsxs("div",{children:[s.jsx("span",{className:"qualification__rounder"}),s.jsx("span",{className:"qualification__line"})]})]}),s.jsxs("div",{className:"qualification__data",children:[s.jsx("div",{}),s.jsxs("div",{children:[s.jsx("span",{className:"qualification__rounder"}),s.jsx("span",{className:"qualification__line"})]}),s.jsxs("div",{children:[s.jsx("h3",{className:"qualification__title",children:"Transforming Lives, Empowering Communities"}),s.jsx("span",{className:"qualification__subtitle",children:"Professional Certification"}),s.jsxs("div",{className:"qualification__calendar",children:[s.jsx("i",{className:"uil uil-calendar-alt"}),"2023"]})]})]}),s.jsxs("div",{className:"qualification__data",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"qualification__title",children:"Smart Urban Horticulture"}),s.jsx("span",{className:"qualification__subtitle",children:"Advanced Learning Program"}),s.jsxs("div",{className:"qualification__calendar",children:[s.jsx("i",{className:"uil uil-calendar-alt"}),"2025"]})]}),s.jsxs("div",{children:[s.jsx("span",{className:"qualification__rounder"}),s.jsx("span",{className:"qualification__line"})]})]}),s.jsxs("div",{className:"qualification__data",children:[s.jsx("div",{}),s.jsxs("div",{children:[s.jsx("span",{className:"qualification__rounder"}),s.jsx("span",{className:"qualification__line"})]}),s.jsxs("div",{children:[s.jsx("h3",{className:"qualification__title",children:"Rapid Assessment of Biodiversity"}),s.jsx("span",{className:"qualification__subtitle",children:"Field-Based Certification"}),s.jsxs("div",{className:"qualification__calendar",children:[s.jsx("i",{className:"uil uil-calendar-alt"}),"2025"]})]})]}),s.jsxs("div",{className:"qualification__data",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"qualification__title",children:"Natural Farming Based Terrace & Kitchen Garden"}),s.jsx("span",{className:"qualification__subtitle",children:"Applied Cultivation Certification"}),s.jsxs("div",{className:"qualification__calendar",children:[s.jsx("i",{className:"uil uil-calendar-alt"}),"2025"]})]}),s.jsx("div",{children:s.jsx("span",{className:"qualification__rounder"})})]})]})]})]})]})})},a0=Re.div`
    .scrollup{
        position: fixed;
        right: 2.5rem;
        bottom: -20%;
        background-color: var(--title-color);
        opacity: 0.8;
        padding: 0.3rem 0.5rem;
        border-radius: 0.4rem;
        z-index: var(--z-tooltip);
        transition: 0.4s;
    }

    .scrollup__icon{
        font-size: 1.5rem;
        color: var(--container-color);
    }

    .scrollup:hover{
        background-color: var(--title-color-dark);
    }

    .show-scroll{
        bottom: 3rem;
    }

    /* For large devices */
@media screen and (max-width: 992px) {
  .scrollup{
    right: 1.5rem;
    padding: 0.25rem 0.4rem;
  }

  .scrollup__icon{
    font-size: 1.25rem;
  }
}

/* For medium devices */
@media screen and (max-width: 768px) {
    .show-scroll{
        bottom: 4rem;
    }
}


@media screen and (max-width: 350px) {
    .show-scroll{
        right: 1rem;
    }
}

`,u0=()=>(window.addEventListener("scroll",function(){const e=document.querySelector(".scrollup");this.scrollY>=560?e.classList.add("show-scroll"):e.classList.remove("show-scroll")}),s.jsx(a0,{children:s.jsx("a",{href:"#",className:"scrollup",children:s.jsx("i",{className:"uil uil-arrow-up scrollup__icon"})})})),c0=Re.div`
    .services__container{
        grid-template-columns: repeat(2, 370px);
        justify-content: center;
        column-gap: 1.8rem;
    }

    .services__content {
        position: relative;
        border: 1px solid var(--leaf-border);
        background-color: var(--container-color);
        padding: 3.5rem 0 2rem 2.5rem;
        border-radius: 1.2rem;
        box-shadow: var(--card-shadow);
    }

    .services__icon{
        display:block;
        font-size: 2rem;
        color: var(--title-color);
        margin-bottom: var(--mb-1);
    }

    .services__title{
        font-size: var(--h3-font-size);
        margin-bottom: var(--mb-1);
        font-weight: var(--font-medium);
    }

    .services__button {
        color: var(--accent-color);
        font-size: var(--small-font-size);
        display: inline-flex;
        align-items: center;
        column-gap: 0.25rem;
        cursor: pointer;
    }

    .services__button-icon {
        font-size: 1.3rem;
        transition: 0.3s;
    }

    .services__button:hover .services__button-icon {
        transform: translateX(0.25rem);
    }

    .services__modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.5);
        z-index: var(--z-modal);
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 0 1rem;
        opacity: 0;
        visibility: hidden;
        transition: .3s;
    }

    .services__modal-content {
        width: 580px;
        position: relative;
        background-color: var(--container-color);
        padding: 4.5rem 2.5rem 2.5rem;
        border-radius: 1.5rem;
        border: 1px solid var(--leaf-border);
    }

    .services__modal-close {
        position: absolute;
        top: 1.5rem;
        right: 1.5rem;
        font-size: 1.5rem;
        color: var(--title-color);
        cursor: pointer;
    }

    .services__modal-title,
    .services__modal-description {
        text-align: center;
    }

    .services__modal-title {
        font-size: var(--h3-font-size);
        font-weight: var(--font-medium);
        margin-bottom: var(--mb-1);
    }

    .services__modal-description {
        font-size: var(--small-font-size);
        padding: 0 3.5rem;
        margin-bottom: var(--mb-2);
    }

    .services__modal-services {
        row-gap: 0.75rem;
    }

    .services__modal-service {
        display: flex;
        align-items: center;
        column-gap: 0.5rem;
    }

    .services__modal-icon {
        color: var(--accent-color);
        font-size: 1.1rem;
    }

    .services__modal-info {
        font-size: var(--small-font-size);
    }

    .active-modal {
        opacity: 1;
        visibility: visible;
    }

    @media screen and (max-width: 992px) {
        .services__container {
            grid-template-columns: repeat(2, 218px);
        }
    }

    @media screen and (max-width: 768px) {
        .services__container {
            grid-template-columns: repeat(2, 1fr);
        }

        .services__content {
            padding: 3.5rem 0.5rem 1.25rem 1.5rem;
        }

        .services__icon {
            font-size: 1.5rem;
        }
    }

    @media screen and (max-width: 576px) {
        .services__modal-content {
            padding: 4.5rem 1.5rem 2.5rem;
        }

        .services__modal-description {
            padding: 0;
        }
    }

    @media screen and (max-width: 350px) {
        .services__container {
            grid-template-columns: max-content;
        }

        .services__content {
            padding-right: 6rem;
        }
    }
`,d0=()=>{const[e,t]=M.useState(!1),n=r=>{t(r)};return s.jsx(c0,{children:s.jsxs("section",{className:"services section",id:"services",children:[s.jsx("h2",{className:"section__title",children:"Expertise"}),s.jsx("span",{className:"section__subtitle",children:"What I Can Contribute"}),s.jsxs("div",{className:"services__container container grid",children:[s.jsxs("div",{className:"services__content",children:[s.jsxs("div",{children:[s.jsx("i",{className:"uil uil-flower services__icon"}),s.jsx("h3",{className:"services__title",children:"Plant Care & Consultancy"})]}),s.jsxs("span",{className:"services__button",onClick:()=>n(1),children:["View More",s.jsx("i",{className:"uil uil-arrow-right services__button-icon"})]}),s.jsx("div",{className:e===1?"services__modal active-modal":"services__modal",children:s.jsxs("div",{className:"services__modal-content",children:[s.jsx("i",{className:"uil uil-times services__modal-close",onClick:()=>n(0)}),s.jsx("h3",{className:"services__modal-title",children:" Plant Care & Consultancy"}),s.jsx("p",{className:"services__modal-description",children:"Practical and research-backed support for home gardens, ornamental plants, and productive kitchen gardens."}),s.jsxs("ul",{className:"services__modal-services grid",children:[s.jsxs("li",{className:"services__modal-service",children:[s.jsx("i",{className:"uil uil-check-circle services__modal-icon"}),s.jsx("p",{className:"services__modal-info",children:"Plant selection guidance based on climate and maintenance level."})]}),s.jsxs("li",{className:"services__modal-service",children:[s.jsx("i",{className:"uil uil-check-circle services__modal-icon"}),s.jsx("p",{className:"services__modal-info",children:"Kitchen garden setup for seasonal vegetables and herbs."})]}),s.jsxs("li",{className:"services__modal-service",children:[s.jsx("i",{className:"uil uil-check-circle services__modal-icon"}),s.jsx("p",{className:"services__modal-info",children:"Soil enrichment and fertilizer planning."})]}),s.jsxs("li",{className:"services__modal-service",children:[s.jsx("i",{className:"uil uil-check-circle services__modal-icon"}),s.jsx("p",{className:"services__modal-info",children:"Basic diagnosis support for pest and disease symptoms."})]}),s.jsxs("li",{className:"services__modal-service",children:[s.jsx("i",{className:"uil uil-check-circle services__modal-icon"}),s.jsx("p",{className:"services__modal-info",children:"Care routines for flowering and ornamental species."})]})]})]})})]}),s.jsxs("div",{className:"services__content",children:[s.jsxs("div",{children:[s.jsx("i",{className:"uil uil-seedling services__icon"}),s.jsx("h3",{className:"services__title",children:"Sustainable Cultivation"})]}),s.jsxs("span",{className:"services__button",onClick:()=>n(2),children:["View More",s.jsx("i",{className:"uil uil-arrow-right services__button-icon"})]}),s.jsx("div",{className:e===2?"services__modal active-modal":"services__modal",children:s.jsxs("div",{className:"services__modal-content",children:[s.jsx("i",{className:"uil uil-times services__modal-close",onClick:()=>n(0)}),s.jsx("h3",{className:"services__modal-title",children:"Sustainable Cultivation"}),s.jsx("p",{className:"services__modal-description",children:"Applied knowledge in modern and eco-conscious horticulture techniques through coursework, training, and field exposure."}),s.jsxs("ul",{className:"services__modal-services grid",children:[s.jsxs("li",{className:"services__modal-service",children:[s.jsx("i",{className:"uil uil-check-circle services__modal-icon"}),s.jsx("p",{className:"services__modal-info",children:"Greenhouse and hydroponic cultivation fundamentals."})]}),s.jsxs("li",{className:"services__modal-service",children:[s.jsx("i",{className:"uil uil-check-circle services__modal-icon"}),s.jsx("p",{className:"services__modal-info",children:"Cactus grafting and bonsai shaping techniques."})]}),s.jsxs("li",{className:"services__modal-service",children:[s.jsx("i",{className:"uil uil-check-circle services__modal-icon"}),s.jsx("p",{className:"services__modal-info",children:"Terrace and kitchen garden planning with natural farming principles."})]}),s.jsxs("li",{className:"services__modal-service",children:[s.jsx("i",{className:"uil uil-check-circle services__modal-icon"}),s.jsx("p",{className:"services__modal-info",children:"Terrarium design and ornamental arrangements."})]}),s.jsxs("li",{className:"services__modal-service",children:[s.jsx("i",{className:"uil uil-check-circle services__modal-icon"}),s.jsx("p",{className:"services__modal-info",children:"Biodiversity assessment awareness for sustainable ecosystems."})]})]})]})})]})]})]})})},ma=Re.div`

.skills__container {
    display: grid;
    grid-template-columns: 1fr 1fr ;
    column-gap: 3rem;
    justify-content: center;
}

.skills__content {
    background-color: var(--container-color);
    border: 1px solid var(--leaf-border);
    padding: 2rem 4rem;
    border-radius: 1.25rem;
    box-shadow: var(--card-shadow);
}

.skills__title {
    font-size: var(--normal-font-size);
    font-weight: var(--font-medium);
    text-align: center;
    margin-bottom: var(--mb-1-5);
}

.skills__box{
    display: flex;
    justify-content: center;
    column-gap: 2.5rem;
}

.skills__group{
    display: grid;
    align-items: flex-start;
    row-gap: 1rem;
}

.skills__data{
    display: flex;
    column-gap: 0.5rem;
}

.skills .bx-badge-check{
    font-size: 1rem;
    color: var(--title-color);
}

.skills__name{
    font-size:var(--normal-size);
    font-weight: var(--font-medium);
    line-height: 18px;
}

.skills__level{
    font-size: var(--tiny-font-size);
}

@media screen and (max-width: 992px) {
    .skills__container {
        grid-template-columns: max-content;
        row-gap: 2rem;
    }
}

@media screen and (max-width: 576px) {
    .skills__container{
        grid-template-columns: 1fr;
    }

    .skills__content{
        padding:1.5rem;
    }
}

@media screen and (max-width: 350px) {
    .skills__box{
        column-gap:1.25rem;
    }

    .skills__name{
        font-size: var(--small-font-size);
    }
}

`,f0=()=>s.jsx(ma,{children:s.jsxs("div",{className:"skills__content",children:[s.jsx("h3",{className:"skills__title",children:"Advanced Practices"}),s.jsxs("div",{className:"skills__box",children:[s.jsxs("div",{className:"skills__group",children:[s.jsxs("div",{className:"skills__data",children:[s.jsx("i",{className:"bx bx-badge-check"}),s.jsxs("div",{children:[s.jsx("h3",{className:"skills__name",children:"Cactus Grafting & Bonsai Techniques"}),s.jsx("span",{className:"skills__level",children:"Intermediate"})]})]}),s.jsxs("div",{className:"skills__data",children:[s.jsx("i",{className:"bx bx-badge-check"}),s.jsxs("div",{children:[s.jsx("h3",{className:"skills__name",children:"Hydroponics Farming Basics"}),s.jsx("span",{className:"skills__level",children:"Intermediate"})]})]}),s.jsxs("div",{className:"skills__data",children:[s.jsx("i",{className:"bx bx-badge-check"}),s.jsxs("div",{children:[s.jsx("h3",{className:"skills__name",children:"Terrarium Making"}),s.jsx("span",{className:"skills__level",children:"Intermediate"})]})]})]}),s.jsxs("div",{className:"skills__group",children:[s.jsxs("div",{className:"skills__data",children:[s.jsx("i",{className:"bx bx-badge-check"}),s.jsxs("div",{children:[s.jsx("h3",{className:"skills__name",children:"Ornamental Plant Maintenance"}),s.jsx("span",{className:"skills__level",children:"Intermediate"})]})]}),s.jsxs("div",{className:"skills__data",children:[s.jsx("i",{className:"bx bx-badge-check"}),s.jsxs("div",{children:[s.jsx("h3",{className:"skills__name",children:"Sustainable Urban Horticulture"}),s.jsx("span",{className:"skills__level",children:"Intermediate"})]})]})]})]})]})}),p0=()=>s.jsx(ma,{children:s.jsxs("div",{className:"skills__content",children:[s.jsx("h3",{className:"skills__title",children:"Cultivation & Plant Care"}),s.jsxs("div",{className:"skills__box",children:[s.jsxs("div",{className:"skills__group",children:[s.jsxs("div",{className:"skills__data",children:[s.jsx("i",{className:"bx bx-badge-check"}),s.jsxs("div",{children:[s.jsx("h3",{className:"skills__name",children:"Plant Cultivation & Propagation"}),s.jsx("span",{className:"skills__level",children:"Advanced"})]})]}),s.jsxs("div",{className:"skills__data",children:[s.jsx("i",{className:"bx bx-badge-check"}),s.jsxs("div",{children:[s.jsx("h3",{className:"skills__name",children:"Gardening & Kitchen Gardening"}),s.jsx("span",{className:"skills__level",children:"Advanced"})]})]}),s.jsxs("div",{className:"skills__data",children:[s.jsx("i",{className:"bx bx-badge-check"}),s.jsxs("div",{children:[s.jsx("h3",{className:"skills__name",children:"Floriculture & Ornamental Plant Care"}),s.jsx("span",{className:"skills__level",children:"Advanced"})]})]})]}),s.jsxs("div",{className:"skills__group",children:[s.jsxs("div",{className:"skills__data",children:[s.jsx("i",{className:"bx bx-badge-check"}),s.jsxs("div",{children:[s.jsx("h3",{className:"skills__name",children:"Terrace & Kitchen Garden Management"}),s.jsx("span",{className:"skills__level",children:"Advanced"})]})]}),s.jsxs("div",{className:"skills__data",children:[s.jsx("i",{className:"bx bx-badge-check"}),s.jsxs("div",{children:[s.jsx("h3",{className:"skills__name",children:"Pest & Disease Management"}),s.jsx("span",{className:"skills__level",children:"Intermediate"})]})]}),s.jsxs("div",{className:"skills__data",children:[s.jsx("i",{className:"bx bx-badge-check"}),s.jsxs("div",{children:[s.jsx("h3",{className:"skills__name",children:"Plant Consultancy & Plant Health Care"}),s.jsx("span",{className:"skills__level",children:"Intermediate"})]})]})]})]})]})}),m0=()=>s.jsx(ma,{children:s.jsxs("section",{className:"skills section",id:"skills",children:[s.jsx("h2",{className:"section__title",children:"Skills"}),s.jsx("span",{className:"section__subtitle",children:"Core Horticulture Competencies"}),s.jsxs("div",{className:"skills__container container ",children:[s.jsx(p0,{}),s.jsx(f0,{})]})]})}),ha=Re.div`

    .work__filter{
        display: flex;
        align-items:center;
        justify-content: center;
        column-gap: 0.75rem;
        margin-bottom: var(--mb-2);
    }

    .work__item{
        cursor: pointer;
        color: var(--title-color);
        padding: 0.25rem 0.75rem;
        font-weight: var(--font-medium);
        border-radius: 0.5rem;
        text-transform: capitalize;
    }

    .work__item:hover{
        background-color: var(--title-color);
        color: var(--container-color);
    }
    
    .work__container {
    grid-template-columns: repeat(2, max-content);
    gap: 3rem;
    justify-content: center;
    }

    .work__card {
        background-color: var(--container-color);
        border: 1px solid var(--leaf-border);
        padding: 1.25rem;
        border-radius: 1rem;
        box-shadow: var(--card-shadow);
    }

    .work__img {
        width: 295px;
        border-radius: 1rem;
        margin-bottom: var(--mb-1);
    }

    .work__title {
    font-size: var(--normal-font-size);
    font-weight: var(--font-medium);
    margin-bottom: var(--mb-0-5);
    }

    .work__button {
        color: var(--accent-color);
        font-size: var(--small-font-size);
        display: flex;
        align-items: center;
        column-gap: 0.25rem;
    }

    .work__button-icon {
        font-size: 1rem;
        transition: 0.4s;
    }

    .work__button:hover .work__button-icon{
        transform: translateX(0.25rem);
    }

    .active-work{
        background-color: var(--title-color);
        color: var(--container-color);
    }

    @media screen and (max-width: 992px) {
        .work__container{
            gap: 1.25rem;
        }
        
        .work__card{
            padding: 1rem;
        }

        .work__img{
            margin-bottom: 0.75rem;
        }

        .work__title{
            margin-bottom: 0.25rem;
        }
    }

    @media screen and (max-width: 768px) {
        .work__container{
            grid-template-columns: max-content;
        }
    }

    @media screen and (max-width: 576px) {
        .work__container{
            grid-template-columns: 1fr;
        }

        .work__img{
            width: 100%;
        }
    }

    @media screen and (max-width: 350px) {
        .work__item{
            font-size: var(--small-font-size);
        }

        .work__filters{
            column-gap: 0.25rem;
        }
    }

`,Uu="/assets/work1-CZKIG6nW.jpg",Vu="/assets/work3-DgC_Z8uW.jpg",h0="/assets/work5-C0iio_3W.jpg",Wu=[{id:1,image:Uu,title:"Certified in The Desert Plants (2023)",category:"certification",link:"#qualification"},{id:2,image:Vu,title:"Smart Urban Horticulture (2025)",category:"training",link:"#qualification"},{id:3,image:h0,title:"Rapid Assessment of Biodiversity (2025)",category:"training",link:"#qualification"},{id:4,image:Uu,title:"Natural Farming Based Terrace & Kitchen Garden (2025)",category:"certification",link:"#qualification"},{id:5,image:Vu,title:"Field Visits: Sutara, Navsari, Surat (VNGU), Polo, Bonsai Art Gallery",category:"field-visit",link:"#qualification"}],v0=[{name:"all"},{name:"certification"},{name:"training"},{name:"field-visit"}],g0=({item:e})=>s.jsx(ha,{children:s.jsxs("div",{className:"work__card",children:[s.jsx("img",{src:e.image,alt:"",className:"work__img"}),s.jsx("h3",{className:"work__title",children:e.title}),s.jsxs("a",{href:e.link,className:"work__button",children:["View detail ",s.jsx("i",{className:"bx bx-right-arrow-alt work__button-icon"})]})]},e.id)}),_0=()=>{const[e,t]=M.useState({name:"all"}),[n,r]=M.useState([]),[i,l]=M.useState(0);M.useEffect(()=>{if(e.name==="all")r(Wu);else{const a=Wu.filter(u=>u.category==e.name);r(a)}},[e]);const o=(a,u)=>{t({name:a.target.textContent}),l(u)};return s.jsx(ha,{children:s.jsxs("div",{children:[s.jsx("div",{className:"work__filter",children:v0.map((a,u)=>s.jsx("span",{onClick:f=>{o(f,u)},className:` ${i===u?"active-work":""} work__item`,children:a.name},u))}),s.jsx("div",{className:"work__container container grid",children:n.map(a=>s.jsx(g0,{item:a},a.id))})]})})},y0=()=>s.jsx(ha,{children:s.jsxs("section",{className:"work section",id:"portfolio",children:[s.jsx("h2",{className:"section__title",children:"Highlights"}),s.jsx("span",{className:"section__subtitle",children:"Certifications, Visits & Practical Learning"}),s.jsx(_0,{})]})});function x0(){return s.jsxs(s.Fragment,{children:[s.jsx(Y1,{}),s.jsxs("main",{className:"main",children:[s.jsx(l0,{}),s.jsx(y1,{}),s.jsx(m0,{}),s.jsx(d0,{}),s.jsx(s0,{}),s.jsx(y0,{}),s.jsx(b1,{})]}),s.jsx(G1,{}),s.jsx(u0,{})]})}fo.createRoot(document.getElementById("root")).render(s.jsx(F.StrictMode,{children:s.jsx(x0,{})}));
