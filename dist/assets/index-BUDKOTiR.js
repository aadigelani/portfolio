(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();var Fd={exports:{}},sl={},kd={exports:{}},Lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gg;function QS(){if(Gg)return Lt;Gg=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),n=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),l=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),g=Symbol.iterator;function _(U){return U===null||typeof U!="object"?null:(U=g&&U[g]||U["@@iterator"],typeof U=="function"?U:null)}var v={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,M={};function x(U,ee,be){this.props=U,this.context=ee,this.refs=M,this.updater=be||v}x.prototype.isReactComponent={},x.prototype.setState=function(U,ee){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,ee,"setState")},x.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function y(){}y.prototype=x.prototype;function C(U,ee,be){this.props=U,this.context=ee,this.refs=M,this.updater=be||v}var R=C.prototype=new y;R.constructor=C,E(R,x.prototype),R.isPureReactComponent=!0;var T=Array.isArray,L=Object.prototype.hasOwnProperty,D={current:null},w={key:!0,ref:!0,__self:!0,__source:!0};function A(U,ee,be){var te,we={},Te=null,Ne=null;if(ee!=null)for(te in ee.ref!==void 0&&(Ne=ee.ref),ee.key!==void 0&&(Te=""+ee.key),ee)L.call(ee,te)&&!w.hasOwnProperty(te)&&(we[te]=ee[te]);var ye=arguments.length-2;if(ye===1)we.children=be;else if(1<ye){for(var Xe=Array(ye),At=0;At<ye;At++)Xe[At]=arguments[At+2];we.children=Xe}if(U&&U.defaultProps)for(te in ye=U.defaultProps,ye)we[te]===void 0&&(we[te]=ye[te]);return{$$typeof:s,type:U,key:Te,ref:Ne,props:we,_owner:D.current}}function O(U,ee){return{$$typeof:s,type:U.type,key:ee,ref:U.ref,props:U.props,_owner:U._owner}}function I(U){return typeof U=="object"&&U!==null&&U.$$typeof===s}function B(U){var ee={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(be){return ee[be]})}var H=/\/+/g;function $(U,ee){return typeof U=="object"&&U!==null&&U.key!=null?B(""+U.key):ee.toString(36)}function k(U,ee,be,te,we){var Te=typeof U;(Te==="undefined"||Te==="boolean")&&(U=null);var Ne=!1;if(U===null)Ne=!0;else switch(Te){case"string":case"number":Ne=!0;break;case"object":switch(U.$$typeof){case s:case e:Ne=!0}}if(Ne)return Ne=U,we=we(Ne),U=te===""?"."+$(Ne,0):te,T(we)?(be="",U!=null&&(be=U.replace(H,"$&/")+"/"),k(we,ee,be,"",function(At){return At})):we!=null&&(I(we)&&(we=O(we,be+(!we.key||Ne&&Ne.key===we.key?"":(""+we.key).replace(H,"$&/")+"/")+U)),ee.push(we)),1;if(Ne=0,te=te===""?".":te+":",T(U))for(var ye=0;ye<U.length;ye++){Te=U[ye];var Xe=te+$(Te,ye);Ne+=k(Te,ee,be,Xe,we)}else if(Xe=_(U),typeof Xe=="function")for(U=Xe.call(U),ye=0;!(Te=U.next()).done;)Te=Te.value,Xe=te+$(Te,ye++),Ne+=k(Te,ee,be,Xe,we);else if(Te==="object")throw ee=String(U),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.");return Ne}function Z(U,ee,be){if(U==null)return U;var te=[],we=0;return k(U,te,"","",function(Te){return ee.call(be,Te,we++)}),te}function ie(U){if(U._status===-1){var ee=U._result;ee=ee(),ee.then(function(be){(U._status===0||U._status===-1)&&(U._status=1,U._result=be)},function(be){(U._status===0||U._status===-1)&&(U._status=2,U._result=be)}),U._status===-1&&(U._status=0,U._result=ee)}if(U._status===1)return U._result.default;throw U._result}var V={current:null},j={transition:null},W={ReactCurrentDispatcher:V,ReactCurrentBatchConfig:j,ReactCurrentOwner:D};function J(){throw Error("act(...) is not supported in production builds of React.")}return Lt.Children={map:Z,forEach:function(U,ee,be){Z(U,function(){ee.apply(this,arguments)},be)},count:function(U){var ee=0;return Z(U,function(){ee++}),ee},toArray:function(U){return Z(U,function(ee){return ee})||[]},only:function(U){if(!I(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},Lt.Component=x,Lt.Fragment=t,Lt.Profiler=r,Lt.PureComponent=C,Lt.StrictMode=n,Lt.Suspense=f,Lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W,Lt.act=J,Lt.cloneElement=function(U,ee,be){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var te=E({},U.props),we=U.key,Te=U.ref,Ne=U._owner;if(ee!=null){if(ee.ref!==void 0&&(Te=ee.ref,Ne=D.current),ee.key!==void 0&&(we=""+ee.key),U.type&&U.type.defaultProps)var ye=U.type.defaultProps;for(Xe in ee)L.call(ee,Xe)&&!w.hasOwnProperty(Xe)&&(te[Xe]=ee[Xe]===void 0&&ye!==void 0?ye[Xe]:ee[Xe])}var Xe=arguments.length-2;if(Xe===1)te.children=be;else if(1<Xe){ye=Array(Xe);for(var At=0;At<Xe;At++)ye[At]=arguments[At+2];te.children=ye}return{$$typeof:s,type:U.type,key:we,ref:Te,props:te,_owner:Ne}},Lt.createContext=function(U){return U={$$typeof:l,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:a,_context:U},U.Consumer=U},Lt.createElement=A,Lt.createFactory=function(U){var ee=A.bind(null,U);return ee.type=U,ee},Lt.createRef=function(){return{current:null}},Lt.forwardRef=function(U){return{$$typeof:c,render:U}},Lt.isValidElement=I,Lt.lazy=function(U){return{$$typeof:p,_payload:{_status:-1,_result:U},_init:ie}},Lt.memo=function(U,ee){return{$$typeof:d,type:U,compare:ee===void 0?null:ee}},Lt.startTransition=function(U){var ee=j.transition;j.transition={};try{U()}finally{j.transition=ee}},Lt.unstable_act=J,Lt.useCallback=function(U,ee){return V.current.useCallback(U,ee)},Lt.useContext=function(U){return V.current.useContext(U)},Lt.useDebugValue=function(){},Lt.useDeferredValue=function(U){return V.current.useDeferredValue(U)},Lt.useEffect=function(U,ee){return V.current.useEffect(U,ee)},Lt.useId=function(){return V.current.useId()},Lt.useImperativeHandle=function(U,ee,be){return V.current.useImperativeHandle(U,ee,be)},Lt.useInsertionEffect=function(U,ee){return V.current.useInsertionEffect(U,ee)},Lt.useLayoutEffect=function(U,ee){return V.current.useLayoutEffect(U,ee)},Lt.useMemo=function(U,ee){return V.current.useMemo(U,ee)},Lt.useReducer=function(U,ee,be){return V.current.useReducer(U,ee,be)},Lt.useRef=function(U){return V.current.useRef(U)},Lt.useState=function(U){return V.current.useState(U)},Lt.useSyncExternalStore=function(U,ee,be){return V.current.useSyncExternalStore(U,ee,be)},Lt.useTransition=function(){return V.current.useTransition()},Lt.version="18.3.1",Lt}var Hg;function Up(){return Hg||(Hg=1,kd.exports=QS()),kd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vg;function eM(){if(Vg)return sl;Vg=1;var s=Up(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,r=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function l(c,f,d){var p,g={},_=null,v=null;d!==void 0&&(_=""+d),f.key!==void 0&&(_=""+f.key),f.ref!==void 0&&(v=f.ref);for(p in f)n.call(f,p)&&!a.hasOwnProperty(p)&&(g[p]=f[p]);if(c&&c.defaultProps)for(p in f=c.defaultProps,f)g[p]===void 0&&(g[p]=f[p]);return{$$typeof:e,type:c,key:_,ref:v,props:g,_owner:r.current}}return sl.Fragment=t,sl.jsx=l,sl.jsxs=l,sl}var Wg;function tM(){return Wg||(Wg=1,Fd.exports=eM()),Fd.exports}var Y=tM(),je=Up(),ju={},Bd={exports:{}},fi={},zd={exports:{}},Gd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xg;function nM(){return Xg||(Xg=1,(function(s){function e(j,W){var J=j.length;j.push(W);e:for(;0<J;){var U=J-1>>>1,ee=j[U];if(0<r(ee,W))j[U]=W,j[J]=ee,J=U;else break e}}function t(j){return j.length===0?null:j[0]}function n(j){if(j.length===0)return null;var W=j[0],J=j.pop();if(J!==W){j[0]=J;e:for(var U=0,ee=j.length,be=ee>>>1;U<be;){var te=2*(U+1)-1,we=j[te],Te=te+1,Ne=j[Te];if(0>r(we,J))Te<ee&&0>r(Ne,we)?(j[U]=Ne,j[Te]=J,U=Te):(j[U]=we,j[te]=J,U=te);else if(Te<ee&&0>r(Ne,J))j[U]=Ne,j[Te]=J,U=Te;else break e}}return W}function r(j,W){var J=j.sortIndex-W.sortIndex;return J!==0?J:j.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;s.unstable_now=function(){return a.now()}}else{var l=Date,c=l.now();s.unstable_now=function(){return l.now()-c}}var f=[],d=[],p=1,g=null,_=3,v=!1,E=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(j){for(var W=t(d);W!==null;){if(W.callback===null)n(d);else if(W.startTime<=j)n(d),W.sortIndex=W.expirationTime,e(f,W);else break;W=t(d)}}function T(j){if(M=!1,R(j),!E)if(t(f)!==null)E=!0,ie(L);else{var W=t(d);W!==null&&V(T,W.startTime-j)}}function L(j,W){E=!1,M&&(M=!1,y(A),A=-1),v=!0;var J=_;try{for(R(W),g=t(f);g!==null&&(!(g.expirationTime>W)||j&&!B());){var U=g.callback;if(typeof U=="function"){g.callback=null,_=g.priorityLevel;var ee=U(g.expirationTime<=W);W=s.unstable_now(),typeof ee=="function"?g.callback=ee:g===t(f)&&n(f),R(W)}else n(f);g=t(f)}if(g!==null)var be=!0;else{var te=t(d);te!==null&&V(T,te.startTime-W),be=!1}return be}finally{g=null,_=J,v=!1}}var D=!1,w=null,A=-1,O=5,I=-1;function B(){return!(s.unstable_now()-I<O)}function H(){if(w!==null){var j=s.unstable_now();I=j;var W=!0;try{W=w(!0,j)}finally{W?$():(D=!1,w=null)}}else D=!1}var $;if(typeof C=="function")$=function(){C(H)};else if(typeof MessageChannel<"u"){var k=new MessageChannel,Z=k.port2;k.port1.onmessage=H,$=function(){Z.postMessage(null)}}else $=function(){x(H,0)};function ie(j){w=j,D||(D=!0,$())}function V(j,W){A=x(function(){j(s.unstable_now())},W)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(j){j.callback=null},s.unstable_continueExecution=function(){E||v||(E=!0,ie(L))},s.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):O=0<j?Math.floor(1e3/j):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(j){switch(_){case 1:case 2:case 3:var W=3;break;default:W=_}var J=_;_=W;try{return j()}finally{_=J}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(j,W){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var J=_;_=j;try{return W()}finally{_=J}},s.unstable_scheduleCallback=function(j,W,J){var U=s.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?U+J:U):J=U,j){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=J+ee,j={id:p++,callback:W,priorityLevel:j,startTime:J,expirationTime:ee,sortIndex:-1},J>U?(j.sortIndex=J,e(d,j),t(f)===null&&j===t(d)&&(M?(y(A),A=-1):M=!0,V(T,J-U))):(j.sortIndex=ee,e(f,j),E||v||(E=!0,ie(L))),j},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(j){var W=_;return function(){var J=_;_=W;try{return j.apply(this,arguments)}finally{_=J}}}})(Gd)),Gd}var Yg;function iM(){return Yg||(Yg=1,zd.exports=nM()),zd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qg;function rM(){if(qg)return fi;qg=1;var s=Up(),e=iM();function t(i){for(var o="https://reactjs.org/docs/error-decoder.html?invariant="+i,u=1;u<arguments.length;u++)o+="&args[]="+encodeURIComponent(arguments[u]);return"Minified React error #"+i+"; visit "+o+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var n=new Set,r={};function a(i,o){l(i,o),l(i+"Capture",o)}function l(i,o){for(r[i]=o,i=0;i<o.length;i++)n.add(o[i])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,d=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},g={};function _(i){return f.call(g,i)?!0:f.call(p,i)?!1:d.test(i)?g[i]=!0:(p[i]=!0,!1)}function v(i,o,u,h){if(u!==null&&u.type===0)return!1;switch(typeof o){case"function":case"symbol":return!0;case"boolean":return h?!1:u!==null?!u.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function E(i,o,u,h){if(o===null||typeof o>"u"||v(i,o,u,h))return!0;if(h)return!1;if(u!==null)switch(u.type){case 3:return!o;case 4:return o===!1;case 5:return isNaN(o);case 6:return isNaN(o)||1>o}return!1}function M(i,o,u,h,m,S,P){this.acceptsBooleans=o===2||o===3||o===4,this.attributeName=h,this.attributeNamespace=m,this.mustUseProperty=u,this.propertyName=i,this.type=o,this.sanitizeURL=S,this.removeEmptyString=P}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){x[i]=new M(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var o=i[0];x[o]=new M(o,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){x[i]=new M(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){x[i]=new M(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){x[i]=new M(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){x[i]=new M(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){x[i]=new M(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){x[i]=new M(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){x[i]=new M(i,5,!1,i.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function C(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var o=i.replace(y,C);x[o]=new M(o,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var o=i.replace(y,C);x[o]=new M(o,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var o=i.replace(y,C);x[o]=new M(o,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){x[i]=new M(i,1,!1,i.toLowerCase(),null,!1,!1)}),x.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){x[i]=new M(i,1,!1,i.toLowerCase(),null,!0,!0)});function R(i,o,u,h){var m=x.hasOwnProperty(o)?x[o]:null;(m!==null?m.type!==0:h||!(2<o.length)||o[0]!=="o"&&o[0]!=="O"||o[1]!=="n"&&o[1]!=="N")&&(E(o,u,m,h)&&(u=null),h||m===null?_(o)&&(u===null?i.removeAttribute(o):i.setAttribute(o,""+u)):m.mustUseProperty?i[m.propertyName]=u===null?m.type===3?!1:"":u:(o=m.attributeName,h=m.attributeNamespace,u===null?i.removeAttribute(o):(m=m.type,u=m===3||m===4&&u===!0?"":""+u,h?i.setAttributeNS(h,o,u):i.setAttribute(o,u))))}var T=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,L=Symbol.for("react.element"),D=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),O=Symbol.for("react.profiler"),I=Symbol.for("react.provider"),B=Symbol.for("react.context"),H=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),k=Symbol.for("react.suspense_list"),Z=Symbol.for("react.memo"),ie=Symbol.for("react.lazy"),V=Symbol.for("react.offscreen"),j=Symbol.iterator;function W(i){return i===null||typeof i!="object"?null:(i=j&&i[j]||i["@@iterator"],typeof i=="function"?i:null)}var J=Object.assign,U;function ee(i){if(U===void 0)try{throw Error()}catch(u){var o=u.stack.trim().match(/\n( *(at )?)/);U=o&&o[1]||""}return`
`+U+i}var be=!1;function te(i,o){if(!i||be)return"";be=!0;var u=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(o)if(o=function(){throw Error()},Object.defineProperty(o.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(o,[])}catch(de){var h=de}Reflect.construct(i,[],o)}else{try{o.call()}catch(de){h=de}i.call(o.prototype)}else{try{throw Error()}catch(de){h=de}i()}}catch(de){if(de&&h&&typeof de.stack=="string"){for(var m=de.stack.split(`
`),S=h.stack.split(`
`),P=m.length-1,z=S.length-1;1<=P&&0<=z&&m[P]!==S[z];)z--;for(;1<=P&&0<=z;P--,z--)if(m[P]!==S[z]){if(P!==1||z!==1)do if(P--,z--,0>z||m[P]!==S[z]){var q=`
`+m[P].replace(" at new "," at ");return i.displayName&&q.includes("<anonymous>")&&(q=q.replace("<anonymous>",i.displayName)),q}while(1<=P&&0<=z);break}}}finally{be=!1,Error.prepareStackTrace=u}return(i=i?i.displayName||i.name:"")?ee(i):""}function we(i){switch(i.tag){case 5:return ee(i.type);case 16:return ee("Lazy");case 13:return ee("Suspense");case 19:return ee("SuspenseList");case 0:case 2:case 15:return i=te(i.type,!1),i;case 11:return i=te(i.type.render,!1),i;case 1:return i=te(i.type,!0),i;default:return""}}function Te(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case w:return"Fragment";case D:return"Portal";case O:return"Profiler";case A:return"StrictMode";case $:return"Suspense";case k:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case B:return(i.displayName||"Context")+".Consumer";case I:return(i._context.displayName||"Context")+".Provider";case H:var o=i.render;return i=i.displayName,i||(i=o.displayName||o.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case Z:return o=i.displayName||null,o!==null?o:Te(i.type)||"Memo";case ie:o=i._payload,i=i._init;try{return Te(i(o))}catch{}}return null}function Ne(i){var o=i.type;switch(i.tag){case 24:return"Cache";case 9:return(o.displayName||"Context")+".Consumer";case 10:return(o._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=o.render,i=i.displayName||i.name||"",o.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return o;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Te(o);case 8:return o===A?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof o=="function")return o.displayName||o.name||null;if(typeof o=="string")return o}return null}function ye(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function Xe(i){var o=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(o==="checkbox"||o==="radio")}function At(i){var o=Xe(i)?"checked":"value",u=Object.getOwnPropertyDescriptor(i.constructor.prototype,o),h=""+i[o];if(!i.hasOwnProperty(o)&&typeof u<"u"&&typeof u.get=="function"&&typeof u.set=="function"){var m=u.get,S=u.set;return Object.defineProperty(i,o,{configurable:!0,get:function(){return m.call(this)},set:function(P){h=""+P,S.call(this,P)}}),Object.defineProperty(i,o,{enumerable:u.enumerable}),{getValue:function(){return h},setValue:function(P){h=""+P},stopTracking:function(){i._valueTracker=null,delete i[o]}}}}function nt(i){i._valueTracker||(i._valueTracker=At(i))}function xt(i){if(!i)return!1;var o=i._valueTracker;if(!o)return!0;var u=o.getValue(),h="";return i&&(h=Xe(i)?i.checked?"true":"false":i.value),i=h,i!==u?(o.setValue(i),!0):!1}function he(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function le(i,o){var u=o.checked;return J({},o,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:u??i._wrapperState.initialChecked})}function ve(i,o){var u=o.defaultValue==null?"":o.defaultValue,h=o.checked!=null?o.checked:o.defaultChecked;u=ye(o.value!=null?o.value:u),i._wrapperState={initialChecked:h,initialValue:u,controlled:o.type==="checkbox"||o.type==="radio"?o.checked!=null:o.value!=null}}function ge(i,o){o=o.checked,o!=null&&R(i,"checked",o,!1)}function xe(i,o){ge(i,o);var u=ye(o.value),h=o.type;if(u!=null)h==="number"?(u===0&&i.value===""||i.value!=u)&&(i.value=""+u):i.value!==""+u&&(i.value=""+u);else if(h==="submit"||h==="reset"){i.removeAttribute("value");return}o.hasOwnProperty("value")?Ye(i,o.type,u):o.hasOwnProperty("defaultValue")&&Ye(i,o.type,ye(o.defaultValue)),o.checked==null&&o.defaultChecked!=null&&(i.defaultChecked=!!o.defaultChecked)}function Se(i,o,u){if(o.hasOwnProperty("value")||o.hasOwnProperty("defaultValue")){var h=o.type;if(!(h!=="submit"&&h!=="reset"||o.value!==void 0&&o.value!==null))return;o=""+i._wrapperState.initialValue,u||o===i.value||(i.value=o),i.defaultValue=o}u=i.name,u!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,u!==""&&(i.name=u)}function Ye(i,o,u){(o!=="number"||he(i.ownerDocument)!==i)&&(u==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+u&&(i.defaultValue=""+u))}var Ge=Array.isArray;function ht(i,o,u,h){if(i=i.options,o){o={};for(var m=0;m<u.length;m++)o["$"+u[m]]=!0;for(u=0;u<i.length;u++)m=o.hasOwnProperty("$"+i[u].value),i[u].selected!==m&&(i[u].selected=m),m&&h&&(i[u].defaultSelected=!0)}else{for(u=""+ye(u),o=null,m=0;m<i.length;m++){if(i[m].value===u){i[m].selected=!0,h&&(i[m].defaultSelected=!0);return}o!==null||i[m].disabled||(o=i[m])}o!==null&&(o.selected=!0)}}function lt(i,o){if(o.dangerouslySetInnerHTML!=null)throw Error(t(91));return J({},o,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function bt(i,o){var u=o.value;if(u==null){if(u=o.children,o=o.defaultValue,u!=null){if(o!=null)throw Error(t(92));if(Ge(u)){if(1<u.length)throw Error(t(93));u=u[0]}o=u}o==null&&(o=""),u=o}i._wrapperState={initialValue:ye(u)}}function K(i,o){var u=ye(o.value),h=ye(o.defaultValue);u!=null&&(u=""+u,u!==i.value&&(i.value=u),o.defaultValue==null&&i.defaultValue!==u&&(i.defaultValue=u)),h!=null&&(i.defaultValue=""+h)}function Qt(i){var o=i.textContent;o===i._wrapperState.initialValue&&o!==""&&o!==null&&(i.value=o)}function Et(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Nt(i,o){return i==null||i==="http://www.w3.org/1999/xhtml"?Et(o):i==="http://www.w3.org/2000/svg"&&o==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var Oe,Kt=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(o,u,h,m){MSApp.execUnsafeLocalFunction(function(){return i(o,u,h,m)})}:i})(function(i,o){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=o;else{for(Oe=Oe||document.createElement("div"),Oe.innerHTML="<svg>"+o.valueOf().toString()+"</svg>",o=Oe.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;o.firstChild;)i.appendChild(o.firstChild)}});function ft(i,o){if(o){var u=i.firstChild;if(u&&u===i.lastChild&&u.nodeType===3){u.nodeValue=o;return}}i.textContent=o}var mt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},F=["Webkit","ms","Moz","O"];Object.keys(mt).forEach(function(i){F.forEach(function(o){o=o+i.charAt(0).toUpperCase()+i.substring(1),mt[o]=mt[i]})});function b(i,o,u){return o==null||typeof o=="boolean"||o===""?"":u||typeof o!="number"||o===0||mt.hasOwnProperty(i)&&mt[i]?(""+o).trim():o+"px"}function se(i,o){i=i.style;for(var u in o)if(o.hasOwnProperty(u)){var h=u.indexOf("--")===0,m=b(u,o[u],h);u==="float"&&(u="cssFloat"),h?i.setProperty(u,m):i[u]=m}}var Ee=J({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pe(i,o){if(o){if(Ee[i]&&(o.children!=null||o.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(o.dangerouslySetInnerHTML!=null){if(o.children!=null)throw Error(t(60));if(typeof o.dangerouslySetInnerHTML!="object"||!("__html"in o.dangerouslySetInnerHTML))throw Error(t(61))}if(o.style!=null&&typeof o.style!="object")throw Error(t(62))}}function Ae(i,o){if(i.indexOf("-")===-1)return typeof o.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ie=null;function me(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var fe=null,Pe=null,G=null;function Me(i){if(i=Wa(i)){if(typeof fe!="function")throw Error(t(280));var o=i.stateNode;o&&(o=hu(o),fe(i.stateNode,i.type,o))}}function _e(i){Pe?G?G.push(i):G=[i]:Pe=i}function He(){if(Pe){var i=Pe,o=G;if(G=Pe=null,Me(i),o)for(i=0;i<o.length;i++)Me(o[i])}}function Fe(i,o){return i(o)}function ze(){}var ut=!1;function Tt(i,o,u){if(ut)return i(o,u);ut=!0;try{return Fe(i,o,u)}finally{ut=!1,(Pe!==null||G!==null)&&(ze(),He())}}function De(i,o){var u=i.stateNode;if(u===null)return null;var h=hu(u);if(h===null)return null;u=h[o];e:switch(o){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(h=!h.disabled)||(i=i.type,h=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!h;break e;default:i=!1}if(i)return null;if(u&&typeof u!="function")throw Error(t(231,o,typeof u));return u}var pt=!1;if(c)try{var yt={};Object.defineProperty(yt,"passive",{get:function(){pt=!0}}),window.addEventListener("test",yt,yt),window.removeEventListener("test",yt,yt)}catch{pt=!1}function Ke(i,o,u,h,m,S,P,z,q){var de=Array.prototype.slice.call(arguments,3);try{o.apply(u,de)}catch(Le){this.onError(Le)}}var Ut=!1,ln=null,yi=!1,mo=null,wa={onError:function(i){Ut=!0,ln=i}};function af(i,o,u,h,m,S,P,z,q){Ut=!1,ln=null,Ke.apply(wa,arguments)}function Kl(i,o,u,h,m,S,P,z,q){if(af.apply(this,arguments),Ut){if(Ut){var de=ln;Ut=!1,ln=null}else throw Error(t(198));yi||(yi=!0,mo=de)}}function ar(i){var o=i,u=i;if(i.alternate)for(;o.return;)o=o.return;else{i=o;do o=i,(o.flags&4098)!==0&&(u=o.return),i=o.return;while(i)}return o.tag===3?u:null}function lr(i){if(i.tag===13){var o=i.memoizedState;if(o===null&&(i=i.alternate,i!==null&&(o=i.memoizedState)),o!==null)return o.dehydrated}return null}function go(i){if(ar(i)!==i)throw Error(t(188))}function $l(i){var o=i.alternate;if(!o){if(o=ar(i),o===null)throw Error(t(188));return o!==i?null:i}for(var u=i,h=o;;){var m=u.return;if(m===null)break;var S=m.alternate;if(S===null){if(h=m.return,h!==null){u=h;continue}break}if(m.child===S.child){for(S=m.child;S;){if(S===u)return go(m),i;if(S===h)return go(m),o;S=S.sibling}throw Error(t(188))}if(u.return!==h.return)u=m,h=S;else{for(var P=!1,z=m.child;z;){if(z===u){P=!0,u=m,h=S;break}if(z===h){P=!0,h=m,u=S;break}z=z.sibling}if(!P){for(z=S.child;z;){if(z===u){P=!0,u=S,h=m;break}if(z===h){P=!0,h=S,u=m;break}z=z.sibling}if(!P)throw Error(t(189))}}if(u.alternate!==h)throw Error(t(190))}if(u.tag!==3)throw Error(t(188));return u.stateNode.current===u?i:o}function Ta(i){return i=$l(i),i!==null?Us(i):null}function Us(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var o=Us(i);if(o!==null)return o;i=i.sibling}return null}var Aa=e.unstable_scheduleCallback,Ca=e.unstable_cancelCallback,Os=e.unstable_shouldYield,lf=e.unstable_requestPaint,rn=e.unstable_now,Jl=e.unstable_getCurrentPriorityLevel,Ra=e.unstable_ImmediatePriority,Zl=e.unstable_UserBlockingPriority,_o=e.unstable_NormalPriority,jl=e.unstable_LowPriority,N=e.unstable_IdlePriority,X=null,ue=null;function oe(i){if(ue&&typeof ue.onCommitFiberRoot=="function")try{ue.onCommitFiberRoot(X,i,void 0,(i.current.flags&128)===128)}catch{}}var re=Math.clz32?Math.clz32:Ve,We=Math.log,et=Math.LN2;function Ve(i){return i>>>=0,i===0?32:31-(We(i)/et|0)|0}var qe=64,it=4194304;function vt(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function Ct(i,o){var u=i.pendingLanes;if(u===0)return 0;var h=0,m=i.suspendedLanes,S=i.pingedLanes,P=u&268435455;if(P!==0){var z=P&~m;z!==0?h=vt(z):(S&=P,S!==0&&(h=vt(S)))}else P=u&~m,P!==0?h=vt(P):S!==0&&(h=vt(S));if(h===0)return 0;if(o!==0&&o!==h&&(o&m)===0&&(m=h&-h,S=o&-o,m>=S||m===16&&(S&4194240)!==0))return o;if((h&4)!==0&&(h|=u&16),o=i.entangledLanes,o!==0)for(i=i.entanglements,o&=h;0<o;)u=31-re(o),m=1<<u,h|=i[u],o&=~m;return h}function rt(i,o){switch(i){case 1:case 2:case 4:return o+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return o+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pt(i,o){for(var u=i.suspendedLanes,h=i.pingedLanes,m=i.expirationTimes,S=i.pendingLanes;0<S;){var P=31-re(S),z=1<<P,q=m[P];q===-1?((z&u)===0||(z&h)!==0)&&(m[P]=rt(z,o)):q<=o&&(i.expiredLanes|=z),S&=~z}}function sn(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function Yt(){var i=qe;return qe<<=1,(qe&4194240)===0&&(qe=64),i}function Wt(i){for(var o=[],u=0;31>u;u++)o.push(i);return o}function gn(i,o,u){i.pendingLanes|=o,o!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,o=31-re(o),i[o]=u}function st(i,o){var u=i.pendingLanes&~o;i.pendingLanes=o,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=o,i.mutableReadLanes&=o,i.entangledLanes&=o,o=i.entanglements;var h=i.eventTimes;for(i=i.expirationTimes;0<u;){var m=31-re(u),S=1<<m;o[m]=0,h[m]=-1,i[m]=-1,u&=~S}}function Rn(i,o){var u=i.entangledLanes|=o;for(i=i.entanglements;u;){var h=31-re(u),m=1<<h;m&o|i[h]&o&&(i[h]|=o),u&=~m}}var ct=0;function ur(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var bn,$r,Ki,cr,It,xn=!1,Xn=[],Ht=null,Zt=null,In=null,Jr=new Map,ba=new Map,Zr=[],Sy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function wm(i,o){switch(i){case"focusin":case"focusout":Ht=null;break;case"dragenter":case"dragleave":Zt=null;break;case"mouseover":case"mouseout":In=null;break;case"pointerover":case"pointerout":Jr.delete(o.pointerId);break;case"gotpointercapture":case"lostpointercapture":ba.delete(o.pointerId)}}function Pa(i,o,u,h,m,S){return i===null||i.nativeEvent!==S?(i={blockedOn:o,domEventName:u,eventSystemFlags:h,nativeEvent:S,targetContainers:[m]},o!==null&&(o=Wa(o),o!==null&&$r(o)),i):(i.eventSystemFlags|=h,o=i.targetContainers,m!==null&&o.indexOf(m)===-1&&o.push(m),i)}function My(i,o,u,h,m){switch(o){case"focusin":return Ht=Pa(Ht,i,o,u,h,m),!0;case"dragenter":return Zt=Pa(Zt,i,o,u,h,m),!0;case"mouseover":return In=Pa(In,i,o,u,h,m),!0;case"pointerover":var S=m.pointerId;return Jr.set(S,Pa(Jr.get(S)||null,i,o,u,h,m)),!0;case"gotpointercapture":return S=m.pointerId,ba.set(S,Pa(ba.get(S)||null,i,o,u,h,m)),!0}return!1}function Tm(i){var o=Fs(i.target);if(o!==null){var u=ar(o);if(u!==null){if(o=u.tag,o===13){if(o=lr(u),o!==null){i.blockedOn=o,It(i.priority,function(){Ki(u)});return}}else if(o===3&&u.stateNode.current.memoizedState.isDehydrated){i.blockedOn=u.tag===3?u.stateNode.containerInfo:null;return}}}i.blockedOn=null}function Ql(i){if(i.blockedOn!==null)return!1;for(var o=i.targetContainers;0<o.length;){var u=cf(i.domEventName,i.eventSystemFlags,o[0],i.nativeEvent);if(u===null){u=i.nativeEvent;var h=new u.constructor(u.type,u);Ie=h,u.target.dispatchEvent(h),Ie=null}else return o=Wa(u),o!==null&&$r(o),i.blockedOn=u,!1;o.shift()}return!0}function Am(i,o,u){Ql(i)&&u.delete(o)}function Ey(){xn=!1,Ht!==null&&Ql(Ht)&&(Ht=null),Zt!==null&&Ql(Zt)&&(Zt=null),In!==null&&Ql(In)&&(In=null),Jr.forEach(Am),ba.forEach(Am)}function La(i,o){i.blockedOn===o&&(i.blockedOn=null,xn||(xn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Ey)))}function Na(i){function o(m){return La(m,i)}if(0<Xn.length){La(Xn[0],i);for(var u=1;u<Xn.length;u++){var h=Xn[u];h.blockedOn===i&&(h.blockedOn=null)}}for(Ht!==null&&La(Ht,i),Zt!==null&&La(Zt,i),In!==null&&La(In,i),Jr.forEach(o),ba.forEach(o),u=0;u<Zr.length;u++)h=Zr[u],h.blockedOn===i&&(h.blockedOn=null);for(;0<Zr.length&&(u=Zr[0],u.blockedOn===null);)Tm(u),u.blockedOn===null&&Zr.shift()}var vo=T.ReactCurrentBatchConfig,eu=!0;function wy(i,o,u,h){var m=ct,S=vo.transition;vo.transition=null;try{ct=1,uf(i,o,u,h)}finally{ct=m,vo.transition=S}}function Ty(i,o,u,h){var m=ct,S=vo.transition;vo.transition=null;try{ct=4,uf(i,o,u,h)}finally{ct=m,vo.transition=S}}function uf(i,o,u,h){if(eu){var m=cf(i,o,u,h);if(m===null)Cf(i,o,h,tu,u),wm(i,h);else if(My(m,i,o,u,h))h.stopPropagation();else if(wm(i,h),o&4&&-1<Sy.indexOf(i)){for(;m!==null;){var S=Wa(m);if(S!==null&&bn(S),S=cf(i,o,u,h),S===null&&Cf(i,o,h,tu,u),S===m)break;m=S}m!==null&&h.stopPropagation()}else Cf(i,o,h,null,u)}}var tu=null;function cf(i,o,u,h){if(tu=null,i=me(h),i=Fs(i),i!==null)if(o=ar(i),o===null)i=null;else if(u=o.tag,u===13){if(i=lr(o),i!==null)return i;i=null}else if(u===3){if(o.stateNode.current.memoizedState.isDehydrated)return o.tag===3?o.stateNode.containerInfo:null;i=null}else o!==i&&(i=null);return tu=i,null}function Cm(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Jl()){case Ra:return 1;case Zl:return 4;case _o:case jl:return 16;case N:return 536870912;default:return 16}default:return 16}}var jr=null,ff=null,nu=null;function Rm(){if(nu)return nu;var i,o=ff,u=o.length,h,m="value"in jr?jr.value:jr.textContent,S=m.length;for(i=0;i<u&&o[i]===m[i];i++);var P=u-i;for(h=1;h<=P&&o[u-h]===m[S-h];h++);return nu=m.slice(i,1<h?1-h:void 0)}function iu(i){var o=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&o===13&&(i=13)):i=o,i===10&&(i=13),32<=i||i===13?i:0}function ru(){return!0}function bm(){return!1}function Si(i){function o(u,h,m,S,P){this._reactName=u,this._targetInst=m,this.type=h,this.nativeEvent=S,this.target=P,this.currentTarget=null;for(var z in i)i.hasOwnProperty(z)&&(u=i[z],this[z]=u?u(S):S[z]);return this.isDefaultPrevented=(S.defaultPrevented!=null?S.defaultPrevented:S.returnValue===!1)?ru:bm,this.isPropagationStopped=bm,this}return J(o.prototype,{preventDefault:function(){this.defaultPrevented=!0;var u=this.nativeEvent;u&&(u.preventDefault?u.preventDefault():typeof u.returnValue!="unknown"&&(u.returnValue=!1),this.isDefaultPrevented=ru)},stopPropagation:function(){var u=this.nativeEvent;u&&(u.stopPropagation?u.stopPropagation():typeof u.cancelBubble!="unknown"&&(u.cancelBubble=!0),this.isPropagationStopped=ru)},persist:function(){},isPersistent:ru}),o}var xo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},df=Si(xo),Da=J({},xo,{view:0,detail:0}),Ay=Si(Da),hf,pf,Ia,su=J({},Da,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gf,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Ia&&(Ia&&i.type==="mousemove"?(hf=i.screenX-Ia.screenX,pf=i.screenY-Ia.screenY):pf=hf=0,Ia=i),hf)},movementY:function(i){return"movementY"in i?i.movementY:pf}}),Pm=Si(su),Cy=J({},su,{dataTransfer:0}),Ry=Si(Cy),by=J({},Da,{relatedTarget:0}),mf=Si(by),Py=J({},xo,{animationName:0,elapsedTime:0,pseudoElement:0}),Ly=Si(Py),Ny=J({},xo,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),Dy=Si(Ny),Iy=J({},xo,{data:0}),Lm=Si(Iy),Uy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Oy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ky(i){var o=this.nativeEvent;return o.getModifierState?o.getModifierState(i):(i=Fy[i])?!!o[i]:!1}function gf(){return ky}var By=J({},Da,{key:function(i){if(i.key){var o=Uy[i.key]||i.key;if(o!=="Unidentified")return o}return i.type==="keypress"?(i=iu(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?Oy[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gf,charCode:function(i){return i.type==="keypress"?iu(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?iu(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),zy=Si(By),Gy=J({},su,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nm=Si(Gy),Hy=J({},Da,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gf}),Vy=Si(Hy),Wy=J({},xo,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xy=Si(Wy),Yy=J({},su,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),qy=Si(Yy),Ky=[9,13,27,32],_f=c&&"CompositionEvent"in window,Ua=null;c&&"documentMode"in document&&(Ua=document.documentMode);var $y=c&&"TextEvent"in window&&!Ua,Dm=c&&(!_f||Ua&&8<Ua&&11>=Ua),Im=" ",Um=!1;function Om(i,o){switch(i){case"keyup":return Ky.indexOf(o.keyCode)!==-1;case"keydown":return o.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fm(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var yo=!1;function Jy(i,o){switch(i){case"compositionend":return Fm(o);case"keypress":return o.which!==32?null:(Um=!0,Im);case"textInput":return i=o.data,i===Im&&Um?null:i;default:return null}}function Zy(i,o){if(yo)return i==="compositionend"||!_f&&Om(i,o)?(i=Rm(),nu=ff=jr=null,yo=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(o.ctrlKey||o.altKey||o.metaKey)||o.ctrlKey&&o.altKey){if(o.char&&1<o.char.length)return o.char;if(o.which)return String.fromCharCode(o.which)}return null;case"compositionend":return Dm&&o.locale!=="ko"?null:o.data;default:return null}}var jy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function km(i){var o=i&&i.nodeName&&i.nodeName.toLowerCase();return o==="input"?!!jy[i.type]:o==="textarea"}function Bm(i,o,u,h){_e(h),o=cu(o,"onChange"),0<o.length&&(u=new df("onChange","change",null,u,h),i.push({event:u,listeners:o}))}var Oa=null,Fa=null;function Qy(i){i0(i,0)}function ou(i){var o=To(i);if(xt(o))return i}function eS(i,o){if(i==="change")return o}var zm=!1;if(c){var vf;if(c){var xf="oninput"in document;if(!xf){var Gm=document.createElement("div");Gm.setAttribute("oninput","return;"),xf=typeof Gm.oninput=="function"}vf=xf}else vf=!1;zm=vf&&(!document.documentMode||9<document.documentMode)}function Hm(){Oa&&(Oa.detachEvent("onpropertychange",Vm),Fa=Oa=null)}function Vm(i){if(i.propertyName==="value"&&ou(Fa)){var o=[];Bm(o,Fa,i,me(i)),Tt(Qy,o)}}function tS(i,o,u){i==="focusin"?(Hm(),Oa=o,Fa=u,Oa.attachEvent("onpropertychange",Vm)):i==="focusout"&&Hm()}function nS(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return ou(Fa)}function iS(i,o){if(i==="click")return ou(o)}function rS(i,o){if(i==="input"||i==="change")return ou(o)}function sS(i,o){return i===o&&(i!==0||1/i===1/o)||i!==i&&o!==o}var $i=typeof Object.is=="function"?Object.is:sS;function ka(i,o){if($i(i,o))return!0;if(typeof i!="object"||i===null||typeof o!="object"||o===null)return!1;var u=Object.keys(i),h=Object.keys(o);if(u.length!==h.length)return!1;for(h=0;h<u.length;h++){var m=u[h];if(!f.call(o,m)||!$i(i[m],o[m]))return!1}return!0}function Wm(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function Xm(i,o){var u=Wm(i);i=0;for(var h;u;){if(u.nodeType===3){if(h=i+u.textContent.length,i<=o&&h>=o)return{node:u,offset:o-i};i=h}e:{for(;u;){if(u.nextSibling){u=u.nextSibling;break e}u=u.parentNode}u=void 0}u=Wm(u)}}function Ym(i,o){return i&&o?i===o?!0:i&&i.nodeType===3?!1:o&&o.nodeType===3?Ym(i,o.parentNode):"contains"in i?i.contains(o):i.compareDocumentPosition?!!(i.compareDocumentPosition(o)&16):!1:!1}function qm(){for(var i=window,o=he();o instanceof i.HTMLIFrameElement;){try{var u=typeof o.contentWindow.location.href=="string"}catch{u=!1}if(u)i=o.contentWindow;else break;o=he(i.document)}return o}function yf(i){var o=i&&i.nodeName&&i.nodeName.toLowerCase();return o&&(o==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||o==="textarea"||i.contentEditable==="true")}function oS(i){var o=qm(),u=i.focusedElem,h=i.selectionRange;if(o!==u&&u&&u.ownerDocument&&Ym(u.ownerDocument.documentElement,u)){if(h!==null&&yf(u)){if(o=h.start,i=h.end,i===void 0&&(i=o),"selectionStart"in u)u.selectionStart=o,u.selectionEnd=Math.min(i,u.value.length);else if(i=(o=u.ownerDocument||document)&&o.defaultView||window,i.getSelection){i=i.getSelection();var m=u.textContent.length,S=Math.min(h.start,m);h=h.end===void 0?S:Math.min(h.end,m),!i.extend&&S>h&&(m=h,h=S,S=m),m=Xm(u,S);var P=Xm(u,h);m&&P&&(i.rangeCount!==1||i.anchorNode!==m.node||i.anchorOffset!==m.offset||i.focusNode!==P.node||i.focusOffset!==P.offset)&&(o=o.createRange(),o.setStart(m.node,m.offset),i.removeAllRanges(),S>h?(i.addRange(o),i.extend(P.node,P.offset)):(o.setEnd(P.node,P.offset),i.addRange(o)))}}for(o=[],i=u;i=i.parentNode;)i.nodeType===1&&o.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<o.length;u++)i=o[u],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var aS=c&&"documentMode"in document&&11>=document.documentMode,So=null,Sf=null,Ba=null,Mf=!1;function Km(i,o,u){var h=u.window===u?u.document:u.nodeType===9?u:u.ownerDocument;Mf||So==null||So!==he(h)||(h=So,"selectionStart"in h&&yf(h)?h={start:h.selectionStart,end:h.selectionEnd}:(h=(h.ownerDocument&&h.ownerDocument.defaultView||window).getSelection(),h={anchorNode:h.anchorNode,anchorOffset:h.anchorOffset,focusNode:h.focusNode,focusOffset:h.focusOffset}),Ba&&ka(Ba,h)||(Ba=h,h=cu(Sf,"onSelect"),0<h.length&&(o=new df("onSelect","select",null,o,u),i.push({event:o,listeners:h}),o.target=So)))}function au(i,o){var u={};return u[i.toLowerCase()]=o.toLowerCase(),u["Webkit"+i]="webkit"+o,u["Moz"+i]="moz"+o,u}var Mo={animationend:au("Animation","AnimationEnd"),animationiteration:au("Animation","AnimationIteration"),animationstart:au("Animation","AnimationStart"),transitionend:au("Transition","TransitionEnd")},Ef={},$m={};c&&($m=document.createElement("div").style,"AnimationEvent"in window||(delete Mo.animationend.animation,delete Mo.animationiteration.animation,delete Mo.animationstart.animation),"TransitionEvent"in window||delete Mo.transitionend.transition);function lu(i){if(Ef[i])return Ef[i];if(!Mo[i])return i;var o=Mo[i],u;for(u in o)if(o.hasOwnProperty(u)&&u in $m)return Ef[i]=o[u];return i}var Jm=lu("animationend"),Zm=lu("animationiteration"),jm=lu("animationstart"),Qm=lu("transitionend"),e0=new Map,t0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qr(i,o){e0.set(i,o),a(o,[i])}for(var wf=0;wf<t0.length;wf++){var Tf=t0[wf],lS=Tf.toLowerCase(),uS=Tf[0].toUpperCase()+Tf.slice(1);Qr(lS,"on"+uS)}Qr(Jm,"onAnimationEnd"),Qr(Zm,"onAnimationIteration"),Qr(jm,"onAnimationStart"),Qr("dblclick","onDoubleClick"),Qr("focusin","onFocus"),Qr("focusout","onBlur"),Qr(Qm,"onTransitionEnd"),l("onMouseEnter",["mouseout","mouseover"]),l("onMouseLeave",["mouseout","mouseover"]),l("onPointerEnter",["pointerout","pointerover"]),l("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var za="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cS=new Set("cancel close invalid load scroll toggle".split(" ").concat(za));function n0(i,o,u){var h=i.type||"unknown-event";i.currentTarget=u,Kl(h,o,void 0,i),i.currentTarget=null}function i0(i,o){o=(o&4)!==0;for(var u=0;u<i.length;u++){var h=i[u],m=h.event;h=h.listeners;e:{var S=void 0;if(o)for(var P=h.length-1;0<=P;P--){var z=h[P],q=z.instance,de=z.currentTarget;if(z=z.listener,q!==S&&m.isPropagationStopped())break e;n0(m,z,de),S=q}else for(P=0;P<h.length;P++){if(z=h[P],q=z.instance,de=z.currentTarget,z=z.listener,q!==S&&m.isPropagationStopped())break e;n0(m,z,de),S=q}}}if(yi)throw i=mo,yi=!1,mo=null,i}function tn(i,o){var u=o[Df];u===void 0&&(u=o[Df]=new Set);var h=i+"__bubble";u.has(h)||(r0(o,i,2,!1),u.add(h))}function Af(i,o,u){var h=0;o&&(h|=4),r0(u,i,h,o)}var uu="_reactListening"+Math.random().toString(36).slice(2);function Ga(i){if(!i[uu]){i[uu]=!0,n.forEach(function(u){u!=="selectionchange"&&(cS.has(u)||Af(u,!1,i),Af(u,!0,i))});var o=i.nodeType===9?i:i.ownerDocument;o===null||o[uu]||(o[uu]=!0,Af("selectionchange",!1,o))}}function r0(i,o,u,h){switch(Cm(o)){case 1:var m=wy;break;case 4:m=Ty;break;default:m=uf}u=m.bind(null,o,u,i),m=void 0,!pt||o!=="touchstart"&&o!=="touchmove"&&o!=="wheel"||(m=!0),h?m!==void 0?i.addEventListener(o,u,{capture:!0,passive:m}):i.addEventListener(o,u,!0):m!==void 0?i.addEventListener(o,u,{passive:m}):i.addEventListener(o,u,!1)}function Cf(i,o,u,h,m){var S=h;if((o&1)===0&&(o&2)===0&&h!==null)e:for(;;){if(h===null)return;var P=h.tag;if(P===3||P===4){var z=h.stateNode.containerInfo;if(z===m||z.nodeType===8&&z.parentNode===m)break;if(P===4)for(P=h.return;P!==null;){var q=P.tag;if((q===3||q===4)&&(q=P.stateNode.containerInfo,q===m||q.nodeType===8&&q.parentNode===m))return;P=P.return}for(;z!==null;){if(P=Fs(z),P===null)return;if(q=P.tag,q===5||q===6){h=S=P;continue e}z=z.parentNode}}h=h.return}Tt(function(){var de=S,Le=me(u),Ue=[];e:{var Re=e0.get(i);if(Re!==void 0){var Qe=df,ot=i;switch(i){case"keypress":if(iu(u)===0)break e;case"keydown":case"keyup":Qe=zy;break;case"focusin":ot="focus",Qe=mf;break;case"focusout":ot="blur",Qe=mf;break;case"beforeblur":case"afterblur":Qe=mf;break;case"click":if(u.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Qe=Pm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Qe=Ry;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Qe=Vy;break;case Jm:case Zm:case jm:Qe=Ly;break;case Qm:Qe=Xy;break;case"scroll":Qe=Ay;break;case"wheel":Qe=qy;break;case"copy":case"cut":case"paste":Qe=Dy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Qe=Nm}var at=(o&4)!==0,yn=!at&&i==="scroll",ae=at?Re!==null?Re+"Capture":null:Re;at=[];for(var Q=de,ce;Q!==null;){ce=Q;var ke=ce.stateNode;if(ce.tag===5&&ke!==null&&(ce=ke,ae!==null&&(ke=De(Q,ae),ke!=null&&at.push(Ha(Q,ke,ce)))),yn)break;Q=Q.return}0<at.length&&(Re=new Qe(Re,ot,null,u,Le),Ue.push({event:Re,listeners:at}))}}if((o&7)===0){e:{if(Re=i==="mouseover"||i==="pointerover",Qe=i==="mouseout"||i==="pointerout",Re&&u!==Ie&&(ot=u.relatedTarget||u.fromElement)&&(Fs(ot)||ot[Cr]))break e;if((Qe||Re)&&(Re=Le.window===Le?Le:(Re=Le.ownerDocument)?Re.defaultView||Re.parentWindow:window,Qe?(ot=u.relatedTarget||u.toElement,Qe=de,ot=ot?Fs(ot):null,ot!==null&&(yn=ar(ot),ot!==yn||ot.tag!==5&&ot.tag!==6)&&(ot=null)):(Qe=null,ot=de),Qe!==ot)){if(at=Pm,ke="onMouseLeave",ae="onMouseEnter",Q="mouse",(i==="pointerout"||i==="pointerover")&&(at=Nm,ke="onPointerLeave",ae="onPointerEnter",Q="pointer"),yn=Qe==null?Re:To(Qe),ce=ot==null?Re:To(ot),Re=new at(ke,Q+"leave",Qe,u,Le),Re.target=yn,Re.relatedTarget=ce,ke=null,Fs(Le)===de&&(at=new at(ae,Q+"enter",ot,u,Le),at.target=ce,at.relatedTarget=yn,ke=at),yn=ke,Qe&&ot)t:{for(at=Qe,ae=ot,Q=0,ce=at;ce;ce=Eo(ce))Q++;for(ce=0,ke=ae;ke;ke=Eo(ke))ce++;for(;0<Q-ce;)at=Eo(at),Q--;for(;0<ce-Q;)ae=Eo(ae),ce--;for(;Q--;){if(at===ae||ae!==null&&at===ae.alternate)break t;at=Eo(at),ae=Eo(ae)}at=null}else at=null;Qe!==null&&s0(Ue,Re,Qe,at,!1),ot!==null&&yn!==null&&s0(Ue,yn,ot,at,!0)}}e:{if(Re=de?To(de):window,Qe=Re.nodeName&&Re.nodeName.toLowerCase(),Qe==="select"||Qe==="input"&&Re.type==="file")var dt=eS;else if(km(Re))if(zm)dt=rS;else{dt=nS;var gt=tS}else(Qe=Re.nodeName)&&Qe.toLowerCase()==="input"&&(Re.type==="checkbox"||Re.type==="radio")&&(dt=iS);if(dt&&(dt=dt(i,de))){Bm(Ue,dt,u,Le);break e}gt&&gt(i,Re,de),i==="focusout"&&(gt=Re._wrapperState)&&gt.controlled&&Re.type==="number"&&Ye(Re,"number",Re.value)}switch(gt=de?To(de):window,i){case"focusin":(km(gt)||gt.contentEditable==="true")&&(So=gt,Sf=de,Ba=null);break;case"focusout":Ba=Sf=So=null;break;case"mousedown":Mf=!0;break;case"contextmenu":case"mouseup":case"dragend":Mf=!1,Km(Ue,u,Le);break;case"selectionchange":if(aS)break;case"keydown":case"keyup":Km(Ue,u,Le)}var _t;if(_f)e:{switch(i){case"compositionstart":var St="onCompositionStart";break e;case"compositionend":St="onCompositionEnd";break e;case"compositionupdate":St="onCompositionUpdate";break e}St=void 0}else yo?Om(i,u)&&(St="onCompositionEnd"):i==="keydown"&&u.keyCode===229&&(St="onCompositionStart");St&&(Dm&&u.locale!=="ko"&&(yo||St!=="onCompositionStart"?St==="onCompositionEnd"&&yo&&(_t=Rm()):(jr=Le,ff="value"in jr?jr.value:jr.textContent,yo=!0)),gt=cu(de,St),0<gt.length&&(St=new Lm(St,i,null,u,Le),Ue.push({event:St,listeners:gt}),_t?St.data=_t:(_t=Fm(u),_t!==null&&(St.data=_t)))),(_t=$y?Jy(i,u):Zy(i,u))&&(de=cu(de,"onBeforeInput"),0<de.length&&(Le=new Lm("onBeforeInput","beforeinput",null,u,Le),Ue.push({event:Le,listeners:de}),Le.data=_t))}i0(Ue,o)})}function Ha(i,o,u){return{instance:i,listener:o,currentTarget:u}}function cu(i,o){for(var u=o+"Capture",h=[];i!==null;){var m=i,S=m.stateNode;m.tag===5&&S!==null&&(m=S,S=De(i,u),S!=null&&h.unshift(Ha(i,S,m)),S=De(i,o),S!=null&&h.push(Ha(i,S,m))),i=i.return}return h}function Eo(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function s0(i,o,u,h,m){for(var S=o._reactName,P=[];u!==null&&u!==h;){var z=u,q=z.alternate,de=z.stateNode;if(q!==null&&q===h)break;z.tag===5&&de!==null&&(z=de,m?(q=De(u,S),q!=null&&P.unshift(Ha(u,q,z))):m||(q=De(u,S),q!=null&&P.push(Ha(u,q,z)))),u=u.return}P.length!==0&&i.push({event:o,listeners:P})}var fS=/\r\n?/g,dS=/\u0000|\uFFFD/g;function o0(i){return(typeof i=="string"?i:""+i).replace(fS,`
`).replace(dS,"")}function fu(i,o,u){if(o=o0(o),o0(i)!==o&&u)throw Error(t(425))}function du(){}var Rf=null,bf=null;function Pf(i,o){return i==="textarea"||i==="noscript"||typeof o.children=="string"||typeof o.children=="number"||typeof o.dangerouslySetInnerHTML=="object"&&o.dangerouslySetInnerHTML!==null&&o.dangerouslySetInnerHTML.__html!=null}var Lf=typeof setTimeout=="function"?setTimeout:void 0,hS=typeof clearTimeout=="function"?clearTimeout:void 0,a0=typeof Promise=="function"?Promise:void 0,pS=typeof queueMicrotask=="function"?queueMicrotask:typeof a0<"u"?function(i){return a0.resolve(null).then(i).catch(mS)}:Lf;function mS(i){setTimeout(function(){throw i})}function Nf(i,o){var u=o,h=0;do{var m=u.nextSibling;if(i.removeChild(u),m&&m.nodeType===8)if(u=m.data,u==="/$"){if(h===0){i.removeChild(m),Na(o);return}h--}else u!=="$"&&u!=="$?"&&u!=="$!"||h++;u=m}while(u);Na(o)}function es(i){for(;i!=null;i=i.nextSibling){var o=i.nodeType;if(o===1||o===3)break;if(o===8){if(o=i.data,o==="$"||o==="$!"||o==="$?")break;if(o==="/$")return null}}return i}function l0(i){i=i.previousSibling;for(var o=0;i;){if(i.nodeType===8){var u=i.data;if(u==="$"||u==="$!"||u==="$?"){if(o===0)return i;o--}else u==="/$"&&o++}i=i.previousSibling}return null}var wo=Math.random().toString(36).slice(2),fr="__reactFiber$"+wo,Va="__reactProps$"+wo,Cr="__reactContainer$"+wo,Df="__reactEvents$"+wo,gS="__reactListeners$"+wo,_S="__reactHandles$"+wo;function Fs(i){var o=i[fr];if(o)return o;for(var u=i.parentNode;u;){if(o=u[Cr]||u[fr]){if(u=o.alternate,o.child!==null||u!==null&&u.child!==null)for(i=l0(i);i!==null;){if(u=i[fr])return u;i=l0(i)}return o}i=u,u=i.parentNode}return null}function Wa(i){return i=i[fr]||i[Cr],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function To(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function hu(i){return i[Va]||null}var If=[],Ao=-1;function ts(i){return{current:i}}function nn(i){0>Ao||(i.current=If[Ao],If[Ao]=null,Ao--)}function en(i,o){Ao++,If[Ao]=i.current,i.current=o}var ns={},Yn=ts(ns),oi=ts(!1),ks=ns;function Co(i,o){var u=i.type.contextTypes;if(!u)return ns;var h=i.stateNode;if(h&&h.__reactInternalMemoizedUnmaskedChildContext===o)return h.__reactInternalMemoizedMaskedChildContext;var m={},S;for(S in u)m[S]=o[S];return h&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=o,i.__reactInternalMemoizedMaskedChildContext=m),m}function ai(i){return i=i.childContextTypes,i!=null}function pu(){nn(oi),nn(Yn)}function u0(i,o,u){if(Yn.current!==ns)throw Error(t(168));en(Yn,o),en(oi,u)}function c0(i,o,u){var h=i.stateNode;if(o=o.childContextTypes,typeof h.getChildContext!="function")return u;h=h.getChildContext();for(var m in h)if(!(m in o))throw Error(t(108,Ne(i)||"Unknown",m));return J({},u,h)}function mu(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||ns,ks=Yn.current,en(Yn,i),en(oi,oi.current),!0}function f0(i,o,u){var h=i.stateNode;if(!h)throw Error(t(169));u?(i=c0(i,o,ks),h.__reactInternalMemoizedMergedChildContext=i,nn(oi),nn(Yn),en(Yn,i)):nn(oi),en(oi,u)}var Rr=null,gu=!1,Uf=!1;function d0(i){Rr===null?Rr=[i]:Rr.push(i)}function vS(i){gu=!0,d0(i)}function is(){if(!Uf&&Rr!==null){Uf=!0;var i=0,o=ct;try{var u=Rr;for(ct=1;i<u.length;i++){var h=u[i];do h=h(!0);while(h!==null)}Rr=null,gu=!1}catch(m){throw Rr!==null&&(Rr=Rr.slice(i+1)),Aa(Ra,is),m}finally{ct=o,Uf=!1}}return null}var Ro=[],bo=0,_u=null,vu=0,Ui=[],Oi=0,Bs=null,br=1,Pr="";function zs(i,o){Ro[bo++]=vu,Ro[bo++]=_u,_u=i,vu=o}function h0(i,o,u){Ui[Oi++]=br,Ui[Oi++]=Pr,Ui[Oi++]=Bs,Bs=i;var h=br;i=Pr;var m=32-re(h)-1;h&=~(1<<m),u+=1;var S=32-re(o)+m;if(30<S){var P=m-m%5;S=(h&(1<<P)-1).toString(32),h>>=P,m-=P,br=1<<32-re(o)+m|u<<m|h,Pr=S+i}else br=1<<S|u<<m|h,Pr=i}function Of(i){i.return!==null&&(zs(i,1),h0(i,1,0))}function Ff(i){for(;i===_u;)_u=Ro[--bo],Ro[bo]=null,vu=Ro[--bo],Ro[bo]=null;for(;i===Bs;)Bs=Ui[--Oi],Ui[Oi]=null,Pr=Ui[--Oi],Ui[Oi]=null,br=Ui[--Oi],Ui[Oi]=null}var Mi=null,Ei=null,on=!1,Ji=null;function p0(i,o){var u=zi(5,null,null,0);u.elementType="DELETED",u.stateNode=o,u.return=i,o=i.deletions,o===null?(i.deletions=[u],i.flags|=16):o.push(u)}function m0(i,o){switch(i.tag){case 5:var u=i.type;return o=o.nodeType!==1||u.toLowerCase()!==o.nodeName.toLowerCase()?null:o,o!==null?(i.stateNode=o,Mi=i,Ei=es(o.firstChild),!0):!1;case 6:return o=i.pendingProps===""||o.nodeType!==3?null:o,o!==null?(i.stateNode=o,Mi=i,Ei=null,!0):!1;case 13:return o=o.nodeType!==8?null:o,o!==null?(u=Bs!==null?{id:br,overflow:Pr}:null,i.memoizedState={dehydrated:o,treeContext:u,retryLane:1073741824},u=zi(18,null,null,0),u.stateNode=o,u.return=i,i.child=u,Mi=i,Ei=null,!0):!1;default:return!1}}function kf(i){return(i.mode&1)!==0&&(i.flags&128)===0}function Bf(i){if(on){var o=Ei;if(o){var u=o;if(!m0(i,o)){if(kf(i))throw Error(t(418));o=es(u.nextSibling);var h=Mi;o&&m0(i,o)?p0(h,u):(i.flags=i.flags&-4097|2,on=!1,Mi=i)}}else{if(kf(i))throw Error(t(418));i.flags=i.flags&-4097|2,on=!1,Mi=i}}}function g0(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;Mi=i}function xu(i){if(i!==Mi)return!1;if(!on)return g0(i),on=!0,!1;var o;if((o=i.tag!==3)&&!(o=i.tag!==5)&&(o=i.type,o=o!=="head"&&o!=="body"&&!Pf(i.type,i.memoizedProps)),o&&(o=Ei)){if(kf(i))throw _0(),Error(t(418));for(;o;)p0(i,o),o=es(o.nextSibling)}if(g0(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,o=0;i;){if(i.nodeType===8){var u=i.data;if(u==="/$"){if(o===0){Ei=es(i.nextSibling);break e}o--}else u!=="$"&&u!=="$!"&&u!=="$?"||o++}i=i.nextSibling}Ei=null}}else Ei=Mi?es(i.stateNode.nextSibling):null;return!0}function _0(){for(var i=Ei;i;)i=es(i.nextSibling)}function Po(){Ei=Mi=null,on=!1}function zf(i){Ji===null?Ji=[i]:Ji.push(i)}var xS=T.ReactCurrentBatchConfig;function Xa(i,o,u){if(i=u.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(u._owner){if(u=u._owner,u){if(u.tag!==1)throw Error(t(309));var h=u.stateNode}if(!h)throw Error(t(147,i));var m=h,S=""+i;return o!==null&&o.ref!==null&&typeof o.ref=="function"&&o.ref._stringRef===S?o.ref:(o=function(P){var z=m.refs;P===null?delete z[S]:z[S]=P},o._stringRef=S,o)}if(typeof i!="string")throw Error(t(284));if(!u._owner)throw Error(t(290,i))}return i}function yu(i,o){throw i=Object.prototype.toString.call(o),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(o).join(", ")+"}":i))}function v0(i){var o=i._init;return o(i._payload)}function x0(i){function o(ae,Q){if(i){var ce=ae.deletions;ce===null?(ae.deletions=[Q],ae.flags|=16):ce.push(Q)}}function u(ae,Q){if(!i)return null;for(;Q!==null;)o(ae,Q),Q=Q.sibling;return null}function h(ae,Q){for(ae=new Map;Q!==null;)Q.key!==null?ae.set(Q.key,Q):ae.set(Q.index,Q),Q=Q.sibling;return ae}function m(ae,Q){return ae=fs(ae,Q),ae.index=0,ae.sibling=null,ae}function S(ae,Q,ce){return ae.index=ce,i?(ce=ae.alternate,ce!==null?(ce=ce.index,ce<Q?(ae.flags|=2,Q):ce):(ae.flags|=2,Q)):(ae.flags|=1048576,Q)}function P(ae){return i&&ae.alternate===null&&(ae.flags|=2),ae}function z(ae,Q,ce,ke){return Q===null||Q.tag!==6?(Q=Ld(ce,ae.mode,ke),Q.return=ae,Q):(Q=m(Q,ce),Q.return=ae,Q)}function q(ae,Q,ce,ke){var dt=ce.type;return dt===w?Le(ae,Q,ce.props.children,ke,ce.key):Q!==null&&(Q.elementType===dt||typeof dt=="object"&&dt!==null&&dt.$$typeof===ie&&v0(dt)===Q.type)?(ke=m(Q,ce.props),ke.ref=Xa(ae,Q,ce),ke.return=ae,ke):(ke=Wu(ce.type,ce.key,ce.props,null,ae.mode,ke),ke.ref=Xa(ae,Q,ce),ke.return=ae,ke)}function de(ae,Q,ce,ke){return Q===null||Q.tag!==4||Q.stateNode.containerInfo!==ce.containerInfo||Q.stateNode.implementation!==ce.implementation?(Q=Nd(ce,ae.mode,ke),Q.return=ae,Q):(Q=m(Q,ce.children||[]),Q.return=ae,Q)}function Le(ae,Q,ce,ke,dt){return Q===null||Q.tag!==7?(Q=Ks(ce,ae.mode,ke,dt),Q.return=ae,Q):(Q=m(Q,ce),Q.return=ae,Q)}function Ue(ae,Q,ce){if(typeof Q=="string"&&Q!==""||typeof Q=="number")return Q=Ld(""+Q,ae.mode,ce),Q.return=ae,Q;if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case L:return ce=Wu(Q.type,Q.key,Q.props,null,ae.mode,ce),ce.ref=Xa(ae,null,Q),ce.return=ae,ce;case D:return Q=Nd(Q,ae.mode,ce),Q.return=ae,Q;case ie:var ke=Q._init;return Ue(ae,ke(Q._payload),ce)}if(Ge(Q)||W(Q))return Q=Ks(Q,ae.mode,ce,null),Q.return=ae,Q;yu(ae,Q)}return null}function Re(ae,Q,ce,ke){var dt=Q!==null?Q.key:null;if(typeof ce=="string"&&ce!==""||typeof ce=="number")return dt!==null?null:z(ae,Q,""+ce,ke);if(typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case L:return ce.key===dt?q(ae,Q,ce,ke):null;case D:return ce.key===dt?de(ae,Q,ce,ke):null;case ie:return dt=ce._init,Re(ae,Q,dt(ce._payload),ke)}if(Ge(ce)||W(ce))return dt!==null?null:Le(ae,Q,ce,ke,null);yu(ae,ce)}return null}function Qe(ae,Q,ce,ke,dt){if(typeof ke=="string"&&ke!==""||typeof ke=="number")return ae=ae.get(ce)||null,z(Q,ae,""+ke,dt);if(typeof ke=="object"&&ke!==null){switch(ke.$$typeof){case L:return ae=ae.get(ke.key===null?ce:ke.key)||null,q(Q,ae,ke,dt);case D:return ae=ae.get(ke.key===null?ce:ke.key)||null,de(Q,ae,ke,dt);case ie:var gt=ke._init;return Qe(ae,Q,ce,gt(ke._payload),dt)}if(Ge(ke)||W(ke))return ae=ae.get(ce)||null,Le(Q,ae,ke,dt,null);yu(Q,ke)}return null}function ot(ae,Q,ce,ke){for(var dt=null,gt=null,_t=Q,St=Q=0,Fn=null;_t!==null&&St<ce.length;St++){_t.index>St?(Fn=_t,_t=null):Fn=_t.sibling;var Vt=Re(ae,_t,ce[St],ke);if(Vt===null){_t===null&&(_t=Fn);break}i&&_t&&Vt.alternate===null&&o(ae,_t),Q=S(Vt,Q,St),gt===null?dt=Vt:gt.sibling=Vt,gt=Vt,_t=Fn}if(St===ce.length)return u(ae,_t),on&&zs(ae,St),dt;if(_t===null){for(;St<ce.length;St++)_t=Ue(ae,ce[St],ke),_t!==null&&(Q=S(_t,Q,St),gt===null?dt=_t:gt.sibling=_t,gt=_t);return on&&zs(ae,St),dt}for(_t=h(ae,_t);St<ce.length;St++)Fn=Qe(_t,ae,St,ce[St],ke),Fn!==null&&(i&&Fn.alternate!==null&&_t.delete(Fn.key===null?St:Fn.key),Q=S(Fn,Q,St),gt===null?dt=Fn:gt.sibling=Fn,gt=Fn);return i&&_t.forEach(function(ds){return o(ae,ds)}),on&&zs(ae,St),dt}function at(ae,Q,ce,ke){var dt=W(ce);if(typeof dt!="function")throw Error(t(150));if(ce=dt.call(ce),ce==null)throw Error(t(151));for(var gt=dt=null,_t=Q,St=Q=0,Fn=null,Vt=ce.next();_t!==null&&!Vt.done;St++,Vt=ce.next()){_t.index>St?(Fn=_t,_t=null):Fn=_t.sibling;var ds=Re(ae,_t,Vt.value,ke);if(ds===null){_t===null&&(_t=Fn);break}i&&_t&&ds.alternate===null&&o(ae,_t),Q=S(ds,Q,St),gt===null?dt=ds:gt.sibling=ds,gt=ds,_t=Fn}if(Vt.done)return u(ae,_t),on&&zs(ae,St),dt;if(_t===null){for(;!Vt.done;St++,Vt=ce.next())Vt=Ue(ae,Vt.value,ke),Vt!==null&&(Q=S(Vt,Q,St),gt===null?dt=Vt:gt.sibling=Vt,gt=Vt);return on&&zs(ae,St),dt}for(_t=h(ae,_t);!Vt.done;St++,Vt=ce.next())Vt=Qe(_t,ae,St,Vt.value,ke),Vt!==null&&(i&&Vt.alternate!==null&&_t.delete(Vt.key===null?St:Vt.key),Q=S(Vt,Q,St),gt===null?dt=Vt:gt.sibling=Vt,gt=Vt);return i&&_t.forEach(function(jS){return o(ae,jS)}),on&&zs(ae,St),dt}function yn(ae,Q,ce,ke){if(typeof ce=="object"&&ce!==null&&ce.type===w&&ce.key===null&&(ce=ce.props.children),typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case L:e:{for(var dt=ce.key,gt=Q;gt!==null;){if(gt.key===dt){if(dt=ce.type,dt===w){if(gt.tag===7){u(ae,gt.sibling),Q=m(gt,ce.props.children),Q.return=ae,ae=Q;break e}}else if(gt.elementType===dt||typeof dt=="object"&&dt!==null&&dt.$$typeof===ie&&v0(dt)===gt.type){u(ae,gt.sibling),Q=m(gt,ce.props),Q.ref=Xa(ae,gt,ce),Q.return=ae,ae=Q;break e}u(ae,gt);break}else o(ae,gt);gt=gt.sibling}ce.type===w?(Q=Ks(ce.props.children,ae.mode,ke,ce.key),Q.return=ae,ae=Q):(ke=Wu(ce.type,ce.key,ce.props,null,ae.mode,ke),ke.ref=Xa(ae,Q,ce),ke.return=ae,ae=ke)}return P(ae);case D:e:{for(gt=ce.key;Q!==null;){if(Q.key===gt)if(Q.tag===4&&Q.stateNode.containerInfo===ce.containerInfo&&Q.stateNode.implementation===ce.implementation){u(ae,Q.sibling),Q=m(Q,ce.children||[]),Q.return=ae,ae=Q;break e}else{u(ae,Q);break}else o(ae,Q);Q=Q.sibling}Q=Nd(ce,ae.mode,ke),Q.return=ae,ae=Q}return P(ae);case ie:return gt=ce._init,yn(ae,Q,gt(ce._payload),ke)}if(Ge(ce))return ot(ae,Q,ce,ke);if(W(ce))return at(ae,Q,ce,ke);yu(ae,ce)}return typeof ce=="string"&&ce!==""||typeof ce=="number"?(ce=""+ce,Q!==null&&Q.tag===6?(u(ae,Q.sibling),Q=m(Q,ce),Q.return=ae,ae=Q):(u(ae,Q),Q=Ld(ce,ae.mode,ke),Q.return=ae,ae=Q),P(ae)):u(ae,Q)}return yn}var Lo=x0(!0),y0=x0(!1),Su=ts(null),Mu=null,No=null,Gf=null;function Hf(){Gf=No=Mu=null}function Vf(i){var o=Su.current;nn(Su),i._currentValue=o}function Wf(i,o,u){for(;i!==null;){var h=i.alternate;if((i.childLanes&o)!==o?(i.childLanes|=o,h!==null&&(h.childLanes|=o)):h!==null&&(h.childLanes&o)!==o&&(h.childLanes|=o),i===u)break;i=i.return}}function Do(i,o){Mu=i,Gf=No=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&o)!==0&&(li=!0),i.firstContext=null)}function Fi(i){var o=i._currentValue;if(Gf!==i)if(i={context:i,memoizedValue:o,next:null},No===null){if(Mu===null)throw Error(t(308));No=i,Mu.dependencies={lanes:0,firstContext:i}}else No=No.next=i;return o}var Gs=null;function Xf(i){Gs===null?Gs=[i]:Gs.push(i)}function S0(i,o,u,h){var m=o.interleaved;return m===null?(u.next=u,Xf(o)):(u.next=m.next,m.next=u),o.interleaved=u,Lr(i,h)}function Lr(i,o){i.lanes|=o;var u=i.alternate;for(u!==null&&(u.lanes|=o),u=i,i=i.return;i!==null;)i.childLanes|=o,u=i.alternate,u!==null&&(u.childLanes|=o),u=i,i=i.return;return u.tag===3?u.stateNode:null}var rs=!1;function Yf(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function M0(i,o){i=i.updateQueue,o.updateQueue===i&&(o.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function Nr(i,o){return{eventTime:i,lane:o,tag:0,payload:null,callback:null,next:null}}function ss(i,o,u){var h=i.updateQueue;if(h===null)return null;if(h=h.shared,(zt&2)!==0){var m=h.pending;return m===null?o.next=o:(o.next=m.next,m.next=o),h.pending=o,Lr(i,u)}return m=h.interleaved,m===null?(o.next=o,Xf(h)):(o.next=m.next,m.next=o),h.interleaved=o,Lr(i,u)}function Eu(i,o,u){if(o=o.updateQueue,o!==null&&(o=o.shared,(u&4194240)!==0)){var h=o.lanes;h&=i.pendingLanes,u|=h,o.lanes=u,Rn(i,u)}}function E0(i,o){var u=i.updateQueue,h=i.alternate;if(h!==null&&(h=h.updateQueue,u===h)){var m=null,S=null;if(u=u.firstBaseUpdate,u!==null){do{var P={eventTime:u.eventTime,lane:u.lane,tag:u.tag,payload:u.payload,callback:u.callback,next:null};S===null?m=S=P:S=S.next=P,u=u.next}while(u!==null);S===null?m=S=o:S=S.next=o}else m=S=o;u={baseState:h.baseState,firstBaseUpdate:m,lastBaseUpdate:S,shared:h.shared,effects:h.effects},i.updateQueue=u;return}i=u.lastBaseUpdate,i===null?u.firstBaseUpdate=o:i.next=o,u.lastBaseUpdate=o}function wu(i,o,u,h){var m=i.updateQueue;rs=!1;var S=m.firstBaseUpdate,P=m.lastBaseUpdate,z=m.shared.pending;if(z!==null){m.shared.pending=null;var q=z,de=q.next;q.next=null,P===null?S=de:P.next=de,P=q;var Le=i.alternate;Le!==null&&(Le=Le.updateQueue,z=Le.lastBaseUpdate,z!==P&&(z===null?Le.firstBaseUpdate=de:z.next=de,Le.lastBaseUpdate=q))}if(S!==null){var Ue=m.baseState;P=0,Le=de=q=null,z=S;do{var Re=z.lane,Qe=z.eventTime;if((h&Re)===Re){Le!==null&&(Le=Le.next={eventTime:Qe,lane:0,tag:z.tag,payload:z.payload,callback:z.callback,next:null});e:{var ot=i,at=z;switch(Re=o,Qe=u,at.tag){case 1:if(ot=at.payload,typeof ot=="function"){Ue=ot.call(Qe,Ue,Re);break e}Ue=ot;break e;case 3:ot.flags=ot.flags&-65537|128;case 0:if(ot=at.payload,Re=typeof ot=="function"?ot.call(Qe,Ue,Re):ot,Re==null)break e;Ue=J({},Ue,Re);break e;case 2:rs=!0}}z.callback!==null&&z.lane!==0&&(i.flags|=64,Re=m.effects,Re===null?m.effects=[z]:Re.push(z))}else Qe={eventTime:Qe,lane:Re,tag:z.tag,payload:z.payload,callback:z.callback,next:null},Le===null?(de=Le=Qe,q=Ue):Le=Le.next=Qe,P|=Re;if(z=z.next,z===null){if(z=m.shared.pending,z===null)break;Re=z,z=Re.next,Re.next=null,m.lastBaseUpdate=Re,m.shared.pending=null}}while(!0);if(Le===null&&(q=Ue),m.baseState=q,m.firstBaseUpdate=de,m.lastBaseUpdate=Le,o=m.shared.interleaved,o!==null){m=o;do P|=m.lane,m=m.next;while(m!==o)}else S===null&&(m.shared.lanes=0);Ws|=P,i.lanes=P,i.memoizedState=Ue}}function w0(i,o,u){if(i=o.effects,o.effects=null,i!==null)for(o=0;o<i.length;o++){var h=i[o],m=h.callback;if(m!==null){if(h.callback=null,h=u,typeof m!="function")throw Error(t(191,m));m.call(h)}}}var Ya={},dr=ts(Ya),qa=ts(Ya),Ka=ts(Ya);function Hs(i){if(i===Ya)throw Error(t(174));return i}function qf(i,o){switch(en(Ka,o),en(qa,i),en(dr,Ya),i=o.nodeType,i){case 9:case 11:o=(o=o.documentElement)?o.namespaceURI:Nt(null,"");break;default:i=i===8?o.parentNode:o,o=i.namespaceURI||null,i=i.tagName,o=Nt(o,i)}nn(dr),en(dr,o)}function Io(){nn(dr),nn(qa),nn(Ka)}function T0(i){Hs(Ka.current);var o=Hs(dr.current),u=Nt(o,i.type);o!==u&&(en(qa,i),en(dr,u))}function Kf(i){qa.current===i&&(nn(dr),nn(qa))}var un=ts(0);function Tu(i){for(var o=i;o!==null;){if(o.tag===13){var u=o.memoizedState;if(u!==null&&(u=u.dehydrated,u===null||u.data==="$?"||u.data==="$!"))return o}else if(o.tag===19&&o.memoizedProps.revealOrder!==void 0){if((o.flags&128)!==0)return o}else if(o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return null;o=o.return}o.sibling.return=o.return,o=o.sibling}return null}var $f=[];function Jf(){for(var i=0;i<$f.length;i++)$f[i]._workInProgressVersionPrimary=null;$f.length=0}var Au=T.ReactCurrentDispatcher,Zf=T.ReactCurrentBatchConfig,Vs=0,cn=null,Pn=null,Un=null,Cu=!1,$a=!1,Ja=0,yS=0;function qn(){throw Error(t(321))}function jf(i,o){if(o===null)return!1;for(var u=0;u<o.length&&u<i.length;u++)if(!$i(i[u],o[u]))return!1;return!0}function Qf(i,o,u,h,m,S){if(Vs=S,cn=o,o.memoizedState=null,o.updateQueue=null,o.lanes=0,Au.current=i===null||i.memoizedState===null?wS:TS,i=u(h,m),$a){S=0;do{if($a=!1,Ja=0,25<=S)throw Error(t(301));S+=1,Un=Pn=null,o.updateQueue=null,Au.current=AS,i=u(h,m)}while($a)}if(Au.current=Pu,o=Pn!==null&&Pn.next!==null,Vs=0,Un=Pn=cn=null,Cu=!1,o)throw Error(t(300));return i}function ed(){var i=Ja!==0;return Ja=0,i}function hr(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Un===null?cn.memoizedState=Un=i:Un=Un.next=i,Un}function ki(){if(Pn===null){var i=cn.alternate;i=i!==null?i.memoizedState:null}else i=Pn.next;var o=Un===null?cn.memoizedState:Un.next;if(o!==null)Un=o,Pn=i;else{if(i===null)throw Error(t(310));Pn=i,i={memoizedState:Pn.memoizedState,baseState:Pn.baseState,baseQueue:Pn.baseQueue,queue:Pn.queue,next:null},Un===null?cn.memoizedState=Un=i:Un=Un.next=i}return Un}function Za(i,o){return typeof o=="function"?o(i):o}function td(i){var o=ki(),u=o.queue;if(u===null)throw Error(t(311));u.lastRenderedReducer=i;var h=Pn,m=h.baseQueue,S=u.pending;if(S!==null){if(m!==null){var P=m.next;m.next=S.next,S.next=P}h.baseQueue=m=S,u.pending=null}if(m!==null){S=m.next,h=h.baseState;var z=P=null,q=null,de=S;do{var Le=de.lane;if((Vs&Le)===Le)q!==null&&(q=q.next={lane:0,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),h=de.hasEagerState?de.eagerState:i(h,de.action);else{var Ue={lane:Le,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null};q===null?(z=q=Ue,P=h):q=q.next=Ue,cn.lanes|=Le,Ws|=Le}de=de.next}while(de!==null&&de!==S);q===null?P=h:q.next=z,$i(h,o.memoizedState)||(li=!0),o.memoizedState=h,o.baseState=P,o.baseQueue=q,u.lastRenderedState=h}if(i=u.interleaved,i!==null){m=i;do S=m.lane,cn.lanes|=S,Ws|=S,m=m.next;while(m!==i)}else m===null&&(u.lanes=0);return[o.memoizedState,u.dispatch]}function nd(i){var o=ki(),u=o.queue;if(u===null)throw Error(t(311));u.lastRenderedReducer=i;var h=u.dispatch,m=u.pending,S=o.memoizedState;if(m!==null){u.pending=null;var P=m=m.next;do S=i(S,P.action),P=P.next;while(P!==m);$i(S,o.memoizedState)||(li=!0),o.memoizedState=S,o.baseQueue===null&&(o.baseState=S),u.lastRenderedState=S}return[S,h]}function A0(){}function C0(i,o){var u=cn,h=ki(),m=o(),S=!$i(h.memoizedState,m);if(S&&(h.memoizedState=m,li=!0),h=h.queue,id(P0.bind(null,u,h,i),[i]),h.getSnapshot!==o||S||Un!==null&&Un.memoizedState.tag&1){if(u.flags|=2048,ja(9,b0.bind(null,u,h,m,o),void 0,null),On===null)throw Error(t(349));(Vs&30)!==0||R0(u,o,m)}return m}function R0(i,o,u){i.flags|=16384,i={getSnapshot:o,value:u},o=cn.updateQueue,o===null?(o={lastEffect:null,stores:null},cn.updateQueue=o,o.stores=[i]):(u=o.stores,u===null?o.stores=[i]:u.push(i))}function b0(i,o,u,h){o.value=u,o.getSnapshot=h,L0(o)&&N0(i)}function P0(i,o,u){return u(function(){L0(o)&&N0(i)})}function L0(i){var o=i.getSnapshot;i=i.value;try{var u=o();return!$i(i,u)}catch{return!0}}function N0(i){var o=Lr(i,1);o!==null&&er(o,i,1,-1)}function D0(i){var o=hr();return typeof i=="function"&&(i=i()),o.memoizedState=o.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:i},o.queue=i,i=i.dispatch=ES.bind(null,cn,i),[o.memoizedState,i]}function ja(i,o,u,h){return i={tag:i,create:o,destroy:u,deps:h,next:null},o=cn.updateQueue,o===null?(o={lastEffect:null,stores:null},cn.updateQueue=o,o.lastEffect=i.next=i):(u=o.lastEffect,u===null?o.lastEffect=i.next=i:(h=u.next,u.next=i,i.next=h,o.lastEffect=i)),i}function I0(){return ki().memoizedState}function Ru(i,o,u,h){var m=hr();cn.flags|=i,m.memoizedState=ja(1|o,u,void 0,h===void 0?null:h)}function bu(i,o,u,h){var m=ki();h=h===void 0?null:h;var S=void 0;if(Pn!==null){var P=Pn.memoizedState;if(S=P.destroy,h!==null&&jf(h,P.deps)){m.memoizedState=ja(o,u,S,h);return}}cn.flags|=i,m.memoizedState=ja(1|o,u,S,h)}function U0(i,o){return Ru(8390656,8,i,o)}function id(i,o){return bu(2048,8,i,o)}function O0(i,o){return bu(4,2,i,o)}function F0(i,o){return bu(4,4,i,o)}function k0(i,o){if(typeof o=="function")return i=i(),o(i),function(){o(null)};if(o!=null)return i=i(),o.current=i,function(){o.current=null}}function B0(i,o,u){return u=u!=null?u.concat([i]):null,bu(4,4,k0.bind(null,o,i),u)}function rd(){}function z0(i,o){var u=ki();o=o===void 0?null:o;var h=u.memoizedState;return h!==null&&o!==null&&jf(o,h[1])?h[0]:(u.memoizedState=[i,o],i)}function G0(i,o){var u=ki();o=o===void 0?null:o;var h=u.memoizedState;return h!==null&&o!==null&&jf(o,h[1])?h[0]:(i=i(),u.memoizedState=[i,o],i)}function H0(i,o,u){return(Vs&21)===0?(i.baseState&&(i.baseState=!1,li=!0),i.memoizedState=u):($i(u,o)||(u=Yt(),cn.lanes|=u,Ws|=u,i.baseState=!0),o)}function SS(i,o){var u=ct;ct=u!==0&&4>u?u:4,i(!0);var h=Zf.transition;Zf.transition={};try{i(!1),o()}finally{ct=u,Zf.transition=h}}function V0(){return ki().memoizedState}function MS(i,o,u){var h=us(i);if(u={lane:h,action:u,hasEagerState:!1,eagerState:null,next:null},W0(i))X0(o,u);else if(u=S0(i,o,u,h),u!==null){var m=ni();er(u,i,h,m),Y0(u,o,h)}}function ES(i,o,u){var h=us(i),m={lane:h,action:u,hasEagerState:!1,eagerState:null,next:null};if(W0(i))X0(o,m);else{var S=i.alternate;if(i.lanes===0&&(S===null||S.lanes===0)&&(S=o.lastRenderedReducer,S!==null))try{var P=o.lastRenderedState,z=S(P,u);if(m.hasEagerState=!0,m.eagerState=z,$i(z,P)){var q=o.interleaved;q===null?(m.next=m,Xf(o)):(m.next=q.next,q.next=m),o.interleaved=m;return}}catch{}finally{}u=S0(i,o,m,h),u!==null&&(m=ni(),er(u,i,h,m),Y0(u,o,h))}}function W0(i){var o=i.alternate;return i===cn||o!==null&&o===cn}function X0(i,o){$a=Cu=!0;var u=i.pending;u===null?o.next=o:(o.next=u.next,u.next=o),i.pending=o}function Y0(i,o,u){if((u&4194240)!==0){var h=o.lanes;h&=i.pendingLanes,u|=h,o.lanes=u,Rn(i,u)}}var Pu={readContext:Fi,useCallback:qn,useContext:qn,useEffect:qn,useImperativeHandle:qn,useInsertionEffect:qn,useLayoutEffect:qn,useMemo:qn,useReducer:qn,useRef:qn,useState:qn,useDebugValue:qn,useDeferredValue:qn,useTransition:qn,useMutableSource:qn,useSyncExternalStore:qn,useId:qn,unstable_isNewReconciler:!1},wS={readContext:Fi,useCallback:function(i,o){return hr().memoizedState=[i,o===void 0?null:o],i},useContext:Fi,useEffect:U0,useImperativeHandle:function(i,o,u){return u=u!=null?u.concat([i]):null,Ru(4194308,4,k0.bind(null,o,i),u)},useLayoutEffect:function(i,o){return Ru(4194308,4,i,o)},useInsertionEffect:function(i,o){return Ru(4,2,i,o)},useMemo:function(i,o){var u=hr();return o=o===void 0?null:o,i=i(),u.memoizedState=[i,o],i},useReducer:function(i,o,u){var h=hr();return o=u!==void 0?u(o):o,h.memoizedState=h.baseState=o,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:o},h.queue=i,i=i.dispatch=MS.bind(null,cn,i),[h.memoizedState,i]},useRef:function(i){var o=hr();return i={current:i},o.memoizedState=i},useState:D0,useDebugValue:rd,useDeferredValue:function(i){return hr().memoizedState=i},useTransition:function(){var i=D0(!1),o=i[0];return i=SS.bind(null,i[1]),hr().memoizedState=i,[o,i]},useMutableSource:function(){},useSyncExternalStore:function(i,o,u){var h=cn,m=hr();if(on){if(u===void 0)throw Error(t(407));u=u()}else{if(u=o(),On===null)throw Error(t(349));(Vs&30)!==0||R0(h,o,u)}m.memoizedState=u;var S={value:u,getSnapshot:o};return m.queue=S,U0(P0.bind(null,h,S,i),[i]),h.flags|=2048,ja(9,b0.bind(null,h,S,u,o),void 0,null),u},useId:function(){var i=hr(),o=On.identifierPrefix;if(on){var u=Pr,h=br;u=(h&~(1<<32-re(h)-1)).toString(32)+u,o=":"+o+"R"+u,u=Ja++,0<u&&(o+="H"+u.toString(32)),o+=":"}else u=yS++,o=":"+o+"r"+u.toString(32)+":";return i.memoizedState=o},unstable_isNewReconciler:!1},TS={readContext:Fi,useCallback:z0,useContext:Fi,useEffect:id,useImperativeHandle:B0,useInsertionEffect:O0,useLayoutEffect:F0,useMemo:G0,useReducer:td,useRef:I0,useState:function(){return td(Za)},useDebugValue:rd,useDeferredValue:function(i){var o=ki();return H0(o,Pn.memoizedState,i)},useTransition:function(){var i=td(Za)[0],o=ki().memoizedState;return[i,o]},useMutableSource:A0,useSyncExternalStore:C0,useId:V0,unstable_isNewReconciler:!1},AS={readContext:Fi,useCallback:z0,useContext:Fi,useEffect:id,useImperativeHandle:B0,useInsertionEffect:O0,useLayoutEffect:F0,useMemo:G0,useReducer:nd,useRef:I0,useState:function(){return nd(Za)},useDebugValue:rd,useDeferredValue:function(i){var o=ki();return Pn===null?o.memoizedState=i:H0(o,Pn.memoizedState,i)},useTransition:function(){var i=nd(Za)[0],o=ki().memoizedState;return[i,o]},useMutableSource:A0,useSyncExternalStore:C0,useId:V0,unstable_isNewReconciler:!1};function Zi(i,o){if(i&&i.defaultProps){o=J({},o),i=i.defaultProps;for(var u in i)o[u]===void 0&&(o[u]=i[u]);return o}return o}function sd(i,o,u,h){o=i.memoizedState,u=u(h,o),u=u==null?o:J({},o,u),i.memoizedState=u,i.lanes===0&&(i.updateQueue.baseState=u)}var Lu={isMounted:function(i){return(i=i._reactInternals)?ar(i)===i:!1},enqueueSetState:function(i,o,u){i=i._reactInternals;var h=ni(),m=us(i),S=Nr(h,m);S.payload=o,u!=null&&(S.callback=u),o=ss(i,S,m),o!==null&&(er(o,i,m,h),Eu(o,i,m))},enqueueReplaceState:function(i,o,u){i=i._reactInternals;var h=ni(),m=us(i),S=Nr(h,m);S.tag=1,S.payload=o,u!=null&&(S.callback=u),o=ss(i,S,m),o!==null&&(er(o,i,m,h),Eu(o,i,m))},enqueueForceUpdate:function(i,o){i=i._reactInternals;var u=ni(),h=us(i),m=Nr(u,h);m.tag=2,o!=null&&(m.callback=o),o=ss(i,m,h),o!==null&&(er(o,i,h,u),Eu(o,i,h))}};function q0(i,o,u,h,m,S,P){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(h,S,P):o.prototype&&o.prototype.isPureReactComponent?!ka(u,h)||!ka(m,S):!0}function K0(i,o,u){var h=!1,m=ns,S=o.contextType;return typeof S=="object"&&S!==null?S=Fi(S):(m=ai(o)?ks:Yn.current,h=o.contextTypes,S=(h=h!=null)?Co(i,m):ns),o=new o(u,S),i.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=Lu,i.stateNode=o,o._reactInternals=i,h&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=m,i.__reactInternalMemoizedMaskedChildContext=S),o}function $0(i,o,u,h){i=o.state,typeof o.componentWillReceiveProps=="function"&&o.componentWillReceiveProps(u,h),typeof o.UNSAFE_componentWillReceiveProps=="function"&&o.UNSAFE_componentWillReceiveProps(u,h),o.state!==i&&Lu.enqueueReplaceState(o,o.state,null)}function od(i,o,u,h){var m=i.stateNode;m.props=u,m.state=i.memoizedState,m.refs={},Yf(i);var S=o.contextType;typeof S=="object"&&S!==null?m.context=Fi(S):(S=ai(o)?ks:Yn.current,m.context=Co(i,S)),m.state=i.memoizedState,S=o.getDerivedStateFromProps,typeof S=="function"&&(sd(i,o,S,u),m.state=i.memoizedState),typeof o.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(o=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),o!==m.state&&Lu.enqueueReplaceState(m,m.state,null),wu(i,u,m,h),m.state=i.memoizedState),typeof m.componentDidMount=="function"&&(i.flags|=4194308)}function Uo(i,o){try{var u="",h=o;do u+=we(h),h=h.return;while(h);var m=u}catch(S){m=`
Error generating stack: `+S.message+`
`+S.stack}return{value:i,source:o,stack:m,digest:null}}function ad(i,o,u){return{value:i,source:null,stack:u??null,digest:o??null}}function ld(i,o){try{console.error(o.value)}catch(u){setTimeout(function(){throw u})}}var CS=typeof WeakMap=="function"?WeakMap:Map;function J0(i,o,u){u=Nr(-1,u),u.tag=3,u.payload={element:null};var h=o.value;return u.callback=function(){ku||(ku=!0,Ed=h),ld(i,o)},u}function Z0(i,o,u){u=Nr(-1,u),u.tag=3;var h=i.type.getDerivedStateFromError;if(typeof h=="function"){var m=o.value;u.payload=function(){return h(m)},u.callback=function(){ld(i,o)}}var S=i.stateNode;return S!==null&&typeof S.componentDidCatch=="function"&&(u.callback=function(){ld(i,o),typeof h!="function"&&(as===null?as=new Set([this]):as.add(this));var P=o.stack;this.componentDidCatch(o.value,{componentStack:P!==null?P:""})}),u}function j0(i,o,u){var h=i.pingCache;if(h===null){h=i.pingCache=new CS;var m=new Set;h.set(o,m)}else m=h.get(o),m===void 0&&(m=new Set,h.set(o,m));m.has(u)||(m.add(u),i=GS.bind(null,i,o,u),o.then(i,i))}function Q0(i){do{var o;if((o=i.tag===13)&&(o=i.memoizedState,o=o!==null?o.dehydrated!==null:!0),o)return i;i=i.return}while(i!==null);return null}function eg(i,o,u,h,m){return(i.mode&1)===0?(i===o?i.flags|=65536:(i.flags|=128,u.flags|=131072,u.flags&=-52805,u.tag===1&&(u.alternate===null?u.tag=17:(o=Nr(-1,1),o.tag=2,ss(u,o,1))),u.lanes|=1),i):(i.flags|=65536,i.lanes=m,i)}var RS=T.ReactCurrentOwner,li=!1;function ti(i,o,u,h){o.child=i===null?y0(o,null,u,h):Lo(o,i.child,u,h)}function tg(i,o,u,h,m){u=u.render;var S=o.ref;return Do(o,m),h=Qf(i,o,u,h,S,m),u=ed(),i!==null&&!li?(o.updateQueue=i.updateQueue,o.flags&=-2053,i.lanes&=~m,Dr(i,o,m)):(on&&u&&Of(o),o.flags|=1,ti(i,o,h,m),o.child)}function ng(i,o,u,h,m){if(i===null){var S=u.type;return typeof S=="function"&&!Pd(S)&&S.defaultProps===void 0&&u.compare===null&&u.defaultProps===void 0?(o.tag=15,o.type=S,ig(i,o,S,h,m)):(i=Wu(u.type,null,h,o,o.mode,m),i.ref=o.ref,i.return=o,o.child=i)}if(S=i.child,(i.lanes&m)===0){var P=S.memoizedProps;if(u=u.compare,u=u!==null?u:ka,u(P,h)&&i.ref===o.ref)return Dr(i,o,m)}return o.flags|=1,i=fs(S,h),i.ref=o.ref,i.return=o,o.child=i}function ig(i,o,u,h,m){if(i!==null){var S=i.memoizedProps;if(ka(S,h)&&i.ref===o.ref)if(li=!1,o.pendingProps=h=S,(i.lanes&m)!==0)(i.flags&131072)!==0&&(li=!0);else return o.lanes=i.lanes,Dr(i,o,m)}return ud(i,o,u,h,m)}function rg(i,o,u){var h=o.pendingProps,m=h.children,S=i!==null?i.memoizedState:null;if(h.mode==="hidden")if((o.mode&1)===0)o.memoizedState={baseLanes:0,cachePool:null,transitions:null},en(Fo,wi),wi|=u;else{if((u&1073741824)===0)return i=S!==null?S.baseLanes|u:u,o.lanes=o.childLanes=1073741824,o.memoizedState={baseLanes:i,cachePool:null,transitions:null},o.updateQueue=null,en(Fo,wi),wi|=i,null;o.memoizedState={baseLanes:0,cachePool:null,transitions:null},h=S!==null?S.baseLanes:u,en(Fo,wi),wi|=h}else S!==null?(h=S.baseLanes|u,o.memoizedState=null):h=u,en(Fo,wi),wi|=h;return ti(i,o,m,u),o.child}function sg(i,o){var u=o.ref;(i===null&&u!==null||i!==null&&i.ref!==u)&&(o.flags|=512,o.flags|=2097152)}function ud(i,o,u,h,m){var S=ai(u)?ks:Yn.current;return S=Co(o,S),Do(o,m),u=Qf(i,o,u,h,S,m),h=ed(),i!==null&&!li?(o.updateQueue=i.updateQueue,o.flags&=-2053,i.lanes&=~m,Dr(i,o,m)):(on&&h&&Of(o),o.flags|=1,ti(i,o,u,m),o.child)}function og(i,o,u,h,m){if(ai(u)){var S=!0;mu(o)}else S=!1;if(Do(o,m),o.stateNode===null)Du(i,o),K0(o,u,h),od(o,u,h,m),h=!0;else if(i===null){var P=o.stateNode,z=o.memoizedProps;P.props=z;var q=P.context,de=u.contextType;typeof de=="object"&&de!==null?de=Fi(de):(de=ai(u)?ks:Yn.current,de=Co(o,de));var Le=u.getDerivedStateFromProps,Ue=typeof Le=="function"||typeof P.getSnapshotBeforeUpdate=="function";Ue||typeof P.UNSAFE_componentWillReceiveProps!="function"&&typeof P.componentWillReceiveProps!="function"||(z!==h||q!==de)&&$0(o,P,h,de),rs=!1;var Re=o.memoizedState;P.state=Re,wu(o,h,P,m),q=o.memoizedState,z!==h||Re!==q||oi.current||rs?(typeof Le=="function"&&(sd(o,u,Le,h),q=o.memoizedState),(z=rs||q0(o,u,z,h,Re,q,de))?(Ue||typeof P.UNSAFE_componentWillMount!="function"&&typeof P.componentWillMount!="function"||(typeof P.componentWillMount=="function"&&P.componentWillMount(),typeof P.UNSAFE_componentWillMount=="function"&&P.UNSAFE_componentWillMount()),typeof P.componentDidMount=="function"&&(o.flags|=4194308)):(typeof P.componentDidMount=="function"&&(o.flags|=4194308),o.memoizedProps=h,o.memoizedState=q),P.props=h,P.state=q,P.context=de,h=z):(typeof P.componentDidMount=="function"&&(o.flags|=4194308),h=!1)}else{P=o.stateNode,M0(i,o),z=o.memoizedProps,de=o.type===o.elementType?z:Zi(o.type,z),P.props=de,Ue=o.pendingProps,Re=P.context,q=u.contextType,typeof q=="object"&&q!==null?q=Fi(q):(q=ai(u)?ks:Yn.current,q=Co(o,q));var Qe=u.getDerivedStateFromProps;(Le=typeof Qe=="function"||typeof P.getSnapshotBeforeUpdate=="function")||typeof P.UNSAFE_componentWillReceiveProps!="function"&&typeof P.componentWillReceiveProps!="function"||(z!==Ue||Re!==q)&&$0(o,P,h,q),rs=!1,Re=o.memoizedState,P.state=Re,wu(o,h,P,m);var ot=o.memoizedState;z!==Ue||Re!==ot||oi.current||rs?(typeof Qe=="function"&&(sd(o,u,Qe,h),ot=o.memoizedState),(de=rs||q0(o,u,de,h,Re,ot,q)||!1)?(Le||typeof P.UNSAFE_componentWillUpdate!="function"&&typeof P.componentWillUpdate!="function"||(typeof P.componentWillUpdate=="function"&&P.componentWillUpdate(h,ot,q),typeof P.UNSAFE_componentWillUpdate=="function"&&P.UNSAFE_componentWillUpdate(h,ot,q)),typeof P.componentDidUpdate=="function"&&(o.flags|=4),typeof P.getSnapshotBeforeUpdate=="function"&&(o.flags|=1024)):(typeof P.componentDidUpdate!="function"||z===i.memoizedProps&&Re===i.memoizedState||(o.flags|=4),typeof P.getSnapshotBeforeUpdate!="function"||z===i.memoizedProps&&Re===i.memoizedState||(o.flags|=1024),o.memoizedProps=h,o.memoizedState=ot),P.props=h,P.state=ot,P.context=q,h=de):(typeof P.componentDidUpdate!="function"||z===i.memoizedProps&&Re===i.memoizedState||(o.flags|=4),typeof P.getSnapshotBeforeUpdate!="function"||z===i.memoizedProps&&Re===i.memoizedState||(o.flags|=1024),h=!1)}return cd(i,o,u,h,S,m)}function cd(i,o,u,h,m,S){sg(i,o);var P=(o.flags&128)!==0;if(!h&&!P)return m&&f0(o,u,!1),Dr(i,o,S);h=o.stateNode,RS.current=o;var z=P&&typeof u.getDerivedStateFromError!="function"?null:h.render();return o.flags|=1,i!==null&&P?(o.child=Lo(o,i.child,null,S),o.child=Lo(o,null,z,S)):ti(i,o,z,S),o.memoizedState=h.state,m&&f0(o,u,!0),o.child}function ag(i){var o=i.stateNode;o.pendingContext?u0(i,o.pendingContext,o.pendingContext!==o.context):o.context&&u0(i,o.context,!1),qf(i,o.containerInfo)}function lg(i,o,u,h,m){return Po(),zf(m),o.flags|=256,ti(i,o,u,h),o.child}var fd={dehydrated:null,treeContext:null,retryLane:0};function dd(i){return{baseLanes:i,cachePool:null,transitions:null}}function ug(i,o,u){var h=o.pendingProps,m=un.current,S=!1,P=(o.flags&128)!==0,z;if((z=P)||(z=i!==null&&i.memoizedState===null?!1:(m&2)!==0),z?(S=!0,o.flags&=-129):(i===null||i.memoizedState!==null)&&(m|=1),en(un,m&1),i===null)return Bf(o),i=o.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((o.mode&1)===0?o.lanes=1:i.data==="$!"?o.lanes=8:o.lanes=1073741824,null):(P=h.children,i=h.fallback,S?(h=o.mode,S=o.child,P={mode:"hidden",children:P},(h&1)===0&&S!==null?(S.childLanes=0,S.pendingProps=P):S=Xu(P,h,0,null),i=Ks(i,h,u,null),S.return=o,i.return=o,S.sibling=i,o.child=S,o.child.memoizedState=dd(u),o.memoizedState=fd,i):hd(o,P));if(m=i.memoizedState,m!==null&&(z=m.dehydrated,z!==null))return bS(i,o,P,h,z,m,u);if(S){S=h.fallback,P=o.mode,m=i.child,z=m.sibling;var q={mode:"hidden",children:h.children};return(P&1)===0&&o.child!==m?(h=o.child,h.childLanes=0,h.pendingProps=q,o.deletions=null):(h=fs(m,q),h.subtreeFlags=m.subtreeFlags&14680064),z!==null?S=fs(z,S):(S=Ks(S,P,u,null),S.flags|=2),S.return=o,h.return=o,h.sibling=S,o.child=h,h=S,S=o.child,P=i.child.memoizedState,P=P===null?dd(u):{baseLanes:P.baseLanes|u,cachePool:null,transitions:P.transitions},S.memoizedState=P,S.childLanes=i.childLanes&~u,o.memoizedState=fd,h}return S=i.child,i=S.sibling,h=fs(S,{mode:"visible",children:h.children}),(o.mode&1)===0&&(h.lanes=u),h.return=o,h.sibling=null,i!==null&&(u=o.deletions,u===null?(o.deletions=[i],o.flags|=16):u.push(i)),o.child=h,o.memoizedState=null,h}function hd(i,o){return o=Xu({mode:"visible",children:o},i.mode,0,null),o.return=i,i.child=o}function Nu(i,o,u,h){return h!==null&&zf(h),Lo(o,i.child,null,u),i=hd(o,o.pendingProps.children),i.flags|=2,o.memoizedState=null,i}function bS(i,o,u,h,m,S,P){if(u)return o.flags&256?(o.flags&=-257,h=ad(Error(t(422))),Nu(i,o,P,h)):o.memoizedState!==null?(o.child=i.child,o.flags|=128,null):(S=h.fallback,m=o.mode,h=Xu({mode:"visible",children:h.children},m,0,null),S=Ks(S,m,P,null),S.flags|=2,h.return=o,S.return=o,h.sibling=S,o.child=h,(o.mode&1)!==0&&Lo(o,i.child,null,P),o.child.memoizedState=dd(P),o.memoizedState=fd,S);if((o.mode&1)===0)return Nu(i,o,P,null);if(m.data==="$!"){if(h=m.nextSibling&&m.nextSibling.dataset,h)var z=h.dgst;return h=z,S=Error(t(419)),h=ad(S,h,void 0),Nu(i,o,P,h)}if(z=(P&i.childLanes)!==0,li||z){if(h=On,h!==null){switch(P&-P){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(h.suspendedLanes|P))!==0?0:m,m!==0&&m!==S.retryLane&&(S.retryLane=m,Lr(i,m),er(h,i,m,-1))}return bd(),h=ad(Error(t(421))),Nu(i,o,P,h)}return m.data==="$?"?(o.flags|=128,o.child=i.child,o=HS.bind(null,i),m._reactRetry=o,null):(i=S.treeContext,Ei=es(m.nextSibling),Mi=o,on=!0,Ji=null,i!==null&&(Ui[Oi++]=br,Ui[Oi++]=Pr,Ui[Oi++]=Bs,br=i.id,Pr=i.overflow,Bs=o),o=hd(o,h.children),o.flags|=4096,o)}function cg(i,o,u){i.lanes|=o;var h=i.alternate;h!==null&&(h.lanes|=o),Wf(i.return,o,u)}function pd(i,o,u,h,m){var S=i.memoizedState;S===null?i.memoizedState={isBackwards:o,rendering:null,renderingStartTime:0,last:h,tail:u,tailMode:m}:(S.isBackwards=o,S.rendering=null,S.renderingStartTime=0,S.last=h,S.tail=u,S.tailMode=m)}function fg(i,o,u){var h=o.pendingProps,m=h.revealOrder,S=h.tail;if(ti(i,o,h.children,u),h=un.current,(h&2)!==0)h=h&1|2,o.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=o.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&cg(i,u,o);else if(i.tag===19)cg(i,u,o);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===o)break e;for(;i.sibling===null;){if(i.return===null||i.return===o)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}h&=1}if(en(un,h),(o.mode&1)===0)o.memoizedState=null;else switch(m){case"forwards":for(u=o.child,m=null;u!==null;)i=u.alternate,i!==null&&Tu(i)===null&&(m=u),u=u.sibling;u=m,u===null?(m=o.child,o.child=null):(m=u.sibling,u.sibling=null),pd(o,!1,m,u,S);break;case"backwards":for(u=null,m=o.child,o.child=null;m!==null;){if(i=m.alternate,i!==null&&Tu(i)===null){o.child=m;break}i=m.sibling,m.sibling=u,u=m,m=i}pd(o,!0,u,null,S);break;case"together":pd(o,!1,null,null,void 0);break;default:o.memoizedState=null}return o.child}function Du(i,o){(o.mode&1)===0&&i!==null&&(i.alternate=null,o.alternate=null,o.flags|=2)}function Dr(i,o,u){if(i!==null&&(o.dependencies=i.dependencies),Ws|=o.lanes,(u&o.childLanes)===0)return null;if(i!==null&&o.child!==i.child)throw Error(t(153));if(o.child!==null){for(i=o.child,u=fs(i,i.pendingProps),o.child=u,u.return=o;i.sibling!==null;)i=i.sibling,u=u.sibling=fs(i,i.pendingProps),u.return=o;u.sibling=null}return o.child}function PS(i,o,u){switch(o.tag){case 3:ag(o),Po();break;case 5:T0(o);break;case 1:ai(o.type)&&mu(o);break;case 4:qf(o,o.stateNode.containerInfo);break;case 10:var h=o.type._context,m=o.memoizedProps.value;en(Su,h._currentValue),h._currentValue=m;break;case 13:if(h=o.memoizedState,h!==null)return h.dehydrated!==null?(en(un,un.current&1),o.flags|=128,null):(u&o.child.childLanes)!==0?ug(i,o,u):(en(un,un.current&1),i=Dr(i,o,u),i!==null?i.sibling:null);en(un,un.current&1);break;case 19:if(h=(u&o.childLanes)!==0,(i.flags&128)!==0){if(h)return fg(i,o,u);o.flags|=128}if(m=o.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),en(un,un.current),h)break;return null;case 22:case 23:return o.lanes=0,rg(i,o,u)}return Dr(i,o,u)}var dg,md,hg,pg;dg=function(i,o){for(var u=o.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===o)break;for(;u.sibling===null;){if(u.return===null||u.return===o)return;u=u.return}u.sibling.return=u.return,u=u.sibling}},md=function(){},hg=function(i,o,u,h){var m=i.memoizedProps;if(m!==h){i=o.stateNode,Hs(dr.current);var S=null;switch(u){case"input":m=le(i,m),h=le(i,h),S=[];break;case"select":m=J({},m,{value:void 0}),h=J({},h,{value:void 0}),S=[];break;case"textarea":m=lt(i,m),h=lt(i,h),S=[];break;default:typeof m.onClick!="function"&&typeof h.onClick=="function"&&(i.onclick=du)}pe(u,h);var P;u=null;for(de in m)if(!h.hasOwnProperty(de)&&m.hasOwnProperty(de)&&m[de]!=null)if(de==="style"){var z=m[de];for(P in z)z.hasOwnProperty(P)&&(u||(u={}),u[P]="")}else de!=="dangerouslySetInnerHTML"&&de!=="children"&&de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&de!=="autoFocus"&&(r.hasOwnProperty(de)?S||(S=[]):(S=S||[]).push(de,null));for(de in h){var q=h[de];if(z=m!=null?m[de]:void 0,h.hasOwnProperty(de)&&q!==z&&(q!=null||z!=null))if(de==="style")if(z){for(P in z)!z.hasOwnProperty(P)||q&&q.hasOwnProperty(P)||(u||(u={}),u[P]="");for(P in q)q.hasOwnProperty(P)&&z[P]!==q[P]&&(u||(u={}),u[P]=q[P])}else u||(S||(S=[]),S.push(de,u)),u=q;else de==="dangerouslySetInnerHTML"?(q=q?q.__html:void 0,z=z?z.__html:void 0,q!=null&&z!==q&&(S=S||[]).push(de,q)):de==="children"?typeof q!="string"&&typeof q!="number"||(S=S||[]).push(de,""+q):de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&(r.hasOwnProperty(de)?(q!=null&&de==="onScroll"&&tn("scroll",i),S||z===q||(S=[])):(S=S||[]).push(de,q))}u&&(S=S||[]).push("style",u);var de=S;(o.updateQueue=de)&&(o.flags|=4)}},pg=function(i,o,u,h){u!==h&&(o.flags|=4)};function Qa(i,o){if(!on)switch(i.tailMode){case"hidden":o=i.tail;for(var u=null;o!==null;)o.alternate!==null&&(u=o),o=o.sibling;u===null?i.tail=null:u.sibling=null;break;case"collapsed":u=i.tail;for(var h=null;u!==null;)u.alternate!==null&&(h=u),u=u.sibling;h===null?o||i.tail===null?i.tail=null:i.tail.sibling=null:h.sibling=null}}function Kn(i){var o=i.alternate!==null&&i.alternate.child===i.child,u=0,h=0;if(o)for(var m=i.child;m!==null;)u|=m.lanes|m.childLanes,h|=m.subtreeFlags&14680064,h|=m.flags&14680064,m.return=i,m=m.sibling;else for(m=i.child;m!==null;)u|=m.lanes|m.childLanes,h|=m.subtreeFlags,h|=m.flags,m.return=i,m=m.sibling;return i.subtreeFlags|=h,i.childLanes=u,o}function LS(i,o,u){var h=o.pendingProps;switch(Ff(o),o.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kn(o),null;case 1:return ai(o.type)&&pu(),Kn(o),null;case 3:return h=o.stateNode,Io(),nn(oi),nn(Yn),Jf(),h.pendingContext&&(h.context=h.pendingContext,h.pendingContext=null),(i===null||i.child===null)&&(xu(o)?o.flags|=4:i===null||i.memoizedState.isDehydrated&&(o.flags&256)===0||(o.flags|=1024,Ji!==null&&(Ad(Ji),Ji=null))),md(i,o),Kn(o),null;case 5:Kf(o);var m=Hs(Ka.current);if(u=o.type,i!==null&&o.stateNode!=null)hg(i,o,u,h,m),i.ref!==o.ref&&(o.flags|=512,o.flags|=2097152);else{if(!h){if(o.stateNode===null)throw Error(t(166));return Kn(o),null}if(i=Hs(dr.current),xu(o)){h=o.stateNode,u=o.type;var S=o.memoizedProps;switch(h[fr]=o,h[Va]=S,i=(o.mode&1)!==0,u){case"dialog":tn("cancel",h),tn("close",h);break;case"iframe":case"object":case"embed":tn("load",h);break;case"video":case"audio":for(m=0;m<za.length;m++)tn(za[m],h);break;case"source":tn("error",h);break;case"img":case"image":case"link":tn("error",h),tn("load",h);break;case"details":tn("toggle",h);break;case"input":ve(h,S),tn("invalid",h);break;case"select":h._wrapperState={wasMultiple:!!S.multiple},tn("invalid",h);break;case"textarea":bt(h,S),tn("invalid",h)}pe(u,S),m=null;for(var P in S)if(S.hasOwnProperty(P)){var z=S[P];P==="children"?typeof z=="string"?h.textContent!==z&&(S.suppressHydrationWarning!==!0&&fu(h.textContent,z,i),m=["children",z]):typeof z=="number"&&h.textContent!==""+z&&(S.suppressHydrationWarning!==!0&&fu(h.textContent,z,i),m=["children",""+z]):r.hasOwnProperty(P)&&z!=null&&P==="onScroll"&&tn("scroll",h)}switch(u){case"input":nt(h),Se(h,S,!0);break;case"textarea":nt(h),Qt(h);break;case"select":case"option":break;default:typeof S.onClick=="function"&&(h.onclick=du)}h=m,o.updateQueue=h,h!==null&&(o.flags|=4)}else{P=m.nodeType===9?m:m.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=Et(u)),i==="http://www.w3.org/1999/xhtml"?u==="script"?(i=P.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof h.is=="string"?i=P.createElement(u,{is:h.is}):(i=P.createElement(u),u==="select"&&(P=i,h.multiple?P.multiple=!0:h.size&&(P.size=h.size))):i=P.createElementNS(i,u),i[fr]=o,i[Va]=h,dg(i,o,!1,!1),o.stateNode=i;e:{switch(P=Ae(u,h),u){case"dialog":tn("cancel",i),tn("close",i),m=h;break;case"iframe":case"object":case"embed":tn("load",i),m=h;break;case"video":case"audio":for(m=0;m<za.length;m++)tn(za[m],i);m=h;break;case"source":tn("error",i),m=h;break;case"img":case"image":case"link":tn("error",i),tn("load",i),m=h;break;case"details":tn("toggle",i),m=h;break;case"input":ve(i,h),m=le(i,h),tn("invalid",i);break;case"option":m=h;break;case"select":i._wrapperState={wasMultiple:!!h.multiple},m=J({},h,{value:void 0}),tn("invalid",i);break;case"textarea":bt(i,h),m=lt(i,h),tn("invalid",i);break;default:m=h}pe(u,m),z=m;for(S in z)if(z.hasOwnProperty(S)){var q=z[S];S==="style"?se(i,q):S==="dangerouslySetInnerHTML"?(q=q?q.__html:void 0,q!=null&&Kt(i,q)):S==="children"?typeof q=="string"?(u!=="textarea"||q!=="")&&ft(i,q):typeof q=="number"&&ft(i,""+q):S!=="suppressContentEditableWarning"&&S!=="suppressHydrationWarning"&&S!=="autoFocus"&&(r.hasOwnProperty(S)?q!=null&&S==="onScroll"&&tn("scroll",i):q!=null&&R(i,S,q,P))}switch(u){case"input":nt(i),Se(i,h,!1);break;case"textarea":nt(i),Qt(i);break;case"option":h.value!=null&&i.setAttribute("value",""+ye(h.value));break;case"select":i.multiple=!!h.multiple,S=h.value,S!=null?ht(i,!!h.multiple,S,!1):h.defaultValue!=null&&ht(i,!!h.multiple,h.defaultValue,!0);break;default:typeof m.onClick=="function"&&(i.onclick=du)}switch(u){case"button":case"input":case"select":case"textarea":h=!!h.autoFocus;break e;case"img":h=!0;break e;default:h=!1}}h&&(o.flags|=4)}o.ref!==null&&(o.flags|=512,o.flags|=2097152)}return Kn(o),null;case 6:if(i&&o.stateNode!=null)pg(i,o,i.memoizedProps,h);else{if(typeof h!="string"&&o.stateNode===null)throw Error(t(166));if(u=Hs(Ka.current),Hs(dr.current),xu(o)){if(h=o.stateNode,u=o.memoizedProps,h[fr]=o,(S=h.nodeValue!==u)&&(i=Mi,i!==null))switch(i.tag){case 3:fu(h.nodeValue,u,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&fu(h.nodeValue,u,(i.mode&1)!==0)}S&&(o.flags|=4)}else h=(u.nodeType===9?u:u.ownerDocument).createTextNode(h),h[fr]=o,o.stateNode=h}return Kn(o),null;case 13:if(nn(un),h=o.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(on&&Ei!==null&&(o.mode&1)!==0&&(o.flags&128)===0)_0(),Po(),o.flags|=98560,S=!1;else if(S=xu(o),h!==null&&h.dehydrated!==null){if(i===null){if(!S)throw Error(t(318));if(S=o.memoizedState,S=S!==null?S.dehydrated:null,!S)throw Error(t(317));S[fr]=o}else Po(),(o.flags&128)===0&&(o.memoizedState=null),o.flags|=4;Kn(o),S=!1}else Ji!==null&&(Ad(Ji),Ji=null),S=!0;if(!S)return o.flags&65536?o:null}return(o.flags&128)!==0?(o.lanes=u,o):(h=h!==null,h!==(i!==null&&i.memoizedState!==null)&&h&&(o.child.flags|=8192,(o.mode&1)!==0&&(i===null||(un.current&1)!==0?Ln===0&&(Ln=3):bd())),o.updateQueue!==null&&(o.flags|=4),Kn(o),null);case 4:return Io(),md(i,o),i===null&&Ga(o.stateNode.containerInfo),Kn(o),null;case 10:return Vf(o.type._context),Kn(o),null;case 17:return ai(o.type)&&pu(),Kn(o),null;case 19:if(nn(un),S=o.memoizedState,S===null)return Kn(o),null;if(h=(o.flags&128)!==0,P=S.rendering,P===null)if(h)Qa(S,!1);else{if(Ln!==0||i!==null&&(i.flags&128)!==0)for(i=o.child;i!==null;){if(P=Tu(i),P!==null){for(o.flags|=128,Qa(S,!1),h=P.updateQueue,h!==null&&(o.updateQueue=h,o.flags|=4),o.subtreeFlags=0,h=u,u=o.child;u!==null;)S=u,i=h,S.flags&=14680066,P=S.alternate,P===null?(S.childLanes=0,S.lanes=i,S.child=null,S.subtreeFlags=0,S.memoizedProps=null,S.memoizedState=null,S.updateQueue=null,S.dependencies=null,S.stateNode=null):(S.childLanes=P.childLanes,S.lanes=P.lanes,S.child=P.child,S.subtreeFlags=0,S.deletions=null,S.memoizedProps=P.memoizedProps,S.memoizedState=P.memoizedState,S.updateQueue=P.updateQueue,S.type=P.type,i=P.dependencies,S.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),u=u.sibling;return en(un,un.current&1|2),o.child}i=i.sibling}S.tail!==null&&rn()>ko&&(o.flags|=128,h=!0,Qa(S,!1),o.lanes=4194304)}else{if(!h)if(i=Tu(P),i!==null){if(o.flags|=128,h=!0,u=i.updateQueue,u!==null&&(o.updateQueue=u,o.flags|=4),Qa(S,!0),S.tail===null&&S.tailMode==="hidden"&&!P.alternate&&!on)return Kn(o),null}else 2*rn()-S.renderingStartTime>ko&&u!==1073741824&&(o.flags|=128,h=!0,Qa(S,!1),o.lanes=4194304);S.isBackwards?(P.sibling=o.child,o.child=P):(u=S.last,u!==null?u.sibling=P:o.child=P,S.last=P)}return S.tail!==null?(o=S.tail,S.rendering=o,S.tail=o.sibling,S.renderingStartTime=rn(),o.sibling=null,u=un.current,en(un,h?u&1|2:u&1),o):(Kn(o),null);case 22:case 23:return Rd(),h=o.memoizedState!==null,i!==null&&i.memoizedState!==null!==h&&(o.flags|=8192),h&&(o.mode&1)!==0?(wi&1073741824)!==0&&(Kn(o),o.subtreeFlags&6&&(o.flags|=8192)):Kn(o),null;case 24:return null;case 25:return null}throw Error(t(156,o.tag))}function NS(i,o){switch(Ff(o),o.tag){case 1:return ai(o.type)&&pu(),i=o.flags,i&65536?(o.flags=i&-65537|128,o):null;case 3:return Io(),nn(oi),nn(Yn),Jf(),i=o.flags,(i&65536)!==0&&(i&128)===0?(o.flags=i&-65537|128,o):null;case 5:return Kf(o),null;case 13:if(nn(un),i=o.memoizedState,i!==null&&i.dehydrated!==null){if(o.alternate===null)throw Error(t(340));Po()}return i=o.flags,i&65536?(o.flags=i&-65537|128,o):null;case 19:return nn(un),null;case 4:return Io(),null;case 10:return Vf(o.type._context),null;case 22:case 23:return Rd(),null;case 24:return null;default:return null}}var Iu=!1,$n=!1,DS=typeof WeakSet=="function"?WeakSet:Set,tt=null;function Oo(i,o){var u=i.ref;if(u!==null)if(typeof u=="function")try{u(null)}catch(h){_n(i,o,h)}else u.current=null}function gd(i,o,u){try{u()}catch(h){_n(i,o,h)}}var mg=!1;function IS(i,o){if(Rf=eu,i=qm(),yf(i)){if("selectionStart"in i)var u={start:i.selectionStart,end:i.selectionEnd};else e:{u=(u=i.ownerDocument)&&u.defaultView||window;var h=u.getSelection&&u.getSelection();if(h&&h.rangeCount!==0){u=h.anchorNode;var m=h.anchorOffset,S=h.focusNode;h=h.focusOffset;try{u.nodeType,S.nodeType}catch{u=null;break e}var P=0,z=-1,q=-1,de=0,Le=0,Ue=i,Re=null;t:for(;;){for(var Qe;Ue!==u||m!==0&&Ue.nodeType!==3||(z=P+m),Ue!==S||h!==0&&Ue.nodeType!==3||(q=P+h),Ue.nodeType===3&&(P+=Ue.nodeValue.length),(Qe=Ue.firstChild)!==null;)Re=Ue,Ue=Qe;for(;;){if(Ue===i)break t;if(Re===u&&++de===m&&(z=P),Re===S&&++Le===h&&(q=P),(Qe=Ue.nextSibling)!==null)break;Ue=Re,Re=Ue.parentNode}Ue=Qe}u=z===-1||q===-1?null:{start:z,end:q}}else u=null}u=u||{start:0,end:0}}else u=null;for(bf={focusedElem:i,selectionRange:u},eu=!1,tt=o;tt!==null;)if(o=tt,i=o.child,(o.subtreeFlags&1028)!==0&&i!==null)i.return=o,tt=i;else for(;tt!==null;){o=tt;try{var ot=o.alternate;if((o.flags&1024)!==0)switch(o.tag){case 0:case 11:case 15:break;case 1:if(ot!==null){var at=ot.memoizedProps,yn=ot.memoizedState,ae=o.stateNode,Q=ae.getSnapshotBeforeUpdate(o.elementType===o.type?at:Zi(o.type,at),yn);ae.__reactInternalSnapshotBeforeUpdate=Q}break;case 3:var ce=o.stateNode.containerInfo;ce.nodeType===1?ce.textContent="":ce.nodeType===9&&ce.documentElement&&ce.removeChild(ce.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(ke){_n(o,o.return,ke)}if(i=o.sibling,i!==null){i.return=o.return,tt=i;break}tt=o.return}return ot=mg,mg=!1,ot}function el(i,o,u){var h=o.updateQueue;if(h=h!==null?h.lastEffect:null,h!==null){var m=h=h.next;do{if((m.tag&i)===i){var S=m.destroy;m.destroy=void 0,S!==void 0&&gd(o,u,S)}m=m.next}while(m!==h)}}function Uu(i,o){if(o=o.updateQueue,o=o!==null?o.lastEffect:null,o!==null){var u=o=o.next;do{if((u.tag&i)===i){var h=u.create;u.destroy=h()}u=u.next}while(u!==o)}}function _d(i){var o=i.ref;if(o!==null){var u=i.stateNode;switch(i.tag){case 5:i=u;break;default:i=u}typeof o=="function"?o(i):o.current=i}}function gg(i){var o=i.alternate;o!==null&&(i.alternate=null,gg(o)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(o=i.stateNode,o!==null&&(delete o[fr],delete o[Va],delete o[Df],delete o[gS],delete o[_S])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function _g(i){return i.tag===5||i.tag===3||i.tag===4}function vg(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||_g(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function vd(i,o,u){var h=i.tag;if(h===5||h===6)i=i.stateNode,o?u.nodeType===8?u.parentNode.insertBefore(i,o):u.insertBefore(i,o):(u.nodeType===8?(o=u.parentNode,o.insertBefore(i,u)):(o=u,o.appendChild(i)),u=u._reactRootContainer,u!=null||o.onclick!==null||(o.onclick=du));else if(h!==4&&(i=i.child,i!==null))for(vd(i,o,u),i=i.sibling;i!==null;)vd(i,o,u),i=i.sibling}function xd(i,o,u){var h=i.tag;if(h===5||h===6)i=i.stateNode,o?u.insertBefore(i,o):u.appendChild(i);else if(h!==4&&(i=i.child,i!==null))for(xd(i,o,u),i=i.sibling;i!==null;)xd(i,o,u),i=i.sibling}var Gn=null,ji=!1;function os(i,o,u){for(u=u.child;u!==null;)xg(i,o,u),u=u.sibling}function xg(i,o,u){if(ue&&typeof ue.onCommitFiberUnmount=="function")try{ue.onCommitFiberUnmount(X,u)}catch{}switch(u.tag){case 5:$n||Oo(u,o);case 6:var h=Gn,m=ji;Gn=null,os(i,o,u),Gn=h,ji=m,Gn!==null&&(ji?(i=Gn,u=u.stateNode,i.nodeType===8?i.parentNode.removeChild(u):i.removeChild(u)):Gn.removeChild(u.stateNode));break;case 18:Gn!==null&&(ji?(i=Gn,u=u.stateNode,i.nodeType===8?Nf(i.parentNode,u):i.nodeType===1&&Nf(i,u),Na(i)):Nf(Gn,u.stateNode));break;case 4:h=Gn,m=ji,Gn=u.stateNode.containerInfo,ji=!0,os(i,o,u),Gn=h,ji=m;break;case 0:case 11:case 14:case 15:if(!$n&&(h=u.updateQueue,h!==null&&(h=h.lastEffect,h!==null))){m=h=h.next;do{var S=m,P=S.destroy;S=S.tag,P!==void 0&&((S&2)!==0||(S&4)!==0)&&gd(u,o,P),m=m.next}while(m!==h)}os(i,o,u);break;case 1:if(!$n&&(Oo(u,o),h=u.stateNode,typeof h.componentWillUnmount=="function"))try{h.props=u.memoizedProps,h.state=u.memoizedState,h.componentWillUnmount()}catch(z){_n(u,o,z)}os(i,o,u);break;case 21:os(i,o,u);break;case 22:u.mode&1?($n=(h=$n)||u.memoizedState!==null,os(i,o,u),$n=h):os(i,o,u);break;default:os(i,o,u)}}function yg(i){var o=i.updateQueue;if(o!==null){i.updateQueue=null;var u=i.stateNode;u===null&&(u=i.stateNode=new DS),o.forEach(function(h){var m=VS.bind(null,i,h);u.has(h)||(u.add(h),h.then(m,m))})}}function Qi(i,o){var u=o.deletions;if(u!==null)for(var h=0;h<u.length;h++){var m=u[h];try{var S=i,P=o,z=P;e:for(;z!==null;){switch(z.tag){case 5:Gn=z.stateNode,ji=!1;break e;case 3:Gn=z.stateNode.containerInfo,ji=!0;break e;case 4:Gn=z.stateNode.containerInfo,ji=!0;break e}z=z.return}if(Gn===null)throw Error(t(160));xg(S,P,m),Gn=null,ji=!1;var q=m.alternate;q!==null&&(q.return=null),m.return=null}catch(de){_n(m,o,de)}}if(o.subtreeFlags&12854)for(o=o.child;o!==null;)Sg(o,i),o=o.sibling}function Sg(i,o){var u=i.alternate,h=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(Qi(o,i),pr(i),h&4){try{el(3,i,i.return),Uu(3,i)}catch(at){_n(i,i.return,at)}try{el(5,i,i.return)}catch(at){_n(i,i.return,at)}}break;case 1:Qi(o,i),pr(i),h&512&&u!==null&&Oo(u,u.return);break;case 5:if(Qi(o,i),pr(i),h&512&&u!==null&&Oo(u,u.return),i.flags&32){var m=i.stateNode;try{ft(m,"")}catch(at){_n(i,i.return,at)}}if(h&4&&(m=i.stateNode,m!=null)){var S=i.memoizedProps,P=u!==null?u.memoizedProps:S,z=i.type,q=i.updateQueue;if(i.updateQueue=null,q!==null)try{z==="input"&&S.type==="radio"&&S.name!=null&&ge(m,S),Ae(z,P);var de=Ae(z,S);for(P=0;P<q.length;P+=2){var Le=q[P],Ue=q[P+1];Le==="style"?se(m,Ue):Le==="dangerouslySetInnerHTML"?Kt(m,Ue):Le==="children"?ft(m,Ue):R(m,Le,Ue,de)}switch(z){case"input":xe(m,S);break;case"textarea":K(m,S);break;case"select":var Re=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!S.multiple;var Qe=S.value;Qe!=null?ht(m,!!S.multiple,Qe,!1):Re!==!!S.multiple&&(S.defaultValue!=null?ht(m,!!S.multiple,S.defaultValue,!0):ht(m,!!S.multiple,S.multiple?[]:"",!1))}m[Va]=S}catch(at){_n(i,i.return,at)}}break;case 6:if(Qi(o,i),pr(i),h&4){if(i.stateNode===null)throw Error(t(162));m=i.stateNode,S=i.memoizedProps;try{m.nodeValue=S}catch(at){_n(i,i.return,at)}}break;case 3:if(Qi(o,i),pr(i),h&4&&u!==null&&u.memoizedState.isDehydrated)try{Na(o.containerInfo)}catch(at){_n(i,i.return,at)}break;case 4:Qi(o,i),pr(i);break;case 13:Qi(o,i),pr(i),m=i.child,m.flags&8192&&(S=m.memoizedState!==null,m.stateNode.isHidden=S,!S||m.alternate!==null&&m.alternate.memoizedState!==null||(Md=rn())),h&4&&yg(i);break;case 22:if(Le=u!==null&&u.memoizedState!==null,i.mode&1?($n=(de=$n)||Le,Qi(o,i),$n=de):Qi(o,i),pr(i),h&8192){if(de=i.memoizedState!==null,(i.stateNode.isHidden=de)&&!Le&&(i.mode&1)!==0)for(tt=i,Le=i.child;Le!==null;){for(Ue=tt=Le;tt!==null;){switch(Re=tt,Qe=Re.child,Re.tag){case 0:case 11:case 14:case 15:el(4,Re,Re.return);break;case 1:Oo(Re,Re.return);var ot=Re.stateNode;if(typeof ot.componentWillUnmount=="function"){h=Re,u=Re.return;try{o=h,ot.props=o.memoizedProps,ot.state=o.memoizedState,ot.componentWillUnmount()}catch(at){_n(h,u,at)}}break;case 5:Oo(Re,Re.return);break;case 22:if(Re.memoizedState!==null){wg(Ue);continue}}Qe!==null?(Qe.return=Re,tt=Qe):wg(Ue)}Le=Le.sibling}e:for(Le=null,Ue=i;;){if(Ue.tag===5){if(Le===null){Le=Ue;try{m=Ue.stateNode,de?(S=m.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none"):(z=Ue.stateNode,q=Ue.memoizedProps.style,P=q!=null&&q.hasOwnProperty("display")?q.display:null,z.style.display=b("display",P))}catch(at){_n(i,i.return,at)}}}else if(Ue.tag===6){if(Le===null)try{Ue.stateNode.nodeValue=de?"":Ue.memoizedProps}catch(at){_n(i,i.return,at)}}else if((Ue.tag!==22&&Ue.tag!==23||Ue.memoizedState===null||Ue===i)&&Ue.child!==null){Ue.child.return=Ue,Ue=Ue.child;continue}if(Ue===i)break e;for(;Ue.sibling===null;){if(Ue.return===null||Ue.return===i)break e;Le===Ue&&(Le=null),Ue=Ue.return}Le===Ue&&(Le=null),Ue.sibling.return=Ue.return,Ue=Ue.sibling}}break;case 19:Qi(o,i),pr(i),h&4&&yg(i);break;case 21:break;default:Qi(o,i),pr(i)}}function pr(i){var o=i.flags;if(o&2){try{e:{for(var u=i.return;u!==null;){if(_g(u)){var h=u;break e}u=u.return}throw Error(t(160))}switch(h.tag){case 5:var m=h.stateNode;h.flags&32&&(ft(m,""),h.flags&=-33);var S=vg(i);xd(i,S,m);break;case 3:case 4:var P=h.stateNode.containerInfo,z=vg(i);vd(i,z,P);break;default:throw Error(t(161))}}catch(q){_n(i,i.return,q)}i.flags&=-3}o&4096&&(i.flags&=-4097)}function US(i,o,u){tt=i,Mg(i)}function Mg(i,o,u){for(var h=(i.mode&1)!==0;tt!==null;){var m=tt,S=m.child;if(m.tag===22&&h){var P=m.memoizedState!==null||Iu;if(!P){var z=m.alternate,q=z!==null&&z.memoizedState!==null||$n;z=Iu;var de=$n;if(Iu=P,($n=q)&&!de)for(tt=m;tt!==null;)P=tt,q=P.child,P.tag===22&&P.memoizedState!==null?Tg(m):q!==null?(q.return=P,tt=q):Tg(m);for(;S!==null;)tt=S,Mg(S),S=S.sibling;tt=m,Iu=z,$n=de}Eg(i)}else(m.subtreeFlags&8772)!==0&&S!==null?(S.return=m,tt=S):Eg(i)}}function Eg(i){for(;tt!==null;){var o=tt;if((o.flags&8772)!==0){var u=o.alternate;try{if((o.flags&8772)!==0)switch(o.tag){case 0:case 11:case 15:$n||Uu(5,o);break;case 1:var h=o.stateNode;if(o.flags&4&&!$n)if(u===null)h.componentDidMount();else{var m=o.elementType===o.type?u.memoizedProps:Zi(o.type,u.memoizedProps);h.componentDidUpdate(m,u.memoizedState,h.__reactInternalSnapshotBeforeUpdate)}var S=o.updateQueue;S!==null&&w0(o,S,h);break;case 3:var P=o.updateQueue;if(P!==null){if(u=null,o.child!==null)switch(o.child.tag){case 5:u=o.child.stateNode;break;case 1:u=o.child.stateNode}w0(o,P,u)}break;case 5:var z=o.stateNode;if(u===null&&o.flags&4){u=z;var q=o.memoizedProps;switch(o.type){case"button":case"input":case"select":case"textarea":q.autoFocus&&u.focus();break;case"img":q.src&&(u.src=q.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(o.memoizedState===null){var de=o.alternate;if(de!==null){var Le=de.memoizedState;if(Le!==null){var Ue=Le.dehydrated;Ue!==null&&Na(Ue)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}$n||o.flags&512&&_d(o)}catch(Re){_n(o,o.return,Re)}}if(o===i){tt=null;break}if(u=o.sibling,u!==null){u.return=o.return,tt=u;break}tt=o.return}}function wg(i){for(;tt!==null;){var o=tt;if(o===i){tt=null;break}var u=o.sibling;if(u!==null){u.return=o.return,tt=u;break}tt=o.return}}function Tg(i){for(;tt!==null;){var o=tt;try{switch(o.tag){case 0:case 11:case 15:var u=o.return;try{Uu(4,o)}catch(q){_n(o,u,q)}break;case 1:var h=o.stateNode;if(typeof h.componentDidMount=="function"){var m=o.return;try{h.componentDidMount()}catch(q){_n(o,m,q)}}var S=o.return;try{_d(o)}catch(q){_n(o,S,q)}break;case 5:var P=o.return;try{_d(o)}catch(q){_n(o,P,q)}}}catch(q){_n(o,o.return,q)}if(o===i){tt=null;break}var z=o.sibling;if(z!==null){z.return=o.return,tt=z;break}tt=o.return}}var OS=Math.ceil,Ou=T.ReactCurrentDispatcher,yd=T.ReactCurrentOwner,Bi=T.ReactCurrentBatchConfig,zt=0,On=null,En=null,Hn=0,wi=0,Fo=ts(0),Ln=0,tl=null,Ws=0,Fu=0,Sd=0,nl=null,ui=null,Md=0,ko=1/0,Ir=null,ku=!1,Ed=null,as=null,Bu=!1,ls=null,zu=0,il=0,wd=null,Gu=-1,Hu=0;function ni(){return(zt&6)!==0?rn():Gu!==-1?Gu:Gu=rn()}function us(i){return(i.mode&1)===0?1:(zt&2)!==0&&Hn!==0?Hn&-Hn:xS.transition!==null?(Hu===0&&(Hu=Yt()),Hu):(i=ct,i!==0||(i=window.event,i=i===void 0?16:Cm(i.type)),i)}function er(i,o,u,h){if(50<il)throw il=0,wd=null,Error(t(185));gn(i,u,h),((zt&2)===0||i!==On)&&(i===On&&((zt&2)===0&&(Fu|=u),Ln===4&&cs(i,Hn)),ci(i,h),u===1&&zt===0&&(o.mode&1)===0&&(ko=rn()+500,gu&&is()))}function ci(i,o){var u=i.callbackNode;Pt(i,o);var h=Ct(i,i===On?Hn:0);if(h===0)u!==null&&Ca(u),i.callbackNode=null,i.callbackPriority=0;else if(o=h&-h,i.callbackPriority!==o){if(u!=null&&Ca(u),o===1)i.tag===0?vS(Cg.bind(null,i)):d0(Cg.bind(null,i)),pS(function(){(zt&6)===0&&is()}),u=null;else{switch(ur(h)){case 1:u=Ra;break;case 4:u=Zl;break;case 16:u=_o;break;case 536870912:u=N;break;default:u=_o}u=Ug(u,Ag.bind(null,i))}i.callbackPriority=o,i.callbackNode=u}}function Ag(i,o){if(Gu=-1,Hu=0,(zt&6)!==0)throw Error(t(327));var u=i.callbackNode;if(Bo()&&i.callbackNode!==u)return null;var h=Ct(i,i===On?Hn:0);if(h===0)return null;if((h&30)!==0||(h&i.expiredLanes)!==0||o)o=Vu(i,h);else{o=h;var m=zt;zt|=2;var S=bg();(On!==i||Hn!==o)&&(Ir=null,ko=rn()+500,Ys(i,o));do try{BS();break}catch(z){Rg(i,z)}while(!0);Hf(),Ou.current=S,zt=m,En!==null?o=0:(On=null,Hn=0,o=Ln)}if(o!==0){if(o===2&&(m=sn(i),m!==0&&(h=m,o=Td(i,m))),o===1)throw u=tl,Ys(i,0),cs(i,h),ci(i,rn()),u;if(o===6)cs(i,h);else{if(m=i.current.alternate,(h&30)===0&&!FS(m)&&(o=Vu(i,h),o===2&&(S=sn(i),S!==0&&(h=S,o=Td(i,S))),o===1))throw u=tl,Ys(i,0),cs(i,h),ci(i,rn()),u;switch(i.finishedWork=m,i.finishedLanes=h,o){case 0:case 1:throw Error(t(345));case 2:qs(i,ui,Ir);break;case 3:if(cs(i,h),(h&130023424)===h&&(o=Md+500-rn(),10<o)){if(Ct(i,0)!==0)break;if(m=i.suspendedLanes,(m&h)!==h){ni(),i.pingedLanes|=i.suspendedLanes&m;break}i.timeoutHandle=Lf(qs.bind(null,i,ui,Ir),o);break}qs(i,ui,Ir);break;case 4:if(cs(i,h),(h&4194240)===h)break;for(o=i.eventTimes,m=-1;0<h;){var P=31-re(h);S=1<<P,P=o[P],P>m&&(m=P),h&=~S}if(h=m,h=rn()-h,h=(120>h?120:480>h?480:1080>h?1080:1920>h?1920:3e3>h?3e3:4320>h?4320:1960*OS(h/1960))-h,10<h){i.timeoutHandle=Lf(qs.bind(null,i,ui,Ir),h);break}qs(i,ui,Ir);break;case 5:qs(i,ui,Ir);break;default:throw Error(t(329))}}}return ci(i,rn()),i.callbackNode===u?Ag.bind(null,i):null}function Td(i,o){var u=nl;return i.current.memoizedState.isDehydrated&&(Ys(i,o).flags|=256),i=Vu(i,o),i!==2&&(o=ui,ui=u,o!==null&&Ad(o)),i}function Ad(i){ui===null?ui=i:ui.push.apply(ui,i)}function FS(i){for(var o=i;;){if(o.flags&16384){var u=o.updateQueue;if(u!==null&&(u=u.stores,u!==null))for(var h=0;h<u.length;h++){var m=u[h],S=m.getSnapshot;m=m.value;try{if(!$i(S(),m))return!1}catch{return!1}}}if(u=o.child,o.subtreeFlags&16384&&u!==null)u.return=o,o=u;else{if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return!0;o=o.return}o.sibling.return=o.return,o=o.sibling}}return!0}function cs(i,o){for(o&=~Sd,o&=~Fu,i.suspendedLanes|=o,i.pingedLanes&=~o,i=i.expirationTimes;0<o;){var u=31-re(o),h=1<<u;i[u]=-1,o&=~h}}function Cg(i){if((zt&6)!==0)throw Error(t(327));Bo();var o=Ct(i,0);if((o&1)===0)return ci(i,rn()),null;var u=Vu(i,o);if(i.tag!==0&&u===2){var h=sn(i);h!==0&&(o=h,u=Td(i,h))}if(u===1)throw u=tl,Ys(i,0),cs(i,o),ci(i,rn()),u;if(u===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=o,qs(i,ui,Ir),ci(i,rn()),null}function Cd(i,o){var u=zt;zt|=1;try{return i(o)}finally{zt=u,zt===0&&(ko=rn()+500,gu&&is())}}function Xs(i){ls!==null&&ls.tag===0&&(zt&6)===0&&Bo();var o=zt;zt|=1;var u=Bi.transition,h=ct;try{if(Bi.transition=null,ct=1,i)return i()}finally{ct=h,Bi.transition=u,zt=o,(zt&6)===0&&is()}}function Rd(){wi=Fo.current,nn(Fo)}function Ys(i,o){i.finishedWork=null,i.finishedLanes=0;var u=i.timeoutHandle;if(u!==-1&&(i.timeoutHandle=-1,hS(u)),En!==null)for(u=En.return;u!==null;){var h=u;switch(Ff(h),h.tag){case 1:h=h.type.childContextTypes,h!=null&&pu();break;case 3:Io(),nn(oi),nn(Yn),Jf();break;case 5:Kf(h);break;case 4:Io();break;case 13:nn(un);break;case 19:nn(un);break;case 10:Vf(h.type._context);break;case 22:case 23:Rd()}u=u.return}if(On=i,En=i=fs(i.current,null),Hn=wi=o,Ln=0,tl=null,Sd=Fu=Ws=0,ui=nl=null,Gs!==null){for(o=0;o<Gs.length;o++)if(u=Gs[o],h=u.interleaved,h!==null){u.interleaved=null;var m=h.next,S=u.pending;if(S!==null){var P=S.next;S.next=m,h.next=P}u.pending=h}Gs=null}return i}function Rg(i,o){do{var u=En;try{if(Hf(),Au.current=Pu,Cu){for(var h=cn.memoizedState;h!==null;){var m=h.queue;m!==null&&(m.pending=null),h=h.next}Cu=!1}if(Vs=0,Un=Pn=cn=null,$a=!1,Ja=0,yd.current=null,u===null||u.return===null){Ln=1,tl=o,En=null;break}e:{var S=i,P=u.return,z=u,q=o;if(o=Hn,z.flags|=32768,q!==null&&typeof q=="object"&&typeof q.then=="function"){var de=q,Le=z,Ue=Le.tag;if((Le.mode&1)===0&&(Ue===0||Ue===11||Ue===15)){var Re=Le.alternate;Re?(Le.updateQueue=Re.updateQueue,Le.memoizedState=Re.memoizedState,Le.lanes=Re.lanes):(Le.updateQueue=null,Le.memoizedState=null)}var Qe=Q0(P);if(Qe!==null){Qe.flags&=-257,eg(Qe,P,z,S,o),Qe.mode&1&&j0(S,de,o),o=Qe,q=de;var ot=o.updateQueue;if(ot===null){var at=new Set;at.add(q),o.updateQueue=at}else ot.add(q);break e}else{if((o&1)===0){j0(S,de,o),bd();break e}q=Error(t(426))}}else if(on&&z.mode&1){var yn=Q0(P);if(yn!==null){(yn.flags&65536)===0&&(yn.flags|=256),eg(yn,P,z,S,o),zf(Uo(q,z));break e}}S=q=Uo(q,z),Ln!==4&&(Ln=2),nl===null?nl=[S]:nl.push(S),S=P;do{switch(S.tag){case 3:S.flags|=65536,o&=-o,S.lanes|=o;var ae=J0(S,q,o);E0(S,ae);break e;case 1:z=q;var Q=S.type,ce=S.stateNode;if((S.flags&128)===0&&(typeof Q.getDerivedStateFromError=="function"||ce!==null&&typeof ce.componentDidCatch=="function"&&(as===null||!as.has(ce)))){S.flags|=65536,o&=-o,S.lanes|=o;var ke=Z0(S,z,o);E0(S,ke);break e}}S=S.return}while(S!==null)}Lg(u)}catch(dt){o=dt,En===u&&u!==null&&(En=u=u.return);continue}break}while(!0)}function bg(){var i=Ou.current;return Ou.current=Pu,i===null?Pu:i}function bd(){(Ln===0||Ln===3||Ln===2)&&(Ln=4),On===null||(Ws&268435455)===0&&(Fu&268435455)===0||cs(On,Hn)}function Vu(i,o){var u=zt;zt|=2;var h=bg();(On!==i||Hn!==o)&&(Ir=null,Ys(i,o));do try{kS();break}catch(m){Rg(i,m)}while(!0);if(Hf(),zt=u,Ou.current=h,En!==null)throw Error(t(261));return On=null,Hn=0,Ln}function kS(){for(;En!==null;)Pg(En)}function BS(){for(;En!==null&&!Os();)Pg(En)}function Pg(i){var o=Ig(i.alternate,i,wi);i.memoizedProps=i.pendingProps,o===null?Lg(i):En=o,yd.current=null}function Lg(i){var o=i;do{var u=o.alternate;if(i=o.return,(o.flags&32768)===0){if(u=LS(u,o,wi),u!==null){En=u;return}}else{if(u=NS(u,o),u!==null){u.flags&=32767,En=u;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{Ln=6,En=null;return}}if(o=o.sibling,o!==null){En=o;return}En=o=i}while(o!==null);Ln===0&&(Ln=5)}function qs(i,o,u){var h=ct,m=Bi.transition;try{Bi.transition=null,ct=1,zS(i,o,u,h)}finally{Bi.transition=m,ct=h}return null}function zS(i,o,u,h){do Bo();while(ls!==null);if((zt&6)!==0)throw Error(t(327));u=i.finishedWork;var m=i.finishedLanes;if(u===null)return null;if(i.finishedWork=null,i.finishedLanes=0,u===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var S=u.lanes|u.childLanes;if(st(i,S),i===On&&(En=On=null,Hn=0),(u.subtreeFlags&2064)===0&&(u.flags&2064)===0||Bu||(Bu=!0,Ug(_o,function(){return Bo(),null})),S=(u.flags&15990)!==0,(u.subtreeFlags&15990)!==0||S){S=Bi.transition,Bi.transition=null;var P=ct;ct=1;var z=zt;zt|=4,yd.current=null,IS(i,u),Sg(u,i),oS(bf),eu=!!Rf,bf=Rf=null,i.current=u,US(u),lf(),zt=z,ct=P,Bi.transition=S}else i.current=u;if(Bu&&(Bu=!1,ls=i,zu=m),S=i.pendingLanes,S===0&&(as=null),oe(u.stateNode),ci(i,rn()),o!==null)for(h=i.onRecoverableError,u=0;u<o.length;u++)m=o[u],h(m.value,{componentStack:m.stack,digest:m.digest});if(ku)throw ku=!1,i=Ed,Ed=null,i;return(zu&1)!==0&&i.tag!==0&&Bo(),S=i.pendingLanes,(S&1)!==0?i===wd?il++:(il=0,wd=i):il=0,is(),null}function Bo(){if(ls!==null){var i=ur(zu),o=Bi.transition,u=ct;try{if(Bi.transition=null,ct=16>i?16:i,ls===null)var h=!1;else{if(i=ls,ls=null,zu=0,(zt&6)!==0)throw Error(t(331));var m=zt;for(zt|=4,tt=i.current;tt!==null;){var S=tt,P=S.child;if((tt.flags&16)!==0){var z=S.deletions;if(z!==null){for(var q=0;q<z.length;q++){var de=z[q];for(tt=de;tt!==null;){var Le=tt;switch(Le.tag){case 0:case 11:case 15:el(8,Le,S)}var Ue=Le.child;if(Ue!==null)Ue.return=Le,tt=Ue;else for(;tt!==null;){Le=tt;var Re=Le.sibling,Qe=Le.return;if(gg(Le),Le===de){tt=null;break}if(Re!==null){Re.return=Qe,tt=Re;break}tt=Qe}}}var ot=S.alternate;if(ot!==null){var at=ot.child;if(at!==null){ot.child=null;do{var yn=at.sibling;at.sibling=null,at=yn}while(at!==null)}}tt=S}}if((S.subtreeFlags&2064)!==0&&P!==null)P.return=S,tt=P;else e:for(;tt!==null;){if(S=tt,(S.flags&2048)!==0)switch(S.tag){case 0:case 11:case 15:el(9,S,S.return)}var ae=S.sibling;if(ae!==null){ae.return=S.return,tt=ae;break e}tt=S.return}}var Q=i.current;for(tt=Q;tt!==null;){P=tt;var ce=P.child;if((P.subtreeFlags&2064)!==0&&ce!==null)ce.return=P,tt=ce;else e:for(P=Q;tt!==null;){if(z=tt,(z.flags&2048)!==0)try{switch(z.tag){case 0:case 11:case 15:Uu(9,z)}}catch(dt){_n(z,z.return,dt)}if(z===P){tt=null;break e}var ke=z.sibling;if(ke!==null){ke.return=z.return,tt=ke;break e}tt=z.return}}if(zt=m,is(),ue&&typeof ue.onPostCommitFiberRoot=="function")try{ue.onPostCommitFiberRoot(X,i)}catch{}h=!0}return h}finally{ct=u,Bi.transition=o}}return!1}function Ng(i,o,u){o=Uo(u,o),o=J0(i,o,1),i=ss(i,o,1),o=ni(),i!==null&&(gn(i,1,o),ci(i,o))}function _n(i,o,u){if(i.tag===3)Ng(i,i,u);else for(;o!==null;){if(o.tag===3){Ng(o,i,u);break}else if(o.tag===1){var h=o.stateNode;if(typeof o.type.getDerivedStateFromError=="function"||typeof h.componentDidCatch=="function"&&(as===null||!as.has(h))){i=Uo(u,i),i=Z0(o,i,1),o=ss(o,i,1),i=ni(),o!==null&&(gn(o,1,i),ci(o,i));break}}o=o.return}}function GS(i,o,u){var h=i.pingCache;h!==null&&h.delete(o),o=ni(),i.pingedLanes|=i.suspendedLanes&u,On===i&&(Hn&u)===u&&(Ln===4||Ln===3&&(Hn&130023424)===Hn&&500>rn()-Md?Ys(i,0):Sd|=u),ci(i,o)}function Dg(i,o){o===0&&((i.mode&1)===0?o=1:(o=it,it<<=1,(it&130023424)===0&&(it=4194304)));var u=ni();i=Lr(i,o),i!==null&&(gn(i,o,u),ci(i,u))}function HS(i){var o=i.memoizedState,u=0;o!==null&&(u=o.retryLane),Dg(i,u)}function VS(i,o){var u=0;switch(i.tag){case 13:var h=i.stateNode,m=i.memoizedState;m!==null&&(u=m.retryLane);break;case 19:h=i.stateNode;break;default:throw Error(t(314))}h!==null&&h.delete(o),Dg(i,u)}var Ig;Ig=function(i,o,u){if(i!==null)if(i.memoizedProps!==o.pendingProps||oi.current)li=!0;else{if((i.lanes&u)===0&&(o.flags&128)===0)return li=!1,PS(i,o,u);li=(i.flags&131072)!==0}else li=!1,on&&(o.flags&1048576)!==0&&h0(o,vu,o.index);switch(o.lanes=0,o.tag){case 2:var h=o.type;Du(i,o),i=o.pendingProps;var m=Co(o,Yn.current);Do(o,u),m=Qf(null,o,h,i,m,u);var S=ed();return o.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(o.tag=1,o.memoizedState=null,o.updateQueue=null,ai(h)?(S=!0,mu(o)):S=!1,o.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,Yf(o),m.updater=Lu,o.stateNode=m,m._reactInternals=o,od(o,h,i,u),o=cd(null,o,h,!0,S,u)):(o.tag=0,on&&S&&Of(o),ti(null,o,m,u),o=o.child),o;case 16:h=o.elementType;e:{switch(Du(i,o),i=o.pendingProps,m=h._init,h=m(h._payload),o.type=h,m=o.tag=XS(h),i=Zi(h,i),m){case 0:o=ud(null,o,h,i,u);break e;case 1:o=og(null,o,h,i,u);break e;case 11:o=tg(null,o,h,i,u);break e;case 14:o=ng(null,o,h,Zi(h.type,i),u);break e}throw Error(t(306,h,""))}return o;case 0:return h=o.type,m=o.pendingProps,m=o.elementType===h?m:Zi(h,m),ud(i,o,h,m,u);case 1:return h=o.type,m=o.pendingProps,m=o.elementType===h?m:Zi(h,m),og(i,o,h,m,u);case 3:e:{if(ag(o),i===null)throw Error(t(387));h=o.pendingProps,S=o.memoizedState,m=S.element,M0(i,o),wu(o,h,null,u);var P=o.memoizedState;if(h=P.element,S.isDehydrated)if(S={element:h,isDehydrated:!1,cache:P.cache,pendingSuspenseBoundaries:P.pendingSuspenseBoundaries,transitions:P.transitions},o.updateQueue.baseState=S,o.memoizedState=S,o.flags&256){m=Uo(Error(t(423)),o),o=lg(i,o,h,u,m);break e}else if(h!==m){m=Uo(Error(t(424)),o),o=lg(i,o,h,u,m);break e}else for(Ei=es(o.stateNode.containerInfo.firstChild),Mi=o,on=!0,Ji=null,u=y0(o,null,h,u),o.child=u;u;)u.flags=u.flags&-3|4096,u=u.sibling;else{if(Po(),h===m){o=Dr(i,o,u);break e}ti(i,o,h,u)}o=o.child}return o;case 5:return T0(o),i===null&&Bf(o),h=o.type,m=o.pendingProps,S=i!==null?i.memoizedProps:null,P=m.children,Pf(h,m)?P=null:S!==null&&Pf(h,S)&&(o.flags|=32),sg(i,o),ti(i,o,P,u),o.child;case 6:return i===null&&Bf(o),null;case 13:return ug(i,o,u);case 4:return qf(o,o.stateNode.containerInfo),h=o.pendingProps,i===null?o.child=Lo(o,null,h,u):ti(i,o,h,u),o.child;case 11:return h=o.type,m=o.pendingProps,m=o.elementType===h?m:Zi(h,m),tg(i,o,h,m,u);case 7:return ti(i,o,o.pendingProps,u),o.child;case 8:return ti(i,o,o.pendingProps.children,u),o.child;case 12:return ti(i,o,o.pendingProps.children,u),o.child;case 10:e:{if(h=o.type._context,m=o.pendingProps,S=o.memoizedProps,P=m.value,en(Su,h._currentValue),h._currentValue=P,S!==null)if($i(S.value,P)){if(S.children===m.children&&!oi.current){o=Dr(i,o,u);break e}}else for(S=o.child,S!==null&&(S.return=o);S!==null;){var z=S.dependencies;if(z!==null){P=S.child;for(var q=z.firstContext;q!==null;){if(q.context===h){if(S.tag===1){q=Nr(-1,u&-u),q.tag=2;var de=S.updateQueue;if(de!==null){de=de.shared;var Le=de.pending;Le===null?q.next=q:(q.next=Le.next,Le.next=q),de.pending=q}}S.lanes|=u,q=S.alternate,q!==null&&(q.lanes|=u),Wf(S.return,u,o),z.lanes|=u;break}q=q.next}}else if(S.tag===10)P=S.type===o.type?null:S.child;else if(S.tag===18){if(P=S.return,P===null)throw Error(t(341));P.lanes|=u,z=P.alternate,z!==null&&(z.lanes|=u),Wf(P,u,o),P=S.sibling}else P=S.child;if(P!==null)P.return=S;else for(P=S;P!==null;){if(P===o){P=null;break}if(S=P.sibling,S!==null){S.return=P.return,P=S;break}P=P.return}S=P}ti(i,o,m.children,u),o=o.child}return o;case 9:return m=o.type,h=o.pendingProps.children,Do(o,u),m=Fi(m),h=h(m),o.flags|=1,ti(i,o,h,u),o.child;case 14:return h=o.type,m=Zi(h,o.pendingProps),m=Zi(h.type,m),ng(i,o,h,m,u);case 15:return ig(i,o,o.type,o.pendingProps,u);case 17:return h=o.type,m=o.pendingProps,m=o.elementType===h?m:Zi(h,m),Du(i,o),o.tag=1,ai(h)?(i=!0,mu(o)):i=!1,Do(o,u),K0(o,h,m),od(o,h,m,u),cd(null,o,h,!0,i,u);case 19:return fg(i,o,u);case 22:return rg(i,o,u)}throw Error(t(156,o.tag))};function Ug(i,o){return Aa(i,o)}function WS(i,o,u,h){this.tag=i,this.key=u,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=o,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=h,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function zi(i,o,u,h){return new WS(i,o,u,h)}function Pd(i){return i=i.prototype,!(!i||!i.isReactComponent)}function XS(i){if(typeof i=="function")return Pd(i)?1:0;if(i!=null){if(i=i.$$typeof,i===H)return 11;if(i===Z)return 14}return 2}function fs(i,o){var u=i.alternate;return u===null?(u=zi(i.tag,o,i.key,i.mode),u.elementType=i.elementType,u.type=i.type,u.stateNode=i.stateNode,u.alternate=i,i.alternate=u):(u.pendingProps=o,u.type=i.type,u.flags=0,u.subtreeFlags=0,u.deletions=null),u.flags=i.flags&14680064,u.childLanes=i.childLanes,u.lanes=i.lanes,u.child=i.child,u.memoizedProps=i.memoizedProps,u.memoizedState=i.memoizedState,u.updateQueue=i.updateQueue,o=i.dependencies,u.dependencies=o===null?null:{lanes:o.lanes,firstContext:o.firstContext},u.sibling=i.sibling,u.index=i.index,u.ref=i.ref,u}function Wu(i,o,u,h,m,S){var P=2;if(h=i,typeof i=="function")Pd(i)&&(P=1);else if(typeof i=="string")P=5;else e:switch(i){case w:return Ks(u.children,m,S,o);case A:P=8,m|=8;break;case O:return i=zi(12,u,o,m|2),i.elementType=O,i.lanes=S,i;case $:return i=zi(13,u,o,m),i.elementType=$,i.lanes=S,i;case k:return i=zi(19,u,o,m),i.elementType=k,i.lanes=S,i;case V:return Xu(u,m,S,o);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case I:P=10;break e;case B:P=9;break e;case H:P=11;break e;case Z:P=14;break e;case ie:P=16,h=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return o=zi(P,u,o,m),o.elementType=i,o.type=h,o.lanes=S,o}function Ks(i,o,u,h){return i=zi(7,i,h,o),i.lanes=u,i}function Xu(i,o,u,h){return i=zi(22,i,h,o),i.elementType=V,i.lanes=u,i.stateNode={isHidden:!1},i}function Ld(i,o,u){return i=zi(6,i,null,o),i.lanes=u,i}function Nd(i,o,u){return o=zi(4,i.children!==null?i.children:[],i.key,o),o.lanes=u,o.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},o}function YS(i,o,u,h,m){this.tag=o,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wt(0),this.expirationTimes=Wt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wt(0),this.identifierPrefix=h,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function Dd(i,o,u,h,m,S,P,z,q){return i=new YS(i,o,u,z,q),o===1?(o=1,S===!0&&(o|=8)):o=0,S=zi(3,null,null,o),i.current=S,S.stateNode=i,S.memoizedState={element:h,isDehydrated:u,cache:null,transitions:null,pendingSuspenseBoundaries:null},Yf(S),i}function qS(i,o,u){var h=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:h==null?null:""+h,children:i,containerInfo:o,implementation:u}}function Og(i){if(!i)return ns;i=i._reactInternals;e:{if(ar(i)!==i||i.tag!==1)throw Error(t(170));var o=i;do{switch(o.tag){case 3:o=o.stateNode.context;break e;case 1:if(ai(o.type)){o=o.stateNode.__reactInternalMemoizedMergedChildContext;break e}}o=o.return}while(o!==null);throw Error(t(171))}if(i.tag===1){var u=i.type;if(ai(u))return c0(i,u,o)}return o}function Fg(i,o,u,h,m,S,P,z,q){return i=Dd(u,h,!0,i,m,S,P,z,q),i.context=Og(null),u=i.current,h=ni(),m=us(u),S=Nr(h,m),S.callback=o??null,ss(u,S,m),i.current.lanes=m,gn(i,m,h),ci(i,h),i}function Yu(i,o,u,h){var m=o.current,S=ni(),P=us(m);return u=Og(u),o.context===null?o.context=u:o.pendingContext=u,o=Nr(S,P),o.payload={element:i},h=h===void 0?null:h,h!==null&&(o.callback=h),i=ss(m,o,P),i!==null&&(er(i,m,P,S),Eu(i,m,P)),P}function qu(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function kg(i,o){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var u=i.retryLane;i.retryLane=u!==0&&u<o?u:o}}function Id(i,o){kg(i,o),(i=i.alternate)&&kg(i,o)}function KS(){return null}var Bg=typeof reportError=="function"?reportError:function(i){console.error(i)};function Ud(i){this._internalRoot=i}Ku.prototype.render=Ud.prototype.render=function(i){var o=this._internalRoot;if(o===null)throw Error(t(409));Yu(i,o,null,null)},Ku.prototype.unmount=Ud.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var o=i.containerInfo;Xs(function(){Yu(null,i,null,null)}),o[Cr]=null}};function Ku(i){this._internalRoot=i}Ku.prototype.unstable_scheduleHydration=function(i){if(i){var o=cr();i={blockedOn:null,target:i,priority:o};for(var u=0;u<Zr.length&&o!==0&&o<Zr[u].priority;u++);Zr.splice(u,0,i),u===0&&Tm(i)}};function Od(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function $u(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function zg(){}function $S(i,o,u,h,m){if(m){if(typeof h=="function"){var S=h;h=function(){var de=qu(P);S.call(de)}}var P=Fg(o,h,i,0,null,!1,!1,"",zg);return i._reactRootContainer=P,i[Cr]=P.current,Ga(i.nodeType===8?i.parentNode:i),Xs(),P}for(;m=i.lastChild;)i.removeChild(m);if(typeof h=="function"){var z=h;h=function(){var de=qu(q);z.call(de)}}var q=Dd(i,0,!1,null,null,!1,!1,"",zg);return i._reactRootContainer=q,i[Cr]=q.current,Ga(i.nodeType===8?i.parentNode:i),Xs(function(){Yu(o,q,u,h)}),q}function Ju(i,o,u,h,m){var S=u._reactRootContainer;if(S){var P=S;if(typeof m=="function"){var z=m;m=function(){var q=qu(P);z.call(q)}}Yu(o,P,i,m)}else P=$S(u,o,i,m,h);return qu(P)}bn=function(i){switch(i.tag){case 3:var o=i.stateNode;if(o.current.memoizedState.isDehydrated){var u=vt(o.pendingLanes);u!==0&&(Rn(o,u|1),ci(o,rn()),(zt&6)===0&&(ko=rn()+500,is()))}break;case 13:Xs(function(){var h=Lr(i,1);if(h!==null){var m=ni();er(h,i,1,m)}}),Id(i,1)}},$r=function(i){if(i.tag===13){var o=Lr(i,134217728);if(o!==null){var u=ni();er(o,i,134217728,u)}Id(i,134217728)}},Ki=function(i){if(i.tag===13){var o=us(i),u=Lr(i,o);if(u!==null){var h=ni();er(u,i,o,h)}Id(i,o)}},cr=function(){return ct},It=function(i,o){var u=ct;try{return ct=i,o()}finally{ct=u}},fe=function(i,o,u){switch(o){case"input":if(xe(i,u),o=u.name,u.type==="radio"&&o!=null){for(u=i;u.parentNode;)u=u.parentNode;for(u=u.querySelectorAll("input[name="+JSON.stringify(""+o)+'][type="radio"]'),o=0;o<u.length;o++){var h=u[o];if(h!==i&&h.form===i.form){var m=hu(h);if(!m)throw Error(t(90));xt(h),xe(h,m)}}}break;case"textarea":K(i,u);break;case"select":o=u.value,o!=null&&ht(i,!!u.multiple,o,!1)}},Fe=Cd,ze=Xs;var JS={usingClientEntryPoint:!1,Events:[Wa,To,hu,_e,He,Cd]},rl={findFiberByHostInstance:Fs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ZS={bundleType:rl.bundleType,version:rl.version,rendererPackageName:rl.rendererPackageName,rendererConfig:rl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:T.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=Ta(i),i===null?null:i.stateNode},findFiberByHostInstance:rl.findFiberByHostInstance||KS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zu.isDisabled&&Zu.supportsFiber)try{X=Zu.inject(ZS),ue=Zu}catch{}}return fi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=JS,fi.createPortal=function(i,o){var u=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Od(o))throw Error(t(200));return qS(i,o,null,u)},fi.createRoot=function(i,o){if(!Od(i))throw Error(t(299));var u=!1,h="",m=Bg;return o!=null&&(o.unstable_strictMode===!0&&(u=!0),o.identifierPrefix!==void 0&&(h=o.identifierPrefix),o.onRecoverableError!==void 0&&(m=o.onRecoverableError)),o=Dd(i,1,!1,null,null,u,!1,h,m),i[Cr]=o.current,Ga(i.nodeType===8?i.parentNode:i),new Ud(o)},fi.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var o=i._reactInternals;if(o===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=Ta(o),i=i===null?null:i.stateNode,i},fi.flushSync=function(i){return Xs(i)},fi.hydrate=function(i,o,u){if(!$u(o))throw Error(t(200));return Ju(null,i,o,!0,u)},fi.hydrateRoot=function(i,o,u){if(!Od(i))throw Error(t(405));var h=u!=null&&u.hydratedSources||null,m=!1,S="",P=Bg;if(u!=null&&(u.unstable_strictMode===!0&&(m=!0),u.identifierPrefix!==void 0&&(S=u.identifierPrefix),u.onRecoverableError!==void 0&&(P=u.onRecoverableError)),o=Fg(o,null,i,1,u??null,m,!1,S,P),i[Cr]=o.current,Ga(i),h)for(i=0;i<h.length;i++)u=h[i],m=u._getVersion,m=m(u._source),o.mutableSourceEagerHydrationData==null?o.mutableSourceEagerHydrationData=[u,m]:o.mutableSourceEagerHydrationData.push(u,m);return new Ku(o)},fi.render=function(i,o,u){if(!$u(o))throw Error(t(200));return Ju(null,i,o,!1,u)},fi.unmountComponentAtNode=function(i){if(!$u(i))throw Error(t(40));return i._reactRootContainer?(Xs(function(){Ju(null,null,i,!1,function(){i._reactRootContainer=null,i[Cr]=null})}),!0):!1},fi.unstable_batchedUpdates=Cd,fi.unstable_renderSubtreeIntoContainer=function(i,o,u,h){if(!$u(u))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return Ju(i,o,u,!1,h)},fi.version="18.3.1-next-f1338f8080-20240426",fi}var Kg;function sM(){if(Kg)return Bd.exports;Kg=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Bd.exports=rM(),Bd.exports}var $g;function oM(){if($g)return ju;$g=1;var s=sM();return ju.createRoot=s.createRoot,ju.hydrateRoot=s.hydrateRoot,ju}var aM=oM();const lM=["[ POWER ON ] AG-ECE-REV-2.1","[ INIT     ] FR4 Substrate validated","[ OK       ] U1 STM32H743 INITIALIZED","[ OK       ] U2 XC7A35T CONFIGURED","[ OK       ] U3 74HC00 NAND ACTIVE","[ OK       ] U4 nRF52840 RF LINK UP","[ OK       ] L1 Buck Converter ENABLED","[ OK       ] U5 W25Q128 FLASH READY","[ OK       ] L2 EMI Filter ARMED","[ OK       ] J3 USB-C Interface READY","[ BOOT     ] All subsystems nominal","[ LAUNCH   ] Entering PCB environment..."],uM=2800,cM=({onComplete:s})=>{const e=je.useRef(null),t=je.useRef(null),n=je.useRef(null),r=je.useRef(null),a=je.useRef([]);je.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){const v=setTimeout(s,200);return()=>clearTimeout(v)}const f=n.current;if(f){const v=f.getTotalLength();f.style.strokeDasharray=`${v}`,f.style.strokeDashoffset=`${v}`,f.getBoundingClientRect(),f.style.transition="stroke-dashoffset 0.6s ease-in-out",f.style.strokeDashoffset="0"}const d=t.current;d&&lM.forEach((v,E)=>{const M=600+E*100,x=setTimeout(()=>{const y=document.createElement("div");y.className="bl-log-line",y.textContent=v,d.appendChild(y),d.scrollTop=d.scrollHeight},M);a.current.push(x)});const p=setTimeout(()=>{r.current&&(r.current.style.opacity="1")},1800);a.current.push(p);const g=setTimeout(()=>{const v=e.current;v&&(v.style.transition="opacity 0.5s ease",v.style.opacity="0")},2400);a.current.push(g);const _=setTimeout(s,uM);return a.current.push(_),()=>{a.current.forEach(clearTimeout),a.current=[]}},[s]);const l=(c,f,d)=>{let p=`M 0 ${c}`;for(let g=0;g<=320;g+=4){const _=c+Math.sin(g/320*Math.PI*2*d)*f;p+=` L ${g} ${_}`}return p};return Y.jsxs("div",{ref:e,className:"pcb-boot-loader","aria-live":"polite",children:[Y.jsx("div",{className:"bl-trace-layer",children:Y.jsxs("svg",{viewBox:"0 0 320 200",preserveAspectRatio:"xMidYMid meet",className:"bl-trace-svg","aria-hidden":"true",children:[Y.jsx("path",{ref:n,d:"M 20 180 L 20 30 Q 20 20 30 20 L 290 20 Q 300 20 300 30 L 300 170 Q 300 180 290 180 L 30 180 Q 20 180 20 170 Z",fill:"none",stroke:"#1a7a3a",strokeWidth:"2"}),Y.jsx("circle",{cx:"40",cy:"40",r:"4",fill:"none",stroke:"#1a5a2a",strokeWidth:"1",opacity:"0.6"}),Y.jsx("circle",{cx:"280",cy:"40",r:"4",fill:"none",stroke:"#1a5a2a",strokeWidth:"1",opacity:"0.6"}),Y.jsx("circle",{cx:"40",cy:"160",r:"4",fill:"none",stroke:"#1a5a2a",strokeWidth:"1",opacity:"0.6"}),Y.jsx("circle",{cx:"280",cy:"160",r:"4",fill:"none",stroke:"#1a5a2a",strokeWidth:"1",opacity:"0.6"}),Y.jsx("line",{x1:"60",y1:"80",x2:"260",y2:"80",stroke:"#0a3a1a",strokeWidth:"1",opacity:"0.4"}),Y.jsx("line",{x1:"60",y1:"100",x2:"260",y2:"100",stroke:"#0a3a1a",strokeWidth:"1",opacity:"0.4"}),Y.jsx("line",{x1:"60",y1:"120",x2:"260",y2:"120",stroke:"#0a3a1a",strokeWidth:"1",opacity:"0.4"}),Y.jsx("line",{x1:"80",y1:"40",x2:"80",y2:"160",stroke:"#0a3a1a",strokeWidth:"1",opacity:"0.4"}),Y.jsx("line",{x1:"160",y1:"40",x2:"160",y2:"160",stroke:"#0a3a1a",strokeWidth:"1",opacity:"0.4"}),Y.jsx("line",{x1:"240",y1:"40",x2:"240",y2:"160",stroke:"#0a3a1a",strokeWidth:"1",opacity:"0.4"}),Y.jsx("rect",{x:"130",y:"80",width:"60",height:"40",fill:"none",stroke:"#1a7a3a",strokeWidth:"1.5",opacity:"0.5"}),Y.jsx("rect",{x:"60",y:"60",width:"40",height:"30",fill:"none",stroke:"#1a5a2a",strokeWidth:"1",opacity:"0.4"}),Y.jsx("rect",{x:"230",y:"90",width:"30",height:"30",fill:"none",stroke:"#1a5a2a",strokeWidth:"1",opacity:"0.4"})]})}),Y.jsx("div",{ref:t,className:"bl-log","aria-label":"Boot sequence log"}),Y.jsx("svg",{className:"bl-oscilloscope",viewBox:"0 0 320 60",preserveAspectRatio:"xMidYMid meet","aria-hidden":"true",children:Y.jsxs("g",{ref:r,style:{opacity:0,transition:"opacity 0.4s ease"},children:[Y.jsx("path",{d:l(30,12,3),fill:"none",stroke:"#00c860",strokeWidth:"1.5",opacity:"0.9"}),Y.jsx("path",{d:l(50,7,5),fill:"none",stroke:"#00a040",strokeWidth:"1",opacity:"0.6"})]})}),Y.jsx("div",{className:"bl-ident",children:"AG-ECE // REV 2.1"})]})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Op="187",fM=0,Jg=1,dM=2,Ac=1,Tv=2,pl=3,ao=0,pi=1,Hr=2,oa=0,xl=1,Zg=2,jg=3,Qg=4,hM=5,na=100,pM=101,mM=102,gM=103,_M=104,vM=200,xM=201,yM=202,SM=203,Av=204,Cv=205,MM=206,EM=207,wM=208,TM=209,AM=210,CM=211,RM=212,bM=213,PM=214,bh=0,Ph=1,Lh=2,Al=3,Nh=4,Dh=5,Ih=6,Uh=7,Rv=0,LM=1,NM=2,Wr=0,bv=1,Pv=2,Lv=3,Fp=4,Nv=5,Dv=6,Iv=7,Uv=300,fa=301,Cl=302,Hd=303,Vd=304,Oh=1e3,Vr=1001,Fh=1002,Vn=1003,DM=1004,Qu=1005,hi=1006,Wd=1007,Ss=1008,Ri=1009,Ov=1010,Fv=1011,Rl=1012,kp=1013,Er=1014,sr=1015,wr=1016,Bp=1017,zp=1018,da=1020,kv=35902,Bv=35899,zv=1021,Gv=1022,yr=1023,bs=1026,Ms=1027,Gp=1028,Hp=1029,lo=1030,Vp=1031,Wp=1033,Cc=33776,Rc=33777,bc=33778,Pc=33779,kh=35840,Bh=35841,zh=35842,Gh=35843,Hh=36196,Vh=37492,Wh=37496,Xh=37488,Yh=37489,Fc=37490,qh=37491,Kh=37808,$h=37809,Jh=37810,Zh=37811,jh=37812,Qh=37813,ep=37814,tp=37815,np=37816,ip=37817,rp=37818,sp=37819,op=37820,ap=37821,lp=36492,up=36494,cp=36495,fp=36283,dp=36284,kc=36285,hp=36286,IM=3200,pp=0,UM=1,ys="",ri="srgb",Bc="srgb-linear",zc="linear",qt="srgb",Xd=7680,OM=519,FM=512,kM=513,BM=514,Hv=515,zM=516,GM=517,Vv=518,Wv=519,HM=35044,e_="300 es",or=2e3,bl=2001;function VM(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Gc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function WM(){const s=Gc("canvas");return s.style.display="block",s}const t_={};function n_(...s){const e="THREE."+s.shift();console.log(e,...s)}function Xv(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Mt(...s){s=Xv(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Gt(...s){s=Xv(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Lc(...s){const e=s.join(" ");e in t_||(t_[e]=!0,Mt(...s))}function XM(s,e,t){return new Promise(function(n,r){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const YM={[bh]:bh,[Lh]:Ih,[Nh]:Nh,[Al]:Dh,[Ph]:Ph,[Ih]:Lh,[Uh]:Uh,[Dh]:Al};class fo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,e);e.target=null}}}const Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yd=Math.PI/180,mp=180/Math.PI;function Sa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[s&255]+Jn[s>>8&255]+Jn[s>>16&255]+Jn[s>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function Dt(s,e,t){return Math.max(e,Math.min(t,s))}function qM(s,e){return(s%e+e)%e}function qd(s,e,t){return(1-t)*s+t*e}function KM(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xp(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $M(s,e){if(e.constructor===Float32Array)return s;const t=Xp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function JM(s,e){if(e.constructor===Float32Array)return s;const t=Xp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const ym=class ym{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,l=this.y-e.y;return this.x=a*n-l*r+e.x,this.y=a*r+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ym.prototype.isVector2=!0;let $e=ym;class Ma{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,l,c){let f=n[r+0],d=n[r+1],p=n[r+2],g=n[r+3],_=a[l+0],v=a[l+1],E=a[l+2],M=a[l+3];if(g!==M||f!==_||d!==v||p!==E){let x=f*_+d*v+p*E+g*M;x<0&&(_=-_,v=-v,E=-E,M=-M,x=-x);let y=1-c;if(x<.9995){const C=Math.acos(x),R=Math.sin(C);y=Math.sin(y*C)/R,c=Math.sin(c*C)/R,f=f*y+_*c,d=d*y+v*c,p=p*y+E*c,g=g*y+M*c}else{f=f*y+_*c,d=d*y+v*c,p=p*y+E*c,g=g*y+M*c;const C=1/Math.sqrt(f*f+d*d+p*p+g*g);f*=C,d*=C,p*=C,g*=C}}e[t]=f,e[t+1]=d,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,r,a,l){const c=n[r],f=n[r+1],d=n[r+2],p=n[r+3],g=a[l],_=a[l+1],v=a[l+2],E=a[l+3];return e[t]=c*E+p*g+f*v-d*_,e[t+1]=f*E+p*_+d*g-c*v,e[t+2]=d*E+p*v+c*_-f*g,e[t+3]=p*E-c*g-f*_-d*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,l=e._order,c=Math.cos,f=Math.sin,d=c(n/2),p=c(r/2),g=c(a/2),_=f(n/2),v=f(r/2),E=f(a/2);switch(l){case"XYZ":this._x=_*p*g+d*v*E,this._y=d*v*g-_*p*E,this._z=d*p*E+_*v*g,this._w=d*p*g-_*v*E;break;case"YXZ":this._x=_*p*g+d*v*E,this._y=d*v*g-_*p*E,this._z=d*p*E-_*v*g,this._w=d*p*g+_*v*E;break;case"ZXY":this._x=_*p*g-d*v*E,this._y=d*v*g+_*p*E,this._z=d*p*E+_*v*g,this._w=d*p*g-_*v*E;break;case"ZYX":this._x=_*p*g-d*v*E,this._y=d*v*g+_*p*E,this._z=d*p*E-_*v*g,this._w=d*p*g+_*v*E;break;case"YZX":this._x=_*p*g+d*v*E,this._y=d*v*g+_*p*E,this._z=d*p*E-_*v*g,this._w=d*p*g-_*v*E;break;case"XZY":this._x=_*p*g-d*v*E,this._y=d*v*g-_*p*E,this._z=d*p*E+_*v*g,this._w=d*p*g+_*v*E;break;default:Mt("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],l=t[1],c=t[5],f=t[9],d=t[2],p=t[6],g=t[10],_=n+c+g;if(_>0){const v=.5/Math.sqrt(_+1);this._w=.25/v,this._x=(p-f)*v,this._y=(a-d)*v,this._z=(l-r)*v}else if(n>c&&n>g){const v=2*Math.sqrt(1+n-c-g);this._w=(p-f)/v,this._x=.25*v,this._y=(r+l)/v,this._z=(a+d)/v}else if(c>g){const v=2*Math.sqrt(1+c-n-g);this._w=(a-d)/v,this._x=(r+l)/v,this._y=.25*v,this._z=(f+p)/v}else{const v=2*Math.sqrt(1+g-n-c);this._w=(l-r)/v,this._x=(a+d)/v,this._y=(f+p)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,l=e._w,c=t._x,f=t._y,d=t._z,p=t._w;return this._x=n*p+l*c+r*d-a*f,this._y=r*p+l*f+a*c-n*d,this._z=a*p+l*d+n*f-r*c,this._w=l*p-n*c-r*f-a*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,l=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,a=-a,l=-l,c=-c);let f=1-t;if(c<.9995){const d=Math.acos(c),p=Math.sin(d);f=Math.sin(f*d)/p,t=Math.sin(t*d)/p,this._x=this._x*f+n*t,this._y=this._y*f+r*t,this._z=this._z*f+a*t,this._w=this._w*f+l*t,this._onChangeCallback()}else this._x=this._x*f+n*t,this._y=this._y*f+r*t,this._z=this._z*f+a*t,this._w=this._w*f+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Sm=class Sm{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(i_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(i_.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,l=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*l,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*l,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*l,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,l=e.y,c=e.z,f=e.w,d=2*(l*r-c*n),p=2*(c*t-a*r),g=2*(a*n-l*t);return this.x=t+f*d+l*g-c*p,this.y=n+f*p+c*d-a*g,this.z=r+f*g+a*p-l*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,l=t.x,c=t.y,f=t.z;return this.x=r*f-a*c,this.y=a*l-n*f,this.z=n*c-r*l,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kd.copy(this).projectOnVector(e),this.sub(Kd)}reflect(e){return this.sub(Kd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sm.prototype.isVector3=!0;let ne=Sm;const Kd=new ne,i_=new Ma,Mm=class Mm{constructor(e,t,n,r,a,l,c,f,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,c,f,d)}set(e,t,n,r,a,l,c,f,d){const p=this.elements;return p[0]=e,p[1]=r,p[2]=c,p[3]=t,p[4]=a,p[5]=f,p[6]=n,p[7]=l,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,l=n[0],c=n[3],f=n[6],d=n[1],p=n[4],g=n[7],_=n[2],v=n[5],E=n[8],M=r[0],x=r[3],y=r[6],C=r[1],R=r[4],T=r[7],L=r[2],D=r[5],w=r[8];return a[0]=l*M+c*C+f*L,a[3]=l*x+c*R+f*D,a[6]=l*y+c*T+f*w,a[1]=d*M+p*C+g*L,a[4]=d*x+p*R+g*D,a[7]=d*y+p*T+g*w,a[2]=_*M+v*C+E*L,a[5]=_*x+v*R+E*D,a[8]=_*y+v*T+E*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],f=e[6],d=e[7],p=e[8];return t*l*p-t*c*d-n*a*p+n*c*f+r*a*d-r*l*f}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],f=e[6],d=e[7],p=e[8],g=p*l-c*d,_=c*f-p*a,v=d*a-l*f,E=t*g+n*_+r*v;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=g*M,e[1]=(r*d-p*n)*M,e[2]=(c*n-r*l)*M,e[3]=_*M,e[4]=(p*t-r*f)*M,e[5]=(r*a-c*t)*M,e[6]=v*M,e[7]=(n*f-d*t)*M,e[8]=(l*t-n*a)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,l,c){const f=Math.cos(a),d=Math.sin(a);return this.set(n*f,n*d,-n*(f*l+d*c)+l+e,-r*d,r*f,-r*(-d*l+f*c)+c+t,0,0,1),this}scale(e,t){return Lc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($d.makeScale(e,t)),this}rotate(e){return Lc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($d.makeRotation(-e)),this}translate(e,t){return Lc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($d.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mm.prototype.isMatrix3=!0;let wt=Mm;const $d=new wt,r_=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),s_=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ZM(){const s={enabled:!0,workingColorSpace:Bc,spaces:{},convert:function(r,a,l){return this.enabled===!1||a===l||!a||!l||(this.spaces[a].transfer===qt&&(r.r=Xr(r.r),r.g=Xr(r.g),r.b=Xr(r.b)),this.spaces[a].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===qt&&(r.r=aa(r.r),r.g=aa(r.g),r.b=aa(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ys?zc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Bc]:{primaries:e,whitePoint:n,transfer:zc,toXYZ:r_,fromXYZ:s_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:r_,fromXYZ:s_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),s}const Ft=ZM();function Xr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function aa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let zo;class jM{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zo===void 0&&(zo=Gc("canvas")),zo.width=e.width,zo.height=e.height;const r=zo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=zo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Gc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=Xr(a[l]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xr(t[n]/255)*255):t[n]=Xr(t[n]);return{data:t,width:e.width,height:e.height}}else return Mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let QM=0;class Yp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:QM++}),this.uuid=Sa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?a.push(Jd(r[l].image)):a.push(Jd(r[l]))}else a=Jd(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function Jd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jM.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Mt("Texture: Unable to serialize Texture."),{})}let e1=0;const Zd=new ne;class Qn extends fo{constructor(e=Qn.DEFAULT_IMAGE,t=Qn.DEFAULT_MAPPING,n=Vr,r=Vr,a=hi,l=Ss,c=yr,f=Ri,d=Qn.DEFAULT_ANISOTROPY,p=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=Sa(),this.name="",this.source=new Yp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=f,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zd).x}get height(){return this.source.getSize(Zd).y}get depth(){return this.source.getSize(Zd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Mt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oh:e.x=e.x-Math.floor(e.x);break;case Vr:e.x=e.x<0?0:1;break;case Fh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oh:e.y=e.y-Math.floor(e.y);break;case Vr:e.y=e.y<0?0:1;break;case Fh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=Uv;Qn.DEFAULT_ANISOTROPY=1;const Em=class Em{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*r+l[12]*a,this.y=l[1]*t+l[5]*n+l[9]*r+l[13]*a,this.z=l[2]*t+l[6]*n+l[10]*r+l[14]*a,this.w=l[3]*t+l[7]*n+l[11]*r+l[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const f=e.elements,d=f[0],p=f[4],g=f[8],_=f[1],v=f[5],E=f[9],M=f[2],x=f[6],y=f[10];if(Math.abs(p-_)<.01&&Math.abs(g-M)<.01&&Math.abs(E-x)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+M)<.1&&Math.abs(E+x)<.1&&Math.abs(d+v+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(d+1)/2,T=(v+1)/2,L=(y+1)/2,D=(p+_)/4,w=(g+M)/4,A=(E+x)/4;return R>T&&R>L?R<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(R),r=D/n,a=w/n):T>L?T<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(T),n=D/r,a=A/r):L<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(L),n=w/a,r=A/a),this.set(n,r,a,t),this}let C=Math.sqrt((x-E)*(x-E)+(g-M)*(g-M)+(_-p)*(_-p));return Math.abs(C)<.001&&(C=1),this.x=(x-E)/C,this.y=(g-M)/C,this.z=(_-p)/C,this.w=Math.acos((d+v+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Em.prototype.isVector4=!0;let hn=Em;class t1 extends fo{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new hn(0,0,e,t),this.scissorTest=!1,this.viewport=new hn(0,0,e,t),this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Qn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Yp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mr extends t1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Yv extends Qn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class n1 extends Qn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Qc=class Qc{constructor(e,t,n,r,a,l,c,f,d,p,g,_,v,E,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,c,f,d,p,g,_,v,E,M,x)}set(e,t,n,r,a,l,c,f,d,p,g,_,v,E,M,x){const y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=a,y[5]=l,y[9]=c,y[13]=f,y[2]=d,y[6]=p,y[10]=g,y[14]=_,y[3]=v,y[7]=E,y[11]=M,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Go.setFromMatrixColumn(e,0).length(),a=1/Go.setFromMatrixColumn(e,1).length(),l=1/Go.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,l=Math.cos(n),c=Math.sin(n),f=Math.cos(r),d=Math.sin(r),p=Math.cos(a),g=Math.sin(a);if(e.order==="XYZ"){const _=l*p,v=l*g,E=c*p,M=c*g;t[0]=f*p,t[4]=-f*g,t[8]=d,t[1]=v+E*d,t[5]=_-M*d,t[9]=-c*f,t[2]=M-_*d,t[6]=E+v*d,t[10]=l*f}else if(e.order==="YXZ"){const _=f*p,v=f*g,E=d*p,M=d*g;t[0]=_+M*c,t[4]=E*c-v,t[8]=l*d,t[1]=l*g,t[5]=l*p,t[9]=-c,t[2]=v*c-E,t[6]=M+_*c,t[10]=l*f}else if(e.order==="ZXY"){const _=f*p,v=f*g,E=d*p,M=d*g;t[0]=_-M*c,t[4]=-l*g,t[8]=E+v*c,t[1]=v+E*c,t[5]=l*p,t[9]=M-_*c,t[2]=-l*d,t[6]=c,t[10]=l*f}else if(e.order==="ZYX"){const _=l*p,v=l*g,E=c*p,M=c*g;t[0]=f*p,t[4]=E*d-v,t[8]=_*d+M,t[1]=f*g,t[5]=M*d+_,t[9]=v*d-E,t[2]=-d,t[6]=c*f,t[10]=l*f}else if(e.order==="YZX"){const _=l*f,v=l*d,E=c*f,M=c*d;t[0]=f*p,t[4]=M-_*g,t[8]=E*g+v,t[1]=g,t[5]=l*p,t[9]=-c*p,t[2]=-d*p,t[6]=v*g+E,t[10]=_-M*g}else if(e.order==="XZY"){const _=l*f,v=l*d,E=c*f,M=c*d;t[0]=f*p,t[4]=-g,t[8]=d*p,t[1]=_*g+M,t[5]=l*p,t[9]=v*g-E,t[2]=E*g-v,t[6]=c*p,t[10]=M*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i1,e,r1)}lookAt(e,t,n){const r=this.elements;return Ti.subVectors(e,t),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),hs.crossVectors(n,Ti),hs.lengthSq()===0&&(Math.abs(n.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),hs.crossVectors(n,Ti)),hs.normalize(),ec.crossVectors(Ti,hs),r[0]=hs.x,r[4]=ec.x,r[8]=Ti.x,r[1]=hs.y,r[5]=ec.y,r[9]=Ti.y,r[2]=hs.z,r[6]=ec.z,r[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,l=n[0],c=n[4],f=n[8],d=n[12],p=n[1],g=n[5],_=n[9],v=n[13],E=n[2],M=n[6],x=n[10],y=n[14],C=n[3],R=n[7],T=n[11],L=n[15],D=r[0],w=r[4],A=r[8],O=r[12],I=r[1],B=r[5],H=r[9],$=r[13],k=r[2],Z=r[6],ie=r[10],V=r[14],j=r[3],W=r[7],J=r[11],U=r[15];return a[0]=l*D+c*I+f*k+d*j,a[4]=l*w+c*B+f*Z+d*W,a[8]=l*A+c*H+f*ie+d*J,a[12]=l*O+c*$+f*V+d*U,a[1]=p*D+g*I+_*k+v*j,a[5]=p*w+g*B+_*Z+v*W,a[9]=p*A+g*H+_*ie+v*J,a[13]=p*O+g*$+_*V+v*U,a[2]=E*D+M*I+x*k+y*j,a[6]=E*w+M*B+x*Z+y*W,a[10]=E*A+M*H+x*ie+y*J,a[14]=E*O+M*$+x*V+y*U,a[3]=C*D+R*I+T*k+L*j,a[7]=C*w+R*B+T*Z+L*W,a[11]=C*A+R*H+T*ie+L*J,a[15]=C*O+R*$+T*V+L*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],l=e[1],c=e[5],f=e[9],d=e[13],p=e[2],g=e[6],_=e[10],v=e[14],E=e[3],M=e[7],x=e[11],y=e[15],C=f*v-d*_,R=c*v-d*g,T=c*_-f*g,L=l*v-d*p,D=l*_-f*p,w=l*g-c*p;return t*(M*C-x*R+y*T)-n*(E*C-x*L+y*D)+r*(E*R-M*L+y*w)-a*(E*T-M*D+x*w)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],l=e[5],c=e[9],f=e[2],d=e[6],p=e[10];return t*(l*p-c*d)-n*(a*p-c*f)+r*(a*d-l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],f=e[6],d=e[7],p=e[8],g=e[9],_=e[10],v=e[11],E=e[12],M=e[13],x=e[14],y=e[15],C=t*c-n*l,R=t*f-r*l,T=t*d-a*l,L=n*f-r*c,D=n*d-a*c,w=r*d-a*f,A=p*M-g*E,O=p*x-_*E,I=p*y-v*E,B=g*x-_*M,H=g*y-v*M,$=_*y-v*x,k=C*$-R*H+T*B+L*I-D*O+w*A;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Z=1/k;return e[0]=(c*$-f*H+d*B)*Z,e[1]=(r*H-n*$-a*B)*Z,e[2]=(M*w-x*D+y*L)*Z,e[3]=(_*D-g*w-v*L)*Z,e[4]=(f*I-l*$-d*O)*Z,e[5]=(t*$-r*I+a*O)*Z,e[6]=(x*T-E*w-y*R)*Z,e[7]=(p*w-_*T+v*R)*Z,e[8]=(l*H-c*I+d*A)*Z,e[9]=(n*I-t*H-a*A)*Z,e[10]=(E*D-M*T+y*C)*Z,e[11]=(g*T-p*D-v*C)*Z,e[12]=(c*O-l*B-f*A)*Z,e[13]=(t*B-n*O+r*A)*Z,e[14]=(M*R-E*L-x*C)*Z,e[15]=(p*L-g*R+_*C)*Z,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,l=e.x,c=e.y,f=e.z,d=a*l,p=a*c;return this.set(d*l+n,d*c-r*f,d*f+r*c,0,d*c+r*f,p*c+n,p*f-r*l,0,d*f-r*c,p*f+r*l,a*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,l){return this.set(1,n,a,0,e,1,l,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,l=t._y,c=t._z,f=t._w,d=a+a,p=l+l,g=c+c,_=a*d,v=a*p,E=a*g,M=l*p,x=l*g,y=c*g,C=f*d,R=f*p,T=f*g,L=n.x,D=n.y,w=n.z;return r[0]=(1-(M+y))*L,r[1]=(v+T)*L,r[2]=(E-R)*L,r[3]=0,r[4]=(v-T)*D,r[5]=(1-(_+y))*D,r[6]=(x+C)*D,r[7]=0,r[8]=(E+R)*w,r[9]=(x-C)*w,r[10]=(1-(_+M))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let l=Go.set(r[0],r[1],r[2]).length();const c=Go.set(r[4],r[5],r[6]).length(),f=Go.set(r[8],r[9],r[10]).length();a<0&&(l=-l),tr.copy(this);const d=1/l,p=1/c,g=1/f;return tr.elements[0]*=d,tr.elements[1]*=d,tr.elements[2]*=d,tr.elements[4]*=p,tr.elements[5]*=p,tr.elements[6]*=p,tr.elements[8]*=g,tr.elements[9]*=g,tr.elements[10]*=g,t.setFromRotationMatrix(tr),n.x=l,n.y=c,n.z=f,this}makePerspective(e,t,n,r,a,l,c=or,f=!1){const d=this.elements,p=2*a/(t-e),g=2*a/(n-r),_=(t+e)/(t-e),v=(n+r)/(n-r);let E,M;if(f)E=a/(l-a),M=l*a/(l-a);else if(c===or)E=-(l+a)/(l-a),M=-2*l*a/(l-a);else if(c===bl)E=-l/(l-a),M=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=p,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=g,d[9]=v,d[13]=0,d[2]=0,d[6]=0,d[10]=E,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,r,a,l,c=or,f=!1){const d=this.elements,p=2/(t-e),g=2/(n-r),_=-(t+e)/(t-e),v=-(n+r)/(n-r);let E,M;if(f)E=1/(l-a),M=l/(l-a);else if(c===or)E=-2/(l-a),M=-(l+a)/(l-a);else if(c===bl)E=-1/(l-a),M=-a/(l-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=p,d[4]=0,d[8]=0,d[12]=_,d[1]=0,d[5]=g,d[9]=0,d[13]=v,d[2]=0,d[6]=0,d[10]=E,d[14]=M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Qc.prototype.isMatrix4=!0;let Jt=Qc;const Go=new ne,tr=new Jt,i1=new ne(0,0,0),r1=new ne(1,1,1),hs=new ne,ec=new ne,Ti=new ne,o_=new Jt,a_=new Ma;class Ps{constructor(e=0,t=0,n=0,r=Ps.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],l=r[4],c=r[8],f=r[1],d=r[5],p=r[9],g=r[2],_=r[6],v=r[10];switch(t){case"XYZ":this._y=Math.asin(Dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,v),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,v),this._z=Math.atan2(f,d)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,v),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(f,a));break;case"ZYX":this._y=Math.asin(-Dt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,v),this._z=Math.atan2(f,a)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(Dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(c,v));break;case"XZY":this._z=Math.asin(-Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-p,v),this._y=0);break;default:Mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return o_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(o_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return a_.setFromEuler(this),this.setFromQuaternion(a_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ps.DEFAULT_ORDER="XYZ";class qp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let s1=0;const l_=new ne,Ho=new Ma,Ur=new Jt,tc=new ne,ol=new ne,o1=new ne,a1=new Ma,u_=new ne(1,0,0),c_=new ne(0,1,0),f_=new ne(0,0,1),d_={type:"added"},l1={type:"removed"},Vo={type:"childadded",child:null},jd={type:"childremoved",child:null};class Cn extends fo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const e=new ne,t=new Ps,n=new Ma,r=new ne(1,1,1);function a(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Jt},normalMatrix:{value:new wt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ho.setFromAxisAngle(e,t),this.quaternion.multiply(Ho),this}rotateOnWorldAxis(e,t){return Ho.setFromAxisAngle(e,t),this.quaternion.premultiply(Ho),this}rotateX(e){return this.rotateOnAxis(u_,e)}rotateY(e){return this.rotateOnAxis(c_,e)}rotateZ(e){return this.rotateOnAxis(f_,e)}translateOnAxis(e,t){return l_.copy(e).applyQuaternion(this.quaternion),this.position.add(l_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(u_,e)}translateY(e){return this.translateOnAxis(c_,e)}translateZ(e){return this.translateOnAxis(f_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ur.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tc.copy(e):tc.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ur.lookAt(ol,tc,this.up):Ur.lookAt(tc,ol,this.up),this.quaternion.setFromRotationMatrix(Ur),r&&(Ur.extractRotation(r.matrixWorld),Ho.setFromRotationMatrix(Ur),this.quaternion.premultiply(Ho.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d_),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l1),jd.child=e,this.dispatchEvent(jd),jd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d_),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,e,o1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,a1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(c,f){return c[f.uuid]===void 0&&(c[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const f=c.shapes;if(Array.isArray(f))for(let d=0,p=f.length;d<p;d++){const g=f[d];a(e.shapes,g)}else a(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let f=0,d=this.material.length;f<d;f++)c.push(a(e.materials,this.material[f]));r.material=c}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){const f=this.animations[c];r.animations.push(a(e.animations,f))}}if(t){const c=l(e.geometries),f=l(e.materials),d=l(e.textures),p=l(e.images),g=l(e.shapes),_=l(e.skeletons),v=l(e.animations),E=l(e.nodes);c.length>0&&(n.geometries=c),f.length>0&&(n.materials=f),d.length>0&&(n.textures=d),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),_.length>0&&(n.skeletons=_),v.length>0&&(n.animations=v),E.length>0&&(n.nodes=E)}return n.object=r,n;function l(c){const f=[];for(const d in c){const p=c[d];delete p.metadata,f.push(p)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Cn.DEFAULT_UP=new ne(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xt extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const u1={type:"move"};class Qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,l=null;const c=this._targetRay,f=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){l=!0;for(const M of e.hand.values()){const x=t.getJointPose(M,n),y=this._getHandJoint(d,M);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const p=d.joints["index-finger-tip"],g=d.joints["thumb-tip"],_=p.position.distanceTo(g.position),v=.02,E=.005;d.inputState.pinching&&_>v+E?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&_<=v-E&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(u1)))}return c!==null&&(c.visible=r!==null),f!==null&&(f.visible=a!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const qv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},nc={h:0,s:0,l:0};function eh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class kt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ft.workingColorSpace){if(e=qM(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,l=2*n-a;this.r=eh(l,a,e+1/3),this.g=eh(l,a,e),this.b=eh(l,a,e-1/3)}return Ft.colorSpaceToWorking(this,r),this}setStyle(e,t=ri){function n(a){a!==void 0&&parseFloat(a)<1&&Mt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Mt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(a,16),t);Mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){const n=qv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return Ft.workingToColorSpace(Zn.copy(this),e),Math.round(Dt(Zn.r*255,0,255))*65536+Math.round(Dt(Zn.g*255,0,255))*256+Math.round(Dt(Zn.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Zn.copy(this),t);const n=Zn.r,r=Zn.g,a=Zn.b,l=Math.max(n,r,a),c=Math.min(n,r,a);let f,d;const p=(c+l)/2;if(c===l)f=0,d=0;else{const g=l-c;switch(d=p<=.5?g/(l+c):g/(2-l-c),l){case n:f=(r-a)/g+(r<a?6:0);break;case r:f=(a-n)/g+2;break;case a:f=(n-r)/g+4;break}f/=6}return e.h=f,e.s=d,e.l=p,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Zn.copy(this),t),e.r=Zn.r,e.g=Zn.g,e.b=Zn.b,e}getStyle(e=ri){Ft.workingToColorSpace(Zn.copy(this),e);const t=Zn.r,n=Zn.g,r=Zn.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(nc);const n=qd(ps.h,nc.h,t),r=qd(ps.s,nc.s,t),a=qd(ps.l,nc.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zn=new kt;kt.NAMES=qv;class Kp{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(e),this.near=t,this.far=n}clone(){return new Kp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class c1 extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ps,this.environmentIntensity=1,this.environmentRotation=new Ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const nr=new ne,Or=new ne,th=new ne,Fr=new ne,Wo=new ne,Xo=new ne,h_=new ne,nh=new ne,ih=new ne,rh=new ne,sh=new hn,oh=new hn,ah=new hn;class rr{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),nr.subVectors(e,t),r.cross(nr);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){nr.subVectors(r,t),Or.subVectors(n,t),th.subVectors(e,t);const l=nr.dot(nr),c=nr.dot(Or),f=nr.dot(th),d=Or.dot(Or),p=Or.dot(th),g=l*d-c*c;if(g===0)return a.set(0,0,0),null;const _=1/g,v=(d*f-c*p)*_,E=(l*p-c*f)*_;return a.set(1-v-E,E,v)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Fr)===null?!1:Fr.x>=0&&Fr.y>=0&&Fr.x+Fr.y<=1}static getInterpolation(e,t,n,r,a,l,c,f){return this.getBarycoord(e,t,n,r,Fr)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(a,Fr.x),f.addScaledVector(l,Fr.y),f.addScaledVector(c,Fr.z),f)}static getInterpolatedAttribute(e,t,n,r,a,l){return sh.setScalar(0),oh.setScalar(0),ah.setScalar(0),sh.fromBufferAttribute(e,t),oh.fromBufferAttribute(e,n),ah.fromBufferAttribute(e,r),l.setScalar(0),l.addScaledVector(sh,a.x),l.addScaledVector(oh,a.y),l.addScaledVector(ah,a.z),l}static isFrontFacing(e,t,n,r){return nr.subVectors(n,t),Or.subVectors(e,t),nr.cross(Or).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nr.subVectors(this.c,this.b),Or.subVectors(this.a,this.b),nr.cross(Or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return rr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return rr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return rr.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return rr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return rr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let l,c;Wo.subVectors(r,n),Xo.subVectors(a,n),nh.subVectors(e,n);const f=Wo.dot(nh),d=Xo.dot(nh);if(f<=0&&d<=0)return t.copy(n);ih.subVectors(e,r);const p=Wo.dot(ih),g=Xo.dot(ih);if(p>=0&&g<=p)return t.copy(r);const _=f*g-p*d;if(_<=0&&f>=0&&p<=0&&f-p>0)return l=f/(f-p),t.copy(n).addScaledVector(Wo,l);rh.subVectors(e,a);const v=Wo.dot(rh),E=Xo.dot(rh);if(E>=0&&v<=E)return t.copy(a);const M=v*d-f*E;if(M<=0&&d>=0&&E<=0)return c=d/(d-E),t.copy(n).addScaledVector(Xo,c);const x=p*E-v*g;if(x<=0&&g-p>=0&&v-E>=0)return h_.subVectors(a,r),c=(g-p)/(g-p+(v-E)),t.copy(r).addScaledVector(h_,c);const y=1/(x+M+_);return l=M*y,c=_*y,t.copy(n).addScaledVector(Wo,l).addScaledVector(Xo,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ho{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,c=a.count;l<c;l++)e.isMesh===!0?e.getVertexPosition(l,ir):ir.fromBufferAttribute(a,l),ir.applyMatrix4(e.matrixWorld),this.expandByPoint(ir);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ic.copy(n.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}const r=e.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ir),ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(al),rc.subVectors(this.max,al),Yo.subVectors(e.a,al),qo.subVectors(e.b,al),Ko.subVectors(e.c,al),ms.subVectors(qo,Yo),gs.subVectors(Ko,qo),$s.subVectors(Yo,Ko);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-$s.z,$s.y,ms.z,0,-ms.x,gs.z,0,-gs.x,$s.z,0,-$s.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-$s.y,$s.x,0];return!lh(t,Yo,qo,Ko,rc)||(t=[1,0,0,0,1,0,0,0,1],!lh(t,Yo,qo,Ko,rc))?!1:(sc.crossVectors(ms,gs),t=[sc.x,sc.y,sc.z],lh(t,Yo,qo,Ko,rc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ir).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const kr=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],ir=new ne,ic=new ho,Yo=new ne,qo=new ne,Ko=new ne,ms=new ne,gs=new ne,$s=new ne,al=new ne,rc=new ne,sc=new ne,Js=new ne;function lh(s,e,t,n,r){for(let a=0,l=s.length-3;a<=l;a+=3){Js.fromArray(s,a);const c=r.x*Math.abs(Js.x)+r.y*Math.abs(Js.y)+r.z*Math.abs(Js.z),f=e.dot(Js),d=t.dot(Js),p=n.dot(Js);if(Math.max(-Math.max(f,d,p),Math.min(f,d,p))>c)return!1}return!0}const wn=new ne,oc=new $e;let f1=0;class As extends fo{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=HM,this.updateRanges=[],this.gpuType=sr,this.version=0,this._normalizationScale=e!==void 0?Xp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$M(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):JM(e,this.array)}}class Kv extends As{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $v extends As{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Mn extends As{constructor(e,t,n){super(new Float32Array(e),t,n)}}const d1=new ho,ll=new ne,uh=new ne;class Wl{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):d1.setFromPoints(e).getCenter(n);let r=0;for(let a=0,l=e.length;a<l;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ll.subVectors(e,this.center);const t=ll.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ll,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ll.copy(e.center).add(uh)),this.expandByPoint(ll.copy(e.center).sub(uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let h1=0;const Gi=new Jt,ch=new Cn,$o=new ne,Ai=new ho,ul=new ho,kn=new ne;class Yi extends fo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(VM(e)?$v:Kv)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new wt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gi.makeRotationFromQuaternion(e),this.applyMatrix4(Gi),this}rotateX(e){return Gi.makeRotationX(e),this.applyMatrix4(Gi),this}rotateY(e){return Gi.makeRotationY(e),this.applyMatrix4(Gi),this}rotateZ(e){return Gi.makeRotationZ(e),this.applyMatrix4(Gi),this}translate(e,t,n){return Gi.makeTranslation(e,t,n),this.applyMatrix4(Gi),this}scale(e,t,n){return Gi.makeScale(e,t,n),this.applyMatrix4(Gi),this}lookAt(e){return ch.lookAt(e),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($o).negate(),this.translate($o.x,$o.y,$o.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const l=e[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Mn(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ho);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];Ai.setFromBufferAttribute(a),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const n=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let a=0,l=t.length;a<l;a++){const c=t[a];ul.setFromBufferAttribute(c),this.morphTargetsRelative?(kn.addVectors(Ai.min,ul.min),Ai.expandByPoint(kn),kn.addVectors(Ai.max,ul.max),Ai.expandByPoint(kn)):(Ai.expandByPoint(ul.min),Ai.expandByPoint(ul.max))}Ai.getCenter(n);let r=0;for(let a=0,l=e.count;a<l;a++)kn.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(kn));if(t)for(let a=0,l=t.length;a<l;a++){const c=t[a],f=this.morphTargetsRelative;for(let d=0,p=c.count;d<p;d++)kn.fromBufferAttribute(c,d),f&&($o.fromBufferAttribute(e,d),kn.add($o)),r=Math.max(r,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;let l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new As(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));const c=[],f=[],d=new Uint8Array(n.count);for(let O=0;O<n.count;O++)c[O]=new ne,f[O]=new ne;const p=new ne,g=new ne,_=new ne,v=new $e,E=new $e,M=new $e,x=new ne,y=new ne;function C(O,I,B){d[O]=d[I]=d[B]=1,p.fromBufferAttribute(n,O),g.fromBufferAttribute(n,I),_.fromBufferAttribute(n,B),v.fromBufferAttribute(a,O),E.fromBufferAttribute(a,I),M.fromBufferAttribute(a,B),g.sub(p),_.sub(p),E.sub(v),M.sub(v);const H=1/(E.x*M.y-M.x*E.y);isFinite(H)&&(x.copy(g).multiplyScalar(M.y).addScaledVector(_,-E.y).multiplyScalar(H),y.copy(_).multiplyScalar(E.x).addScaledVector(g,-M.x).multiplyScalar(H),c[O].add(x),c[I].add(x),c[B].add(x),f[O].add(y),f[I].add(y),f[B].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let O=0,I=R.length;O<I;++O){const B=R[O],H=B.start,$=B.count;for(let k=H,Z=H+$;k<Z;k+=3)C(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const T=new ne,L=new ne,D=new ne,w=new ne;function A(O){D.fromBufferAttribute(r,O),w.copy(D);const I=c[O];T.copy(I),T.sub(D.multiplyScalar(D.dot(I))).normalize(),L.crossVectors(w,I);const H=L.dot(f[O])<0?-1:1;l.setXYZW(O,T.x,T.y,T.z,H)}for(let O=0,I=n.count;O<I;++O)d[O]&&A(O);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new As(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,v=n.count;_<v;_++)n.setXYZ(_,0,0,0);const r=new ne,a=new ne,l=new ne,c=new ne,f=new ne,d=new ne,p=new ne,g=new ne;if(e)for(let _=0,v=e.count;_<v;_+=3){const E=e.getX(_+0),M=e.getX(_+1),x=e.getX(_+2);r.fromBufferAttribute(t,E),a.fromBufferAttribute(t,M),l.fromBufferAttribute(t,x),p.subVectors(l,a),g.subVectors(r,a),p.cross(g),c.fromBufferAttribute(n,E),f.fromBufferAttribute(n,M),d.fromBufferAttribute(n,x),c.add(p),f.add(p),d.add(p),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(M,f.x,f.y,f.z),n.setXYZ(x,d.x,d.y,d.z)}else for(let _=0,v=t.count;_<v;_+=3)r.fromBufferAttribute(t,_+0),a.fromBufferAttribute(t,_+1),l.fromBufferAttribute(t,_+2),p.subVectors(l,a),g.subVectors(r,a),p.cross(g),n.setXYZ(_+0,p.x,p.y,p.z),n.setXYZ(_+1,p.x,p.y,p.z),n.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function e(c,f){const d=c.array,p=c.itemSize,g=c.normalized,_=new d.constructor(f.length*p);let v=0,E=0;for(let M=0,x=f.length;M<x;M++){c.isInterleavedBufferAttribute?v=f[M]*c.data.stride+c.offset:v=f[M]*p;for(let y=0;y<p;y++)_[E++]=d[v++]}return new As(_,p,g)}if(this.index===null)return Mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yi,n=this.index.array,r=this.attributes;for(const c in r){const f=r[c],d=e(f,n);t.setAttribute(c,d)}const a=this.morphAttributes;for(const c in a){const f=[],d=a[c];for(let p=0,g=d.length;p<g;p++){const _=d[p],v=e(_,n);f.push(v)}t.morphAttributes[c]=f}t.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let c=0,f=l.length;c<f;c++){const d=l[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const d in f)f[d]!==void 0&&(e[d]=f[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const f in n){const d=n[f];e.data.attributes[f]=d.toJSON(e.data)}const r={};let a=!1;for(const f in this.morphAttributes){const d=this.morphAttributes[f],p=[];for(let g=0,_=d.length;g<_;g++){const v=d[g];p.push(v.toJSON(e.data))}p.length>0&&(r[f]=p,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const d in r){const p=r[d];this.setAttribute(d,p.clone(t))}const a=e.morphAttributes;for(const d in a){const p=[],g=a[d];for(let _=0,v=g.length;_<v;_++)p.push(g[_].clone(t));this.morphAttributes[d]=p}this.morphTargetsRelative=e.morphTargetsRelative;const l=e.groups;for(let d=0,p=l.length;d<p;d++){const g=l[d];this.addGroup(g.start,g.count,g.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fh=new ne,p1=new ne,m1=new wt;class xs{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=fh.subVectors(n,t).cross(p1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(fh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||m1.getNormalMatrix(e),r=this.coplanarPoint(fh).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let g1=0;class Xl extends fo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Sa(),this.name="",this.type="Material",this.blending=xl,this.side=ao,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Av,this.blendDst=Cv,this.blendEquation=na,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=OM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xd,this.stencilZFail=Xd,this.stencilZPass=Xd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Mt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}if(t){const a=r(e.textures),l=r(e.images);a.length>0&&(n.textures=a),l.length>0&&(n.images=l)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Br=new ne,dh=new ne,ac=new ne,lc=new ne;class Jv{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Br.copy(this.origin).addScaledVector(this.direction,t),Br.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){dh.copy(e).add(t).multiplyScalar(.5),ac.copy(t).sub(e).normalize(),lc.copy(this.origin).sub(dh);const a=e.distanceTo(t)*.5,l=-this.direction.dot(ac),c=lc.dot(this.direction),f=-lc.dot(ac),d=lc.lengthSq(),p=Math.abs(1-l*l);let g,_,v,E;if(p>0)if(g=l*f-c,_=l*c-f,E=a*p,g>=0)if(_>=-E)if(_<=E){const M=1/p;g*=M,_*=M,v=g*(g+l*_+2*c)+_*(l*g+_+2*f)+d}else _=a,g=Math.max(0,-(l*_+c)),v=-g*g+_*(_+2*f)+d;else _=-a,g=Math.max(0,-(l*_+c)),v=-g*g+_*(_+2*f)+d;else _<=-E?(g=Math.max(0,-(-l*a+c)),_=g>0?-a:Math.min(Math.max(-a,-f),a),v=-g*g+_*(_+2*f)+d):_<=E?(g=0,_=Math.min(Math.max(-a,-f),a),v=_*(_+2*f)+d):(g=Math.max(0,-(l*a+c)),_=g>0?a:Math.min(Math.max(-a,-f),a),v=-g*g+_*(_+2*f)+d);else _=l>0?-a:a,g=Math.max(0,-(l*_+c)),v=-g*g+_*(_+2*f)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(dh).addScaledVector(ac,_),v}intersectSphere(e,t){if(e.radius<0)return null;Br.subVectors(e.center,this.origin);const n=Br.dot(this.direction),r=Br.dot(Br)-n*n,a=e.radius*e.radius;if(r>a)return null;const l=Math.sqrt(a-r),c=n-l,f=n+l;return f<0?null:c<0?this.at(f,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,l,c,f;const d=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return d>=0?(n=(e.min.x-_.x)*d,r=(e.max.x-_.x)*d):(n=(e.max.x-_.x)*d,r=(e.min.x-_.x)*d),p>=0?(a=(e.min.y-_.y)*p,l=(e.max.y-_.y)*p):(a=(e.max.y-_.y)*p,l=(e.min.y-_.y)*p),n>l||a>r||((a>n||isNaN(n))&&(n=a),(l<r||isNaN(r))&&(r=l),g>=0?(c=(e.min.z-_.z)*g,f=(e.max.z-_.z)*g):(c=(e.max.z-_.z)*g,f=(e.min.z-_.z)*g),n>f||c>r)||((c>n||n!==n)&&(n=c),(f<r||r!==r)&&(r=f),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Br)!==null}intersectTriangle(e,t,n,r,a){const l=this.origin,c=this.direction,f=c.x,d=c.y,p=c.z,g=e.x-l.x,_=e.y-l.y,v=e.z-l.z,E=t.x-l.x,M=t.y-l.y,x=t.z-l.z,y=n.x-l.x,C=n.y-l.y,R=n.z-l.z,T=Math.abs(f),L=Math.abs(d),D=Math.abs(p);let w,A,O,I,B,H,$,k,Z,ie,V,j;if(T>=L&&T>=D?(O=f,H=g,Z=E,j=y,f>=0?(w=d,A=p,I=_,B=v,$=M,k=x,ie=C,V=R):(w=p,A=d,I=v,B=_,$=x,k=M,ie=R,V=C)):L>=D?(O=d,H=_,Z=M,j=C,d>=0?(w=p,A=f,I=v,B=g,$=x,k=E,ie=R,V=y):(w=f,A=p,I=g,B=v,$=E,k=x,ie=y,V=R)):(O=p,H=v,Z=x,j=R,p>=0?(w=f,A=d,I=g,B=_,$=E,k=M,ie=y,V=C):(w=d,A=f,I=_,B=g,$=M,k=E,ie=C,V=y)),O===0)return null;const W=w/O,J=A/O,U=1/O,ee=I-W*H,be=B-J*H,te=$-W*Z,we=k-J*Z,Te=ie-W*j,Ne=V-J*j,ye=Te*we-Ne*te,Xe=ee*Ne-be*Te,At=te*be-we*ee;if(r){if(ye<0||Xe<0||At<0)return null}else if((ye<0||Xe<0||At<0)&&(ye>0||Xe>0||At>0))return null;const nt=ye+Xe+At;if(nt===0)return null;const xt=U*(ye*H+Xe*Z+At*j);return(nt>0?xt<0:xt>0)?null:this.at(xt/nt,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _1 extends Xl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.combine=Rv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const p_=new Jt,Zs=new Jv,uc=new Wl,m_=new ne,cc=new ne,fc=new ne,dc=new ne,hh=new ne,hc=new ne,g_=new ne,pc=new ne;class Ce extends Cn{constructor(e=new Yi,t=new _1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){const c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,l=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(a&&c){hc.set(0,0,0);for(let f=0,d=a.length;f<d;f++){const p=c[f],g=a[f];p!==0&&(hh.fromBufferAttribute(g,e),l?hc.addScaledVector(hh,p):hc.addScaledVector(hh.sub(t),p))}t.add(hc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(a),Zs.copy(e.ray).recast(e.near),!(uc.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(uc,m_)===null||Zs.origin.distanceToSquared(m_)>(e.far-e.near)**2))&&(p_.copy(a).invert(),Zs.copy(e.ray).applyMatrix4(p_),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,n){let r;const a=this.geometry,l=this.material,c=a.index,f=a.attributes.position,d=a.attributes.uv,p=a.attributes.uv1,g=a.attributes.normal,_=a.groups,v=a.drawRange;if(c!==null)if(Array.isArray(l))for(let E=0,M=_.length;E<M;E++){const x=_[E],y=l[x.materialIndex],C=Math.max(x.start,v.start),R=Math.min(c.count,Math.min(x.start+x.count,v.start+v.count));for(let T=C,L=R;T<L;T+=3){const D=c.getX(T),w=c.getX(T+1),A=c.getX(T+2);r=mc(this,y,e,n,d,p,g,D,w,A),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{const E=Math.max(0,v.start),M=Math.min(c.count,v.start+v.count);for(let x=E,y=M;x<y;x+=3){const C=c.getX(x),R=c.getX(x+1),T=c.getX(x+2);r=mc(this,l,e,n,d,p,g,C,R,T),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(l))for(let E=0,M=_.length;E<M;E++){const x=_[E],y=l[x.materialIndex],C=Math.max(x.start,v.start),R=Math.min(f.count,Math.min(x.start+x.count,v.start+v.count));for(let T=C,L=R;T<L;T+=3){const D=T,w=T+1,A=T+2;r=mc(this,y,e,n,d,p,g,D,w,A),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{const E=Math.max(0,v.start),M=Math.min(f.count,v.start+v.count);for(let x=E,y=M;x<y;x+=3){const C=x,R=x+1,T=x+2;r=mc(this,l,e,n,d,p,g,C,R,T),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}}function v1(s,e,t,n,r,a,l,c){let f;if(e.side===pi?f=n.intersectTriangle(l,a,r,!0,c):f=n.intersectTriangle(r,a,l,e.side===ao,c),f===null)return null;pc.copy(c),pc.applyMatrix4(s.matrixWorld);const d=t.ray.origin.distanceTo(pc);return d<t.near||d>t.far?null:{distance:d,point:pc.clone(),object:s}}function mc(s,e,t,n,r,a,l,c,f,d){s.getVertexPosition(c,cc),s.getVertexPosition(f,fc),s.getVertexPosition(d,dc);const p=v1(s,e,t,n,cc,fc,dc,g_);if(p){const g=new ne;rr.getBarycoord(g_,cc,fc,dc,g),r&&(p.uv=rr.getInterpolatedAttribute(r,c,f,d,g,new $e)),a&&(p.uv1=rr.getInterpolatedAttribute(a,c,f,d,g,new $e)),l&&(p.normal=rr.getInterpolatedAttribute(l,c,f,d,g,new ne),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const _={a:c,b:f,c:d,normal:new ne,materialIndex:0};rr.getNormal(cc,fc,dc,_.normal),p.face=_,p.barycoord=g}return p}class Zv extends Qn{constructor(e=null,t=1,n=1,r,a,l,c,f,d=Vn,p=Vn,g,_){super(null,l,c,f,d,p,r,a,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class __ extends As{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Jo=new Jt,v_=new Jt,gc=[],x_=new ho,x1=new Jt,cl=new Ce,fl=new Wl;class Bn extends Ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new __(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,x1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ho),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jo),x_.copy(e.boundingBox).applyMatrix4(Jo),this.boundingBox.union(x_)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jo),fl.copy(e.boundingSphere).applyMatrix4(Jo),this.boundingSphere.union(fl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,l=e*a+1;for(let c=0;c<n.length;c++)n[c]=r[l+c]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(cl.geometry=this.geometry,cl.material=this.material,cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fl.copy(this.boundingSphere),fl.applyMatrix4(n),e.ray.intersectsSphere(fl)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Jo),v_.multiplyMatrices(n,Jo),cl.matrixWorld=v_,cl.raycast(e,gc);for(let l=0,c=gc.length;l<c;l++){const f=gc[l];f.instanceId=a,f.object=this,t.push(f)}gc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new __(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zv(new Float32Array(r*this.count),r,this.count,Gp,sr));const a=this.morphTexture.source.data.data;let l=0;for(let d=0;d<n.length;d++)l+=n[d];const c=this.geometry.morphTargetsRelative?1:1-l,f=r*e;return a[f]=c,a.set(n,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const js=new Wl,y1=new $e(.5,.5),_c=new ne;class Pl{constructor(e=new xs,t=new xs,n=new xs,r=new xs,a=new xs,l=new xs){this.planes=[e,t,n,r,a,l]}set(e,t,n,r,a,l){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(a),c[5].copy(l),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=or,n=!1){const r=this.planes,a=e.elements,l=a[0],c=a[1],f=a[2],d=a[3],p=a[4],g=a[5],_=a[6],v=a[7],E=a[8],M=a[9],x=a[10],y=a[11],C=a[12],R=a[13],T=a[14],L=a[15];if(r[0].setComponents(d-l,v-p,y-E,L-C).normalize(),r[1].setComponents(d+l,v+p,y+E,L+C).normalize(),r[2].setComponents(d+c,v+g,y+M,L+R).normalize(),r[3].setComponents(d-c,v-g,y-M,L-R).normalize(),n)r[4].setComponents(f,_,x,T).normalize(),r[5].setComponents(d-f,v-_,y-x,L-T).normalize();else if(r[4].setComponents(d-f,v-_,y-x,L-T).normalize(),t===or)r[5].setComponents(d+f,v+_,y+x,L+T).normalize();else if(t===bl)r[5].setComponents(f,_,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);const t=y1.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(_c.x=r.normal.x>0?e.max.x:e.min.x,_c.y=r.normal.y>0?e.max.y:e.min.y,_c.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_c)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const y_=new Jt;class $p{constructor(){this.coordinateSystem=or,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const a=t[r];y_.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Pl),n[r].setFromProjectionMatrix(y_,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new $p().copy(this)}}class jv extends Qn{constructor(e=[],t=fa,n,r,a,l,c,f,d,p){super(e,t,n,r,a,l,c,f,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qv extends Qn{constructor(e,t,n,r,a,l,c,f,d){super(e,t,n,r,a,l,c,f,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ha extends Qn{constructor(e,t,n=Er,r,a,l,c=Vn,f=Vn,d,p=bs,g=1){if(p!==bs&&p!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:t,depth:g};super(_,r,a,l,c,f,p,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ex extends ha{constructor(e,t=Er,n=fa,r,a,l=Vn,c=Vn,f,d=bs){const p={width:e,height:e,depth:1},g=[p,p,p,p,p,p];super(e,e,t,n,r,a,l,c,f,d),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class tx extends Qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ze extends Yi{constructor(e=1,t=1,n=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:l};const c=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);const f=[],d=[],p=[],g=[];let _=0,v=0;E("z","y","x",-1,-1,n,t,e,l,a,0),E("z","y","x",1,-1,n,t,-e,l,a,1),E("x","z","y",1,1,e,n,t,r,l,2),E("x","z","y",1,-1,e,n,-t,r,l,3),E("x","y","z",1,-1,e,t,n,r,a,4),E("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(f),this.setAttribute("position",new Mn(d,3)),this.setAttribute("normal",new Mn(p,3)),this.setAttribute("uv",new Mn(g,2));function E(M,x,y,C,R,T,L,D,w,A,O){const I=T/w,B=L/A,H=T/2,$=L/2,k=D/2,Z=w+1,ie=A+1;let V=0,j=0;const W=new ne;for(let J=0;J<ie;J++){const U=J*B-$;for(let ee=0;ee<Z;ee++){const be=ee*I-H;W[M]=be*C,W[x]=U*R,W[y]=k,d.push(W.x,W.y,W.z),W[M]=0,W[x]=0,W[y]=D>0?1:-1,p.push(W.x,W.y,W.z),g.push(ee/w),g.push(1-J/A),V+=1}}for(let J=0;J<A;J++)for(let U=0;U<w;U++){const ee=_+U+Z*J,be=_+U+Z*(J+1),te=_+(U+1)+Z*(J+1),we=_+(U+1)+Z*J;f.push(ee,be,we),f.push(be,te,we),j+=6}c.addGroup(v,j,O),v+=j,_+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ze(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class An extends Yi{constructor(e=1,t=1,n=1,r=32,a=1,l=!1,c=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:f};const d=this;r=Math.floor(r),a=Math.floor(a);const p=[],g=[],_=[],v=[];let E=0;const M=[],x=n/2;let y=0;C(),l===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(p),this.setAttribute("position",new Mn(g,3)),this.setAttribute("normal",new Mn(_,3)),this.setAttribute("uv",new Mn(v,2));function C(){const T=new ne,L=new ne;let D=0;const w=(t-e)/n;for(let A=0;A<=a;A++){const O=[],I=A/a,B=I*(t-e)+e;for(let H=0;H<=r;H++){const $=H/r,k=$*f+c,Z=Math.sin(k),ie=Math.cos(k);L.x=B*Z,L.y=-I*n+x,L.z=B*ie,g.push(L.x,L.y,L.z),T.set(Z,w,ie).normalize(),_.push(T.x,T.y,T.z),v.push($,1-I),O.push(E++)}M.push(O)}for(let A=0;A<r;A++)for(let O=0;O<a;O++){const I=M[O][A],B=M[O+1][A],H=M[O+1][A+1],$=M[O][A+1];(e>0||O!==0)&&(p.push(I,B,$),D+=3),(t>0||O!==a-1)&&(p.push(B,H,$),D+=3)}d.addGroup(y,D,0),y+=D}function R(T){const L=E,D=new $e,w=new ne;let A=0;const O=T===!0?e:t,I=T===!0?1:-1;for(let H=1;H<=r;H++)g.push(0,x*I,0),_.push(0,I,0),v.push(.5,.5),E++;const B=E;for(let H=0;H<=r;H++){const k=H/r*f+c,Z=Math.cos(k),ie=Math.sin(k);w.x=O*ie,w.y=x*I,w.z=O*Z,g.push(w.x,w.y,w.z),_.push(0,I,0),D.x=Z*.5+.5,D.y=ie*.5*I+.5,v.push(D.x,D.y),E++}for(let H=0;H<r;H++){const $=L+H,k=B+H;T===!0?p.push(k,k+1,$):p.push(k+1,k,$),A+=3}d.addGroup(y,A,T===!0?1:2),y+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jp extends An{constructor(e=1,t=1,n=32,r=1,a=!1,l=0,c=Math.PI*2){super(0,e,t,n,r,a,l,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(e){return new Jp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ar{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),a=0;t.push(0);for(let l=1;l<=e;l++)n=this.getPoint(l/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const a=n.length;let l;t?l=t:l=e*n[a-1];let c=0,f=a-1,d;for(;c<=f;)if(r=Math.floor(c+(f-c)/2),d=n[r]-l,d<0)c=r+1;else if(d>0)f=r-1;else{f=r;break}if(r=f,n[r]===l)return r/(a-1);const p=n[r],_=n[r+1]-p,v=(l-p)/_;return(r+v)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);const l=this.getPoint(r),c=this.getPoint(a),f=t||(l.isVector2?new $e:new ne);return f.copy(c).sub(l).normalize(),f}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new ne,r=[],a=[],l=[],c=new ne,f=new Jt;for(let v=0;v<=e;v++){const E=v/e;r[v]=this.getTangentAt(E,new ne)}a[0]=new ne,l[0]=new ne;let d=Number.MAX_VALUE;const p=Math.abs(r[0].x),g=Math.abs(r[0].y),_=Math.abs(r[0].z);p<=d&&(d=p,n.set(1,0,0)),g<=d&&(d=g,n.set(0,1,0)),_<=d&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],c),l[0].crossVectors(r[0],a[0]);for(let v=1;v<=e;v++){if(a[v]=a[v-1].clone(),l[v]=l[v-1].clone(),c.crossVectors(r[v-1],r[v]),c.length()>Number.EPSILON){c.normalize();const E=Math.acos(Dt(r[v-1].dot(r[v]),-1,1));a[v].applyMatrix4(f.makeRotationAxis(c,E))}l[v].crossVectors(r[v],a[v])}if(t===!0){let v=Math.acos(Dt(a[0].dot(a[e]),-1,1));v/=e,r[0].dot(c.crossVectors(a[0],a[e]))>0&&(v=-v);for(let E=1;E<=e;E++)a[E].applyMatrix4(f.makeRotationAxis(r[E],v*E)),l[E].crossVectors(r[E],a[E])}return{tangents:r,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Zp extends Ar{constructor(e=0,t=0,n=1,r=1,a=0,l=Math.PI*2,c=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=f}getPoint(e,t=new $e){const n=t,r=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const l=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(l?a=0:a=r),this.aClockwise===!0&&!l&&(a===r?a=-r:a=a-r);const c=this.aStartAngle+e*a;let f=this.aX+this.xRadius*Math.cos(c),d=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),_=f-this.aX,v=d-this.aY;f=_*p-v*g+this.aX,d=_*g+v*p+this.aY}return n.set(f,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class S1 extends Zp{constructor(e,t,n,r,a,l){super(e,t,n,n,r,a,l),this.isArcCurve=!0,this.type="ArcCurve"}}function jp(){let s=0,e=0,t=0,n=0;function r(a,l,c,f){s=a,e=c,t=-3*a+3*l-2*c-f,n=2*a-2*l+c+f}return{initCatmullRom:function(a,l,c,f,d){r(l,c,d*(c-a),d*(f-l))},initNonuniformCatmullRom:function(a,l,c,f,d,p,g){let _=(l-a)/d-(c-a)/(d+p)+(c-l)/p,v=(c-l)/p-(f-l)/(p+g)+(f-c)/g;_*=p,v*=p,r(l,c,_,v)},calc:function(a){const l=a*a,c=l*a;return s+e*a+t*l+n*c}}}const S_=new ne,M_=new ne,ph=new jp,mh=new jp,gh=new jp;class nx extends Ar{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new ne){const n=t,r=this.points,a=r.length,l=(a-(this.closed?0:1))*e;let c=Math.floor(l),f=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:f===0&&c===a-1&&(c=a-2,f=1);let d,p;this.closed||c>0?d=r[(c-1)%a]:(M_.subVectors(r[0],r[1]).add(r[0]),d=M_);const g=r[c%a],_=r[(c+1)%a];if(this.closed||c+2<a?p=r[(c+2)%a]:(S_.subVectors(r[a-1],r[a-2]).add(r[a-1]),p=S_),this.curveType==="centripetal"||this.curveType==="chordal"){const v=this.curveType==="chordal"?.5:.25;let E=Math.pow(d.distanceToSquared(g),v),M=Math.pow(g.distanceToSquared(_),v),x=Math.pow(_.distanceToSquared(p),v);M<1e-4&&(M=1),E<1e-4&&(E=M),x<1e-4&&(x=M),ph.initNonuniformCatmullRom(d.x,g.x,_.x,p.x,E,M,x),mh.initNonuniformCatmullRom(d.y,g.y,_.y,p.y,E,M,x),gh.initNonuniformCatmullRom(d.z,g.z,_.z,p.z,E,M,x)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(d.x,g.x,_.x,p.x,this.tension),mh.initCatmullRom(d.y,g.y,_.y,p.y,this.tension),gh.initCatmullRom(d.z,g.z,_.z,p.z,this.tension));return n.set(ph.calc(f),mh.calc(f),gh.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ne().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function E_(s,e,t,n,r){const a=(n-e)*.5,l=(r-t)*.5,c=s*s,f=s*c;return(2*t-2*n+a+l)*f+(-3*t+3*n-2*a-l)*c+a*s+t}function M1(s,e){const t=1-s;return t*t*e}function E1(s,e){return 2*(1-s)*s*e}function w1(s,e){return s*s*e}function yl(s,e,t,n){return M1(s,e)+E1(s,t)+w1(s,n)}function T1(s,e){const t=1-s;return t*t*t*e}function A1(s,e){const t=1-s;return 3*t*t*s*e}function C1(s,e){return 3*(1-s)*s*s*e}function R1(s,e){return s*s*s*e}function Sl(s,e,t,n,r){return T1(s,e)+A1(s,t)+C1(s,n)+R1(s,r)}class ix extends Ar{constructor(e=new $e,t=new $e,n=new $e,r=new $e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new $e){const n=t,r=this.v0,a=this.v1,l=this.v2,c=this.v3;return n.set(Sl(e,r.x,a.x,l.x,c.x),Sl(e,r.y,a.y,l.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class b1 extends Ar{constructor(e=new ne,t=new ne,n=new ne,r=new ne){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ne){const n=t,r=this.v0,a=this.v1,l=this.v2,c=this.v3;return n.set(Sl(e,r.x,a.x,l.x,c.x),Sl(e,r.y,a.y,l.y,c.y),Sl(e,r.z,a.z,l.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rx extends Ar{constructor(e=new $e,t=new $e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $e){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class P1 extends Ar{constructor(e=new ne,t=new ne){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sx extends Ar{constructor(e=new $e,t=new $e,n=new $e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $e){const n=t,r=this.v0,a=this.v1,l=this.v2;return n.set(yl(e,r.x,a.x,l.x),yl(e,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class L1 extends Ar{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){const n=t,r=this.v0,a=this.v1,l=this.v2;return n.set(yl(e,r.x,a.x,l.x),yl(e,r.y,a.y,l.y),yl(e,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ox extends Ar{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new $e){const n=t,r=this.points,a=(r.length-1)*e,l=Math.floor(a),c=a-l,f=r[l===0?l:l-1],d=r[l],p=r[l>r.length-2?r.length-1:l+1],g=r[l>r.length-3?r.length-1:l+2];return n.set(E_(c,f.x,d.x,p.x,g.x),E_(c,f.y,d.y,p.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new $e().fromArray(r))}return this}}var gp=Object.freeze({__proto__:null,ArcCurve:S1,CatmullRomCurve3:nx,CubicBezierCurve:ix,CubicBezierCurve3:b1,EllipseCurve:Zp,LineCurve:rx,LineCurve3:P1,QuadraticBezierCurve:sx,QuadraticBezierCurve3:L1,SplineCurve:ox});class N1 extends Ar{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gp[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let a=0;for(;a<r.length;){if(r[a]>=n){const l=r[a]-n,c=this.curves[a],f=c.getLength(),d=f===0?0:1-l/f;return c.getPointAt(d,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,a=this.curves;r<a.length;r++){const l=a[r],c=l.isEllipseCurve?e*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?e*l.points.length:e,f=l.getPoints(c);for(let d=0;d<f.length;d++){const p=f[d];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new gp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Hc extends N1{constructor(e){super(),this.type="Path",this.currentPoint=new $e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new rx(this.currentPoint.clone(),new $e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const a=new sx(this.currentPoint.clone(),new $e(e,t),new $e(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,l){const c=new ix(this.currentPoint.clone(),new $e(e,t),new $e(n,r),new $e(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ox(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+c,t+f,n,r,a,l),this}absarc(e,t,n,r,a,l){return this.absellipse(e,t,n,n,r,a,l),this}ellipse(e,t,n,r,a,l,c,f){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+d,t+p,n,r,a,l,c,f),this}absellipse(e,t,n,r,a,l,c,f){const d=new Zp(e,t,n,r,a,l,c,f);if(this.curves.length>0){const g=d.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(d);const p=d.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Qp extends Hc{constructor(e){super(e),this.uuid=Sa(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Hc().fromJSON(r))}return this}}function D1(s,e,t=2){const n=e&&e.length,r=n?e[0]*t:s.length;let a=ax(s,0,r,t,!0);const l=[];if(!a||a.next===a.prev)return l;let c,f,d;if(n&&(a=k1(s,e,a,t)),s.length>80*t){c=s[0],f=s[1];let p=c,g=f;for(let _=t;_<r;_+=t){const v=s[_],E=s[_+1];v<c&&(c=v),E<f&&(f=E),v>p&&(p=v),E>g&&(g=E)}d=Math.max(p-c,g-f),d=d!==0?32767/d:0}return Ll(a,l,t,c,f,d,0),l}function ax(s,e,t,n,r){let a;if(r===$1(s,e,t,n)>0)for(let l=e;l<t;l+=n)a=w_(l/n|0,s[l],s[l+1],a);else for(let l=t-n;l>=e;l-=n)a=w_(l/n|0,s[l],s[l+1],a);return a&&pa(a,a.next)&&(Dl(a),a=a.next),a}function uo(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(pa(t,t.next)||pn(t.prev,t,t.next)===0)){if(Dl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ll(s,e,t,n,r,a,l){if(!s)return;!l&&a&&V1(s,n,r,a);let c=s;for(;s.prev!==s.next;){const f=s.prev,d=s.next;if(a?U1(s,n,r,a):I1(s)){e.push(f.i,s.i,d.i),Dl(s),s=d.next,c=d.next;continue}if(s=d,s===c){l?l===1?(s=O1(uo(s),e),Ll(s,e,t,n,r,a,2)):l===2&&F1(s,e,t,n,r,a):Ll(uo(s),e,t,n,r,a,1);break}}}function I1(s){const e=s.prev,t=s,n=s.next;if(pn(e,t,n)>=0)return!1;const r=e.x,a=t.x,l=n.x,c=e.y,f=t.y,d=n.y,p=Math.min(r,a,l),g=Math.min(c,f,d),_=Math.max(r,a,l),v=Math.max(c,f,d);let E=n.next;for(;E!==e;){if(E.x>=p&&E.x<=_&&E.y>=g&&E.y<=v&&ml(r,c,a,f,l,d,E.x,E.y)&&pn(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function U1(s,e,t,n){const r=s.prev,a=s,l=s.next;if(pn(r,a,l)>=0)return!1;const c=r.x,f=a.x,d=l.x,p=r.y,g=a.y,_=l.y,v=Math.min(c,f,d),E=Math.min(p,g,_),M=Math.max(c,f,d),x=Math.max(p,g,_),y=_p(v,E,e,t,n),C=_p(M,x,e,t,n);let R=s.prevZ,T=s.nextZ;for(;R&&R.z>=y&&T&&T.z<=C;){if(R.x>=v&&R.x<=M&&R.y>=E&&R.y<=x&&R!==r&&R!==l&&ml(c,p,f,g,d,_,R.x,R.y)&&pn(R.prev,R,R.next)>=0||(R=R.prevZ,T.x>=v&&T.x<=M&&T.y>=E&&T.y<=x&&T!==r&&T!==l&&ml(c,p,f,g,d,_,T.x,T.y)&&pn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;R&&R.z>=y;){if(R.x>=v&&R.x<=M&&R.y>=E&&R.y<=x&&R!==r&&R!==l&&ml(c,p,f,g,d,_,R.x,R.y)&&pn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;T&&T.z<=C;){if(T.x>=v&&T.x<=M&&T.y>=E&&T.y<=x&&T!==r&&T!==l&&ml(c,p,f,g,d,_,T.x,T.y)&&pn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function O1(s,e){let t=s;do{const n=t.prev,r=t.next.next;!pa(n,r)&&ux(n,t,t.next,r)&&Nl(n,r)&&Nl(r,n)&&(e.push(n.i,t.i,r.i),Dl(t),Dl(t.next),t=s=r),t=t.next}while(t!==s);return uo(t)}function F1(s,e,t,n,r,a){let l=s;do{let c=l.next.next;for(;c!==l.prev;){if(l.i!==c.i&&Y1(l,c)){let f=cx(l,c);l=uo(l,l.next),f=uo(f,f.next),Ll(l,e,t,n,r,a,0),Ll(f,e,t,n,r,a,0);return}c=c.next}l=l.next}while(l!==s)}function k1(s,e,t,n){const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a]*n,f=a<l-1?e[a+1]*n:s.length,d=ax(s,c,f,n,!1);d===d.next&&(d.steiner=!0),r.push(X1(d))}r.sort(B1);for(let a=0;a<r.length;a++)t=z1(r[a],t);return t}function B1(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function z1(s,e){const t=G1(s,e);if(!t)return e;const n=cx(t,s);return uo(n,n.next),uo(t,t.next)}function G1(s,e){let t=e;const n=s.x,r=s.y;let a=-1/0,l;if(pa(s,t))return t;do{if(pa(s,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const g=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>a&&(a=g,l=t.x<t.next.x?t:t.next,g===n))return l}t=t.next}while(t!==e);if(!l)return null;const c=l,f=l.x,d=l.y;let p=1/0;t=l;do{if(n>=t.x&&t.x>=f&&n!==t.x&&lx(r<d?n:a,r,f,d,r<d?a:n,r,t.x,t.y)){const g=Math.abs(r-t.y)/(n-t.x);Nl(t,s)&&(g<p||g===p&&(t.x>l.x||t.x===l.x&&H1(l,t)))&&(l=t,p=g)}t=t.next}while(t!==c);return l}function H1(s,e){return pn(s.prev,s,e.prev)<0&&pn(e.next,s,s.next)<0}function V1(s,e,t,n){let r=s;do r.z===0&&(r.z=_p(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==s);r.prevZ.nextZ=null,r.prevZ=null,W1(r)}function W1(s){let e,t=1;do{let n=s,r;s=null;let a=null;for(e=0;n;){e++;let l=n,c=0;for(let d=0;d<t&&(c++,l=l.nextZ,!!l);d++);let f=t;for(;c>0||f>0&&l;)c!==0&&(f===0||!l||n.z<=l.z)?(r=n,n=n.nextZ,c--):(r=l,l=l.nextZ,f--),a?a.nextZ=r:s=r,r.prevZ=a,a=r;n=l}a.nextZ=null,t*=2}while(e>1);return s}function _p(s,e,t,n,r){return s=(s-t)*r|0,e=(e-n)*r|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function X1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function lx(s,e,t,n,r,a,l,c){return(r-l)*(e-c)>=(s-l)*(a-c)&&(s-l)*(n-c)>=(t-l)*(e-c)&&(t-l)*(a-c)>=(r-l)*(n-c)}function ml(s,e,t,n,r,a,l,c){return!(s===l&&e===c)&&lx(s,e,t,n,r,a,l,c)}function Y1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!q1(s,e)&&(Nl(s,e)&&Nl(e,s)&&K1(s,e)&&(pn(s.prev,s,e.prev)||pn(s,e.prev,e))||pa(s,e)&&pn(s.prev,s,s.next)>0&&pn(e.prev,e,e.next)>0)}function pn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function pa(s,e){return s.x===e.x&&s.y===e.y}function ux(s,e,t,n){const r=xc(pn(s,e,t)),a=xc(pn(s,e,n)),l=xc(pn(t,n,s)),c=xc(pn(t,n,e));return!!(r!==a&&l!==c||r===0&&vc(s,t,e)||a===0&&vc(s,n,e)||l===0&&vc(t,s,n)||c===0&&vc(t,e,n))}function vc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function xc(s){return s>0?1:s<0?-1:0}function q1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ux(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Nl(s,e){return pn(s.prev,s,s.next)<0?pn(s,e,s.next)>=0&&pn(s,s.prev,e)>=0:pn(s,e,s.prev)<0||pn(s,s.next,e)<0}function K1(s,e){let t=s,n=!1;const r=(s.x+e.x)/2,a=(s.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function cx(s,e){const t=vp(s.i,s.x,s.y),n=vp(e.i,e.x,e.y),r=s.next,a=e.prev;return s.next=e,e.prev=s,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function w_(s,e,t,n){const r=vp(s,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Dl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function vp(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $1(s,e,t,n){let r=0;for(let a=e,l=t-n;a<t;a+=n)r+=(s[l]-s[a])*(s[a+1]+s[l+1]),l=a;return r}class J1{static triangulate(e,t,n=2){return D1(e,t,n)}}class ia{static area(e){const t=e.length;let n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return n*.5}static isClockWise(e){return ia.area(e)<0}static triangulateShape(e,t){const n=[],r=[],a=[];T_(e),A_(n,e);let l=e.length;t.forEach(T_);for(let f=0;f<t.length;f++)r.push(l),l+=t[f].length,A_(n,t[f]);const c=J1.triangulate(n,r);for(let f=0;f<c.length;f+=3)a.push(c.slice(f,f+3));return a}}function T_(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function A_(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ml extends Yi{constructor(e=new Qp([new $e(.5,.5),new $e(-.5,.5),new $e(-.5,-.5),new $e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],a=[];for(let c=0,f=e.length;c<f;c++){const d=e[c];l(d)}this.setAttribute("position",new Mn(r,3)),this.setAttribute("uv",new Mn(a,2)),this.computeVertexNormals();function l(c){const f=[],d=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1;let _=t.bevelEnabled!==void 0?t.bevelEnabled:!0,v=t.bevelThickness!==void 0?t.bevelThickness:.2,E=t.bevelSize!==void 0?t.bevelSize:v-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const y=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:Z1;let R,T=!1,L,D,w,A;if(y){R=y.getSpacedPoints(p),T=!0,_=!1;const le=y.isCatmullRomCurve3?y.closed:!1;L=y.computeFrenetFrames(p,le),D=new ne,w=new ne,A=new ne}_||(x=0,v=0,E=0,M=0);const O=c.extractPoints(d);let I=O.shape;const B=O.holes;if(!ia.isClockWise(I)){I=I.reverse();for(let le=0,ve=B.length;le<ve;le++){const ge=B[le];ia.isClockWise(ge)&&(B[le]=ge.reverse())}}function $(le){const ge=10000000000000001e-36;let xe=le[0];for(let Se=1;Se<=le.length;Se++){const Ye=Se%le.length,Ge=le[Ye],ht=Ge.x-xe.x,lt=Ge.y-xe.y,bt=ht*ht+lt*lt,K=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(xe.x),Math.abs(xe.y)),Qt=ge*K*K;if(bt<=Qt){le.splice(Ye,1),Se--;continue}xe=Ge}}$(I),B.forEach($);const k=B.length,Z=I;for(let le=0;le<k;le++){const ve=B[le];I=I.concat(ve)}function ie(le,ve,ge){return ve||Gt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ve,ge)}const V=I.length;function j(le,ve,ge){let xe,Se,Ye;const Ge=le.x-ve.x,ht=le.y-ve.y,lt=ge.x-le.x,bt=ge.y-le.y,K=Ge*Ge+ht*ht,Qt=Ge*bt-ht*lt;if(Math.abs(Qt)>Number.EPSILON){const Et=Math.sqrt(K),Nt=Math.sqrt(lt*lt+bt*bt),Oe=ve.x-ht/Et,Kt=ve.y+Ge/Et,ft=ge.x-bt/Nt,mt=ge.y+lt/Nt,F=((ft-Oe)*bt-(mt-Kt)*lt)/(Ge*bt-ht*lt);xe=Oe+Ge*F-le.x,Se=Kt+ht*F-le.y;const b=xe*xe+Se*Se;if(b<=2)return new $e(xe,Se);Ye=Math.sqrt(b/2)}else{let Et=!1;Ge>Number.EPSILON?lt>Number.EPSILON&&(Et=!0):Ge<-Number.EPSILON?lt<-Number.EPSILON&&(Et=!0):Math.sign(ht)===Math.sign(bt)&&(Et=!0),Et?(xe=-ht,Se=Ge,Ye=Math.sqrt(K)):(xe=Ge,Se=ht,Ye=Math.sqrt(K/2))}return new $e(xe/Ye,Se/Ye)}const W=[];for(let le=0,ve=Z.length,ge=ve-1,xe=le+1;le<ve;le++,ge++,xe++)ge===ve&&(ge=0),xe===ve&&(xe=0),W[le]=j(Z[le],Z[ge],Z[xe]);const J=[];let U,ee=W.concat();for(let le=0,ve=k;le<ve;le++){const ge=B[le];U=[];for(let xe=0,Se=ge.length,Ye=Se-1,Ge=xe+1;xe<Se;xe++,Ye++,Ge++)Ye===Se&&(Ye=0),Ge===Se&&(Ge=0),U[xe]=j(ge[xe],ge[Ye],ge[Ge]);J.push(U),ee=ee.concat(U)}let be;if(x===0)be=ia.triangulateShape(Z,B);else{const le=[],ve=[];for(let ge=0;ge<x;ge++){const xe=ge/x,Se=v*Math.cos(xe*Math.PI/2),Ye=E*Math.sin(xe*Math.PI/2)+M;for(let Ge=0,ht=Z.length;Ge<ht;Ge++){const lt=ie(Z[Ge],W[Ge],Ye);Xe(lt.x,lt.y,-Se),xe===0&&le.push(lt)}for(let Ge=0,ht=k;Ge<ht;Ge++){const lt=B[Ge];U=J[Ge];const bt=[];for(let K=0,Qt=lt.length;K<Qt;K++){const Et=ie(lt[K],U[K],Ye);Xe(Et.x,Et.y,-Se),xe===0&&bt.push(Et)}xe===0&&ve.push(bt)}}be=ia.triangulateShape(le,ve)}const te=be.length,we=E+M;for(let le=0;le<V;le++){const ve=_?ie(I[le],ee[le],we):I[le];T?(w.copy(L.normals[0]).multiplyScalar(ve.x),D.copy(L.binormals[0]).multiplyScalar(ve.y),A.copy(R[0]).add(w).add(D),Xe(A.x,A.y,A.z)):Xe(ve.x,ve.y,0)}for(let le=1;le<=p;le++)for(let ve=0;ve<V;ve++){const ge=_?ie(I[ve],ee[ve],we):I[ve];T?(w.copy(L.normals[le]).multiplyScalar(ge.x),D.copy(L.binormals[le]).multiplyScalar(ge.y),A.copy(R[le]).add(w).add(D),Xe(A.x,A.y,A.z)):Xe(ge.x,ge.y,g/p*le)}for(let le=x-1;le>=0;le--){const ve=le/x,ge=v*Math.cos(ve*Math.PI/2),xe=E*Math.sin(ve*Math.PI/2)+M;for(let Se=0,Ye=Z.length;Se<Ye;Se++){const Ge=ie(Z[Se],W[Se],xe);Xe(Ge.x,Ge.y,g+ge)}for(let Se=0,Ye=B.length;Se<Ye;Se++){const Ge=B[Se];U=J[Se];for(let ht=0,lt=Ge.length;ht<lt;ht++){const bt=ie(Ge[ht],U[ht],xe);T?Xe(bt.x,bt.y+R[p-1].y,R[p-1].x+ge):Xe(bt.x,bt.y,g+ge)}}}Te(),Ne();function Te(){const le=r.length/3;if(_){let ve=0,ge=V*ve;for(let xe=0;xe<te;xe++){const Se=be[xe];At(Se[2]+ge,Se[1]+ge,Se[0]+ge)}ve=p+x*2,ge=V*ve;for(let xe=0;xe<te;xe++){const Se=be[xe];At(Se[0]+ge,Se[1]+ge,Se[2]+ge)}}else{for(let ve=0;ve<te;ve++){const ge=be[ve];At(ge[2],ge[1],ge[0])}for(let ve=0;ve<te;ve++){const ge=be[ve];At(ge[0]+V*p,ge[1]+V*p,ge[2]+V*p)}}n.addGroup(le,r.length/3-le,0)}function Ne(){const le=r.length/3;let ve=0;ye(Z,ve),ve+=Z.length;for(let ge=0,xe=B.length;ge<xe;ge++){const Se=B[ge];ye(Se,ve),ve+=Se.length}n.addGroup(le,r.length/3-le,1)}function ye(le,ve){let ge=le.length;for(;--ge>=0;){const xe=ge;let Se=ge-1;Se<0&&(Se=le.length-1);for(let Ye=0,Ge=p+x*2;Ye<Ge;Ye++){const ht=V*Ye,lt=V*(Ye+1),bt=ve+xe+ht,K=ve+Se+ht,Qt=ve+Se+lt,Et=ve+xe+lt;nt(bt,K,Qt,Et)}}}function Xe(le,ve,ge){f.push(le),f.push(ve),f.push(ge)}function At(le,ve,ge){xt(le),xt(ve),xt(ge);const xe=r.length/3,Se=C.generateTopUV(n,r,xe-3,xe-2,xe-1);he(Se[0]),he(Se[1]),he(Se[2])}function nt(le,ve,ge,xe){xt(le),xt(ve),xt(xe),xt(ve),xt(ge),xt(xe);const Se=r.length/3,Ye=C.generateSideWallUV(n,r,Se-6,Se-3,Se-2,Se-1);he(Ye[0]),he(Ye[1]),he(Ye[3]),he(Ye[1]),he(Ye[2]),he(Ye[3])}function xt(le){r.push(f[le*3+0]),r.push(f[le*3+1]),r.push(f[le*3+2])}function he(le){a.push(le.x),a.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return j1(t,n,e)}static fromJSON(e,t){const n=[];for(let a=0,l=e.shapes.length;a<l;a++){const c=t[e.shapes[a]];n.push(c)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new gp[r.type]().fromJSON(r)),new Ml(n,e.options)}}const Z1={generateTopUV:function(s,e,t,n,r){const a=e[t*3],l=e[t*3+1],c=e[n*3],f=e[n*3+1],d=e[r*3],p=e[r*3+1];return[new $e(a,l),new $e(c,f),new $e(d,p)]},generateSideWallUV:function(s,e,t,n,r,a){const l=e[t*3],c=e[t*3+1],f=e[t*3+2],d=e[n*3],p=e[n*3+1],g=e[n*3+2],_=e[r*3],v=e[r*3+1],E=e[r*3+2],M=e[a*3],x=e[a*3+1],y=e[a*3+2];return Math.abs(c-p)<Math.abs(l-d)?[new $e(l,1-f),new $e(d,1-g),new $e(_,1-E),new $e(M,1-y)]:[new $e(c,1-f),new $e(p,1-g),new $e(v,1-E),new $e(x,1-y)]}};function j1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,r=s.length;n<r;n++){const a=s[n];t.shapes.push(a.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Kr extends Yi{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,l=t/2,c=Math.floor(n),f=Math.floor(r),d=c+1,p=f+1,g=e/c,_=t/f,v=[],E=[],M=[],x=[];for(let y=0;y<p;y++){const C=y*_-l;for(let R=0;R<d;R++){const T=R*g-a;E.push(T,-C,0),M.push(0,0,1),x.push(R/c),x.push(1-y/f)}}for(let y=0;y<f;y++)for(let C=0;C<c;C++){const R=C+d*y,T=C+d*(y+1),L=C+1+d*(y+1),D=C+1+d*y;v.push(R,T,D),v.push(T,L,D)}this.setIndex(v),this.setAttribute("position",new Mn(E,3)),this.setAttribute("normal",new Mn(M,3)),this.setAttribute("uv",new Mn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.width,e.height,e.widthSegments,e.heightSegments)}}class qi extends Yi{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,l=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:l,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const f=Math.min(l+c,Math.PI);let d=0;const p=[],g=new ne,_=new ne,v=[],E=[],M=[],x=[];for(let y=0;y<=n;y++){const C=[],R=y/n,T=l+R*c,L=e*Math.cos(T),D=Math.sqrt(e*e-L*L);let w=0;y===0&&l===0?w=.5/t:y===n&&f===Math.PI&&(w=-.5/t);for(let A=0;A<=t;A++){const O=A/t,I=r+O*a;g.x=-D*Math.cos(I),g.y=L,g.z=D*Math.sin(I),E.push(g.x,g.y,g.z),_.copy(g).normalize(),M.push(_.x,_.y,_.z),x.push(O+w,1-R),C.push(d++)}p.push(C)}for(let y=0;y<n;y++)for(let C=0;C<t;C++){const R=p[y][C+1],T=p[y][C],L=p[y+1][C],D=p[y+1][C+1];(y!==0||l>0)&&v.push(R,T,D),(y!==n-1||f<Math.PI)&&v.push(T,L,D)}this.setIndex(v),this.setAttribute("position",new Mn(E,3)),this.setAttribute("normal",new Mn(M,3)),this.setAttribute("uv",new Mn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Il extends Yi{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,l=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:l,thetaLength:c},n=Math.floor(n),r=Math.floor(r);const f=[],d=[],p=[],g=[],_=new ne,v=new ne,E=new ne;for(let M=0;M<=n;M++){const x=l+M/n*c;for(let y=0;y<=r;y++){const C=y/r*a;v.x=(e+t*Math.cos(x))*Math.cos(C),v.y=(e+t*Math.cos(x))*Math.sin(C),v.z=t*Math.sin(x),d.push(v.x,v.y,v.z),_.x=e*Math.cos(C),_.y=e*Math.sin(C),E.subVectors(v,_).normalize(),p.push(E.x,E.y,E.z),g.push(y/r),g.push(M/n)}}for(let M=1;M<=n;M++)for(let x=1;x<=r;x++){const y=(r+1)*M+x-1,C=(r+1)*(M-1)+x-1,R=(r+1)*(M-1)+x,T=(r+1)*M+x;f.push(y,C,T),f.push(C,R,T)}this.setIndex(f),this.setAttribute("position",new Mn(d,3)),this.setAttribute("normal",new Mn(p,3)),this.setAttribute("uv",new Mn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Il(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ma(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const r=s[t][n];if(C_(r))r.isRenderTargetTexture?(Mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(C_(r[0])){const a=[];for(let l=0,c=r.length;l<c;l++)a[l]=r[l].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function ii(s){const e={};for(let t=0;t<s.length;t++){const n=ma(s[t]);for(const r in n)e[r]=n[r]}return e}function C_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Q1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function fx(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}const eE={clone:ma,merge:ii};var tE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class co extends Xl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tE,this.fragmentShader=nE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ma(e.uniforms),this.uniformsGroups=Q1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const l=this.uniforms[r].value;l&&l.isTexture?t.uniforms[r]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[r]={type:"m4",value:l.toArray()}:t.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(r.value);break;case"v2":this.uniforms[n].value=new $e().fromArray(r.value);break;case"v3":this.uniforms[n].value=new ne().fromArray(r.value);break;case"v4":this.uniforms[n].value=new hn().fromArray(r.value);break;case"m3":this.uniforms[n].value=new wt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class iE extends co{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ot extends Xl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pp,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rE extends Xl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=IM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sE extends Xl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class em extends Cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const _h=new Jt,R_=new ne,b_=new ne;class dx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pl,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;R_.setFromMatrixPosition(e.matrixWorld),t.position.copy(R_),b_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(b_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){_h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_h,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,l=r?r.z/a.x:1,c=r?r.w/a.y:1,f=r?r.x/a.x:0,d=r?r.y/a.y:0;e.coordinateSystem===bl||e.reversedDepth?t.set(.5*l,0,0,.5*l+f,0,.5*c,0,.5*c+d,0,0,1,0,0,0,0,1):t.set(.5*l,0,0,.5*l+f,0,.5*c,0,.5*c+d,0,0,.5,.5,0,0,0,1),t.multiply(_h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const yc=new ne,Sc=new Ma,mr=new ne;class hx extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=or,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yc,Sc,mr),mr.x===1&&mr.y===1&&mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Sc,mr.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(yc,Sc,mr),mr.x===1&&mr.y===1&&mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Sc,mr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _s=new ne,P_=new $e,L_=new $e;class Vi extends hx{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=mp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mp*2*Math.atan(Math.tan(Yd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,P_,L_),t.subVectors(L_,P_)}setViewOffset(e,t,n,r,a,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yd*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const l=this.view;if(this.view!==null&&this.view.enabled){const f=l.fullWidth,d=l.fullHeight;a+=l.offsetX*r/f,t-=l.offsetY*n/d,r*=l.width/f,n*=l.height/d}const c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class oE extends dx{constructor(){super(new Vi(90,1,.5,500)),this.isPointLightShadow=!0}}class aE extends em{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new oE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class px extends hx{constructor(e=-1,t=1,n=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,l=n+e,c=r+t,f=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,l=a+d*this.view.width,c-=p*this.view.offsetY,f=c-p*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lE extends dx{constructor(){super(new px(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vh extends em{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new lE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class uE extends em{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Zo=-90,jo=1;class xp extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Vi(Zo,jo,e,t);r.layers=this.layers,this.add(r);const a=new Vi(Zo,jo,e,t);a.layers=this.layers,this.add(a);const l=new Vi(Zo,jo,e,t);l.layers=this.layers,this.add(l);const c=new Vi(Zo,jo,e,t);c.layers=this.layers,this.add(c);const f=new Vi(Zo,jo,e,t);f.layers=this.layers,this.add(f);const d=new Vi(Zo,jo,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,l,c,f]=t;for(const d of t)this.remove(d);if(e===or)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===bl)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,l,c,f,d,p]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(n,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(g,_,v),e.xr.enabled=E,n.texture.needsPMREMUpdate=!0}}class cE extends Vi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const N_=new Jt;class fE{constructor(e,t,n=0,r=1/0){this.ray=new Jv(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new qp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return N_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(N_),this}intersectObject(e,t=!0,n=[]){return yp(e,this,n,t),n.sort(D_),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)yp(e[r],this,n,t);return n.sort(D_),n}}function D_(s,e){return s.distance-e.distance}function yp(s,e,t,n){let r=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const a=s.children;for(let l=0,c=a.length;l<c;l++)yp(a[l],e,t,!0)}}function I_(s,e,t,n){const r=dE(n);switch(t){case zv:return s*e;case Gp:return s*e/r.components*r.byteLength;case Hp:return s*e/r.components*r.byteLength;case lo:return s*e*2/r.components*r.byteLength;case Vp:return s*e*2/r.components*r.byteLength;case Gv:return s*e*3/r.components*r.byteLength;case yr:return s*e*4/r.components*r.byteLength;case Wp:return s*e*4/r.components*r.byteLength;case Cc:case Rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bc:case Pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bh:case Gh:return Math.max(s,16)*Math.max(e,8)/4;case kh:case zh:return Math.max(s,8)*Math.max(e,8)/2;case Hh:case Vh:case Xh:case Yh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wh:case Fc:case qh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case jh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ep:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case tp:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case np:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ip:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case rp:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case sp:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case op:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ap:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case lp:case up:case cp:return Math.ceil(s/4)*Math.ceil(e/4)*16;case fp:case dp:return Math.ceil(s/4)*Math.ceil(e/4)*8;case kc:case hp:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dE(s){switch(s){case Ri:case Ov:return{byteLength:1,components:1};case Rl:case Fv:case wr:return{byteLength:2,components:1};case Bp:case zp:return{byteLength:2,components:4};case Er:case kp:case sr:return{byteLength:4,components:1};case kv:case Bv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Op}}));typeof window<"u"&&(window.__THREE__?Mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Op);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mx(){let s=null,e=!1,t=null,n=null;function r(a,l){n=s.requestAnimationFrame(r),t(a,l)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(r),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function hE(s){const e=new WeakMap;function t(c,f){const d=c.array,p=c.usage,g=d.byteLength,_=s.createBuffer();s.bindBuffer(f,_),s.bufferData(f,d,p),c.onUploadCallback();let v;if(d instanceof Float32Array)v=s.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)v=s.HALF_FLOAT;else if(d instanceof Uint16Array)c.isFloat16BufferAttribute?v=s.HALF_FLOAT:v=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=s.SHORT;else if(d instanceof Uint32Array)v=s.UNSIGNED_INT;else if(d instanceof Int32Array)v=s.INT;else if(d instanceof Int8Array)v=s.BYTE;else if(d instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:g}}function n(c,f,d){const p=f.array,g=f.updateRanges;if(s.bindBuffer(d,c),g.length===0)s.bufferSubData(d,0,p);else{g.sort((v,E)=>v.start-E.start);let _=0;for(let v=1;v<g.length;v++){const E=g[_],M=g[v];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++_,g[_]=M)}g.length=_+1;for(let v=0,E=g.length;v<E;v++){const M=g[v];s.bufferSubData(d,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const f=e.get(c);f&&(s.deleteBuffer(f.buffer),e.delete(c))}function l(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const d=e.get(c);if(d===void 0)e.set(c,t(c,f));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,f),d.version=c.version}}return{get:r,remove:a,update:l}}var pE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mE=`#ifdef USE_ALPHAHASH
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
#endif`,gE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_E=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yE=`#ifdef USE_AOMAP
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
#endif`,SE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ME=`#ifdef USE_BATCHING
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
#endif`,EE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,CE=`#ifdef USE_IRIDESCENCE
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
#endif`,RE=`#ifdef USE_BUMPMAP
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
#endif`,bE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,PE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,DE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,IE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,UE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,OE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,FE=`#define PI 3.141592653589793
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
} // validated`,kE=`vec3 transformedNormal = objectNormal;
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
#endif`,BE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,GE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,HE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VE="gl_FragColor = linearToOutputTexel( gl_FragColor );",WE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,XE=`#ifdef USE_ENVMAP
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
#endif`,YE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qE=`#ifdef USE_ENVMAP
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
#endif`,KE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$E=`#ifdef USE_ENVMAP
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
#endif`,JE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ZE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,QE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ew=`#ifdef USE_GRADIENTMAP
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
}`,tw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sw=`#ifdef USE_ENVMAP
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
#endif`,ow=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cw=`PhysicalMaterial material;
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
#endif`,fw=`uniform sampler2D dfgLUT;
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
}`,dw=`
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
#endif`,hw=`#if defined( RE_IndirectDiffuse )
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
#endif`,pw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_w=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ew=`#if defined( USE_POINTS_UV )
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
#endif`,ww=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Aw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bw=`#ifdef USE_MORPHTARGETS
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
#endif`,Pw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ow=`#ifdef USE_NORMALMAP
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
#endif`,Fw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ww=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$w=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jw=`float getShadowMask() {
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
}`,Qw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eT=`#ifdef USE_SKINNING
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
#endif`,tT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nT=`#ifdef USE_SKINNING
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
#endif`,iT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aT=`#ifdef USE_TRANSMISSION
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
#endif`,lT=`#ifdef USE_TRANSMISSION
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
#endif`,uT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pT=`uniform sampler2D t2D;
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
}`,mT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gT=`uniform float backgroundBlurriness;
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
}`,_T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xT=`#include <common>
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
}`,yT=`#if DEPTH_PACKING == 3200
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
}`,ST=`#define DISTANCE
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
}`,MT=`#define DISTANCE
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
}`,ET=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TT=`uniform float scale;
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
}`,AT=`uniform vec3 diffuse;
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
}`,CT=`#include <common>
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
}`,RT=`uniform vec3 diffuse;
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
}`,bT=`#define LAMBERT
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
}`,PT=`#define LAMBERT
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
}`,LT=`#define MATCAP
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
}`,NT=`#define MATCAP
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
}`,DT=`#define NORMAL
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
}`,IT=`#define NORMAL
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
}`,UT=`#define PHONG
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
}`,OT=`#define PHONG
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
}`,FT=`#define STANDARD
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
}`,kT=`#define STANDARD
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
}`,BT=`#define TOON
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
}`,zT=`#define TOON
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
}`,GT=`uniform float size;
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
}`,HT=`uniform vec3 diffuse;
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
}`,VT=`#include <common>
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
}`,WT=`uniform vec3 color;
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
}`,XT=`uniform float rotation;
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
}`,YT=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:pE,alphahash_pars_fragment:mE,alphamap_fragment:gE,alphamap_pars_fragment:_E,alphatest_fragment:vE,alphatest_pars_fragment:xE,aomap_fragment:yE,aomap_pars_fragment:SE,batching_pars_vertex:ME,batching_vertex:EE,begin_vertex:wE,beginnormal_vertex:TE,bsdfs:AE,iridescence_fragment:CE,bumpmap_pars_fragment:RE,clipping_planes_fragment:bE,clipping_planes_pars_fragment:PE,clipping_planes_pars_vertex:LE,clipping_planes_vertex:NE,color_fragment:DE,color_pars_fragment:IE,color_pars_vertex:UE,color_vertex:OE,common:FE,defaultnormal_vertex:kE,displacementmap_pars_vertex:BE,displacementmap_vertex:zE,emissivemap_fragment:GE,emissivemap_pars_fragment:HE,colorspace_fragment:VE,colorspace_pars_fragment:WE,envmap_fragment:XE,envmap_common_pars_fragment:YE,envmap_pars_fragment:qE,envmap_pars_vertex:KE,envmap_physical_pars_fragment:sw,envmap_vertex:$E,fog_vertex:JE,fog_pars_vertex:ZE,fog_fragment:jE,fog_pars_fragment:QE,gradientmap_pars_fragment:ew,lightmap_pars_fragment:tw,lights_lambert_fragment:nw,lights_lambert_pars_fragment:iw,lights_pars_begin:rw,lights_toon_fragment:ow,lights_toon_pars_fragment:aw,lights_phong_fragment:lw,lights_phong_pars_fragment:uw,lights_physical_fragment:cw,lights_physical_pars_fragment:fw,lights_fragment_begin:dw,lights_fragment_maps:hw,lights_fragment_end:pw,lightprobes_pars_fragment:mw,logdepthbuf_fragment:gw,logdepthbuf_pars_fragment:_w,logdepthbuf_pars_vertex:vw,logdepthbuf_vertex:xw,map_fragment:yw,map_pars_fragment:Sw,map_particle_fragment:Mw,map_particle_pars_fragment:Ew,metalnessmap_fragment:ww,metalnessmap_pars_fragment:Tw,morphinstance_vertex:Aw,morphcolor_vertex:Cw,morphnormal_vertex:Rw,morphtarget_pars_vertex:bw,morphtarget_vertex:Pw,normal_fragment_begin:Lw,normal_fragment_maps:Nw,normal_pars_fragment:Dw,normal_pars_vertex:Iw,normal_vertex:Uw,normalmap_pars_fragment:Ow,clearcoat_normal_fragment_begin:Fw,clearcoat_normal_fragment_maps:kw,clearcoat_pars_fragment:Bw,iridescence_pars_fragment:zw,opaque_fragment:Gw,packing:Hw,premultiplied_alpha_fragment:Vw,project_vertex:Ww,dithering_fragment:Xw,dithering_pars_fragment:Yw,roughnessmap_fragment:qw,roughnessmap_pars_fragment:Kw,shadowmap_pars_fragment:$w,shadowmap_pars_vertex:Jw,shadowmap_vertex:Zw,shadowmask_pars_fragment:jw,skinbase_vertex:Qw,skinning_pars_vertex:eT,skinning_vertex:tT,skinnormal_vertex:nT,specularmap_fragment:iT,specularmap_pars_fragment:rT,tonemapping_fragment:sT,tonemapping_pars_fragment:oT,transmission_fragment:aT,transmission_pars_fragment:lT,uv_pars_fragment:uT,uv_pars_vertex:cT,uv_vertex:fT,worldpos_vertex:dT,background_vert:hT,background_frag:pT,backgroundCube_vert:mT,backgroundCube_frag:gT,cube_vert:_T,cube_frag:vT,depth_vert:xT,depth_frag:yT,distance_vert:ST,distance_frag:MT,equirect_vert:ET,equirect_frag:wT,linedashed_vert:TT,linedashed_frag:AT,meshbasic_vert:CT,meshbasic_frag:RT,meshlambert_vert:bT,meshlambert_frag:PT,meshmatcap_vert:LT,meshmatcap_frag:NT,meshnormal_vert:DT,meshnormal_frag:IT,meshphong_vert:UT,meshphong_frag:OT,meshphysical_vert:FT,meshphysical_frag:kT,meshtoon_vert:BT,meshtoon_frag:zT,points_vert:GT,points_frag:HT,shadow_vert:VT,shadow_frag:WT,sprite_vert:XT,sprite_frag:YT},Je={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},vr={basic:{uniforms:ii([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:ii([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:ii([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:ii([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:ii([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new kt(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:ii([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:ii([Je.points,Je.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:ii([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:ii([Je.common,Je.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:ii([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:ii([Je.sprite,Je.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:ii([Je.common,Je.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:ii([Je.lights,Je.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};vr.physical={uniforms:ii([vr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};const Mc={r:0,b:0,g:0},qT=new Jt,gx=new wt;gx.set(-1,0,0,0,1,0,0,0,1);function KT(s,e,t,n,r,a){const l=new kt(0);let c=r===!0?0:1,f,d,p=null,g=0,_=null;function v(C){let R=C.isScene===!0?C.background:null;if(R&&R.isTexture){const T=C.backgroundBlurriness>0;R=e.get(R,T)}return R}function E(C){let R=!1;const T=v(C);T===null?x(l,c):T&&T.isColor&&(x(T,1),R=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(s.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(C,R){const T=v(R);T&&T.isCubeTexture?(d===void 0&&(d=new Ce(new Ze(1,1,1),new co({name:"BackgroundCubeMaterial",uniforms:ma(vr.backgroundCube.uniforms),vertexShader:vr.backgroundCube.vertexShader,fragmentShader:vr.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,D,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=T,d.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(qT.makeRotationFromEuler(R.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(gx),d.material.toneMapped=Ft.getTransfer(T.colorSpace)!==qt,(p!==T||g!==T.version||_!==s.toneMapping)&&(d.material.needsUpdate=!0,p=T,g=T.version,_=s.toneMapping),d.layers.enableAll(),C.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(f===void 0&&(f=new Ce(new Kr(2,2),new co({name:"BackgroundMaterial",uniforms:ma(vr.background.uniforms),vertexShader:vr.background.vertexShader,fragmentShader:vr.background.fragmentShader,side:ao,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(f)),f.material.uniforms.t2D.value=T,f.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,f.material.toneMapped=Ft.getTransfer(T.colorSpace)!==qt,T.matrixAutoUpdate===!0&&T.updateMatrix(),f.material.uniforms.uvTransform.value.copy(T.matrix),(p!==T||g!==T.version||_!==s.toneMapping)&&(f.material.needsUpdate=!0,p=T,g=T.version,_=s.toneMapping),f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null))}function x(C,R){C.getRGB(Mc,fx(s)),t.buffers.color.setClear(Mc.r,Mc.g,Mc.b,R,a)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return l},setClearColor:function(C,R=1){l.set(C),c=R,x(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(C){c=C,x(l,c)},render:E,addToRenderList:M,dispose:y}}function $T(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},r=_(null);let a=r,l=!1;function c(B,H,$,k,Z){let ie=!1;const V=g(B,k,$,H);a!==V&&(a=V,d(a.object)),ie=v(B,k,$,Z),ie&&E(B,k,$,Z),Z!==null&&e.update(Z,s.ELEMENT_ARRAY_BUFFER),(ie||l)&&(l=!1,T(B,H,$,k),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function f(){return s.createVertexArray()}function d(B){return s.bindVertexArray(B)}function p(B){return s.deleteVertexArray(B)}function g(B,H,$,k){const Z=k.wireframe===!0;let ie=n[H.id];ie===void 0&&(ie={},n[H.id]=ie);const V=B.isInstancedMesh===!0?B.id:0;let j=ie[V];j===void 0&&(j={},ie[V]=j);let W=j[$.id];W===void 0&&(W={},j[$.id]=W);let J=W[Z];return J===void 0&&(J=_(f()),W[Z]=J),J}function _(B){const H=[],$=[],k=[];for(let Z=0;Z<t;Z++)H[Z]=0,$[Z]=0,k[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:$,attributeDivisors:k,object:B,attributes:{},index:null}}function v(B,H,$,k){const Z=a.attributes,ie=H.attributes;let V=0;const j=$.getAttributes();for(const W in j)if(j[W].location>=0){const U=Z[W];let ee=ie[W];if(ee===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(ee=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(ee=B.instanceColor)),U===void 0||U.attribute!==ee||ee&&U.data!==ee.data)return!0;V++}return a.attributesNum!==V||a.index!==k}function E(B,H,$,k){const Z={},ie=H.attributes;let V=0;const j=$.getAttributes();for(const W in j)if(j[W].location>=0){let U=ie[W];U===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(U=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(U=B.instanceColor));const ee={};ee.attribute=U,U&&U.data&&(ee.data=U.data),Z[W]=ee,V++}a.attributes=Z,a.attributesNum=V,a.index=k}function M(){const B=a.newAttributes;for(let H=0,$=B.length;H<$;H++)B[H]=0}function x(B){y(B,0)}function y(B,H){const $=a.newAttributes,k=a.enabledAttributes,Z=a.attributeDivisors;$[B]=1,k[B]===0&&(s.enableVertexAttribArray(B),k[B]=1),Z[B]!==H&&(s.vertexAttribDivisor(B,H),Z[B]=H)}function C(){const B=a.newAttributes,H=a.enabledAttributes;for(let $=0,k=H.length;$<k;$++)H[$]!==B[$]&&(s.disableVertexAttribArray($),H[$]=0)}function R(B,H,$,k,Z,ie,V){V===!0?s.vertexAttribIPointer(B,H,$,Z,ie):s.vertexAttribPointer(B,H,$,k,Z,ie)}function T(B,H,$,k){M();const Z=k.attributes,ie=$.getAttributes(),V=H.defaultAttributeValues;for(const j in ie){const W=ie[j];if(W.location>=0){let J=Z[j];if(J===void 0&&(j==="instanceMatrix"&&B.instanceMatrix&&(J=B.instanceMatrix),j==="instanceColor"&&B.instanceColor&&(J=B.instanceColor)),J!==void 0){const U=J.normalized,ee=J.itemSize,be=e.get(J);if(be===void 0)continue;const te=be.buffer,we=be.type,Te=be.bytesPerElement,Ne=we===s.INT||we===s.UNSIGNED_INT||J.gpuType===kp;if(J.isInterleavedBufferAttribute){const ye=J.data,Xe=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,At=J.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)y(W.location+nt,ye.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let nt=0;nt<W.locationSize;nt++)x(W.location+nt);s.bindBuffer(s.ARRAY_BUFFER,te);for(let nt=0;nt<W.locationSize;nt++)R(W.location+nt,ee/W.locationSize,we,U,Xe*Te,(At+ee/W.locationSize*nt)*Te,Ne)}else{if(J.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)y(W.location+ye,J.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ye=0;ye<W.locationSize;ye++)x(W.location+ye);s.bindBuffer(s.ARRAY_BUFFER,te);for(let ye=0;ye<W.locationSize;ye++)R(W.location+ye,ee/W.locationSize,we,U,ee*Te,ee/W.locationSize*ye*Te,Ne)}}else if(V!==void 0){const U=V[j];if(U!==void 0)switch(U.length){case 2:s.vertexAttrib2fv(W.location,U);break;case 3:s.vertexAttrib3fv(W.location,U);break;case 4:s.vertexAttrib4fv(W.location,U);break;default:s.vertexAttrib1fv(W.location,U)}}}}C()}function L(){O();for(const B in n){const H=n[B];for(const $ in H){const k=H[$];for(const Z in k){const ie=k[Z];for(const V in ie)p(ie[V].object),delete ie[V];delete k[Z]}}delete n[B]}}function D(B){if(n[B.id]===void 0)return;const H=n[B.id];for(const $ in H){const k=H[$];for(const Z in k){const ie=k[Z];for(const V in ie)p(ie[V].object),delete ie[V];delete k[Z]}}delete n[B.id]}function w(B){for(const H in n){const $=n[H];for(const k in $){const Z=$[k];if(Z[B.id]===void 0)continue;const ie=Z[B.id];for(const V in ie)p(ie[V].object),delete ie[V];delete Z[B.id]}}}function A(B){for(const H in n){const $=n[H],k=B.isInstancedMesh===!0?B.id:0,Z=$[k];if(Z!==void 0){for(const ie in Z){const V=Z[ie];for(const j in V)p(V[j].object),delete V[j];delete Z[ie]}delete $[k],Object.keys($).length===0&&delete n[H]}}}function O(){I(),l=!0,a!==r&&(a=r,d(a.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:O,resetDefaultState:I,dispose:L,releaseStatesOfGeometry:D,releaseStatesOfObject:A,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:x,disableUnusedAttributes:C}}function JT(s,e,t){let n;function r(f){n=f}function a(f,d){s.drawArrays(n,f,d),t.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawArraysInstanced(n,f,d,p),t.update(d,n,p))}function c(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,d,0,p);let _=0;for(let v=0;v<p;v++)_+=d[v];t.update(_,n,1)}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function ZT(s,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(w){return!(w!==yr&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(w){const A=w===wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Ri&&w!==sr&&!A&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function f(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const p=f(d);p!==d&&(Mt("WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);const g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),C=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=s.getParameter(s.MAX_SAMPLES),D=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:l,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:v,maxVertexTextures:E,maxTextureSize:M,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:C,maxVaryings:R,maxFragmentUniforms:T,maxSamples:L,samples:D}}function jT(s){const e=this;let t=null,n=0,r=!1,a=!1;const l=new xs,c=new wt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const v=g.length!==0||_||n!==0||r;return r=_,n=g.length,v},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,_){t=p(g,_,0)},this.setState=function(g,_,v){const E=g.clippingPlanes,M=g.clipIntersection,x=g.clipShadows,y=s.get(g);if(!r||E===null||E.length===0||a&&!x)a?p(null):d();else{const C=a?0:n,R=C*4;let T=y.clippingState||null;f.value=T,T=p(E,_,R,v);for(let L=0;L!==R;++L)T[L]=t[L];y.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=C}};function d(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(g,_,v,E){const M=g!==null?g.length:0;let x=null;if(M!==0){if(x=f.value,E!==!0||x===null){const y=v+M*4,C=_.matrixWorldInverse;c.getNormalMatrix(C),(x===null||x.length<y)&&(x=new Float32Array(y));for(let R=0,T=v;R!==M;++R,T+=4)l.copy(g[R]).applyMatrix4(C,c),l.normal.toArray(x,T),x[T+3]=l.constant}f.value=x,f.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}class tm extends Mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new jv(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ze(5,5,5),a=new co({name:"CubemapFromEquirect",uniforms:ma(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pi,blending:oa});a.uniforms.tEquirect.value=t;const l=new Ce(r,a),c=t.minFilter;return t.minFilter===Ss&&(t.minFilter=hi),new xp(1,10,this).update(e,l),t.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const a=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,r);e.setRenderTarget(a)}}const U_=256,QT=3,eA=20,_x=256,vx=16,tA=3,nA=new ne,iA=new kt;class Vc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xp(1,10,null),this._boxMesh=new Ce(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){const{size:l=256,position:c=nA}=a,f=this._renderer;this._setSize(l);const d=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);const g=f.autoClear,_=f.autoClearColor,v=f.autoClearDepth,E=f.autoClearStencil,M=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,M===null&&(e.background=f.getClearColor(iA));const x=new xp(n,r,p);return x.position.copy(c),x.update(f,e),f.autoClear=g,f.autoClearColor=_,f.autoClearDepth=v,f.autoClearStencil=E,e.background=M,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(U_,KM(e))}_fromTexture(e,t){e.mapping===fa||e.mapping===Cl?this._setSize(e.image.length===0?U_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=O_(e,!1,!1),n=Math.log2(e)-QT;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=O_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const l=e.width>>t;e.viewport.set(0,0,l,l),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fa||e.mapping===Cl?(this._cubemapMaterial===null&&(this._cubemapMaterial=k_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=F_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rA(),this._integrationMaterial=sA());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/vx);for(let l=0;l<=n;l++){const c=Vc.lodToRoughness(l,n);if(l>n-tA)a.roughness.value=c,this._renderCube(e,l,this._integrationMaterial);else{const f=c>0?Math.log2(t)+.5*Math.log2(6/(_x*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=f,this._renderCube(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=oA());const n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}}function O_(s,e,t){return new tm(s,{minFilter:Ss,generateMipmaps:e,type:wr,colorSpace:Bc,depthBuffer:t})}function Yl(s,e,t){return new co({name:s,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:pi,blending:oa,depthTest:!1,depthWrite:!1})}function rA(){return Yl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_x}u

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
	`)}function sA(){return Yl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vx}},`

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
	`)}function oA(){return Yl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eA}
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
	`)}function F_(){return Yl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function k_(){return Yl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function aA(s){let e=new WeakMap,t=new WeakMap,n=null;function r(_,v=!1){return _==null?null:v?l(_):a(_)}function a(_){if(_&&_.isTexture){const v=_.mapping;if(v===Hd||v===Vd)if(e.has(_)){const E=e.get(_).texture;return c(E,_.mapping)}else{const E=_.image;if(E&&E.height>0){const M=new tm(E.height);return M.fromEquirectangularTexture(s,_),e.set(_,M),_.addEventListener("dispose",d),c(M.texture,_.mapping)}else return null}}return _}function l(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const v=_.mapping,E=v===Hd||v===Vd,M=v===fa||v===Cl;if(E||M){let x=t.get(_);const y=x!==void 0?x.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==y)return n===null&&(n=new Vc(s)),x=E?n.fromEquirectangular(_,x):n.fromCubemap(_,x),x.texture.pmremVersion=_.pmremVersion,t.set(_,x),x.texture;if(x!==void 0)return x.texture;{const C=_.image;return E&&C&&C.height>0||M&&C&&f(C)?(n===null&&(n=new Vc(s)),x=E?n.fromEquirectangular(_):n.fromCubemap(_),x.texture.pmremVersion=_.pmremVersion,t.set(_,x),_.addEventListener("dispose",p),x.texture):null}}}return _}function c(_,v){return v===Hd?_.mapping=fa:v===Vd&&(_.mapping=Cl),_}function f(_){let v=0;const E=6;for(let M=0;M<E;M++)_[M]!==void 0&&v++;return v===E}function d(_){const v=_.target;v.removeEventListener("dispose",d);const E=e.get(v);E!==void 0&&(e.delete(v),E.dispose())}function p(_){const v=_.target;v.removeEventListener("dispose",p);const E=t.get(v);E!==void 0&&(t.delete(v),E.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:g}}function lA(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=s.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Lc("WebGLRenderer: "+n+" extension not supported."),r}}}function uA(s,e,t,n){const r={},a=new WeakMap,l=new FinalizationRegistry(E=>delete r[E]);function c(E){f(E.target)}function f(E){E.index!==null&&e.remove(E.index);for(const x in E.attributes)e.remove(E.attributes[x]);E.removeEventListener("dispose",c),delete r[E.id],l.unregister(E);const M=a.get(E);M&&(e.remove(M),a.delete(E)),n.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function d(E,M){return r[M.id]!==void 0||(M.addEventListener("dispose",c),r[M.id]=new WeakRef(M),l.register(M,M.id,M),t.memory.geometries++),M}function p(E){const M=E.attributes;for(const x in M)e.update(M[x],s.ARRAY_BUFFER)}function g(E){const M=E.index,x=E.attributes.position;let y=0;if(x===void 0)return;const C=M!==null?M.array.length:x.array.length/3-1,R=x.count>=65535?$v:Kv,T=new R(Math.ceil(C/3)*6,1),L=T.array;if(M!==null){const w=M.array;y=M.version;for(let A=0,O=0;A<C;A+=3){const I=w[A+0],B=w[A+1],H=w[A+2];L[O++]=I,L[O++]=B,L[O++]=B,L[O++]=H,L[O++]=H,L[O++]=I}}else{y=x.version;for(let w=0,A=0;w<C;w+=3){const O=w+0,I=w+1,B=w+2;L[A++]=O,L[A++]=I,L[A++]=I,L[A++]=B,L[A++]=B,L[A++]=O}}T.version=y;const D=a.get(E);D&&e.remove(D),a.set(E,T)}function _(E){const M=a.get(E);if(M){const x=E.index;x!==null&&M.version<x.version&&g(E)}else g(E);return a.get(E)}function v(){for(const E in r){const M=r[E].deref();M!==void 0&&f(M)}}return{get:d,update:p,getWireframeAttribute:_,dispose:v}}function cA(s,e,t){let n;function r(g){n=g}let a,l;function c(g){a=g.type,l=g.bytesPerElement}function f(g,_){s.drawElements(n,_,a,g*l),t.update(_,n,1)}function d(g,_,v){v!==0&&(s.drawElementsInstanced(n,_,a,g*l,v),t.update(_,n,v))}function p(g,_,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,a,g,0,v);let M=0;for(let x=0;x<v;x++)M+=_[x];t.update(M,n,1)}this.setMode=r,this.setIndex=c,this.render=f,this.renderInstances=d,this.renderMultiDraw=p}function fA(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,l,c){switch(t.calls++,l){case s.TRIANGLES:t.triangles+=c*(a/3);break;case s.LINES:t.lines+=c*(a/2);break;case s.LINE_STRIP:t.lines+=c*(a-1);break;case s.LINE_LOOP:t.lines+=c*a;break;case s.POINTS:t.points+=c*a;break;default:Gt("WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function dA(s,e,t){const n=new WeakMap,r=new hn;function a(l,c,f){const d=l.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=p!==void 0?p.length:0;let _=n.get(c);if(_===void 0||_.count!==g){let I=function(){A.dispose(),n.delete(c),c.removeEventListener("dispose",I)};var v=I;_!==void 0&&_.texture.dispose();const E=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],C=c.morphAttributes.normal||[],R=c.morphAttributes.color||[];let T=0;E===!0&&(T=1),M===!0&&(T=2),x===!0&&(T=3);let L=c.attributes.position.count*T,D=1;L>e.maxTextureSize&&(D=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const w=new Float32Array(L*D*4*g),A=new Yv(w,L,D,g);A.type=sr,A.needsUpdate=!0;const O=T*4;for(let B=0;B<g;B++){const H=y[B],$=C[B],k=R[B],Z=L*D*4*B;for(let ie=0;ie<H.count;ie++){const V=ie*O;E===!0&&(r.fromBufferAttribute(H,ie),w[Z+V+0]=r.x,w[Z+V+1]=r.y,w[Z+V+2]=r.z,w[Z+V+3]=0),M===!0&&(r.fromBufferAttribute($,ie),w[Z+V+4]=r.x,w[Z+V+5]=r.y,w[Z+V+6]=r.z,w[Z+V+7]=0),x===!0&&(r.fromBufferAttribute(k,ie),w[Z+V+8]=r.x,w[Z+V+9]=r.y,w[Z+V+10]=r.z,w[Z+V+11]=k.itemSize===4?r.w:1)}}_={count:g,texture:A,size:new $e(L,D)},n.set(c,_),c.addEventListener("dispose",I)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",l.morphTexture,t);else{let E=0;for(let x=0;x<d.length;x++)E+=d[x];const M=c.morphTargetsRelative?1:1-E;f.getUniforms().setValue(s,"morphTargetBaseInfluence",M),f.getUniforms().setValue(s,"morphTargetInfluences",d)}f.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:a}}function hA(s,e,t,n,r){let a=new WeakMap;function l(d){const p=r.render.frame,g=d.geometry,_=e.get(d,g);if(a.get(_)!==p&&(e.update(_),a.set(_,p)),d.isInstancedMesh&&(d.hasEventListener("dispose",f)===!1&&d.addEventListener("dispose",f),a.get(d)!==p&&(t.update(d.instanceMatrix,s.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,s.ARRAY_BUFFER),a.set(d,p))),d.isSkinnedMesh){const v=d.skeleton;a.get(v)!==p&&(v.update(),a.set(v,p))}return _}function c(){a=new WeakMap}function f(d){const p=d.target;p.removeEventListener("dispose",f),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:c}}const pA={[bv]:"LINEAR_TONE_MAPPING",[Pv]:"REINHARD_TONE_MAPPING",[Lv]:"CINEON_TONE_MAPPING",[Fp]:"ACES_FILMIC_TONE_MAPPING",[Dv]:"AGX_TONE_MAPPING",[Iv]:"NEUTRAL_TONE_MAPPING",[Nv]:"CUSTOM_TONE_MAPPING"};function mA(s,e,t,n,r,a){const l=new Mr(e,t,{type:s,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let c=null,f=null,d=null;const p=new Yi;p.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Mn([0,2,0,0,2,0],2));const g=new iE({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new Ce(p,g),v=new px(-1,1,1,-1,0,1);let E=null,M=null,x=!1,y,C=null,R=[],T=!1;this.setSize=function(L,D){l.setSize(L,D),c!==null&&c.setSize(L,D),f!==null&&f.setSize(L,D);for(let w=0;w<R.length;w++){const A=R[w];A.setSize&&A.setSize(L,D)}},this.setEffects=function(L){R=L,T=R.length>0&&R[0].isRenderPass===!0;const D=l.width,w=l.height;R.length>0&&c===null&&(c=new Mr(D,w,{type:wr,depthBuffer:!1,stencilBuffer:!1}),f=new Mr(D,w,{type:wr,depthBuffer:!1,stencilBuffer:!1}));const A=r===!0&&R.some(O=>O.needsDepthTexture===!0);A!==(l.depthTexture!==null)&&(A===!0&&d===null&&(d=new ha(D,w),a===!0&&(d.format=Ms,d.type=da)),l.dispose(),l.depthTexture=A?d:null,l.resolveDepthBuffer=A,l.storeMultisampledDepthBuffer=A);for(let O=0;O<R.length;O++){const I=R[O];I.setSize&&I.setSize(D,w),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(d)}},this.begin=function(L,D){if(x||L.toneMapping===Wr&&R.length===0)return!1;if(C=D,D!==null){const w=D.width,A=D.height;(l.width!==w||l.height!==A)&&this.setSize(w,A)}return T===!1&&L.setRenderTarget(l),y=L.toneMapping,L.toneMapping=Wr,!0},this.hasRenderPass=function(){return T},this.end=function(L,D){L.toneMapping=y,x=!0;let w=l,A=c;for(let O=0;O<R.length;O++){const I=R[O];I.enabled!==!1&&(I.render(L,A,w,D),I.needsSwap!==!1&&(w=A,A=A===c?f:c))}if(E!==L.outputColorSpace||M!==L.toneMapping){E=L.outputColorSpace,M=L.toneMapping,g.defines={},Ft.getTransfer(E)===qt&&(g.defines.SRGB_TRANSFER="");const O=pA[M];O&&(g.defines[O]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=w.texture,L.setRenderTarget(C),L.render(_,v),C=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){l.dispose(),c!==null&&c.dispose(),f!==null&&f.dispose(),p.dispose(),g.dispose()}}const xx=new Qn,yx=new ha(1,1),Sx=new ex(1),Mx=new Yv,Ex=new n1,wx=new jv,B_=[],z_=[],G_=new Float32Array(16),H_=new Float32Array(9),V_=new Float32Array(4);function Ea(s,e,t){const n=s[0];if(n<=0||n>0)return s;const r=e*t;let a=B_[r];if(a===void 0&&(a=new Float32Array(r),B_[r]=a),e!==0){n.toArray(a,0);for(let l=1,c=0;l!==e;++l)c+=t,s[l].toArray(a,c)}return a}function Nn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ef(s,e){let t=z_[e];t===void 0&&(t=new Int32Array(e),z_[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function gA(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function _A(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;s.uniform2fv(this.addr,e),Dn(t,e)}}function vA(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;s.uniform3fv(this.addr,e),Dn(t,e)}}function xA(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;s.uniform4fv(this.addr,e),Dn(t,e)}}function yA(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Nn(t,n))return;V_.set(n),s.uniformMatrix2fv(this.addr,!1,V_),Dn(t,n)}}function SA(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Nn(t,n))return;H_.set(n),s.uniformMatrix3fv(this.addr,!1,H_),Dn(t,n)}}function MA(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Nn(t,n))return;G_.set(n),s.uniformMatrix4fv(this.addr,!1,G_),Dn(t,n)}}function EA(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function wA(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;s.uniform2iv(this.addr,e),Dn(t,e)}}function TA(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;s.uniform3iv(this.addr,e),Dn(t,e)}}function AA(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;s.uniform4iv(this.addr,e),Dn(t,e)}}function CA(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function RA(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;s.uniform2uiv(this.addr,e),Dn(t,e)}}function bA(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;s.uniform3uiv(this.addr,e),Dn(t,e)}}function PA(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;s.uniform4uiv(this.addr,e),Dn(t,e)}}function tf(s){return s.version===0&&(s.compareFunction=Wv,s.needsUpdate=!0),s}function LA(s,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r);let a;this.type===s.SAMPLER_2D_SHADOW?a=tf(yx):a=xx,t.setTexture2D(e||a,r)}function NA(s,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ex,r)}function DA(s,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=tf(Sx):a=wx,t.setTextureCube(e||a,r)}function IA(s,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Mx,r)}function UA(s){switch(s){case 5126:return gA;case 35664:return _A;case 35665:return vA;case 35666:return xA;case 35674:return yA;case 35675:return SA;case 35676:return MA;case 5124:case 35670:return EA;case 35667:case 35671:return wA;case 35668:case 35672:return TA;case 35669:case 35673:return AA;case 5125:return CA;case 36294:return RA;case 36295:return bA;case 36296:return PA;case 35678:case 36198:case 36298:case 36306:case 35682:return LA;case 35679:case 36299:case 36307:return NA;case 35680:case 36300:case 36308:case 36293:return DA;case 36289:case 36303:case 36311:case 36292:return IA}}function OA(s,e){s.uniform1fv(this.addr,e)}function FA(s,e){const t=Ea(e,this.size,2);s.uniform2fv(this.addr,t)}function kA(s,e){const t=Ea(e,this.size,3);s.uniform3fv(this.addr,t)}function BA(s,e){const t=Ea(e,this.size,4);s.uniform4fv(this.addr,t)}function zA(s,e){const t=Ea(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function GA(s,e){const t=Ea(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function HA(s,e){const t=Ea(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function VA(s,e){s.uniform1iv(this.addr,e)}function WA(s,e){s.uniform2iv(this.addr,e)}function XA(s,e){s.uniform3iv(this.addr,e)}function YA(s,e){s.uniform4iv(this.addr,e)}function qA(s,e){s.uniform1uiv(this.addr,e)}function KA(s,e){s.uniform2uiv(this.addr,e)}function $A(s,e){s.uniform3uiv(this.addr,e)}function JA(s,e){s.uniform4uiv(this.addr,e)}function ZA(s,e,t){const n=this.cache,r=e.length,a=ef(t,r);Nn(n,a)||(s.uniform1iv(this.addr,a),Dn(n,a));let l;this.type===s.SAMPLER_2D_SHADOW?l=tf(yx):l=xx;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||l,a[c])}function jA(s,e,t){const n=this.cache,r=e.length,a=ef(t,r);Nn(n,a)||(s.uniform1iv(this.addr,a),Dn(n,a));for(let l=0;l!==r;++l)t.setTexture3D(e[l]||Ex,a[l])}function QA(s,e,t){const n=this.cache,r=e.length,a=ef(t,r);Nn(n,a)||(s.uniform1iv(this.addr,a),Dn(n,a));let l;this.type===s.SAMPLER_CUBE_SHADOW?l=tf(Sx):l=wx;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||l,a[c])}function eC(s,e,t){const n=this.cache,r=e.length,a=ef(t,r);Nn(n,a)||(s.uniform1iv(this.addr,a),Dn(n,a));for(let l=0;l!==r;++l)t.setTexture2DArray(e[l]||Mx,a[l])}function tC(s){switch(s){case 5126:return OA;case 35664:return FA;case 35665:return kA;case 35666:return BA;case 35674:return zA;case 35675:return GA;case 35676:return HA;case 5124:case 35670:return VA;case 35667:case 35671:return WA;case 35668:case 35672:return XA;case 35669:case 35673:return YA;case 5125:return qA;case 36294:return KA;case 36295:return $A;case 36296:return JA;case 35678:case 36198:case 36298:case 36306:case 35682:return ZA;case 35679:case 36299:case 36307:return jA;case 35680:case 36300:case 36308:case 36293:return QA;case 36289:case 36303:case 36311:case 36292:return eC}}class nC{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=UA(t.type)}}class iC{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tC(t.type)}}class rC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,l=r.length;a!==l;++a){const c=r[a];c.setValue(e,t[c.id],n)}}}const xh=/(\w+)(\])?(\[|\.)?/g;function W_(s,e){s.seq.push(e),s.map[e.id]=e}function sC(s,e,t){const n=s.name,r=n.length;for(xh.lastIndex=0;;){const a=xh.exec(n),l=xh.lastIndex;let c=a[1];const f=a[2]==="]",d=a[3];if(f&&(c=c|0),d===void 0||d==="["&&l+2===r){W_(t,d===void 0?new nC(c,s,e):new iC(c,s,e));break}else{let g=t.map[c];g===void 0&&(g=new rC(c),W_(t,g)),t=g}}}class Nc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){const c=e.getActiveUniform(t,l),f=e.getUniformLocation(t,c.name);sC(c,f,this)}const r=[],a=[];for(const l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(l):a.push(l);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,l=t.length;a!==l;++a){const c=t[a],f=n[c.id];f.needsUpdate!==!1&&c.setValue(e,f.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const l=e[r];l.id in t&&n.push(l)}return n}}function X_(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const oC=37297;let aC=0;function lC(s,e){const t=s.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let l=r;l<a;l++){const c=l+1;n.push(`${c===e?">":" "} ${c}: ${t[l]}`)}return n.join(`
`)}const Y_=new wt;function uC(s){Ft._getMatrix(Y_,Ft.workingColorSpace,s);const e=`mat3( ${Y_.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(s)){case zc:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return Mt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function q_(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+lC(s.getShaderSource(e),c)}else return a}function cC(s,e){const t=uC(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fC={[bv]:"Linear",[Pv]:"Reinhard",[Lv]:"Cineon",[Fp]:"ACESFilmic",[Dv]:"AgX",[Iv]:"Neutral",[Nv]:"Custom"};function dC(s,e){const t=fC[e];return t===void 0?(Mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ec=new ne;function hC(){Ft.getLuminanceCoefficients(Ec);const s=Ec.x.toFixed(4),e=Ec.y.toFixed(4),t=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pC(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function mC(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gC(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=s.getActiveAttrib(e,r),l=a.name;let c=1;a.type===s.FLOAT_MAT2&&(c=2),a.type===s.FLOAT_MAT3&&(c=3),a.type===s.FLOAT_MAT4&&(c=4),t[l]={type:a.type,location:s.getAttribLocation(e,l),locationSize:c}}return t}function gl(s){return s!==""}function K_(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $_(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _C=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sp(s){return s.replace(_C,vC)}function vC(s,e){const t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sp(t)}const xC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J_(s){return s.replace(xC,yC)}function yC(s,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Z_(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const SC={[Ac]:"SHADOWMAP_TYPE_PCF",[pl]:"SHADOWMAP_TYPE_VSM"};function MC(s){return SC[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const EC={[Cl]:"ENVMAP_MODE_REFRACTION"};function wC(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":EC[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const TC={[Rv]:"ENVMAP_BLENDING_MULTIPLY",[LM]:"ENVMAP_BLENDING_MIX",[NM]:"ENVMAP_BLENDING_ADD"};function AC(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":TC[s.combine]||"ENVMAP_BLENDING_NONE"}function CC(s,e,t,n){const r=s.getContext(),a=t.defines;let l=t.vertexShader,c=t.fragmentShader;const f=MC(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=wC(t),g=AC(t),_=pC(t),v=mC(a),E=r.createProgram();let M,x,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(gl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(gl).join(`
`),x.length>0&&(x+=`
`)):(M=[Z_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),x=[Z_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wr?"#define TONE_MAPPING":"",t.toneMapping!==Wr?Rt.tonemapping_pars_fragment:"",t.toneMapping!==Wr?dC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,cC("linearToOutputTexel",t.outputColorSpace),hC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gl).join(`
`)),l=Sp(l),l=K_(l,t),l=$_(l,t),c=Sp(c),c=K_(c,t),c=$_(c,t),l=J_(l),c=J_(c),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,M=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===e_?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===e_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const C=y+M+l,R=y+x+c,T=X_(r,r.VERTEX_SHADER,C),L=X_(r,r.FRAGMENT_SHADER,R);r.attachShader(E,T),r.attachShader(E,L),t.index0AttributeName!==void 0?r.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(E,0,"position"),r.linkProgram(E);function D(I){if(s.debug.checkShaderErrors){const B=r.getProgramInfoLog(E)||"",H=r.getShaderInfoLog(T)||"",$=r.getShaderInfoLog(L)||"",k=B.trim(),Z=H.trim(),ie=$.trim();let V=!0,j=!0;if(r.getProgramParameter(E,r.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,E,T,L);else{const W=q_(r,T,"vertex"),J=q_(r,L,"fragment");Gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(E,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+W+`
`+J)}else k!==""?Mt("WebGLProgram: Program Info Log:",k):(Z===""||ie==="")&&(j=!1);j&&(I.diagnostics={runnable:V,programLog:k,vertexShader:{log:Z,prefix:M},fragmentShader:{log:ie,prefix:x}})}r.deleteShader(T),r.deleteShader(L),w=new Nc(r,E),A=gC(r,E)}let w;this.getUniforms=function(){return w===void 0&&D(this),w};let A;this.getAttributes=function(){return A===void 0&&D(this),A};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(E,oC)),O},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aC++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=T,this.fragmentShader=L,this}let RC=0;class bC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new PC(e),t.set(e,n)),n}}class PC{constructor(e){this.id=RC++,this.code=e,this.usedTimes=0}}function LC(s){return s===lo||s===Fc||s===kc}function NC(s,e,t,n,r,a){const l=new qp,c=new bC,f=new Set,d=[],p=new Map,g=n.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return f.add(w),w===0?"uv":`uv${w}`}function E(w,A,O,I,B,H){const $=I.fog,k=B.geometry,Z=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?I.environment:null,ie=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,V=e.get(w.envMap||Z,ie),j=_[w.type];let W=n.precision;w.precision!==null&&(W=n.getMaxPrecision(w.precision),W!==w.precision&&Mt("WebGLProgram.getParameters:",w.precision,"not supported, using",W,"instead."));const J=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,U=J!==void 0?J.length:0;let ee=0;k.morphAttributes.position!==void 0&&(ee=1),k.morphAttributes.normal!==void 0&&(ee=2),k.morphAttributes.color!==void 0&&(ee=3);let be,te,we,Te;if(j){const Ke=vr[j];be=Ke.vertexShader,te=Ke.fragmentShader}else{be=w.vertexShader,te=w.fragmentShader;const Ke=c.getVertexShaderStage(w),Ut=c.getFragmentShaderStage(w);c.update(w,Ke,Ut),we=Ke.id,Te=Ut.id}const Ne=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),Xe=B.isInstancedMesh===!0,At=B.isBatchedMesh===!0,nt=!!w.map,xt=!!w.matcap,he=!!V,le=he&&V.isPMREMTexture===!0,ve=!!w.aoMap,ge=!!w.lightMap,xe=!!w.bumpMap&&w.wireframe===!1,Se=!!w.normalMap,Ye=!!w.displacementMap,Ge=!!w.emissiveMap,ht=!!w.metalnessMap,lt=!!w.roughnessMap,bt=w.anisotropy>0,K=w.clearcoat>0,Qt=w.diffuseRoughness>0,Et=w.dispersion>0,Nt=w.retroreflectivity>0,Oe=w.iridescence>0,Kt=w.sheen>0,ft=w.transmission>0,mt=bt&&!!w.anisotropyMap,F=K&&!!w.clearcoatMap,b=K&&!!w.clearcoatNormalMap,se=K&&!!w.clearcoatRoughnessMap,Ee=Qt&&!!w.diffuseRoughnessMap,pe=Oe&&!!w.iridescenceMap,Ae=Oe&&!!w.iridescenceThicknessMap,Ie=Kt&&!!w.sheenColorMap,me=Kt&&!!w.sheenRoughnessMap,fe=!!w.specularMap,Pe=!!w.specularColorMap,G=!!w.specularIntensityMap,Me=ft&&!!w.transmissionMap,_e=ft&&!!w.thicknessMap,He=!!w.gradientMap,Fe=!!w.alphaMap,ze=w.alphaTest>0,ut=!!w.alphaHash,Tt=!!w.extensions;let De=Wr;w.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(De=s.toneMapping);const pt=le?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,yt={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:be,fragmentShader:te,defines:w.defines,customVertexShaderID:we,customFragmentShaderID:Te,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:W,batching:At,batchingColor:At&&B._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&B.instanceColor!==null,instancingMorph:Xe&&B.morphTexture!==null,outputColorSpace:Ne===null?s.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:nt,matcap:xt,envMap:he,envMapMode:he&&V.mapping,envMapPMREM:le,envMapMaxLod:le?pt.length-1:null,envMapSize:le?pt[0].width:null,aoMap:ve,lightMap:ge,bumpMap:xe,normalMap:Se,displacementMap:Ye,emissiveMap:Ge,normalMapObjectSpace:Se&&w.normalMapType===UM,normalMapTangentSpace:Se&&w.normalMapType===pp,packedNormalMap:Se&&w.normalMapType===pp&&LC(w.normalMap.format),metalnessMap:ht,roughnessMap:lt,anisotropy:bt,anisotropyMap:mt,clearcoat:K,clearcoatMap:F,clearcoatNormalMap:b,clearcoatRoughnessMap:se,diffuseRoughness:Qt,diffuseRoughnessMap:Ee,dispersion:Et,retroreflection:Nt,iridescence:Oe,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:Kt,sheenColorMap:Ie,sheenRoughnessMap:me,specularMap:fe,specularColorMap:Pe,specularIntensityMap:G,transmission:ft,transmissionMap:Me,thicknessMap:_e,gradientMap:He,opaque:w.transparent===!1&&w.blending===xl&&w.alphaToCoverage===!1,alphaMap:Fe,alphaTest:ze,alphaHash:ut,combine:w.combine,mapUv:nt&&v(w.map.channel),aoMapUv:ve&&v(w.aoMap.channel),lightMapUv:ge&&v(w.lightMap.channel),bumpMapUv:xe&&v(w.bumpMap.channel),normalMapUv:Se&&v(w.normalMap.channel),displacementMapUv:Ye&&v(w.displacementMap.channel),emissiveMapUv:Ge&&v(w.emissiveMap.channel),metalnessMapUv:ht&&v(w.metalnessMap.channel),roughnessMapUv:lt&&v(w.roughnessMap.channel),anisotropyMapUv:mt&&v(w.anisotropyMap.channel),clearcoatMapUv:F&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:b&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&v(w.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(w.sheenRoughnessMap.channel),specularMapUv:fe&&v(w.specularMap.channel),specularColorMapUv:Pe&&v(w.specularColorMap.channel),specularIntensityMapUv:G&&v(w.specularIntensityMap.channel),transmissionMapUv:Me&&v(w.transmissionMap.channel),thicknessMapUv:_e&&v(w.thicknessMap.channel),alphaMapUv:Fe&&v(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Se||bt),vertexNormals:!!k.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(nt||Fe),fog:!!$,useFog:w.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||k.attributes.normal===void 0&&Se===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ye,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:ee,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:H.filter(Ke=>Ke.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:De,decodeVideoTexture:nt&&w.map.isVideoTexture===!0&&Ft.getTransfer(w.map.colorSpace)===qt,decodeVideoTextureEmissive:Ge&&w.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(w.emissiveMap.colorSpace)===qt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Hr,flipSided:w.side===pi,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Tt&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&w.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return yt.vertexUv1s=f.has(1),yt.vertexUv2s=f.has(2),yt.vertexUv3s=f.has(3),f.clear(),yt}function M(w){const A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(const O in w.defines)A.push(O),A.push(w.defines[O]);return w.isRawShaderMaterial===!1&&(x(A,w),y(A,w),A.push(s.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function x(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapPMREM),w.push(A.envMapMaxLod),w.push(A.envMapSize),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.diffuseRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.numSunLights),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numSunLightShadows),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.numLightProbeGrids),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function y(w,A){l.disableAll(),A.instancing&&l.enable(0),A.instancingColor&&l.enable(1),A.instancingMorph&&l.enable(2),A.matcap&&l.enable(3),A.envMap&&l.enable(4),A.normalMapObjectSpace&&l.enable(5),A.normalMapTangentSpace&&l.enable(6),A.clearcoat&&l.enable(7),A.iridescence&&l.enable(8),A.alphaTest&&l.enable(9),A.vertexColors&&l.enable(10),A.vertexAlphas&&l.enable(11),A.vertexUv1s&&l.enable(12),A.vertexUv2s&&l.enable(13),A.vertexUv3s&&l.enable(14),A.vertexTangents&&l.enable(15),A.anisotropy&&l.enable(16),A.alphaHash&&l.enable(17),A.batching&&l.enable(18),A.dispersion&&l.enable(19),A.retroreflection&&l.enable(24),A.diffuseRoughness&&l.enable(25),A.batchingColor&&l.enable(20),A.gradientMap&&l.enable(21),A.packedNormalMap&&l.enable(22),A.vertexNormals&&l.enable(23),w.push(l.mask),l.disableAll(),A.fog&&l.enable(0),A.useFog&&l.enable(1),A.flatShading&&l.enable(2),A.logarithmicDepthBuffer&&l.enable(3),A.reversedDepthBuffer&&l.enable(4),A.skinning&&l.enable(5),A.morphTargets&&l.enable(6),A.morphNormals&&l.enable(7),A.morphColors&&l.enable(8),A.premultipliedAlpha&&l.enable(9),A.shadowMapEnabled&&l.enable(10),A.doubleSided&&l.enable(11),A.flipSided&&l.enable(12),A.useDepthPacking&&l.enable(13),A.dithering&&l.enable(14),A.transmission&&l.enable(15),A.sheen&&l.enable(16),A.opaque&&l.enable(17),A.pointsUvs&&l.enable(18),A.decodeVideoTexture&&l.enable(19),A.decodeVideoTextureEmissive&&l.enable(20),A.alphaToCoverage&&l.enable(21),A.numLightProbeGrids>0&&l.enable(22),A.hasPositionAttribute&&l.enable(23),w.push(l.mask)}function C(w){const A=_[w.type];let O;if(A){const I=vr[A];O=eE.clone(I.uniforms)}else O=w.uniforms;return O}function R(w,A){let O=p.get(A);return O!==void 0?++O.usedTimes:(O=new CC(s,A,w,r),d.push(O),p.set(A,O)),O}function T(w){if(--w.usedTimes===0){const A=d.indexOf(w);d[A]=d[d.length-1],d.pop(),p.delete(w.cacheKey),w.destroy()}}function L(w){c.remove(w)}function D(){c.dispose()}return{getParameters:E,getProgramCacheKey:M,getUniforms:C,acquireProgram:R,releaseProgram:T,releaseShaderCache:L,programs:d,dispose:D}}function DC(){let s=new WeakMap;function e(l){return s.has(l)}function t(l){let c=s.get(l);return c===void 0&&(c={},s.set(l,c)),c}function n(l){s.delete(l)}function r(l,c,f){s.get(l)[c]=f}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function IC(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function j_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Q_(){const s=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function l(_){let v=0;return _.isInstancedMesh&&(v+=2),_.isSkinnedMesh&&(v+=1),v}function c(_,v,E,M,x,y){let C=s[e];return C===void 0?(C={id:_.id,object:_,geometry:v,material:E,materialVariant:l(_),groupOrder:M,renderOrder:_.renderOrder,z:x,group:y},s[e]=C):(C.id=_.id,C.object=_,C.geometry=v,C.material=E,C.materialVariant=l(_),C.groupOrder=M,C.renderOrder=_.renderOrder,C.z=x,C.group=y),e++,C}function f(_,v,E,M,x,y,C){C.reversedDepth===!0&&(x=-x);const R=c(_,v,E,M,x,y);E.transmission>0?n.push(R):E.transparent===!0?r.push(R):t.push(R)}function d(_,v,E,M,x,y){const C=c(_,v,E,M,x,y);E.transmission>0?n.unshift(C):E.transparent===!0?r.unshift(C):t.unshift(C)}function p(_,v){t.length>1&&t.sort(_||IC),n.length>1&&n.sort(v||j_),r.length>1&&r.sort(v||j_)}function g(){for(let _=e,v=s.length;_<v;_++){const E=s[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:f,unshift:d,finish:g,sort:p}}function UC(){let s=new WeakMap;function e(n,r){const a=s.get(n);let l;return a===void 0?(l=new Q_,s.set(n,[l])):r>=a.length?(l=new Q_,a.push(l)):l=a[r],l}function t(){s=new WeakMap}return{get:e,dispose:t}}function OC(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ne,color:new kt};break;case"SpotLight":t={position:new ne,direction:new ne,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new kt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":t={color:new kt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return s[e.id]=t,t}}}function FC(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let kC=0;function BC(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function zC(s){const e=new OC,t=FC(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new ne);const r=new ne,a=new Jt,l=new Jt;function c(d){let p=0,g=0,_=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let v=0,E=0,M=0,x=0,y=0,C=0,R=0,T=0,L=0,D=0,w=0,A=0,O=0,I=0;d.sort(BC);for(let H=0,$=d.length;H<$;H++){const k=d[H],Z=k.color,ie=k.intensity,V=k.distance;let j=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===lo?j=k.shadow.map.texture:j=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)p+=Z.r*ie,g+=Z.g*ie,_+=Z.b*ie;else if(k.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(k.sh.coefficients[W],ie);I++}else if(k.isSunLight){const W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const J=k.shadow,U=t.get(k);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[E]=U,n.sunShadowMap[E]=j;const ee=J.getViewportCount();for(let be=0;be<ee;be++)n.sunShadowMatrix[M+be]=J.getMatrix(be),n.sunShadowCascade[M+be]=J._cascadeData[be];M+=ee,E++}n.sun[v]=W,v++}else if(k.isDirectionalLight){const W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const J=k.shadow,U=t.get(k);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,n.directionalShadow[x]=U,n.directionalShadowMap[x]=j,n.directionalShadowMatrix[x]=k.shadow.matrix,L++}n.directional[x]=W,x++}else if(k.isSpotLight){const W=e.get(k);W.position.setFromMatrixPosition(k.matrixWorld),W.color.copy(Z).multiplyScalar(ie),W.distance=V,W.coneCos=Math.cos(k.angle),W.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),W.decay=k.decay,n.spot[C]=W;const J=k.shadow;if(k.map&&(n.spotLightMap[A]=k.map,A++,J.updateMatrices(k),k.castShadow&&O++),n.spotLightMatrix[C]=J.matrix,k.castShadow){const U=t.get(k);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,n.spotShadow[C]=U,n.spotShadowMap[C]=j,w++}C++}else if(k.isRectAreaLight){const W=e.get(k);W.color.copy(Z).multiplyScalar(ie),W.halfWidth.set(k.width*.5,0,0),W.halfHeight.set(0,k.height*.5,0),n.rectArea[R]=W,R++}else if(k.isPointLight){const W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),W.distance=k.distance,W.decay=k.decay,k.castShadow){const J=k.shadow,U=t.get(k);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,U.shadowCameraNear=J.camera.near,U.shadowCameraFar=J.camera.far,n.pointShadow[y]=U,n.pointShadowMap[y]=j,n.pointShadowMatrix[y]=k.shadow.matrix,D++}n.point[y]=W,y++}else if(k.isHemisphereLight){const W=e.get(k);W.skyColor.copy(k.color).multiplyScalar(ie),W.groundColor.copy(k.groundColor).multiplyScalar(ie),n.hemi[T]=W,T++}}R>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=_;const B=n.hash;(B.sunLength!==v||B.directionalLength!==x||B.pointLength!==y||B.spotLength!==C||B.rectAreaLength!==R||B.hemiLength!==T||B.numSunShadows!==E||B.numDirectionalShadows!==L||B.numPointShadows!==D||B.numSpotShadows!==w||B.numSpotMaps!==A||B.numLightProbes!==I)&&(n.sun.length=v,n.directional.length=x,n.spot.length=C,n.rectArea.length=R,n.point.length=y,n.hemi.length=T,n.sunShadow.length=E,n.sunShadowMap.length=E,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+A-O,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=I,B.sunLength=v,B.directionalLength=x,B.pointLength=y,B.spotLength=C,B.rectAreaLength=R,B.hemiLength=T,B.numSunShadows=E,B.numDirectionalShadows=L,B.numPointShadows=D,B.numSpotShadows=w,B.numSpotMaps=A,B.numLightProbes=I,n.version=kC++)}function f(d,p){let g=0,_=0,v=0,E=0,M=0,x=0;const y=p.matrixWorldInverse;for(let C=0,R=d.length;C<R;C++){const T=d[C];if(T.isSunLight){const L=n.sun[g];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(y),g++}else if(T.isDirectionalLight){const L=n.directional[_];L.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(y),_++}else if(T.isSpotLight){const L=n.spot[E];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(y),L.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(y),E++}else if(T.isRectAreaLight){const L=n.rectArea[M];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(y),l.identity(),a.copy(T.matrixWorld),a.premultiply(y),l.extractRotation(a),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),L.halfWidth.applyMatrix4(l),L.halfHeight.applyMatrix4(l),M++}else if(T.isPointLight){const L=n.point[v];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(y),v++}else if(T.isHemisphereLight){const L=n.hemi[x];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(y),x++}}}return{setup:c,setupView:f,state:n}}function ev(s){const e=new zC(s),t=[],n=[],r=[];function a(g){p.camera=g,t.length=0,n.length=0,r.length=0}function l(g){g.isLightProbeGrid?r.push(g):t.push(g)}function c(g){n.push(g)}function f(){e.setup(t),r.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function d(g){e.setupView(t,g)}const p={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:f,setupLightsView:d,pushLight:l,pushShadow:c}}function GC(s){let e=new WeakMap;function t(r,a=0){const l=e.get(r);let c;return l===void 0?(c=new ev(s),e.set(r,[c])):a>=l.length?(c=new ev(s),l.push(c)):c=l[a],c}function n(){e=new WeakMap}return{get:t,dispose:n}}const HC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VC=`uniform sampler2D shadow_pass;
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
}`,WC=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],XC=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],tv=new Jt,dl=new ne,yh=new ne;function YC(s,e,t){let n=new Pl;const r=new $e,a=new $e,l=new hn,c=new rE,f=new sE,d={},p=t.maxTextureSize,g={[ao]:pi,[pi]:ao,[Hr]:Hr},_=new co({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:HC,fragmentShader:VC}),v=_.clone();v.defines.HORIZONTAL_PASS=1;const E=new Yi;E.setAttribute("position",new As(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ce(E,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ac;let y=this.type;this.render=function(D,w,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||D.length===0)return;this.type===Tv&&(Mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ac);const O=s.getRenderTarget(),I=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),H=s.state;H.setBlending(oa),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const $=y!==this.type;$&&w.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(Z=>Z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,Z=D.length;k<Z;k++){const ie=D[k],V=ie.shadow;if(V===void 0){Mt("WebGLShadowMap:",ie,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const j=V.getFrameExtents();r.multiply(j),a.copy(V.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(a.x=Math.floor(p/j.x),r.x=a.x*j.x,V.mapSize.x=a.x),r.y>p&&(a.y=Math.floor(p/j.y),r.y=a.y*j.y,V.mapSize.y=a.y));const W=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||$===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===pl){if(ie.isPointLight){Mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Mr(r.x,r.y,{format:lo,type:wr,minFilter:hi,magFilter:hi,generateMipmaps:!1}),V.map.texture.name=ie.name+".shadowMap",V.map.depthTexture=new ha(r.x,r.y,sr),V.map.depthTexture.name=ie.name+".shadowMapDepth",V.map.depthTexture.format=bs,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Vn,V.map.depthTexture.magFilter=Vn}else ie.isPointLight?(V.map=new tm(r.x),V.map.depthTexture=new ex(r.x,Er)):(V.map=new Mr(r.x,r.y),V.map.depthTexture=new ha(r.x,r.y,Er)),V.map.depthTexture.name=ie.name+".shadowMap",V.map.depthTexture.format=bs,this.type===Ac?(V.map.depthTexture.compareFunction=W?Vv:Hv,V.map.depthTexture.minFilter=hi,V.map.depthTexture.magFilter=hi):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Vn,V.map.depthTexture.magFilter=Vn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);const J=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();ie.isPointLight!==!0&&V.updateMatrices(ie,A);const U=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:A.layers;for(let ee=0;ee<J;ee++){const be=V.getCamera(ee);if(ie.isPointLight){const te=V.camera,we=V.matrix,Te=ie.distance||te.far;Te!==te.far&&(te.far=Te,te.updateProjectionMatrix()),dl.setFromMatrixPosition(ie.matrixWorld),te.position.copy(dl),yh.copy(te.position),yh.add(WC[ee]),te.up.copy(XC[ee]),te.lookAt(yh),te.updateMatrixWorld(),we.makeTranslation(-dl.x,-dl.y,-dl.z),tv.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),V._frustum.setFromProjectionMatrix(tv,te.coordinateSystem,te.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,ee),s.clear();else{ee===0&&(s.setRenderTarget(V.map),s.clear());const te=V.getViewport(ee);l.set(a.x*te.x,a.y*te.y,a.x*te.z,a.y*te.w),H.viewport(l)}n=V.getFrustum(ee),T(w,A,be,ie,U,this.type)}V.isPointLightShadow!==!0&&this.type===pl&&C(V,A),V.needsUpdate=!1}y=this.type,x.needsUpdate=!1,s.setRenderTarget(O,I,B)};function C(D,w){const A=e.update(M);_.defines.VSM_SAMPLES!==D.blurSamples&&(_.defines.VSM_SAMPLES=D.blurSamples,v.defines.VSM_SAMPLES=D.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),D.mapPass===null?D.mapPass=new Mr(r.x,r.y,{format:lo,type:wr}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),_.uniforms.shadow_pass.value=D.map.depthTexture,_.uniforms.resolution.value.set(D.map.width,D.map.height),_.uniforms.radius.value=D.radius,s.setRenderTarget(D.mapPass),s.clear(),s.renderBufferDirect(w,null,A,_,M,null),v.uniforms.shadow_pass.value=D.mapPass.texture,v.uniforms.resolution.value.set(D.map.width,D.map.height),v.uniforms.radius.value=D.radius,s.setRenderTarget(D.map),s.clear(),s.renderBufferDirect(w,null,A,v,M,null)}function R(D,w,A,O){let I=null;const B=A.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(B!==void 0)I=B;else if(I=A.isPointLight===!0?f:c,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const H=I.uuid,$=w.uuid;let k=d[H];k===void 0&&(k={},d[H]=k);let Z=k[$];Z===void 0&&(Z=I.clone(),k[$]=Z,w.addEventListener("dispose",L)),I=Z}if(I.visible=w.visible,I.wireframe=w.wireframe,O===pl?I.side=w.shadowSide!==null?w.shadowSide:w.side:I.side=w.shadowSide!==null?w.shadowSide:g[w.side],I.alphaMap=w.alphaMap,I.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,I.map=w.map,I.clipShadows=w.clipShadows,I.clippingPlanes=w.clippingPlanes,I.clipIntersection=w.clipIntersection,I.displacementMap=w.displacementMap,I.displacementScale=w.displacementScale,I.displacementBias=w.displacementBias,I.wireframeLinewidth=w.wireframeLinewidth,I.linewidth=w.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const H=s.properties.get(I);H.light=A}return I}function T(D,w,A,O,I,B){if(D.visible===!1)return;if(D.layers.test(I)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&B===pl)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,D.matrixWorld);const k=e.update(D),Z=D.material;if(Array.isArray(Z)){const ie=k.groups;for(let V=0,j=ie.length;V<j;V++){const W=ie[V],J=Z[W.materialIndex];if(J&&J.visible){const U=R(D,J,O,B);D.onBeforeShadow(s,D,w,A,k,U,W),s.renderBufferDirect(A,null,k,U,D,W),D.onAfterShadow(s,D,w,A,k,U,W)}}}else if(Z.visible){const ie=R(D,Z,O,B);D.onBeforeShadow(s,D,w,A,k,ie,null),s.renderBufferDirect(A,null,k,ie,D,null),D.onAfterShadow(s,D,w,A,k,ie,null)}}const $=D.children;for(let k=0,Z=$.length;k<Z;k++)T($[k],w,A,O,I,B)}function L(D){D.target.removeEventListener("dispose",L);for(const A in d){const O=d[A],I=D.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function qC(s,e){function t(){let G=!1;const Me=new hn;let _e=null;const He=new hn(0,0,0,0);return{setMask:function(Fe){_e!==Fe&&!G&&(s.colorMask(Fe,Fe,Fe,Fe),_e=Fe)},setLocked:function(Fe){G=Fe},setClear:function(Fe,ze,ut,Tt,De){De===!0&&(Fe*=Tt,ze*=Tt,ut*=Tt),Me.set(Fe,ze,ut,Tt),He.equals(Me)===!1&&(s.clearColor(Fe,ze,ut,Tt),He.copy(Me))},reset:function(){G=!1,_e=null,He.set(-1,0,0,0)}}}function n(){let G=!1,Me=!1,_e=null,He=null,Fe=null;return{setReversed:function(ze){if(Me!==ze){const ut=e.get("EXT_clip_control");ze?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),Me=ze;const Tt=Fe;Fe=null,this.setClear(Tt)}},getReversed:function(){return Me},setTest:function(ze){ze?ye(s.DEPTH_TEST):Xe(s.DEPTH_TEST)},setMask:function(ze){_e!==ze&&!G&&(s.depthMask(ze),_e=ze)},setFunc:function(ze){if(Me&&(ze=YM[ze]),He!==ze){switch(ze){case bh:s.depthFunc(s.NEVER);break;case Ph:s.depthFunc(s.ALWAYS);break;case Lh:s.depthFunc(s.LESS);break;case Al:s.depthFunc(s.LEQUAL);break;case Nh:s.depthFunc(s.EQUAL);break;case Dh:s.depthFunc(s.GEQUAL);break;case Ih:s.depthFunc(s.GREATER);break;case Uh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}He=ze}},setLocked:function(ze){G=ze},setClear:function(ze){Fe!==ze&&(Fe=ze,Me&&(ze=1-ze),s.clearDepth(ze))},reset:function(){G=!1,_e=null,He=null,Fe=null,Me=!1}}}function r(){let G=!1,Me=null,_e=null,He=null,Fe=null,ze=null,ut=null,Tt=null,De=null;return{setTest:function(pt){G||(pt?ye(s.STENCIL_TEST):Xe(s.STENCIL_TEST))},setMask:function(pt){Me!==pt&&!G&&(s.stencilMask(pt),Me=pt)},setFunc:function(pt,yt,Ke){(_e!==pt||He!==yt||Fe!==Ke)&&(s.stencilFunc(pt,yt,Ke),_e=pt,He=yt,Fe=Ke)},setOp:function(pt,yt,Ke){(ze!==pt||ut!==yt||Tt!==Ke)&&(s.stencilOp(pt,yt,Ke),ze=pt,ut=yt,Tt=Ke)},setLocked:function(pt){G=pt},setClear:function(pt){De!==pt&&(s.clearStencil(pt),De=pt)},reset:function(){G=!1,Me=null,_e=null,He=null,Fe=null,ze=null,ut=null,Tt=null,De=null}}}const a=new t,l=new n,c=new r;let f={};const d=new WeakMap;let p={},g={},_={},v=new WeakMap,E=[],M=null,x=!1,y=null,C=null,R=null,T=null,L=null,D=null,w=null,A=new kt(0,0,0),O=0,I=!1,B=null,H=null,$=null,k=null,Z=null;const ie=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,j=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=j>=2);let J=null,U={};const ee=s.getParameter(s.SCISSOR_BOX),be=s.getParameter(s.VIEWPORT),te=new hn().fromArray(ee),we=new hn().fromArray(be);function Te(G,Me,_e,He){const Fe=new Uint8Array(4),ze=s.createTexture();s.bindTexture(G,ze),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ut=0;ut<_e;ut++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(Me,0,s.RGBA,1,1,He,0,s.RGBA,s.UNSIGNED_BYTE,Fe):s.texImage2D(Me+ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Fe);return ze}const Ne={};Ne[s.TEXTURE_2D]=Te(s.TEXTURE_2D,s.TEXTURE_2D,1),Ne[s.TEXTURE_CUBE_MAP]=Te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[s.TEXTURE_2D_ARRAY]=Te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ne[s.TEXTURE_3D]=Te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ye(s.DEPTH_TEST),l.setFunc(Al),xe(!1),Se(Jg),ye(s.CULL_FACE),ve(oa);function ye(G){p[G]!==!0&&(s.enable(G),p[G]=!0)}function Xe(G){p[G]!==!1&&(s.disable(G),p[G]=!1)}function At(G,Me){return _[G]!==Me?(s.bindFramebuffer(G,Me),_[G]=Me,G===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=Me),G===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=Me),!0):!1}function nt(G,Me){let _e=E,He=!1;if(G){_e=v.get(Me),_e===void 0&&(_e=[],v.set(Me,_e));const Fe=G.textures;if(_e.length!==Fe.length||_e[0]!==s.COLOR_ATTACHMENT0){for(let ze=0,ut=Fe.length;ze<ut;ze++)_e[ze]=s.COLOR_ATTACHMENT0+ze;_e.length=Fe.length,He=!0}}else _e[0]!==s.BACK&&(_e[0]=s.BACK,He=!0);He&&s.drawBuffers(_e)}function xt(G){return M!==G?(s.useProgram(G),M=G,!0):!1}const he={[na]:s.FUNC_ADD,[pM]:s.FUNC_SUBTRACT,[mM]:s.FUNC_REVERSE_SUBTRACT};he[gM]=s.MIN,he[_M]=s.MAX;const le={[vM]:s.ZERO,[xM]:s.ONE,[yM]:s.SRC_COLOR,[Av]:s.SRC_ALPHA,[AM]:s.SRC_ALPHA_SATURATE,[wM]:s.DST_COLOR,[MM]:s.DST_ALPHA,[SM]:s.ONE_MINUS_SRC_COLOR,[Cv]:s.ONE_MINUS_SRC_ALPHA,[TM]:s.ONE_MINUS_DST_COLOR,[EM]:s.ONE_MINUS_DST_ALPHA,[CM]:s.CONSTANT_COLOR,[RM]:s.ONE_MINUS_CONSTANT_COLOR,[bM]:s.CONSTANT_ALPHA,[PM]:s.ONE_MINUS_CONSTANT_ALPHA};function ve(G,Me,_e,He,Fe,ze,ut,Tt,De,pt){if(G===oa){x===!0&&(Xe(s.BLEND),x=!1);return}if(x===!1&&(ye(s.BLEND),x=!0),G!==hM){if(G!==y||pt!==I){if((C!==na||L!==na)&&(s.blendEquation(s.FUNC_ADD),C=na,L=na),pt)switch(G){case xl:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zg:s.blendFunc(s.ONE,s.ONE);break;case jg:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qg:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",G);break}else switch(G){case xl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zg:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case jg:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qg:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",G);break}R=null,T=null,D=null,w=null,A.set(0,0,0),O=0,y=G,I=pt}return}Fe=Fe||Me,ze=ze||_e,ut=ut||He,(Me!==C||Fe!==L)&&(s.blendEquationSeparate(he[Me],he[Fe]),C=Me,L=Fe),(_e!==R||He!==T||ze!==D||ut!==w)&&(s.blendFuncSeparate(le[_e],le[He],le[ze],le[ut]),R=_e,T=He,D=ze,w=ut),(Tt.equals(A)===!1||De!==O)&&(s.blendColor(Tt.r,Tt.g,Tt.b,De),A.copy(Tt),O=De),y=G,I=!1}function ge(G,Me){G.side===Hr?Xe(s.CULL_FACE):ye(s.CULL_FACE);let _e=G.side===pi;Me&&(_e=!_e),xe(_e),G.blending===xl&&G.transparent===!1?ve(oa):ve(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),a.setMask(G.colorWrite);const He=G.stencilWrite;c.setTest(He),He&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ge(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ye(s.SAMPLE_ALPHA_TO_COVERAGE):Xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function xe(G){B!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),B=G)}function Se(G){G!==fM?(ye(s.CULL_FACE),G!==H&&(G===Jg?s.cullFace(s.BACK):G===dM?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Xe(s.CULL_FACE),H=G}function Ye(G){G!==$&&(V&&s.lineWidth(G),$=G)}function Ge(G,Me,_e){G?(ye(s.POLYGON_OFFSET_FILL),(k!==Me||Z!==_e)&&(k=Me,Z=_e,l.getReversed()&&(Me=-Me,_e=-_e),s.polygonOffset(Me,_e))):Xe(s.POLYGON_OFFSET_FILL)}function ht(G){G?ye(s.SCISSOR_TEST):Xe(s.SCISSOR_TEST)}function lt(G){G===void 0&&(G=s.TEXTURE0+ie-1),J!==G&&(s.activeTexture(G),J=G)}function bt(G,Me,_e){_e===void 0&&(J===null?_e=s.TEXTURE0+ie-1:_e=J);let He=U[_e];He===void 0&&(He={type:void 0,texture:void 0},U[_e]=He),(He.type!==G||He.texture!==Me)&&(J!==_e&&(s.activeTexture(_e),J=_e),s.bindTexture(G,Me||Ne[G]),He.type=G,He.texture=Me)}function K(){const G=U[J];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Qt(){try{s.compressedTexImage2D(...arguments)}catch(G){Gt("WebGLState:",G)}}function Et(){try{s.compressedTexImage3D(...arguments)}catch(G){Gt("WebGLState:",G)}}function Nt(){try{s.texSubImage2D(...arguments)}catch(G){Gt("WebGLState:",G)}}function Oe(){try{s.texSubImage3D(...arguments)}catch(G){Gt("WebGLState:",G)}}function Kt(){try{s.compressedTexSubImage2D(...arguments)}catch(G){Gt("WebGLState:",G)}}function ft(){try{s.compressedTexSubImage3D(...arguments)}catch(G){Gt("WebGLState:",G)}}function mt(){try{s.texStorage2D(...arguments)}catch(G){Gt("WebGLState:",G)}}function F(){try{s.texStorage3D(...arguments)}catch(G){Gt("WebGLState:",G)}}function b(){try{s.texImage2D(...arguments)}catch(G){Gt("WebGLState:",G)}}function se(){try{s.texImage3D(...arguments)}catch(G){Gt("WebGLState:",G)}}function Ee(G){return g[G]!==void 0?g[G]:s.getParameter(G)}function pe(G,Me){g[G]!==Me&&(s.pixelStorei(G,Me),g[G]=Me)}function Ae(G){te.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),te.copy(G))}function Ie(G){we.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),we.copy(G))}function me(G,Me){let _e=d.get(Me);_e===void 0&&(_e=new WeakMap,d.set(Me,_e));let He=_e.get(G);He===void 0&&(He=s.getUniformBlockIndex(Me,G.name),s.uniformBlockBinding(Me,He,He),_e.set(G,He))}function fe(G,Me,_e){const Fe=d.get(Me).get(G);f[Fe]!==_e&&(s.bindBufferBase(s.UNIFORM_BUFFER,Fe,_e),f[Fe]=_e)}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),l.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),p={},g={},J=null,U={},_={},f={},v=new WeakMap,E=[],M=null,x=!1,y=null,C=null,R=null,T=null,L=null,D=null,w=null,A=new kt(0,0,0),O=0,I=!1,B=null,H=null,$=null,k=null,Z=null,te.set(0,0,s.canvas.width,s.canvas.height),we.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ye,disable:Xe,bindFramebuffer:At,drawBuffers:nt,useProgram:xt,setBlending:ve,setMaterial:ge,setFlipSided:xe,setCullFace:Se,setLineWidth:Ye,setPolygonOffset:Ge,setScissorTest:ht,activeTexture:lt,bindTexture:bt,unbindTexture:K,compressedTexImage2D:Qt,compressedTexImage3D:Et,texImage2D:b,texImage3D:se,pixelStorei:pe,getParameter:Ee,updateUBOMapping:me,uniformBlockBinding:fe,texStorage2D:mt,texStorage3D:F,texSubImage2D:Nt,texSubImage3D:Oe,compressedTexSubImage2D:Kt,compressedTexSubImage3D:ft,scissor:Ae,viewport:Ie,reset:Pe}}function KC(s,e,t,n,r,a,l){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new $e,p=new WeakMap,g=new Set;let _;const v=new WeakMap,E=new Set,M=new FinalizationRegistry(F=>E.delete(F));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(F,b){return x?new OffscreenCanvas(F,b):Gc("canvas")}function C(F,b,se){let Ee=1;const pe=mt(F);if((pe.width>se||pe.height>se)&&(Ee=se/Math.max(pe.width,pe.height)),Ee<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Ae=Math.floor(Ee*pe.width),Ie=Math.floor(Ee*pe.height);_===void 0&&(_=y(Ae,Ie));const me=b?y(Ae,Ie):_;return me.width=Ae,me.height=Ie,me.getContext("2d").drawImage(F,0,0,Ae,Ie),Mt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ae+"x"+Ie+")."),me}else return"data"in F&&Mt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),F;return F}function R(F){return F.generateMipmaps}function T(F){s.generateMipmap(F)}function L(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(F,b,se,Ee,pe,Ae=!1){if(F!==null){if(s[F]!==void 0)return s[F];Mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ie;Ee&&(Ie=e.get("EXT_texture_norm16"),Ie||Mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=b;if(b===s.RED&&(se===s.FLOAT&&(me=s.R32F),se===s.HALF_FLOAT&&(me=s.R16F),se===s.UNSIGNED_BYTE&&(me=s.R8),se===s.UNSIGNED_SHORT&&Ie&&(me=Ie.R16_EXT),se===s.SHORT&&Ie&&(me=Ie.R16_SNORM_EXT)),b===s.RED_INTEGER&&(se===s.UNSIGNED_BYTE&&(me=s.R8UI),se===s.UNSIGNED_SHORT&&(me=s.R16UI),se===s.UNSIGNED_INT&&(me=s.R32UI),se===s.BYTE&&(me=s.R8I),se===s.SHORT&&(me=s.R16I),se===s.INT&&(me=s.R32I)),b===s.RG&&(se===s.FLOAT&&(me=s.RG32F),se===s.HALF_FLOAT&&(me=s.RG16F),se===s.UNSIGNED_BYTE&&(me=s.RG8),se===s.UNSIGNED_SHORT&&Ie&&(me=Ie.RG16_EXT),se===s.SHORT&&Ie&&(me=Ie.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(se===s.UNSIGNED_BYTE&&(me=s.RG8UI),se===s.UNSIGNED_SHORT&&(me=s.RG16UI),se===s.UNSIGNED_INT&&(me=s.RG32UI),se===s.BYTE&&(me=s.RG8I),se===s.SHORT&&(me=s.RG16I),se===s.INT&&(me=s.RG32I)),b===s.RGB_INTEGER&&(se===s.UNSIGNED_BYTE&&(me=s.RGB8UI),se===s.UNSIGNED_SHORT&&(me=s.RGB16UI),se===s.UNSIGNED_INT&&(me=s.RGB32UI),se===s.BYTE&&(me=s.RGB8I),se===s.SHORT&&(me=s.RGB16I),se===s.INT&&(me=s.RGB32I)),b===s.RGBA_INTEGER&&(se===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),se===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),se===s.UNSIGNED_INT&&(me=s.RGBA32UI),se===s.BYTE&&(me=s.RGBA8I),se===s.SHORT&&(me=s.RGBA16I),se===s.INT&&(me=s.RGBA32I)),b===s.RGB&&(se===s.UNSIGNED_SHORT&&Ie&&(me=Ie.RGB16_EXT),se===s.SHORT&&Ie&&(me=Ie.RGB16_SNORM_EXT),se===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),se===s.UNSIGNED_INT_10F_11F_11F_REV&&(me=s.R11F_G11F_B10F)),b===s.RGBA){const fe=Ae?zc:Ft.getTransfer(pe);se===s.FLOAT&&(me=s.RGBA32F),se===s.HALF_FLOAT&&(me=s.RGBA16F),se===s.UNSIGNED_BYTE&&(me=fe===qt?s.SRGB8_ALPHA8:s.RGBA8),se===s.UNSIGNED_SHORT&&Ie&&(me=Ie.RGBA16_EXT),se===s.SHORT&&Ie&&(me=Ie.RGBA16_SNORM_EXT),se===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),se===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function w(F,b){let se;return F?b===null||b===Er||b===da?se=s.DEPTH24_STENCIL8:b===sr?se=s.DEPTH32F_STENCIL8:b===Rl&&(se=s.DEPTH24_STENCIL8,Mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Er||b===da?se=s.DEPTH_COMPONENT24:b===sr?se=s.DEPTH_COMPONENT32F:b===Rl&&(se=s.DEPTH_COMPONENT16),se}function A(F,b){return R(F)===!0||F.isFramebufferTexture&&F.minFilter!==Vn&&F.minFilter!==hi?Math.log2(Math.max(b.width,b.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?b.mipmaps.length:1}function O(F){const b=new WeakRef(F);n.get(F).__ref=b,E.add(b),M.register(F,b,b)}function I(F){const b=n.get(F).__ref;b!==void 0&&(E.delete(b),M.unregister(b))}function B(F){$(F.target)}function H(F){k(F.target)}function $(F){F.removeEventListener("dispose",B),I(F),ie(F),F.isVideoTexture&&p.delete(F),F.isHTMLTexture&&g.delete(F)}function k(F){F.removeEventListener("dispose",H),I(F),j(F)}function Z(){for(const F of E){const b=F.deref();b!==void 0&&(b.isRenderTarget===!0?k(b):$(b))}E.clear(),g.clear()}function ie(F){const b=n.get(F);if(b.__webglInit===void 0)return;const se=F.source,Ee=v.get(se);if(Ee){const pe=Ee[b.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&V(F),Object.keys(Ee).length===0&&v.delete(se)}n.remove(F)}function V(F){const b=n.get(F);s.deleteTexture(b.__webglTexture);const se=F.source,Ee=v.get(se);delete Ee[b.__cacheKey],l.memory.textures--}function j(F){const b=n.get(F);b.__depthDisposeCallback&&b.__depthDisposeCallback();const se=F.depthTexture;if(se&&se.renderTarget===F&&$(se),F.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(b.__webglFramebuffer[pe]))for(let Ae=0;Ae<b.__webglFramebuffer[pe].length;Ae++)s.deleteFramebuffer(b.__webglFramebuffer[pe][Ae]);else s.deleteFramebuffer(b.__webglFramebuffer[pe]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[pe])}else{if(Array.isArray(b.__webglFramebuffer))for(let pe=0;pe<b.__webglFramebuffer.length;pe++)s.deleteFramebuffer(b.__webglFramebuffer[pe]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let pe=0;pe<b.__webglColorRenderbuffer.length;pe++)b.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[pe]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Ee=F.textures;for(let pe=0,Ae=Ee.length;pe<Ae;pe++){const Ie=n.get(Ee[pe]);Ie.__webglTexture&&(s.deleteTexture(Ie.__webglTexture),l.memory.textures--),n.remove(Ee[pe])}n.remove(F)}let W=0;function J(){W=0}function U(){return W}function ee(F){W=F}function be(){const F=W;return F>=r.maxTextures&&Mt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,F}function te(F){const b=[];return b.push(F.wrapS),b.push(F.wrapT),b.push(F.wrapR||0),b.push(F.magFilter),b.push(F.minFilter),b.push(F.anisotropy),b.push(F.internalFormat),b.push(F.format),b.push(F.type),b.push(F.generateMipmaps),b.push(F.mipmapsAutoUpdate),b.push(F.premultiplyAlpha),b.push(F.flipY),b.push(F.unpackAlignment),b.push(F.colorSpace),b.join()}function we(F,b){const se=n.get(F);if(F.isVideoTexture&&Kt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&se.__version!==F.version){const Ee=F.image;if(Ee===null)Mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)Mt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(se,F,b);return}}else F.isExternalTexture&&(se.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,se.__webglTexture,s.TEXTURE0+b)}function Te(F,b){const se=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&se.__version!==F.version){ge(se,F,b);return}else F.isExternalTexture&&(se.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,se.__webglTexture,s.TEXTURE0+b)}function Ne(F,b){const se=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&se.__version!==F.version){ge(se,F,b);return}t.bindTexture(s.TEXTURE_3D,se.__webglTexture,s.TEXTURE0+b)}function ye(F,b){const se=n.get(F);if(F.version>0&&se.__version!==F.version){xe(se,F,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture,s.TEXTURE0+b)}const Xe={[Oh]:s.REPEAT,[Vr]:s.CLAMP_TO_EDGE,[Fh]:s.MIRRORED_REPEAT},At={[Vn]:s.NEAREST,[DM]:s.NEAREST_MIPMAP_NEAREST,[Qu]:s.NEAREST_MIPMAP_LINEAR,[hi]:s.LINEAR,[Wd]:s.LINEAR_MIPMAP_NEAREST,[Ss]:s.LINEAR_MIPMAP_LINEAR},nt={[FM]:s.NEVER,[Wv]:s.ALWAYS,[kM]:s.LESS,[Hv]:s.LEQUAL,[BM]:s.EQUAL,[Vv]:s.GEQUAL,[zM]:s.GREATER,[GM]:s.NOTEQUAL};function xt(F,b){if(b.type===sr&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===hi||b.magFilter===Wd||b.magFilter===Qu||b.magFilter===Ss||b.minFilter===hi||b.minFilter===Wd||b.minFilter===Qu||b.minFilter===Ss)&&Mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,Xe[b.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,Xe[b.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,Xe[b.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,At[b.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,At[b.minFilter]),b.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,nt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vn||b.minFilter!==Qu&&b.minFilter!==Ss||b.type===sr&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function he(F,b){let se=!1;F.__webglInit===void 0&&(F.__webglInit=!0,b.addEventListener("dispose",B),O(b));const Ee=b.source;let pe=v.get(Ee);pe===void 0&&(pe={},v.set(Ee,pe));const Ae=te(b);if(Ae!==F.__cacheKey){pe[Ae]===void 0&&(pe[Ae]={texture:s.createTexture(),usedTimes:0},l.memory.textures++,se=!0),pe[Ae].usedTimes++;const Ie=pe[F.__cacheKey];Ie!==void 0&&(pe[F.__cacheKey].usedTimes--,Ie.usedTimes===0&&V(b)),F.__cacheKey=Ae,F.__webglTexture=pe[Ae].texture}return se}function le(F,b,se){return Math.floor(Math.floor(F/se)/b)}function ve(F,b,se,Ee){const Ae=F.updateRanges;if(Ae.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,se,Ee,b.data);else{Ae.sort((G,Me)=>G.start-Me.start);let Ie=0;for(let G=1;G<Ae.length;G++){const Me=Ae[Ie],_e=Ae[G],He=Me.start+Me.count,Fe=le(_e.start,b.width,4),ze=le(Me.start,b.width,4);_e.start<=He+1&&Fe===ze&&le(_e.start+_e.count-1,b.width,4)===Fe?Me.count=Math.max(Me.count,_e.start+_e.count-Me.start):(++Ie,Ae[Ie]=_e)}Ae.length=Ie+1;const me=t.getParameter(s.UNPACK_ROW_LENGTH),fe=t.getParameter(s.UNPACK_SKIP_PIXELS),Pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let G=0,Me=Ae.length;G<Me;G++){const _e=Ae[G],He=Math.floor(_e.start/4),Fe=Math.ceil(_e.count/4),ze=He%b.width,ut=Math.floor(He/b.width),Tt=Fe,De=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(s.UNPACK_SKIP_ROWS,ut),t.texSubImage2D(s.TEXTURE_2D,0,ze,ut,Tt,De,se,Ee,b.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,me),t.pixelStorei(s.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function ge(F,b,se){let Ee=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Ee=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Ee=s.TEXTURE_3D);const pe=he(F,b),Ae=b.source;t.bindTexture(Ee,F.__webglTexture,s.TEXTURE0+se);const Ie=n.get(Ae);if(Ae.version!==Ie.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+se),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const De=Ft.getPrimaries(Ft.workingColorSpace),pt=b.colorSpace===ys?null:Ft.getPrimaries(b.colorSpace),yt=b.colorSpace===ys||De===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let fe=C(b.image,!1,r.maxTextureSize);fe=ft(b,fe);const Pe=a.convert(b.format,b.colorSpace),G=a.convert(b.type);let Me=D(b.internalFormat,Pe,G,b.normalized,b.colorSpace,b.isVideoTexture);xt(Ee,b);let _e;const He=b.mipmaps,Fe=b.isVideoTexture!==!0,ze=Ie.__version===void 0||pe===!0,ut=Ae.dataReady,Tt=A(b,fe);if(b.isDepthTexture)Me=w(b.format===Ms,b.type),ze&&(Fe?t.texStorage2D(s.TEXTURE_2D,1,Me,fe.width,fe.height):t.texImage2D(s.TEXTURE_2D,0,Me,fe.width,fe.height,0,Pe,G,null));else if(b.isDataTexture)if(He.length>0){Fe&&ze&&t.texStorage2D(s.TEXTURE_2D,Tt,Me,He[0].width,He[0].height);for(let De=0,pt=He.length;De<pt;De++)_e=He[De],Fe?ut&&t.texSubImage2D(s.TEXTURE_2D,De,0,0,_e.width,_e.height,Pe,G,_e.data):t.texImage2D(s.TEXTURE_2D,De,Me,_e.width,_e.height,0,Pe,G,_e.data);b.generateMipmaps=!1}else Fe?(ze&&t.texStorage2D(s.TEXTURE_2D,Tt,Me,fe.width,fe.height),ut&&ve(b,fe,Pe,G)):t.texImage2D(s.TEXTURE_2D,0,Me,fe.width,fe.height,0,Pe,G,fe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Fe&&ze&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Me,He[0].width,He[0].height,fe.depth);for(let De=0,pt=He.length;De<pt;De++)if(_e=He[De],b.format!==yr)if(Pe!==null)if(Fe){if(ut)if(b.layerUpdates.size>0){const yt=I_(_e.width,_e.height,b.format,b.type);for(const Ke of b.layerUpdates){const Ut=_e.data.subarray(Ke*yt/_e.data.BYTES_PER_ELEMENT,(Ke+1)*yt/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,De,0,0,Ke,_e.width,_e.height,1,Pe,Ut)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,De,0,0,0,_e.width,_e.height,fe.depth,Pe,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,De,Me,_e.width,_e.height,fe.depth,0,_e.data,0,0);else Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?ut&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,De,0,0,0,_e.width,_e.height,fe.depth,Pe,G,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,De,Me,_e.width,_e.height,fe.depth,0,Pe,G,_e.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Fe&&ze&&t.texStorage2D(s.TEXTURE_2D,Tt,Me,He[0].width,He[0].height);for(let De=0,pt=He.length;De<pt;De++)_e=He[De],b.format!==yr?Pe!==null?Fe?ut&&t.compressedTexSubImage2D(s.TEXTURE_2D,De,0,0,_e.width,_e.height,Pe,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,De,Me,_e.width,_e.height,0,_e.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?ut&&t.texSubImage2D(s.TEXTURE_2D,De,0,0,_e.width,_e.height,Pe,G,_e.data):t.texImage2D(s.TEXTURE_2D,De,Me,_e.width,_e.height,0,Pe,G,_e.data)}else if(b.isDataArrayTexture)if(Fe){if(ze&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Me,fe.width,fe.height,fe.depth),ut)if(b.layerUpdates.size>0){const De=I_(fe.width,fe.height,b.format,b.type);for(const pt of b.layerUpdates){const yt=fe.data.subarray(pt*De/fe.data.BYTES_PER_ELEMENT,(pt+1)*De/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pt,fe.width,fe.height,1,Pe,G,yt)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Pe,G,fe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Me,fe.width,fe.height,fe.depth,0,Pe,G,fe.data);else if(b.isData3DTexture)Fe?(ze&&t.texStorage3D(s.TEXTURE_3D,Tt,Me,fe.width,fe.height,fe.depth),ut&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Pe,G,fe.data)):t.texImage3D(s.TEXTURE_3D,0,Me,fe.width,fe.height,fe.depth,0,Pe,G,fe.data);else if(b.isFramebufferTexture){if(ze)if(Fe)t.texStorage2D(s.TEXTURE_2D,Tt,Me,fe.width,fe.height);else{let De=fe.width,pt=fe.height;for(let yt=0;yt<Tt;yt++)t.texImage2D(s.TEXTURE_2D,yt,Me,De,pt,0,Pe,G,null),De>>=1,pt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){const De=s.canvas;if(De.hasAttribute("layoutsubtree")||De.setAttribute("layoutsubtree","true"),fe.parentNode!==De){De.appendChild(fe),g.add(b),De.onpaint=pt=>{const yt=pt.changedElements;for(const Ke of g)yt.includes(Ke.image)&&(Ke.needsUpdate=!0)},De.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,fe);else{const yt=s.RGBA,Ke=s.RGBA,Ut=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,yt,Ke,Ut,fe)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(He.length>0){if(Fe&&ze){const De=mt(He[0]);t.texStorage2D(s.TEXTURE_2D,Tt,Me,De.width,De.height)}for(let De=0,pt=He.length;De<pt;De++)_e=He[De],Fe?ut&&t.texSubImage2D(s.TEXTURE_2D,De,0,0,Pe,G,_e):t.texImage2D(s.TEXTURE_2D,De,Me,Pe,G,_e);b.generateMipmaps=!1}else if(Fe){if(ze){const De=mt(fe);t.texStorage2D(s.TEXTURE_2D,Tt,Me,De.width,De.height)}ut&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,G,fe)}else t.texImage2D(s.TEXTURE_2D,0,Me,Pe,G,fe);R(b)&&b.mipmapsAutoUpdate===!0&&T(Ee),Ie.__version=Ae.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function xe(F,b,se){if(b.image.length!==6)return;const Ee=he(F,b),pe=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+se);const Ae=n.get(pe);if(pe.version!==Ae.__version||Ee===!0){t.activeTexture(s.TEXTURE0+se);const Ie=Ft.getPrimaries(Ft.workingColorSpace),me=b.colorSpace===ys?null:Ft.getPrimaries(b.colorSpace),fe=b.colorSpace===ys||Ie===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Pe=b.isCompressedTexture||b.image[0].isCompressedTexture,G=b.image[0]&&b.image[0].isDataTexture,Me=[];for(let Ke=0;Ke<6;Ke++)!Pe&&!G?Me[Ke]=C(b.image[Ke],!0,r.maxCubemapSize):Me[Ke]=G?b.image[Ke].image:b.image[Ke],Me[Ke]=ft(b,Me[Ke]);const _e=Me[0],He=a.convert(b.format,b.colorSpace),Fe=a.convert(b.type);let ze=D(b.internalFormat,He,Fe,b.normalized,b.colorSpace);const ut=b.isVideoTexture!==!0,Tt=Ae.__version===void 0||Ee===!0,De=pe.dataReady;let pt=A(b,_e);xt(s.TEXTURE_CUBE_MAP,b);let yt;if(b.isDepthTexture){if(ze=w(b.format===Ms,b.type),Tt)if(ut)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ze,_e.width,_e.height);else for(let Ke=0;Ke<6;Ke++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,ze,_e.width,_e.height,0,He,Fe,null)}else if(Pe){ut&&Tt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,pt,ze,_e.width,_e.height);for(let Ke=0;Ke<6;Ke++){yt=Me[Ke].mipmaps;for(let Ut=0;Ut<yt.length;Ut++){const ln=yt[Ut];b.format!==yr?He!==null?ut?De&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,Ut,0,0,ln.width,ln.height,He,ln.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,Ut,ze,ln.width,ln.height,0,ln.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,Ut,0,0,ln.width,ln.height,He,Fe,ln.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,Ut,ze,ln.width,ln.height,0,He,Fe,ln.data)}}}else{if(yt=b.mipmaps,ut&&Tt){yt.length>0&&pt++;const Ke=mt(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,pt,ze,Ke.width,Ke.height)}for(let Ke=0;Ke<6;Ke++)if(G){ut?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,Me[Ke].width,Me[Ke].height,He,Fe,Me[Ke].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,ze,Me[Ke].width,Me[Ke].height,0,He,Fe,Me[Ke].data);for(let Ut=0;Ut<yt.length;Ut++){const yi=yt[Ut].image[Ke].image;ut?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,Ut+1,0,0,yi.width,yi.height,He,Fe,yi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,Ut+1,ze,yi.width,yi.height,0,He,Fe,yi.data)}}else{ut?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,He,Fe,Me[Ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,ze,He,Fe,Me[Ke]);for(let Ut=0;Ut<yt.length;Ut++){const ln=yt[Ut];ut?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,Ut+1,0,0,He,Fe,ln.image[Ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,Ut+1,ze,He,Fe,ln.image[Ke])}}}R(b)&&b.mipmapsAutoUpdate===!0&&T(s.TEXTURE_CUBE_MAP),Ae.__version=pe.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function Se(F,b,se,Ee,pe,Ae){const Ie=a.convert(se.format,se.colorSpace),me=a.convert(se.type),fe=D(se.internalFormat,Ie,me,se.normalized,se.colorSpace),Pe=n.get(b),G=n.get(se);if(G.__renderTarget=b,!Pe.__hasExternalTextures){const Me=Math.max(1,b.width>>Ae),_e=Math.max(1,b.height>>Ae);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ae,fe,Me,_e,b.depth,0,Ie,me,null):t.texImage2D(pe,Ae,fe,Me,_e,0,Ie,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),Oe(b)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ee,pe,G.__webglTexture,0,Nt(b)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Ee,pe,G.__webglTexture,Ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(F,b,se){if(s.bindRenderbuffer(s.RENDERBUFFER,F),b.depthBuffer){const Ee=b.depthTexture,pe=Ee&&Ee.isDepthTexture?Ee.type:null,Ae=w(b.stencilBuffer,pe),Ie=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Oe(b)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(b),Ae,b.width,b.height):se?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(b),Ae,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Ae,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,F)}else{const Ee=b.textures;for(let pe=0;pe<Ee.length;pe++){const Ae=Ee[pe],Ie=a.convert(Ae.format,Ae.colorSpace),me=a.convert(Ae.type),fe=D(Ae.internalFormat,Ie,me,Ae.normalized,Ae.colorSpace);Oe(b)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(b),fe,b.width,b.height):se?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(b),fe,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,fe,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ge(F,b,se){const Ee=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=n.get(b.depthTexture);pe.__renderTarget=b;const Ae=Ee?b.depthTexture.image[0]:b.depthTexture.image;(!pe.__webglTexture||Ae.width!==b.width||Ae.height!==b.height)&&(Ae.width=b.width,Ae.height=b.height,b.depthTexture.needsUpdate=!0),Ee?ye(b.depthTexture,0):we(b.depthTexture,0);const Ie=pe.__webglTexture,me=Nt(b),fe=Ee?s.TEXTURE_CUBE_MAP_POSITIVE_X+se:s.TEXTURE_2D,Pe=b.depthTexture.format===Ms?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===bs)Oe(b)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,fe,Ie,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,fe,Ie,0);else if(b.depthTexture.format===Ms)Oe(b)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,fe,Ie,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,fe,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(F){const b=n.get(F),se=F.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==F.depthTexture){const Ee=F.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Ee){const pe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Ee.removeEventListener("dispose",pe)};Ee.addEventListener("dispose",pe),b.__depthDisposeCallback=pe}b.__boundDepthTexture=Ee}if(F.depthTexture&&!b.__autoAllocateDepthBuffer)if(se)for(let Ee=0;Ee<6;Ee++)Ge(b.__webglFramebuffer[Ee],F,Ee);else F.texture.mipmaps.length>0?Ge(b.__webglFramebuffer[0],F,0):Ge(b.__webglFramebuffer,F,0);else if(se){b.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[Ee]),b.__webglDepthbuffer[Ee]===void 0)b.__webglDepthbuffer[Ee]=s.createRenderbuffer(),Ye(b.__webglDepthbuffer[Ee],F,!1);else{const pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=b.__webglDepthbuffer[Ee];s.bindRenderbuffer(s.RENDERBUFFER,Ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Ae)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Ye(b.__webglDepthbuffer,F,!1);else{const pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Ae)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(F,b,se){const Ee=n.get(F);b!==void 0&&Se(Ee.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),se!==void 0&&ht(F)}function bt(F){const b=F.texture,se=n.get(F),Ee=n.get(b);F.addEventListener("dispose",H),O(F);const pe=F.textures,Ae=F.isWebGLCubeRenderTarget===!0,Ie=pe.length>1;if(Ie||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=s.createTexture()),Ee.__version=b.version,l.memory.textures++),Ae){se.__webglFramebuffer=[];for(let me=0;me<6;me++)if(b.mipmaps.length>0){se.__webglFramebuffer[me]=[];for(let fe=0;fe<b.mipmaps.length;fe++)se.__webglFramebuffer[me][fe]=s.createFramebuffer()}else se.__webglFramebuffer[me]=s.createFramebuffer()}else{if(b.mipmaps.length>0){se.__webglFramebuffer=[];for(let me=0;me<b.mipmaps.length;me++)se.__webglFramebuffer[me]=s.createFramebuffer()}else se.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let me=0,fe=pe.length;me<fe;me++){const Pe=n.get(pe[me]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),l.memory.textures++)}if(F.samples>0&&Oe(F)===!1){se.__webglMultisampledFramebuffer=s.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let me=0;me<pe.length;me++){const fe=pe[me];se.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,se.__webglColorRenderbuffer[me]);const Pe=a.convert(fe.format,fe.colorSpace),G=a.convert(fe.type),Me=D(fe.internalFormat,Pe,G,fe.normalized,fe.colorSpace,F.isXRRenderTarget===!0),_e=Nt(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,Me,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,se.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(se.__webglDepthRenderbuffer=s.createRenderbuffer(),Ye(se.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(s.TEXTURE_CUBE_MAP,Ee.__webglTexture),xt(s.TEXTURE_CUBE_MAP,b);for(let me=0;me<6;me++)if(b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)Se(se.__webglFramebuffer[me][fe],F,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,fe);else Se(se.__webglFramebuffer[me],F,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);R(b)?T(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let me=0,fe=pe.length;me<fe;me++){const Pe=pe[me],G=n.get(Pe);let Me=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Me=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,G.__webglTexture),xt(Me,Pe),Se(se.__webglFramebuffer,F,Pe,s.COLOR_ATTACHMENT0+me,Me,0),R(Pe)&&T(Me)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(me=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,Ee.__webglTexture),xt(me,b),b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)Se(se.__webglFramebuffer[fe],F,b,s.COLOR_ATTACHMENT0,me,fe);else Se(se.__webglFramebuffer,F,b,s.COLOR_ATTACHMENT0,me,0);R(b)?T(me):b.mipmaps.length>0&&s.texParameteri(me,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&ht(F)}function K(F){const b=F.textures;for(let se=0,Ee=b.length;se<Ee;se++){const pe=b[se];if(R(pe)&&pe.mipmapsAutoUpdate===!0){const Ae=L(F),Ie=n.get(pe).__webglTexture;t.bindTexture(Ae,Ie),T(Ae),t.unbindTexture()}}}const Qt=[];function Et(F){if(F.samples>0){if(Oe(F)===!1){const b=F.textures,se=F.width,Ee=F.height;let pe=s.COLOR_BUFFER_BIT;const Ae=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(F),me=b.length>1;if(me)for(let Pe=0;Pe<b.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Pe=0;Pe<b.length;Pe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Pe]);const G=n.get(b[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,G,0)}s.blitFramebuffer(0,0,se,Ee,0,0,se,Ee,pe,s.NEAREST),f===!0&&(Qt.length=0,Qt.push(s.COLOR_ATTACHMENT0+Pe),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Qt.push(Ae),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let Pe=0;Pe<b.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Pe]);const G=n.get(b[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,G,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&f){const b=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Nt(F){return Math.min(r.maxSamples,F.samples)}function Oe(F){const b=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Kt(F){const b=l.render.frame;p.get(F)!==b&&(p.set(F,b),F.update())}function ft(F,b){const se=F.colorSpace,Ee=F.format,pe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||se!==Bc&&se!==ys&&(Ft.getTransfer(se)===qt?(Ee!==yr||pe!==Ri)&&Mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",se)),b}function mt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(d.width=F.naturalWidth||F.width,d.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(d.width=F.displayWidth,d.height=F.displayHeight):(d.width=F.width,d.height=F.height),d}this.allocateTextureUnit=be,this.resetTextureUnits=J,this.getTextureUnits=U,this.setTextureUnits=ee,this.setTexture2D=we,this.setTexture2DArray=Te,this.setTexture3D=Ne,this.setTextureCube=ye,this.rebindTextures=lt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=Z}function $C(s,e){function t(n,r=ys){let a;const l=Ft.getTransfer(r);if(n===Ri)return s.UNSIGNED_BYTE;if(n===Bp)return s.UNSIGNED_SHORT_4_4_4_4;if(n===zp)return s.UNSIGNED_SHORT_5_5_5_1;if(n===kv)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Bv)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ov)return s.BYTE;if(n===Fv)return s.SHORT;if(n===Rl)return s.UNSIGNED_SHORT;if(n===kp)return s.INT;if(n===Er)return s.UNSIGNED_INT;if(n===sr)return s.FLOAT;if(n===wr)return s.HALF_FLOAT;if(n===zv)return s.ALPHA;if(n===Gv)return s.RGB;if(n===yr)return s.RGBA;if(n===bs)return s.DEPTH_COMPONENT;if(n===Ms)return s.DEPTH_STENCIL;if(n===Gp)return s.RED;if(n===Hp)return s.RED_INTEGER;if(n===lo)return s.RG;if(n===Vp)return s.RG_INTEGER;if(n===Wp)return s.RGBA_INTEGER;if(n===Cc||n===Rc||n===bc||n===Pc)if(l===qt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Cc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Cc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kh||n===Bh||n===zh||n===Gh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===kh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hh||n===Vh||n===Wh||n===Xh||n===Yh||n===Fc||n===qh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Hh||n===Vh)return l===qt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Wh)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xh)return a.COMPRESSED_R11_EAC;if(n===Yh)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Fc)return a.COMPRESSED_RG11_EAC;if(n===qh)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kh||n===$h||n===Jh||n===Zh||n===jh||n===Qh||n===ep||n===tp||n===np||n===ip||n===rp||n===sp||n===op||n===ap)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Kh)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$h)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jh)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zh)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jh)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qh)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ep)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tp)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===np)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ip)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rp)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sp)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===op)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ap)return l===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lp||n===up||n===cp)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===lp)return l===qt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===up)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cp)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fp||n===dp||n===kc||n===hp)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===fp)return a.COMPRESSED_RED_RGTC1_EXT;if(n===dp)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hp)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===da?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const JC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZC=`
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

}`;class jC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new tx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new co({vertexShader:JC,fragmentShader:ZC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new Kr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class QC extends fo{constructor(e,t){super();const n=this;let r=null,a=1,l=null,c="local-floor",f=1,d=null,p=null,g=null,_=null,v=null,E=null;const M=typeof XRWebGLBinding<"u",x=new jC,y={},C=t.getContextAttributes();let R=null,T=null;const L=[],D=[],w=new $e;let A=null,O=null;const I=new Vi;I.viewport=new hn;const B=new Vi;B.viewport=new hn;const H=[I,B],$=new cE;let k=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let we=L[te];return we===void 0&&(we=new Qd,L[te]=we),we.getTargetRaySpace()},this.getControllerGrip=function(te){let we=L[te];return we===void 0&&(we=new Qd,L[te]=we),we.getGripSpace()},this.getHand=function(te){let we=L[te];return we===void 0&&(we=new Qd,L[te]=we),we.getHandSpace()};function ie(te){const we=D.indexOf(te.inputSource);if(we===-1)return;const Te=L[we];Te!==void 0&&(Te.update(te.inputSource,te.frame,d||l),Te.dispatchEvent({type:te.type,data:te.inputSource}))}function V(){r.removeEventListener("select",ie),r.removeEventListener("selectstart",ie),r.removeEventListener("selectend",ie),r.removeEventListener("squeeze",ie),r.removeEventListener("squeezestart",ie),r.removeEventListener("squeezeend",ie),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",j);for(let te=0;te<L.length;te++){const we=D[te];we!==null&&(D[te]=null,L[te].disconnect(we))}k=null,Z=null,x.reset();for(const te in y)delete y[te];if(e.setRenderTarget(R),v=null,_=null,g=null,r=null,T=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),O!==null){const te=O.camera;te.fov=O.fov,te.zoom=O.zoom,te.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){a=te,n.isPresenting===!0&&Mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){c=te,n.isPresenting===!0&&Mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(te){d=te},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return g===null&&M&&(g=new XRWebGLBinding(r,t)),g},this.getFrame=function(){return E},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",ie),r.addEventListener("selectstart",ie),r.addEventListener("selectend",ie),r.addEventListener("squeeze",ie),r.addEventListener("squeezestart",ie),r.addEventListener("squeezeend",ie),r.addEventListener("end",V),r.addEventListener("inputsourceschange",j),C.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ne=null,ye=null;C.depth&&(ye=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=C.stencil?Ms:bs,Ne=C.stencil?da:Er);const Xe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:a};g=this.getBinding(),_=g.createProjectionLayer(Xe),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),T=new Mr(_.textureWidth,_.textureHeight,{format:yr,type:Ri,depthTexture:new ha(_.textureWidth,_.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Te={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(r,t,Te),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new Mr(v.framebufferWidth,v.framebufferHeight,{format:yr,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(f),d=null,l=await r.requestReferenceSpace(c),be.setContext(r),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(te){for(let we=0;we<te.removed.length;we++){const Te=te.removed[we],Ne=D.indexOf(Te);Ne>=0&&(D[Ne]=null,L[Ne].disconnect(Te))}for(let we=0;we<te.added.length;we++){const Te=te.added[we];let Ne=D.indexOf(Te);if(Ne===-1){for(let Xe=0;Xe<L.length;Xe++)if(Xe>=D.length){D.push(Te),Ne=Xe;break}else if(D[Xe]===null){D[Xe]=Te,Ne=Xe;break}if(Ne===-1)break}const ye=L[Ne];ye&&ye.connect(Te)}}function W(te,we){we===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(we.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let we=te.near,Te=te.far;x.texture!==null&&(x.depthNear>0&&(we=x.depthNear),x.depthFar>0&&(Te=x.depthFar)),$.near=B.near=I.near=we,$.far=B.far=I.far=Te,(k!==$.near||Z!==$.far)&&(r.updateRenderState({depthNear:$.near,depthFar:$.far}),k=$.near,Z=$.far),$.layers.mask=te.layers.mask|6,I.layers.mask=$.layers.mask&-5,B.layers.mask=$.layers.mask&-3;const Ne=te.parent,ye=$.cameras;W($,Ne);for(let Xe=0;Xe<ye.length;Xe++)W(ye[Xe],Ne);$.projectionMatrix.copy(I.projectionMatrix),$.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&te.isPerspectiveCamera&&(O={camera:te,fov:te.fov,zoom:te.zoom}),J(te,$,Ne)};function J(te,we,Te){Te===null?te.matrix.copy(we.matrixWorld):(te.matrix.copy(Te.matrixWorld),te.matrix.invert(),te.matrix.multiply(we.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(we.projectionMatrix),te.projectionMatrixInverse.copy(we.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=mp*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(_===null&&v===null))return f},this.setFoveation=function(te){f=te,_!==null&&(_.fixedFoveation=te),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh($)},this.getCameraTexture=function(te){return y[te]};let U=null;function ee(te,we){if(p=we.getViewerPose(d||l),E=we,p!==null){const Te=p.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));let Ne=!1;Te.length!==$.cameras.length&&($.cameras.length=0,Ne=!0);for(let nt=0;nt<Te.length;nt++){const xt=Te[nt];let he=null;if(v!==null)he=v.getViewport(xt);else{const ve=g.getViewSubImage(_,xt);he=ve.viewport,nt===0&&(e.setRenderTargetTextures(T,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(T))}let le=H[nt];le===void 0&&(le=new Vi,le.layers.enable(nt),le.viewport=new hn,H[nt]=le),le.matrix.fromArray(xt.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(xt.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(he.x,he.y,he.width,he.height),nt===0&&($.matrix.copy(le.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Ne===!0&&$.cameras.push(le)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){g=n.getBinding();const nt=g.getDepthInformation(Te[0]);nt&&nt.isValid&&nt.texture&&x.init(nt,r.renderState)}if(ye&&ye.includes("camera-access")&&M){e.state.unbindTexture(),g=n.getBinding();for(let nt=0;nt<Te.length;nt++){const xt=Te[nt].camera;if(xt){let he=y[xt];he||(he=new tx,y[xt]=he);const le=g.getCameraImage(xt);he.sourceTexture=le}}}}for(let Te=0;Te<L.length;Te++){const Ne=D[Te],ye=L[Te];Ne!==null&&ye!==void 0&&ye.update(Ne,we,d||l)}U&&U(te,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),E=null}const be=new mx;be.setAnimationLoop(ee),this.setAnimationLoop=function(te){U=te},this.dispose=function(){}}}const eR=new Jt,Tx=new wt;Tx.set(-1,0,0,0,1,0,0,0,1);function tR(s,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function n(x,y){y.color.getRGB(x.fogColor.value,fx(s)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function r(x,y,C,R,T){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?a(x,y):y.isMeshLambertMaterial?(a(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(a(x,y),g(x,y)):y.isMeshPhongMaterial?(a(x,y),p(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(a(x,y),_(x,y),y.isMeshPhysicalMaterial&&v(x,y,T)):y.isMeshMatcapMaterial?(a(x,y),E(x,y)):y.isMeshDepthMaterial?a(x,y):y.isMeshDistanceMaterial?(a(x,y),M(x,y)):y.isMeshNormalMaterial?a(x,y):y.isLineBasicMaterial?(l(x,y),y.isLineDashedMaterial&&c(x,y)):y.isPointsMaterial?f(x,y,C,R):y.isSpriteMaterial?d(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===pi&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===pi&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const C=e.get(y),R=C.envMap,T=C.envMapRotation;R&&(x.envMap.value=R,x.envMapRotation.value.setFromMatrix4(eR.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Tx),x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function l(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function c(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function f(x,y,C,R){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*C,x.scale.value=R*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function d(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function p(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function g(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function _(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function v(x,y,C){x.ior.value=y.ior,y.diffuseRoughness>0&&(x.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===pi&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.retroreflectivity>0&&(x.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=C.texture,x.transmissionSamplerSize.value.set(C.width,C.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,y){y.matcap&&(x.matcap.value=y.matcap)}function M(x,y){const C=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(C.matrixWorld),x.nearDistance.value=C.shadow.camera.near,x.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function nR(s,e,t,n){let r={},a={};function l(C,R){const T=R.program;n.uniformBlockBinding(C,T,r[C.id])}function c(C,R){let T=r[C.id];T===void 0&&(E(C),T=f(C),r[C.id]=T,C.addEventListener("dispose",x));const L=R.program;n.updateUBOMapping(C,L);const D=e.render.frame;a[C.id]!==D&&(d(C),a[C.id]=D)}function f(C){const R=s.createBuffer(),T=C.__size,L=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,T,L),s.bindBuffer(s.UNIFORM_BUFFER,null),R}function d(C){const R=r[C.id],T=C.uniforms,L=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let D=0,w=T.length;D<w;D++){const A=T[D];if(Array.isArray(A))for(let O=0,I=A.length;O<I;O++)p(A[O],D,O,L);else p(A,D,0,L)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(C,R,T,L){if(_(C,R,T,L)===!0){const D=C.__offset,w=C.value;if(Array.isArray(w)){let A=0;for(let O=0;O<w.length;O++){const I=w[O],B=M(I,!0);g(I,C.__data,A),A+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else g(w,C.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,D,C.__data)}}function g(C,R,T){typeof C=="number"||typeof C=="boolean"?R[T]=C:C.isMatrix3?(R[T]=C.elements[0],R[T+1]=C.elements[1],R[T+2]=C.elements[2],R[T+3]=0,R[T+4]=C.elements[3],R[T+5]=C.elements[4],R[T+6]=C.elements[5],R[T+7]=0,R[T+8]=C.elements[6],R[T+9]=C.elements[7],R[T+10]=C.elements[8],R[T+11]=0):ArrayBuffer.isView(C)?R.set(C.subarray(0,R.length-T),T):C.toArray(R,T)}function _(C,R,T,L){const D=C.value,w=R+"_"+T;if(Array.isArray(D)){L[w]===void 0&&(L[w]=[]);const A=L[w];let O=!1;for(let I=0;I<D.length;I++)v(D[I],A,I)===!0&&(O=!0);return O}return v(D,L,w)}function v(C,R,T){if(R[T]===void 0)return typeof C=="number"||typeof C=="boolean"?R[T]=C:ArrayBuffer.isView(C)?R[T]=C.slice():R[T]=C.clone(),!0;{const L=R[T];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return R[T]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(L.equals(C)===!1)return L.copy(C),!0}}return!1}function E(C){const R=C.uniforms;let T=0;const L=16;for(let w=0,A=R.length;w<A;w++){const O=Array.isArray(R[w])?R[w]:[R[w]];for(let I=0,B=O.length;I<B;I++){const H=O[I],$=Array.isArray(H.value)?H.value:[H.value],k=Array.isArray(R[w])||Array.isArray(H.value);let Z=T;for(let V=0,j=$.length;V<j;V++){const W=$[V],J=M(W,k),U=T%L,ee=U%J.boundary,be=U+ee;T+=ee,be!==0&&L-be<J.storage&&(T+=L-be),V===0&&(Z=T),T+=J.storage}const ie=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new ie((T-Z)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Z}}const D=T%L;return D>0&&(T+=L-D),C.__size=T,C.__cache={},this}function M(C,R){const T={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(T.boundary=4,T.storage=4):C.isVector2?(T.boundary=8,T.storage=8):C.isVector3||C.isColor?(T.boundary=16,T.storage=12):C.isVector4?(T.boundary=16,T.storage=16):C.isMatrix3?(T.boundary=16,T.storage=48):C.isMatrix4?(T.boundary=16,T.storage=64):C.isTexture?Mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(T.boundary=16,T.storage=C.byteLength):Mt("WebGLRenderer: Unsupported uniform value type.",C),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(C){const R=C.target;R.removeEventListener("dispose",x),s.deleteBuffer(r[R.id]),delete r[R.id],delete a[R.id]}function y(){for(const C in r)s.deleteBuffer(r[C]);r={},a={}}return{bind:l,update:c,dispose:y}}const iR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gr=null;function rR(){return gr===null&&(gr=new Zv(iR,16,16,lo,wr),gr.name="DFG_LUT",gr.minFilter=hi,gr.magFilter=hi,gr.wrapS=Vr,gr.wrapT=Vr,gr.generateMipmaps=!1,gr.needsUpdate=!0),gr}class sR{constructor(e={}){const{canvas:t=WM(),context:n=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:v=Ri}=e;this.isWebGLRenderer=!0;let E;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=n.getContextAttributes().alpha}else E=l;const M=v,x=new Set([Wp,Vp,Hp]),y=new Set([Ri,Er,Rl,da,Bp,zp]),C=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]};let L=null,D=null;const w=[],A=[];let O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let B=!1,H=null,$=null,k=null,Z=null;this._outputColorSpace=ri;let ie=0,V=0,j=null,W=-1,J=null;const U=new hn,ee=new hn;let be=null;const te=new kt(0);let we=0,Te=t.width,Ne=t.height,ye=1,Xe=null,At=null;const nt=new hn(0,0,Te,Ne),xt=new hn(0,0,Te,Ne);let he=!1;const le=new Pl,ve=new $p;let ge=!1,xe=!1;const Se=new Jt,Ye=new ne,Ge=new hn,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function bt(){return j===null?ye:1}let K=n;function Qt(N,X){return t.getContext(N,X)}let Et,Nt,Oe,Kt,ft,mt,F,b,se,Ee,pe,Ae,Ie,me,fe,Pe,G,Me,_e,He,Fe,ze,ut;try{const N={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:f,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Op}`),t.addEventListener("webglcontextlost",pt,!1),t.addEventListener("webglcontextrestored",yt,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),K===null){const X="webgl2";if(K=Qt(X,N),K===null)throw Qt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Tt()}catch(N){throw t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),Gt("WebGLRenderer: "+N.message),N}function Tt(){Et=new lA(K),Et.init(),Fe=new $C(K,Et),Nt=new ZT(K,Et,e,Fe),Oe=new qC(K,Et),Nt.reversedDepthBuffer&&_&&Oe.buffers.depth.setReversed(!0),$=K.createFramebuffer(),k=K.createFramebuffer(),Z=K.createFramebuffer(),Kt=new fA(K),ft=new DC,mt=new KC(K,Et,Oe,ft,Nt,Fe,Kt),F=new aA(I),b=new hE(K),ze=new $T(K,b),se=new uA(K,b,Kt,ze),Ee=new hA(K,se,b,ze,Kt),Me=new dA(K,Nt,mt),fe=new jT(ft),pe=new NC(I,F,Et,Nt,ze,fe),Ae=new tR(I,ft),Ie=new UC,me=new GC(Et),G=new KT(I,F,Oe,Ee,E,f),Pe=new YC(I,Ee,Nt),ut=new nR(K,Kt,Nt,Oe),_e=new JT(K,Et,Kt),He=new cA(K,Et,Kt),Kt.programs=pe.programs,I.capabilities=Nt,I.extensions=Et,I.properties=ft,I.renderLists=Ie,I.shadowMap=Pe,I.state=Oe,I.info=Kt}M!==Ri&&(O=new mA(M,t.width,t.height,c,r,a));const De=new QC(I,K);this.xr=De,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const N=Et.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Et.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(N){N!==void 0&&(ye=N,this.setSize(Te,Ne,!1))},this.getSize=function(N){return N.set(Te,Ne)},this.setSize=function(N,X,ue=!0){if(De.isPresenting){Mt("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=N,Ne=X,t.width=Math.floor(N*ye),t.height=Math.floor(X*ye),ue===!0&&(t.style.width=N+"px",t.style.height=X+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,N,X)},this.getDrawingBufferSize=function(N){return N.set(Te*ye,Ne*ye).floor()},this.setDrawingBufferSize=function(N,X,ue){Te=N,Ne=X,ye=ue,t.width=Math.floor(N*ue),t.height=Math.floor(X*ue),this.setViewport(0,0,N,X)},this.setEffects=function(N){if(M===Ri){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let X=0;X<N.length;X++)if(N[X].isOutputPass===!0){Mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(U)},this.getViewport=function(N){return N.copy(nt)},this.setViewport=function(N,X,ue,oe){N.isVector4?nt.set(N.x,N.y,N.z,N.w):nt.set(N,X,ue,oe),Oe.viewport(U.copy(nt).multiplyScalar(bt()).round())},this.getScissor=function(N){return N.copy(xt)},this.setScissor=function(N,X,ue,oe){N.isVector4?xt.set(N.x,N.y,N.z,N.w):xt.set(N,X,ue,oe),Oe.scissor(ee.copy(xt).multiplyScalar(bt()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(N){Oe.setScissorTest(he=N)},this.setOpaqueSort=function(N){Xe=N},this.setTransparentSort=function(N){At=N},this.getClearColor=function(N){return N.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(N=!0,X=!0,ue=!0){let oe=0;if(N){let re=!1;if(j!==null){const We=j.texture.format;re=x.has(We)}if(re){const We=j.texture.type,et=y.has(We),Ve=G.getClearColor(),qe=G.getClearAlpha(),it=Ve.r,vt=Ve.g,Ct=Ve.b;et?(C[0]=it,C[1]=vt,C[2]=Ct,C[3]=qe,K.clearBufferuiv(K.COLOR,0,C)):(R[0]=it,R[1]=vt,R[2]=Ct,R[3]=qe,K.clearBufferiv(K.COLOR,0,R))}else oe|=K.COLOR_BUFFER_BIT}X&&(oe|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(oe|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&K.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),H=N},this.dispose=function(){t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),G.dispose(),Ie.dispose(),me.dispose(),mt.dispose(),ft.dispose(),F.dispose(),Ee.dispose(),se.dispose(),ze.dispose(),ut.dispose(),pe.dispose(),De.dispose(),De.removeEventListener("sessionstart",Kl),De.removeEventListener("sessionend",ar),lr.stop()};function pt(N){N.preventDefault(),n_("WebGLRenderer: Context Lost."),B=!0}function yt(){n_("WebGLRenderer: Context Restored."),B=!1;const N=Kt.autoReset,X=Pe.enabled,ue=Pe.autoUpdate,oe=Pe.needsUpdate,re=Pe.type;Tt(),Kt.autoReset=N,Pe.enabled=X,Pe.autoUpdate=ue,Pe.needsUpdate=oe,Pe.type=re}function Ke(N){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Ut(N){const X=N.target;X.removeEventListener("dispose",Ut),ln(X)}function ln(N){yi(N),ft.remove(N)}function yi(N){const X=ft.get(N).programs;X!==void 0&&(X.forEach(function(ue){pe.releaseProgram(ue)}),N.isShaderMaterial&&pe.releaseShaderCache(N))}this.renderBufferDirect=function(N,X,ue,oe,re,We){X===null&&(X=ht);const et=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ve=Ra(N,X,ue,oe,re);Oe.setMaterial(oe,et);let qe=ue.index,it=1;if(oe.wireframe===!0){if(qe=se.getWireframeAttribute(ue),qe===void 0)return;it=2}const vt=ue.drawRange,Ct=ue.attributes.position;let rt=vt.start*it,Pt=(vt.start+vt.count)*it;We!==null&&(rt=Math.max(rt,We.start*it),Pt=Math.min(Pt,(We.start+We.count)*it)),qe!==null?(rt=Math.max(rt,0),Pt=Math.min(Pt,qe.count)):Ct!=null&&(rt=Math.max(rt,0),Pt=Math.min(Pt,Ct.count));const sn=Pt-rt;if(sn<0||sn===1/0)return;ze.setup(re,oe,Ve,ue,qe);let Yt,Wt=_e;if(qe!==null&&(Yt=b.get(qe),Wt=He,Wt.setIndex(Yt)),re.isMesh)oe.wireframe===!0?(Oe.setLineWidth(oe.wireframeLinewidth*bt()),Wt.setMode(K.LINES)):Wt.setMode(K.TRIANGLES);else if(re.isLine){let gn=oe.linewidth;gn===void 0&&(gn=1),Oe.setLineWidth(gn*bt()),re.isLineSegments?Wt.setMode(K.LINES):re.isLineLoop?Wt.setMode(K.LINE_LOOP):Wt.setMode(K.LINE_STRIP)}else re.isPoints?Wt.setMode(K.POINTS):re.isSprite&&Wt.setMode(K.TRIANGLES);if(re.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Wt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const gn=re._multiDrawStarts,st=re._multiDrawCounts,Rn=re._multiDrawCount,ct=qe?b.get(qe).bytesPerElement:1,ur=ft.get(oe).currentProgram.getUniforms();for(let bn=0;bn<Rn;bn++)ur.setValue(K,"_gl_DrawID",bn),Wt.render(gn[bn]/ct,st[bn])}else if(re.isInstancedMesh)Wt.renderInstances(rt,sn,re.count);else if(ue.isInstancedBufferGeometry){const gn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,st=Math.min(ue.instanceCount,gn);Wt.renderInstances(rt,sn,st)}else Wt.render(rt,sn)};function mo(N,X,ue,oe){H!==null&&N.isNodeMaterial&&H.setObject(oe,N),ge===!0&&fe.setState(N,ue,!1),N.transparent===!0&&N.side===Hr&&N.forceSinglePass===!1?(N.side=pi,N.needsUpdate=!0,Os(N,X,oe),N.side=ao,N.needsUpdate=!0,Os(N,X,oe),N.side=Hr):Os(N,X,oe)}this.compile=function(N,X,ue=null){ue===null&&(ue=N),H!==null&&H.renderStart(N,X,ue),D=me.get(ue),D.init(X),A.push(D),ue.traverseVisible(function(re){re.isLight&&re.layers.test(X.layers)&&(D.pushLight(re),re.castShadow&&D.pushShadow(re))}),N!==ue&&N.traverseVisible(function(re){re.isLight&&re.layers.test(X.layers)&&(D.pushLight(re),re.castShadow&&D.pushShadow(re))}),D.setupLights(),H!==null&&H.updateLights(D.state.lightsArray),xe=this.localClippingEnabled,ge=fe.init(this.clippingPlanes,xe),ge===!0&&fe.setGlobalState(this.clippingPlanes,X),H!==null&&Pe.render(D.state.shadowsArray,ue,X);const oe=new Set;return N.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const We=re.material;if(We)if(Array.isArray(We))for(let et=0;et<We.length;et++){const Ve=We[et];mo(Ve,ue,X,re),oe.add(Ve)}else mo(We,ue,X,re),oe.add(We)}),D=A.pop(),H!==null&&H.renderEnd(),oe},this.compileAsync=function(N,X,ue=null){const oe=this.compile(N,X,ue);return new Promise(re=>{function We(){if(oe.forEach(function(et){const qe=ft.get(et).currentProgram;(qe===void 0||qe.isReady())&&oe.delete(et)}),oe.size===0){re(N);return}setTimeout(We,10)}Et.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let wa=null;function af(N){wa&&wa(N)}function Kl(){lr.stop()}function ar(){lr.start()}const lr=new mx;lr.setAnimationLoop(af),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(N){wa=N,De.setAnimationLoop(N),N===null?lr.stop():lr.start()},De.addEventListener("sessionstart",Kl),De.addEventListener("sessionend",ar),this.render=function(N,X){if(X!==void 0&&X.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;H!==null&&H.renderStart(N,X);const ue=De.enabled===!0&&De.isPresenting===!0,oe=O!==null&&(j===null||ue)&&O.begin(I,j);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(X),X=De.getCamera()),N.isScene===!0&&N.onBeforeRender(I,N,X,j),D=me.get(N,A.length),D.init(X),D.state.textureUnits=mt.getTextureUnits(),A.push(D),Se.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ve.setFromArrayCamera(X):le.setFromProjectionMatrix(Se,or,X.reversedDepth),xe=this.localClippingEnabled,ge=fe.init(this.clippingPlanes,xe),L=Ie.get(N,w.length),L.init(),w.push(L),this.info.render.frame++,De.enabled===!0&&De.isPresenting===!0){const et=I.xr.getDepthSensingMesh();et!==null&&go(et,X,-1/0,I.sortObjects)}go(N,X,0,I.sortObjects),L.finish(),H!==null&&H.updateLights(D.state.lightsArray),I.sortObjects===!0&&L.sort(Xe,At),lt=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,lt&&G.addToRenderList(L,N),this.info.autoReset===!0&&this.info.reset(),ge===!0&&fe.beginShadows();const re=D.state.shadowsArray;if(Pe.render(re,N,X),ge===!0&&fe.endShadows(),(oe&&O.hasRenderPass())===!1){const et=L.opaque,Ve=L.transmissive;if(D.setupLights(),X.isArrayCamera){const qe=X.cameras;if(Ve.length>0)for(let it=0,vt=qe.length;it<vt;it++){const Ct=qe[it];Ta(et,Ve,N,Ct)}lt&&G.render(N);for(let it=0,vt=qe.length;it<vt;it++){const Ct=qe[it];$l(L,N,Ct,Ct.viewport)}}else Ve.length>0&&Ta(et,Ve,N,X),lt&&G.render(N),$l(L,N,X)}j!==null&&V===0&&(mt.updateMultisampleRenderTarget(j),mt.updateRenderTargetMipmap(j)),oe&&O.end(I),N.isScene===!0&&N.onAfterRender(I,N,X),ze.resetDefaultState(),W=-1,J=null,A.pop(),A.length>0?(D=A[A.length-1],mt.setTextureUnits(D.state.textureUnits),ge===!0&&fe.setGlobalState(I.clippingPlanes,D.state.camera)):D=null,w.pop(),w.length>0?L=w[w.length-1]:L=null,H!==null&&H.renderEnd()};function go(N,X,ue,oe){if(N.visible===!1)return;if(N.layers.test(X.layers)){if(N.isGroup)ue=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(X);else if(N.isLight)D.pushLight(N),N.castShadow&&D.pushShadow(N);else if(N.isSprite){const et=X.isArrayCamera?ve:le;if(!N.frustumCulled||N.intersectsFrustum(et)){oe&&Ge.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Se);const Ve=Ee.update(N),qe=N.material;qe.visible&&L.push(N,Ve,qe,ue,Ge.z,null,X)}}else if(N.isMesh||N.isLine||N.isPoints){const et=X.isArrayCamera?ve:le;if(!N.frustumCulled||N.intersectsFrustum(et)){const Ve=Ee.update(N),qe=N.material;if(oe&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Ge.copy(N.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),Ge.copy(Ve.boundingSphere.center)),Ge.applyMatrix4(N.matrixWorld).applyMatrix4(Se)),Array.isArray(qe)){const it=Ve.groups;for(let vt=0,Ct=it.length;vt<Ct;vt++){const rt=it[vt],Pt=qe[rt.materialIndex];Pt&&Pt.visible&&L.push(N,Ve,Pt,ue,Ge.z,rt,X)}}else qe.visible&&L.push(N,Ve,qe,ue,Ge.z,null,X)}}}const We=N.children;for(let et=0,Ve=We.length;et<Ve;et++)go(We[et],X,ue,oe)}function $l(N,X,ue,oe){const{opaque:re,transmissive:We,transparent:et}=N;D.setupLightsView(ue),ge===!0&&fe.setGlobalState(I.clippingPlanes,ue),oe&&Oe.viewport(U.copy(oe)),re.length>0&&Us(re,X,ue),We.length>0&&Us(We,X,ue),et.length>0&&Us(et,X,ue),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function Ta(N,X,ue,oe){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[oe.id]===void 0){const rt=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[oe.id]=new Mr(1,1,{generateMipmaps:!0,type:rt?wr:Ri,minFilter:Ss,samples:Math.max(4,Nt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}const We=D.state.transmissionRenderTarget[oe.id],et=oe.viewport||U;We.setSize(et.z*I.transmissionResolutionScale,et.w*I.transmissionResolutionScale);const Ve=I.getRenderTarget(),qe=I.getActiveCubeFace(),it=I.getActiveMipmapLevel();I.setRenderTarget(We),I.getClearColor(te),we=I.getClearAlpha(),we<1&&I.setClearColor(16777215,.5),I.clear(),lt&&G.render(ue);const vt=I.toneMapping;I.toneMapping=Wr;const Ct=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),D.setupLightsView(oe),ge===!0&&fe.setGlobalState(I.clippingPlanes,oe),Us(N,ue,oe),mt.updateMultisampleRenderTarget(We),mt.updateRenderTargetMipmap(We),Et.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Pt=0,sn=X.length;Pt<sn;Pt++){const Yt=X[Pt],{object:Wt,geometry:gn,material:st,group:Rn}=Yt;if(st.side===Hr&&Wt.layers.test(oe.layers)){const ct=st.side;st.side=pi,st.needsUpdate=!0,Aa(Wt,ue,oe,gn,st,Rn),st.side=ct,st.needsUpdate=!0,rt=!0}}rt===!0&&(mt.updateMultisampleRenderTarget(We),mt.updateRenderTargetMipmap(We))}I.setRenderTarget(Ve,qe,it),I.setClearColor(te,we),Ct!==void 0&&(oe.viewport=Ct),I.toneMapping=vt}function Us(N,X,ue){const oe=X.isScene===!0?X.overrideMaterial:null;for(let re=0,We=N.length;re<We;re++){const et=N[re],{object:Ve,geometry:qe,group:it}=et;let vt=et.material;vt.allowOverride===!0&&oe!==null&&(vt=oe),Ve.layers.test(ue.layers)&&Aa(Ve,X,ue,qe,vt,it)}}function Aa(N,X,ue,oe,re,We){H!==null&&re.isNodeMaterial&&H.setObject(N,re),N.onBeforeRender(I,X,ue,oe,re,We),N.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),re.onBeforeRender(I,X,ue,oe,N,We),re.transparent===!0&&re.side===Hr&&re.forceSinglePass===!1?(re.side=pi,re.needsUpdate=!0,I.renderBufferDirect(ue,X,oe,re,N,We),re.side=ao,re.needsUpdate=!0,I.renderBufferDirect(ue,X,oe,re,N,We),re.side=Hr):I.renderBufferDirect(ue,X,oe,re,N,We),N.onAfterRender(I,X,ue,oe,re,We)}function Ca(N){let X=0;for(const ue of N)ue.texture!==null&&X++;return X}function Os(N,X,ue){X.isScene!==!0&&(X=ht);const oe=ft.get(N),re=D.state.lights,We=D.state.shadowsArray,et=re.state.version,Ve=pe.getParameters(N,re.state,We,X,ue,D.state.lightProbeGridArray),qe=pe.getProgramCacheKey(Ve);let it=oe.programs;oe.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?X.environment:null,oe.fog=X.fog;const vt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;oe.envMap=F.get(N.envMap||oe.environment,vt),oe.envMapRotation=oe.environment!==null&&N.envMap===null?X.environmentRotation:N.envMapRotation,it===void 0&&(N.addEventListener("dispose",Ut),it=new Map,oe.programs=it,oe.programVariants=new Map);let Ct=it.get(qe);if(Ct!==void 0){if(oe.currentProgram===Ct&&oe.lightsStateVersion===et)return Jl(N,Ve),Ct}else Ve.uniforms=pe.getUniforms(N),H!==null&&N.isNodeMaterial&&H.build(N,ue,Ve),N.onBeforeCompile(Ve,I),Ct=pe.acquireProgram(Ve,qe),it.set(qe,Ct),oe.uniforms=Ve.uniforms;const rt=oe.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(rt.clippingPlanes=fe.uniform),Jl(N,Ve),oe.needsLights=_o(N),oe.lightsStateVersion=et,oe.needsLights&&(rt.ambientLightColor.value=re.state.ambient,rt.lightProbe.value=re.state.probe,rt.sunLights.value=re.state.sun,rt.sunLightShadows.value=re.state.sunShadow,rt.directionalLights.value=re.state.directional,rt.directionalLightShadows.value=re.state.directionalShadow,rt.spotLights.value=re.state.spot,rt.spotLightShadows.value=re.state.spotShadow,rt.rectAreaLights.value=re.state.rectArea,rt.ltc_1.value=re.state.rectAreaLTC1,rt.ltc_2.value=re.state.rectAreaLTC2,rt.pointLights.value=re.state.point,rt.pointLightShadows.value=re.state.pointShadow,rt.hemisphereLights.value=re.state.hemi,rt.sunShadowMatrix.value=re.state.sunShadowMatrix,rt.sunShadowCascade.value=re.state.sunShadowCascade,rt.directionalShadowMatrix.value=re.state.directionalShadowMatrix,rt.spotLightMatrix.value=re.state.spotLightMatrix,rt.spotLightMap.value=re.state.spotLightMap,rt.pointShadowMatrix.value=re.state.pointShadowMatrix),oe.numLightProbeGrids=Ca(D.state.lightProbeGridArray),oe.currentProgram=Ct,oe.uniformsList=null,Ct}function lf(N,X,ue,oe,re){const We=ft.get(N),et=We.currentProgram.id+","+oe+","+re;let Ve=We.programVariants.get(et);return Ve===void 0?(Ve=Os(N,X,ue),We.programVariants.set(et,Ve)):(We.currentProgram=Ve,We.uniformsList=null,We.outputColorSpace=oe,We.toneMapping=re),Ve}function rn(N){if(N.uniformsList===null){const X=N.currentProgram.getUniforms();N.uniformsList=Nc.seqWithValue(X.seq,N.uniforms)}return N.uniformsList}function Jl(N,X){const ue=ft.get(N);ue.outputColorSpace=X.outputColorSpace,ue.batching=X.batching,ue.batchingColor=X.batchingColor,ue.instancing=X.instancing,ue.instancingColor=X.instancingColor,ue.instancingMorph=X.instancingMorph,ue.skinning=X.skinning,ue.morphTargets=X.morphTargets,ue.morphNormals=X.morphNormals,ue.morphColors=X.morphColors,ue.morphTargetsCount=X.morphTargetsCount,ue.numClippingPlanes=X.numClippingPlanes,ue.numIntersection=X.numClipIntersection,ue.vertexAlphas=X.vertexAlphas,ue.vertexTangents=X.vertexTangents,ue.toneMapping=X.toneMapping}function Ra(N,X,ue,oe,re){X.isScene!==!0&&(X=ht),mt.resetTextureUnits();const We=X.fog,et=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?X.environment:null,Ve=j===null?I.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ft.workingColorSpace,qe=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,it=F.get(oe.envMap||et,qe),vt=oe.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Ct=!!ue.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),rt=!!ue.morphAttributes.position,Pt=!!ue.morphAttributes.normal,sn=!!ue.morphAttributes.color;let Yt=Wr;oe.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Yt=I.toneMapping);const Wt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,gn=Wt!==void 0?Wt.length:0,st=ft.get(oe),Rn=D.state.lights;if(ge===!0&&(xe===!0||N!==J)){const Ht=N===J&&oe.id===W;fe.setState(oe,N,Ht)}let ct=!1,ur=!1;oe.version===st.__version?st.needsLights&&st.lightsStateVersion!==Rn.state.version||re.isBatchedMesh&&st.batching===!1||!re.isBatchedMesh&&st.batching===!0||re.isBatchedMesh&&st.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&st.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&st.instancing===!1||!re.isInstancedMesh&&st.instancing===!0||re.isSkinnedMesh&&st.skinning===!1||!re.isSkinnedMesh&&st.skinning===!0||re.isInstancedMesh&&st.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&st.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&st.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&st.instancingMorph===!1&&re.morphTexture!==null||st.envMap!==it||oe.fog===!0&&st.fog!==We||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==fe.numPlanes||st.numIntersection!==fe.numIntersection)||st.vertexAlphas!==vt||st.vertexTangents!==Ct||st.morphTargets!==rt||st.morphNormals!==Pt||st.morphColors!==sn||st.morphTargetsCount!==gn||st.numLightProbeGrids!==Ca(D.state.lightProbeGridArray)?ct=!0:(st.outputColorSpace!==Ve||st.toneMapping!==Yt)&&(ur=!0):(ct=!0,st.__version=oe.version);let bn=st.currentProgram;(ct===!0||ur===!0)&&(bn=ur===!0?lf(oe,X,re,Ve,Yt):Os(oe,X,re),H&&oe.isNodeMaterial&&H.onUpdateProgram(oe,bn,st));let $r=!1,Ki=!1,cr=!1;const It=bn.getUniforms(),xn=st.uniforms;if(Oe.useProgram(bn.program)&&($r=!0,Ki=!0,cr=!0),oe.id!==W&&(W=oe.id,Ki=!0),$r||J!==N){Oe.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),It.setValue(K,"projectionMatrix",N.projectionMatrix),It.setValue(K,"viewMatrix",N.matrixWorldInverse);const Zt=It.map.cameraPosition;Zt!==void 0&&Zt.setValue(K,Ye.setFromMatrixPosition(N.matrixWorld)),Nt.logarithmicDepthBuffer&&It.setValue(K,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&It.setValue(K,"isOrthographic",N.isOrthographicCamera===!0),J!==N&&(J=N,Ki=!0,cr=!0)}if(st.needsLights&&(Rn.state.sunShadowMap.length>0&&It.setValue(K,"sunShadowMap",Rn.state.sunShadowMap,mt),Rn.state.directionalShadowMap.length>0&&It.setValue(K,"directionalShadowMap",Rn.state.directionalShadowMap,mt),Rn.state.spotShadowMap.length>0&&It.setValue(K,"spotShadowMap",Rn.state.spotShadowMap,mt),Rn.state.pointShadowMap.length>0&&It.setValue(K,"pointShadowMap",Rn.state.pointShadowMap,mt)),re.isSkinnedMesh){It.setOptional(K,re,"bindMatrix"),It.setOptional(K,re,"bindMatrixInverse");const Ht=re.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),It.setValue(K,"boneTexture",Ht.boneTexture,mt))}re.isBatchedMesh&&(It.setOptional(K,re,"batchingTexture"),It.setValue(K,"batchingTexture",re._matricesTexture,mt),It.setOptional(K,re,"batchingIdTexture"),It.setValue(K,"batchingIdTexture",re._indirectTexture,mt),It.setOptional(K,re,"batchingColorTexture"),re._colorsTexture!==null&&It.setValue(K,"batchingColorTexture",re._colorsTexture,mt));const Xn=ue.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&Me.update(re,ue,bn),(Ki||st.receiveShadow!==re.receiveShadow)&&(st.receiveShadow=re.receiveShadow,It.setValue(K,"receiveShadow",re.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&X.environment!==null&&(xn.envMapIntensity.value=X.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=rR()),Ki){if(It.setValue(K,"toneMappingExposure",I.toneMappingExposure),st.needsLights&&Zl(xn,cr),We&&oe.fog===!0&&Ae.refreshFogUniforms(xn,We),Ae.refreshMaterialUniforms(xn,oe,ye,Ne,D.state.transmissionRenderTarget[N.id]),st.needsLights&&st.numLightProbeGrids>0){const Ht=T;let Zt=0;for(const In of D.state.lightProbeGridArray)In.texture!==null&&(Ht.textures[Zt]=In.texture,Ht.min[Zt]=In.boundingBox.min,Ht.max[Zt]=In.boundingBox.max,Ht.resolution[Zt]=In.resolution,Zt++);for(const In in Ht)Ht[In].length=Zt;xn.probesSH.value=Ht.textures,xn.probesMin.value=Ht.min,xn.probesMax.value=Ht.max,xn.probesResolution.value=Ht.resolution}Nc.upload(K,rn(st),xn,mt)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Nc.upload(K,rn(st),xn,mt),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&It.setValue(K,"center",re.center),It.setValue(K,"modelViewMatrix",re.modelViewMatrix),It.setValue(K,"normalMatrix",re.normalMatrix),It.setValue(K,"modelMatrix",re.matrixWorld),oe.uniformsGroups!==void 0){const Ht=oe.uniformsGroups;for(let Zt=0,In=Ht.length;Zt<In;Zt++){const Jr=Ht[Zt];ut.update(Jr,bn),ut.bind(Jr,bn)}}return bn}function Zl(N,X){N.ambientLightColor.needsUpdate=X,N.lightProbe.needsUpdate=X,N.sunLights.needsUpdate=X,N.sunLightShadows.needsUpdate=X,N.directionalLights.needsUpdate=X,N.directionalLightShadows.needsUpdate=X,N.pointLights.needsUpdate=X,N.pointLightShadows.needsUpdate=X,N.spotLights.needsUpdate=X,N.spotLightShadows.needsUpdate=X,N.rectAreaLights.needsUpdate=X,N.hemisphereLights.needsUpdate=X}function _o(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(N,X,ue){const oe=ft.get(N);oe.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),ft.get(N.texture).__webglTexture=X,ft.get(N.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ue,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,X){const ue=ft.get(N);ue.__webglFramebuffer=X,ue.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(N,X=0,ue=0){j=N,ie=X,V=ue;let oe=null,re=!1,We=!1;if(N){const Ve=ft.get(N);if(Ve.__useDefaultFramebuffer!==void 0){Oe.bindFramebuffer(K.FRAMEBUFFER,Ve.__webglFramebuffer),U.copy(N.viewport),ee.copy(N.scissor),be=N.scissorTest,Oe.viewport(U),Oe.scissor(ee),Oe.setScissorTest(be),W=-1;return}else if(Ve.__webglFramebuffer===void 0)mt.setupRenderTarget(N);else if(Ve.__hasExternalTextures)mt.rebindTextures(N,ft.get(N.texture).__webglTexture,ft.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const vt=N.depthTexture;if(Ve.__boundDepthTexture!==vt){if(vt!==null&&ft.has(vt)&&(N.width!==vt.image.width||N.height!==vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(N)}}const qe=N.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(We=!0);const it=ft.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(it[X])?oe=it[X][ue]:oe=it[X],re=!0):N.samples>0&&mt.useMultisampledRTT(N)===!1?oe=ft.get(N).__webglMultisampledFramebuffer:Array.isArray(it)?oe=it[ue]:oe=it,U.copy(N.viewport),ee.copy(N.scissor),be=N.scissorTest}else U.copy(nt).multiplyScalar(ye).floor(),ee.copy(xt).multiplyScalar(ye).floor(),be=he;if(ue!==0&&(oe=$),Oe.bindFramebuffer(K.FRAMEBUFFER,oe)&&Oe.drawBuffers(N,oe),Oe.viewport(U),Oe.scissor(ee),Oe.setScissorTest(be),re){const Ve=ft.get(N.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ve.__webglTexture,ue)}else if(We){const Ve=X;for(let qe=0;qe<N.textures.length;qe++){const it=ft.get(N.textures[qe]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+qe,it.__webglTexture,ue,Ve)}}else if(N!==null&&ue!==0){const Ve=ft.get(N.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ve.__webglTexture,ue)}W=-1};function jl(N){const X=ft.get(N);return(X.__readFormat!==N.format||X.__readType!==N.type)&&(X.__readFormat=N.format,X.__readType=N.type,X.__formatReadable=Nt.textureFormatReadable(N.format),X.__typeReadable=Nt.textureTypeReadable(N.type)),X}this.readRenderTargetPixels=function(N,X,ue,oe,re,We,et,Ve=0){if(!(N&&N.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=ft.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&et!==void 0&&(qe=qe[et],Array.isArray(qe)&&(qe=qe[0])),qe){Oe.bindFramebuffer(K.FRAMEBUFFER,qe);try{const it=N.textures[Ve],vt=it.format,Ct=it.type;N.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ve);const rt=jl(it);if(rt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=N.width-oe&&ue>=0&&ue<=N.height-re&&K.readPixels(X,ue,oe,re,Fe.convert(vt),Fe.convert(Ct),We)}finally{const it=j!==null?ft.get(j).__webglFramebuffer:null;Oe.bindFramebuffer(K.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(N,X,ue,oe,re,We,et,Ve=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=ft.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&et!==void 0&&(qe=qe[et],Array.isArray(qe)&&(qe=qe[0])),qe)if(X>=0&&X<=N.width-oe&&ue>=0&&ue<=N.height-re){Oe.bindFramebuffer(K.FRAMEBUFFER,qe);const it=N.textures[Ve],vt=it.format,Ct=it.type;N.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ve);const rt=jl(it);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Pt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Pt),K.bufferData(K.PIXEL_PACK_BUFFER,We.byteLength,K.STREAM_READ),K.readPixels(X,ue,oe,re,Fe.convert(vt),Fe.convert(Ct),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);const sn=j!==null?ft.get(j).__webglFramebuffer:null;Oe.bindFramebuffer(K.FRAMEBUFFER,sn);const Yt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await XM(K,Yt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Pt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,We),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Pt),K.deleteSync(Yt),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,X=null,ue=0){const oe=Math.pow(2,-ue),re=Math.floor(N.image.width*oe),We=Math.floor(N.image.height*oe),et=X!==null?X.x:0,Ve=X!==null?X.y:0;mt.setTexture2D(N,0),K.copyTexSubImage2D(K.TEXTURE_2D,ue,0,0,et,Ve,re,We),Oe.unbindTexture()},this.copyTextureToTexture=function(N,X,ue=null,oe=null,re=0,We=0){let et,Ve,qe,it,vt,Ct,rt,Pt,sn;const Yt=N.isCompressedTexture?N.mipmaps[We]:N.image;if(ue!==null)et=ue.max.x-ue.min.x,Ve=ue.max.y-ue.min.y,qe=ue.isBox3?ue.max.z-ue.min.z:1,it=ue.min.x,vt=ue.min.y,Ct=ue.isBox3?ue.min.z:0;else{const It=Math.pow(2,-re);et=Math.floor(Yt.width*It),Ve=Math.floor(Yt.height*It),N.isDataArrayTexture?qe=Yt.depth:N.isData3DTexture?qe=Math.floor(Yt.depth*It):qe=1,it=0,vt=0,Ct=0}oe!==null?(rt=oe.x,Pt=oe.y,sn=oe.z):(rt=0,Pt=0,sn=0);const Wt=Fe.convert(X.format),gn=Fe.convert(X.type);let st;X.isData3DTexture?(mt.setTexture3D(X,0),st=K.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(mt.setTexture2DArray(X,0),st=K.TEXTURE_2D_ARRAY):(mt.setTexture2D(X,0),st=K.TEXTURE_2D),Oe.activeTexture(K.TEXTURE0),Oe.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,X.flipY),Oe.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Oe.pixelStorei(K.UNPACK_ALIGNMENT,X.unpackAlignment);const Rn=Oe.getParameter(K.UNPACK_ROW_LENGTH),ct=Oe.getParameter(K.UNPACK_IMAGE_HEIGHT),ur=Oe.getParameter(K.UNPACK_SKIP_PIXELS),bn=Oe.getParameter(K.UNPACK_SKIP_ROWS),$r=Oe.getParameter(K.UNPACK_SKIP_IMAGES);Oe.pixelStorei(K.UNPACK_ROW_LENGTH,Yt.width),Oe.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Yt.height),Oe.pixelStorei(K.UNPACK_SKIP_PIXELS,it),Oe.pixelStorei(K.UNPACK_SKIP_ROWS,vt),Oe.pixelStorei(K.UNPACK_SKIP_IMAGES,Ct);const Ki=N.isDataArrayTexture||N.isData3DTexture,cr=X.isDataArrayTexture||X.isData3DTexture;if(N.isDepthTexture){const It=ft.get(N),xn=ft.get(X),Xn=ft.get(It.__renderTarget),Ht=ft.get(xn.__renderTarget);Oe.bindFramebuffer(K.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Oe.bindFramebuffer(K.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Zt=0;Zt<qe;Zt++)Ki&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ft.get(N).__webglTexture,re,Ct+Zt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ft.get(X).__webglTexture,We,sn+Zt)),K.blitFramebuffer(it,vt,it+et,vt+Ve,rt,Pt,rt+et,Pt+Ve,K.DEPTH_BUFFER_BIT,K.NEAREST);Oe.bindFramebuffer(K.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(re!==0||N.isRenderTargetTexture||ft.has(N)){const It=ft.get(N),xn=ft.get(X);Oe.bindFramebuffer(K.READ_FRAMEBUFFER,k),Oe.bindFramebuffer(K.DRAW_FRAMEBUFFER,Z);for(let Xn=0;Xn<qe;Xn++)Ki?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,It.__webglTexture,re,Ct+Xn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,It.__webglTexture,re),cr?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,xn.__webglTexture,We,sn+Xn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,xn.__webglTexture,We),re!==0?K.blitFramebuffer(it,vt,it+et,vt+Ve,rt,Pt,rt+et,Pt+Ve,K.COLOR_BUFFER_BIT,K.NEAREST):cr?K.copyTexSubImage3D(st,We,rt,Pt,sn+Xn,it,vt,et,Ve):K.copyTexSubImage2D(st,We,rt,Pt,it,vt,et,Ve);Oe.bindFramebuffer(K.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else cr?N.isDataTexture||N.isData3DTexture?K.texSubImage3D(st,We,rt,Pt,sn,et,Ve,qe,Wt,gn,Yt.data):X.isCompressedArrayTexture?K.compressedTexSubImage3D(st,We,rt,Pt,sn,et,Ve,qe,Wt,Yt.data):K.texSubImage3D(st,We,rt,Pt,sn,et,Ve,qe,Wt,gn,Yt):N.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,We,rt,Pt,et,Ve,Wt,gn,Yt.data):N.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,We,rt,Pt,Yt.width,Yt.height,Wt,Yt.data):K.texSubImage2D(K.TEXTURE_2D,We,rt,Pt,et,Ve,Wt,gn,Yt);Oe.pixelStorei(K.UNPACK_ROW_LENGTH,Rn),Oe.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ct),Oe.pixelStorei(K.UNPACK_SKIP_PIXELS,ur),Oe.pixelStorei(K.UNPACK_SKIP_ROWS,bn),Oe.pixelStorei(K.UNPACK_SKIP_IMAGES,$r),We===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&K.generateMipmap(st),Oe.unbindTexture()},this.initRenderTarget=function(N){ft.get(N).__webglFramebuffer===void 0&&mt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?mt.setTextureCube(N,0):N.isData3DTexture?mt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?mt.setTexture2DArray(N,0):mt.setTexture2D(N,0),Oe.unbindTexture()},this.resetState=function(){ie=0,V=0,j=null,Oe.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}}function zr(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Ax(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ni={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ul={duration:.5,overwrite:!1,delay:0},nm,Wn,an,Wi=1e8,$t=1/Wi,Mp=Math.PI*2,oR=Mp/4,aR=0,Cx=Math.sqrt,lR=Math.cos,uR=Math.sin,zn=function(e){return typeof e=="string"},vn=function(e){return typeof e=="function"},Yr=function(e){return typeof e=="number"},im=function(e){return typeof e>"u"},Tr=function(e){return typeof e=="object"},mi=function(e){return e!==!1},rm=function(){return typeof window<"u"},wc=function(e){return vn(e)||zn(e)},Rx=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ei=Array.isArray,cR=/random\([^)]+\)/g,fR=/,\s*/g,nv=/(?:-?\.?\d|\.)+/gi,bx=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ra=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Sh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Px=/[+-]=-?[.\d]+/,dR=/[^,'"\[\]\s]+/gi,hR=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,dn,_r,Ep,sm,Di={},Wc={},Lx,Nx=function(e){return(Wc=ga(e,Di))&&xi},om=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ol=function(e,t){return!t&&console.warn(e)},Dx=function(e,t){return e&&(Di[e]=t)&&Wc&&(Wc[e]=t)||Di},Fl=function(){return 0},pR={suppressEvents:!0,isStart:!0,kill:!1},Dc={suppressEvents:!0,kill:!1},mR={suppressEvents:!0},am={},Cs=[],wp={},Ix,Ci={},Mh={},iv=30,Ic=[],lm="",um=function(e){var t=e[0],n,r;if(Tr(t)||vn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Ic.length;r--&&!Ic[r].targetTest(t););n=Ic[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new ny(e[r],n)))||e.splice(r,1);return e},io=function(e){return e._gsap||um(Xi(e))[0]._gsap},Ux=function(e,t,n){return(n=e[t])&&vn(n)?e[t]():im(n)&&e.getAttribute&&e.getAttribute(t)||n},gi=function(e,t){return(e=e.split(",")).forEach(t)||e},Sn=function(e){return Math.round(e*1e5)/1e5||0},fn=function(e){return Math.round(e*1e7)/1e7||0},la=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},gR=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Xc=function(){var e=Cs.length,t=Cs.slice(0),n,r;for(wp={},Cs.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},cm=function(e){return!!(e._initted||e._startAt||e.add)},Ox=function(e,t,n,r){Cs.length&&!Wn&&Xc(),e.render(t,n,!!(Wn&&t<0&&cm(e))),Cs.length&&!Wn&&Xc()},Fx=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(dR).length<2?t:zn(e)?e.trim():e},kx=function(e){return e},Ii=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},_R=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},ga=function(e,t){for(var n in t)e[n]=t[n];return e},rv=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Tr(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},Yc=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},El=function(e){var t=e.parent||dn,n=e.keyframes?_R(ei(e.keyframes)):Ii;if(mi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},vR=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Bx=function(e,t,n,r,a){var l=e[r],c;if(a)for(c=t[a];l&&l[a]>c;)l=l._prev;return l?(t._next=l._next,l._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=l,t.parent=t._dp=e,t},nf=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var a=t._prev,l=t._next;a?a._next=l:e[n]===t&&(e[n]=l),l?l._prev=a:e[r]===t&&(e[r]=a),t._next=t._prev=t.parent=null},Ls=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ro=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},xR=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Tp=function(e,t,n,r){return e._startAt&&(Wn?e._startAt.revert(Dc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},yR=function s(e){return!e||e._ts&&s(e.parent)},sv=function(e){return e._repeat?_a(e._tTime,e=e.duration()+e._rDelay)*e:0},_a=function(e,t){var n=Math.floor(e=fn(e/t));return e&&n===e?n-1:n},qc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},rf=function(e){return e._end=fn(e._start+(e._tDur/Math.abs(e._ts||e._rts||$t)||0))},sf=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=fn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),rf(e),n._dirty||ro(n,e)),e},zx=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=qc(e.rawTime(),t),(!t._dur||ql(0,t.totalDuration(),n)-t._tTime>$t)&&t.render(n,!0)),ro(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-$t}},xr=function(e,t,n,r){return t.parent&&Ls(t),t._start=fn((Yr(n)?n:!n&&Kc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==dn?Hi(e,n,t):e._time)+t._delay),t._end=fn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Bx(e,t,"_first","_last",e._sort?"_start":0),Kc(t)||(e._recent=t),r||zx(e,t),e._ts<0&&sf(e,e._tTime),e},Gx=function(e,t){return(Di.ScrollTrigger||om("scrollTrigger",t))&&Di.ScrollTrigger.create(t,e)},Hx=function(e,t,n,r,a){if(dm(e,t,a),!e._initted)return 1;if(!n&&e._pt&&!Wn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Ix!==bi.frame)return Cs.push(e),e._lazy=[a,r],1},SR=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Kc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},MR=function(e,t,n,r){var a=e.ratio,l=t<0||!t&&(!e._start&&SR(e)&&!(!e._initted&&Kc(e))||(e._ts<0||e._dp._ts<0)&&!Kc(e))?0:1,c=e._rDelay,f=0,d,p,g;if(c&&e._repeat&&(f=ql(0,e._tDur,t),p=_a(f,c),e._yoyo&&p&1&&(l=1-l),p!==_a(e._tTime,c)&&(a=1-l,e.vars.repeatRefresh&&e._initted&&e.invalidate())),l!==a||Wn||r||e._zTime===$t||!t&&e._zTime){if(!e._initted&&Hx(e,t,r,n,f))return;for(g=e._zTime,e._zTime=t||(n?$t:0),n||(n=t&&!g),e.ratio=l,e._from&&(l=1-l),e._time=0,e._tTime=f,d=e._pt;d;)d.r(l,d.d),d=d._next;t<0&&Tp(e,t,n,!0),e._onUpdate&&!n&&Pi(e,"onUpdate"),f&&e._repeat&&!n&&e.parent&&Pi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===l&&(l&&Ls(e,1),!n&&!Wn&&(Pi(e,l?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},ER=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},va=function(e,t,n,r){var a=e._repeat,l=fn(t)||0,c=e._tTime/e._tDur;return c&&!r&&(e._time*=l/e._dur),e._dur=l,e._tDur=a?a<0?1e10:fn(l*(a+1)+e._rDelay*a):l,c>0&&!r&&sf(e,e._tTime=e._tDur*c),e.parent&&rf(e),n||ro(e.parent,e),e},ov=function(e){return e instanceof di?ro(e):va(e,e._dur)},wR={_start:0,endTime:Fl,totalDuration:Fl},Hi=function s(e,t,n){var r=e.labels,a=e._recent||wR,l=e.duration()>=Wi?a.endTime(!1):e._dur,c,f,d;return zn(t)&&(isNaN(t)||t in r)?(f=t.charAt(0),d=t.substr(-1)==="%",c=t.indexOf("="),f==="<"||f===">"?(c>=0&&(t=t.replace(/=/,"")),(f==="<"?a._start:a.endTime(a._repeat>=0))+(parseFloat(t.substr(1))||0)*(d?(c<0?a:n).totalDuration()/100:1)):c<0?(t in r||(r[t]=l),r[t]):(f=parseFloat(t.charAt(c-1)+t.substr(c+1)),d&&n&&(f=f/100*(ei(n)?n[0]:n).totalDuration()),c>1?s(e,t.substr(0,c-1),n)+f:l+f)):t==null?l:+t},wl=function(e,t,n){var r=Yr(t[1]),a=(r?2:1)+(e<2?0:1),l=t[a],c,f;if(r&&(l.duration=t[1]),l.parent=n,e){for(c=l,f=n;f&&!("immediateRender"in c);)c=f.vars.defaults||{},f=mi(f.vars.inherit)&&f.parent;l.immediateRender=mi(c.immediateRender),e<2?l.runBackwards=1:l.startAt=t[a-1]}return new Tn(t[0],l,t[a+1])},Is=function(e,t){return e||e===0?t(e):t},ql=function(e,t,n){return n<e?e:n>t?t:n},jn=function(e,t){return!zn(e)||!(t=hR.exec(e))?"":t[1]},TR=function(e,t,n){return Is(n,function(r){return ql(e,t,r)})},Ap=[].slice,Vx=function(e,t){return e&&Tr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Tr(e[0]))&&!e.nodeType&&e!==_r},AR=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var a;return zn(r)&&!t||Vx(r,1)?(a=n).push.apply(a,Xi(r)):n.push(r)})||n},Xi=function(e,t,n){return an&&!t&&an.selector?an.selector(e):zn(e)&&!n&&(Ep||!xa())?Ap.call((t||sm).querySelectorAll(e),0):ei(e)?AR(e,n):Vx(e)?Ap.call(e,0):e?[e]:[]},Cp=function(e){return e=Xi(e)[0]||Ol("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Xi(t,n.querySelectorAll?n:n===e?Ol("Invalid scope")||sm.createElement("div"):e)}},Wx=function(e){return e.sort(function(){return .5-Math.random()})},Xx=function(e){if(vn(e))return e;var t=Tr(e)?e:{each:e},n=so(t.ease),r=t.from||0,a=parseFloat(t.base)||0,l={},c=r>0&&r<1,f=isNaN(r)||c,d=t.axis,p=r,g=r;return zn(r)?p=g={center:.5,edges:.5,end:1}[r]||0:!c&&f&&(p=r[0],g=r[1]),function(_,v,E){var M=(E||t).length,x=l[M],y,C,R,T,L,D,w,A,O;if(!x){if(O=t.grid==="auto"?0:(t.grid||[1,Wi])[1],!O){for(w=-Wi;w<(w=E[O++].getBoundingClientRect().left)&&O<M;);O<M&&O--}for(x=l[M]=[],y=f?Math.min(O,M)*p-.5:r%O,C=O===Wi?0:f?M*g/O-.5:r/O|0,w=0,A=Wi,D=0;D<M;D++)R=D%O-y,T=C-(D/O|0),x[D]=L=d?Math.abs(d==="y"?T:R):Cx(R*R+T*T),L>w&&(w=L),L<A&&(A=L);r==="random"&&Wx(x),x.max=w-A,x.min=A,x.v=M=(parseFloat(t.amount)||parseFloat(t.each)*(O>M?M-1:d?d==="y"?M/O:O:Math.max(O,M/O))||0)*(r==="edges"?-1:1),x.b=M<0?a-M:a,x.u=jn(t.amount||t.each)||0,n=n&&M<0?BR(n):n}return M=(x[_]-x.min)/x.max||0,fn(x.b+(n?n(M):M)*x.v)+x.u}},Rp=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=fn(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Yr(n)?0:jn(n))}},Yx=function(e,t){var n=ei(e),r,a;return!n&&Tr(e)&&(r=n=e.radius||Wi,e.values?(e=Xi(e.values),(a=!Yr(e[0]))&&(r*=r)):e=Rp(e.increment)),Is(t,n?vn(e)?function(l){return a=e(l),Math.abs(a-l)<=r?a:l}:function(l){for(var c=parseFloat(a?l.x:l),f=parseFloat(a?l.y:0),d=Wi,p=0,g=e.length,_,v;g--;)a?(_=e[g].x-c,v=e[g].y-f,_=_*_+v*v):_=Math.abs(e[g]-c),_<d&&(d=_,p=g);return p=!r||d<=r?e[p]:l,a||p===l||Yr(l)?p:p+jn(l)}:Rp(e))},qx=function(e,t,n,r){return Is(ei(e)?!t:n===!0?!!(n=0):!r,function(){return ei(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},CR=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(a,l){return l(a)},r)}},RR=function(e,t){return function(n){return e(parseFloat(n))+(t||jn(n))}},bR=function(e,t,n){return $x(e,t,0,1,n)},Kx=function(e,t,n){return Is(n,function(r){return e[~~t(r)]})},PR=function s(e,t,n){var r=t-e;return ei(e)?Kx(e,s(0,e.length),t):Is(n,function(a){return(r+(a-e)%r)%r+e})},LR=function s(e,t,n){var r=t-e,a=r*2;return ei(e)?Kx(e,s(0,e.length-1),t):Is(n,function(l){return l=(a+(l-e)%a)%a||0,e+(l>r?a-l:l)})},kl=function(e){return e.replace(cR,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(fR);return qx(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},$x=function(e,t,n,r,a){var l=t-e,c=r-n;return Is(a,function(f){return n+((f-e)/l*c||0)})},NR=function s(e,t,n,r){var a=isNaN(e+t)?0:function(v){return(1-v)*e+v*t};if(!a){var l=zn(e),c={},f,d,p,g,_;if(n===!0&&(r=1)&&(n=null),l)e={p:e},t={p:t};else if(ei(e)&&!ei(t)){for(p=[],g=e.length,_=g-2,d=1;d<g;d++)p.push(s(e[d-1],e[d]));g--,a=function(E){E*=g;var M=Math.min(_,~~E);return p[M](E-M)},n=t}else r||(e=ga(ei(e)?[]:{},e));if(!p){for(f in t)fm.call(c,e,f,"get",t[f]);a=function(E){return mm(E,c)||(l?e.p:e)}}}return Is(n,a)},av=function(e,t,n){var r=e.labels,a=Wi,l,c,f;for(l in r)c=r[l]-t,c<0==!!n&&c&&a>(c=Math.abs(c))&&(f=l,a=c);return f},Pi=function(e,t,n){var r=e.vars,a=r[t],l=an,c=e._ctx,f,d,p;if(a)return f=r[t+"Params"],d=r.callbackScope||e,n&&Cs.length&&Xc(),c&&(an=c),p=f?a.apply(d,f):a.call(d),an=l,p},_l=function(e){return Ls(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Wn),e.progress()<1&&Pi(e,"onInterrupt"),e},sa,Jx=[],Zx=function(e){if(e)if(e=!e.name&&e.default||e,rm()||e.headless){var t=e.name,n=vn(e),r=t&&!n&&e.init?function(){this._props=[]}:e,a={init:Fl,render:mm,add:fm,kill:$R,modifier:KR,rawVars:0},l={targetTest:0,get:0,getSetter:pm,aliases:{},register:0};if(xa(),e!==r){if(Ci[t])return;Ii(r,Ii(Yc(e,a),l)),ga(r.prototype,ga(a,Yc(e,l))),Ci[r.prop=t]=r,e.targetTest&&(Ic.push(r),am[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Dx(t,r),e.register&&e.register(xi,r,_i)}else Jx.push(e)},jt=255,vl={aqua:[0,jt,jt],lime:[0,jt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,jt],navy:[0,0,128],white:[jt,jt,jt],olive:[128,128,0],yellow:[jt,jt,0],orange:[jt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[jt,0,0],pink:[jt,192,203],cyan:[0,jt,jt],transparent:[jt,jt,jt,0]},Eh=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*jt+.5|0},jx=function(e,t,n){var r=e?Yr(e)?[e>>16,e>>8&jt,e&jt]:0:vl.black,a,l,c,f,d,p,g,_,v,E;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),vl[e])r=vl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(a=e.charAt(1),l=e.charAt(2),c=e.charAt(3),e="#"+a+a+l+l+c+c+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&jt,r&jt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&jt,e&jt]}else if(e.substr(0,3)==="hsl"){if(r=E=e.match(nv),!t)f=+r[0]%360/360,d=+r[1]/100,p=+r[2]/100,l=p<=.5?p*(d+1):p+d-p*d,a=p*2-l,r.length>3&&(r[3]*=1),r[0]=Eh(f+1/3,a,l),r[1]=Eh(f,a,l),r[2]=Eh(f-1/3,a,l);else if(~e.indexOf("="))return r=e.match(bx),n&&r.length<4&&(r[3]=1),r}else r=e.match(nv)||vl.transparent;r=r.map(Number)}return t&&!E&&(a=r[0]/jt,l=r[1]/jt,c=r[2]/jt,g=Math.max(a,l,c),_=Math.min(a,l,c),p=(g+_)/2,g===_?f=d=0:(v=g-_,d=p>.5?v/(2-g-_):v/(g+_),f=g===a?(l-c)/v+(l<c?6:0):g===l?(c-a)/v+2:(a-l)/v+4,f*=60),r[0]=~~(f+.5),r[1]=~~(d*100+.5),r[2]=~~(p*100+.5)),n&&r.length<4&&(r[3]=1),r},Qx=function(e){var t=[],n=[],r=-1;return e.split(Rs).forEach(function(a){var l=a.match(ra)||[];t.push.apply(t,l),n.push(r+=l.length+1)}),t.c=n,t},lv=function(e,t,n){var r="",a=(e+r).match(Rs),l=t?"hsla(":"rgba(",c=0,f,d,p,g;if(!a)return e;if(a=a.map(function(_){return(_=jx(_,t,1))&&l+(t?_[0]+","+_[1]+"%,"+_[2]+"%,"+_[3]:_.join(","))+")"}),n&&(p=Qx(e),f=n.c,f.join(r)!==p.c.join(r)))for(d=e.replace(Rs,"1").split(ra),g=d.length-1;c<g;c++)r+=d[c]+(~f.indexOf(c)?a.shift()||l+"0,0,0,0)":(p.length?p:a.length?a:n).shift());if(!d)for(d=e.split(Rs),g=d.length-1;c<g;c++)r+=d[c]+a[c];return r+d[g]},Rs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in vl)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),DR=/hsl[a]?\(/,ey=function(e){var t=e.join(" "),n;if(Rs.lastIndex=0,Rs.test(t))return n=DR.test(t),e[1]=lv(e[1],n),e[0]=lv(e[0],n,Qx(e[1])),!0},Bl,bi=(function(){var s=Date.now,e=500,t=33,n=s(),r=n,a=1e3/240,l=a,c=[],f,d,p,g,_,v,E=function M(x){var y=s()-r,C=x===!0,R,T,L,D;if((y>e||y<0)&&(n+=y-t),r+=y,L=r-n,R=L-l,(R>0||C)&&(D=++g.frame,_=L-g.time*1e3,g.time=L=L/1e3,l+=R+(R>=a?0:a-R),T=1),C||(f=d(M)),T)for(v=0;v<c.length;v++)c[v](L,_,D,x)};return g={time:0,frame:0,tick:function(){E(!0)},deltaRatio:function(x){return _/(1e3/(x||60))},wake:function(){Lx&&(!Ep&&rm()&&(_r=Ep=window,sm=_r.document||{},Di.gsap=xi,(_r.gsapVersions||(_r.gsapVersions=[])).push(xi.version),Nx(Wc||_r.GreenSockGlobals||!_r.gsap&&_r||{}),Jx.forEach(Zx)),p=typeof requestAnimationFrame<"u"&&requestAnimationFrame,f&&g.sleep(),d=p||function(x){return setTimeout(x,l-g.time*1e3+1|0)},Bl=1,E(2))},sleep:function(){(p?cancelAnimationFrame:clearTimeout)(f),Bl=0,d=Fl},lagSmoothing:function(x,y){e=x||1/0,t=Math.min(y||33,e)},fps:function(x){a=1e3/(x||240),l=g.time*1e3+a},add:function(x,y,C){var R=y?function(T,L,D,w){x(T,L,D,w),g.remove(R)}:x;return g.remove(x),c[C?"unshift":"push"](R),xa(),R},remove:function(x,y){~(y=c.indexOf(x))&&c.splice(y,1)&&v>=y&&v--},_listeners:c},g})(),xa=function(){return!Bl&&bi.wake()},Bt={},IR=/^[\d.\-M][\d.\-,\s]/,UR=/["']/g,OR=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],a=1,l=n.length,c,f,d;a<l;a++)f=n[a],c=a!==l-1?f.lastIndexOf(","):f.length,d=f.substr(0,c),t[r]=isNaN(d)?d.replace(UR,"").trim():+d,r=f.substr(c+1).trim();return t},FR=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},kR=function(e){var t=(e+"").split("("),n=Bt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[OR(t[1])]:FR(e).split(",").map(Fx)):Bt._CE&&IR.test(e)?Bt._CE("",e):n},BR=function(e){return function(t){return 1-e(1-t)}},so=function(e,t){return e&&(vn(e)?e:Bt[e]||kR(e))||t},po=function(e,t,n,r){n===void 0&&(n=function(f){return 1-t(1-f)}),r===void 0&&(r=function(f){return f<.5?t(f*2)/2:1-t((1-f)*2)/2});var a={easeIn:t,easeOut:n,easeInOut:r},l;return gi(e,function(c){Bt[c]=Di[c]=a,Bt[l=c.toLowerCase()]=n;for(var f in a)Bt[l+(f==="easeIn"?".in":f==="easeOut"?".out":".inOut")]=Bt[c+"."+f]=a[f]}),a},ty=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},wh=function s(e,t,n){var r=t>=1?t:1,a=(n||(e?.3:.45))/(t<1?t:1),l=a/Mp*(Math.asin(1/r)||0),c=function(p){return p===1?1:r*Math.pow(2,-10*p)*uR((p-l)*a)+1},f=e==="out"?c:e==="in"?function(d){return 1-c(1-d)}:ty(c);return a=Mp/a,f.config=function(d,p){return s(e,d,p)},f},Th=function s(e,t){t===void 0&&(t=1.70158);var n=function(l){return l?--l*l*((t+1)*l+t)+1:0},r=e==="out"?n:e==="in"?function(a){return 1-n(1-a)}:ty(n);return r.config=function(a){return s(e,a)},r};gi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;po(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Bt.Linear.easeNone=Bt.none=Bt.Linear.easeIn;po("Elastic",wh("in"),wh("out"),wh());(function(s,e){var t=1/e,n=2*t,r=2.5*t,a=function(c){return c<t?s*c*c:c<n?s*Math.pow(c-1.5/e,2)+.75:c<r?s*(c-=2.25/e)*c+.9375:s*Math.pow(c-2.625/e,2)+.984375};po("Bounce",function(l){return 1-a(1-l)},a)})(7.5625,2.75);po("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});po("Circ",function(s){return-(Cx(1-s*s)-1)});po("Sine",function(s){return s===1?1:-lR(s*oR)+1});po("Back",Th("in"),Th("out"),Th());Bt.SteppedEase=Bt.steps=Di.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),a=t?1:0,l=1-$t;return function(c){return((r*ql(0,l,c)|0)+a)*n}}};Ul.ease=Bt["quad.out"];gi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return lm+=s+","+s+"Params,"});var ny=function(e,t){this.id=aR++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Ux,this.set=t?t.getSetter:pm},zl=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,va(this,+t.duration,1,1),this.data=t.data,an&&(this._ctx=an,an.data.push(this)),Bl||bi.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,va(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(xa(),!arguments.length)return this._tTime;var a=this._dp;if(a&&a.smoothChildTiming&&this._ts){for(sf(this,n),!a._dp||a.parent||zx(a,this);a&&a.parent;)a.parent._time!==a._start+(a._ts>=0?a._tTime/a._ts:(a.totalDuration()-a._tTime)/-a._ts)&&a.totalTime(a._tTime,!0),a=a.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&xr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===$t||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Ox(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+sv(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+sv(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var a=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*a,r):this._repeat?_a(this._tTime,a)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-$t?0:this._rts;if(this._rts===n)return this;var a=this.parent&&this._ts?qc(this.parent._time,this):this._tTime,l=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-$t?0:this._rts;var c=this.totalDuration();return(l!==this._rts<0||a>0&&a<c)&&this.totalTime(ql(-Math.abs(this._delay),c,a),r!==!1),rf(this),xR(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{xa(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,a=this.progress()===1&&Math.abs(this._zTime)!==$t,l;if(a)for(this._tTime-=$t,l=this._first;l;){if(!l._dur&&l._zTime<0&&l._ts&&l._start<=r+$t){a=!1;break}l=l._next}this.totalTime(r,a)}return this},e.startTime=function(n){if(arguments.length){this._start=fn(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&xr(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(mi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?qc(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=mR);var r=Wn;return Wn=n,cm(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Wn=r,this},e.globalTime=function(n){for(var r=this,a=arguments.length?n:r.rawTime();r;)a=r._start+a/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):a},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,ov(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,ov(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(Hi(this,n),mi(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,mi(r)),this._dur||(this._zTime=-$t),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-$t:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-$t,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,a;return!!(!n||this._ts&&this._initted&&n.isActive()&&(a=n.rawTime(!0))>=r&&a<this.endTime(!0)-$t)},e.eventCallback=function(n,r,a){var l=this.vars;return arguments.length>1?(r?(l[n]=r,a&&(l[n+"Params"]=a),n==="onUpdate"&&(this._onUpdate=r)):delete l[n],this):l[n]},e.then=function(n){var r=this,a=r._prom;return new Promise(function(l){var c=vn(n)?n:kx,f=function(){var p=r.then;r.then=null,a&&a(),vn(c)&&(c=c(r))&&(c.then||c===r)&&(r.then=p),l(c),r.then=p};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?f():r._prom=f})},e.kill=function(){_l(this)},s})();Ii(zl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-$t,_prom:0,_ps:!1,_rts:1});var di=(function(s){Ax(e,s);function e(n,r){var a;return n===void 0&&(n={}),a=s.call(this,n)||this,a.labels={},a.smoothChildTiming=!!n.smoothChildTiming,a.autoRemoveChildren=!!n.autoRemoveChildren,a._sort=mi(n.sortChildren),dn&&xr(n.parent||dn,zr(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),n.scrollTrigger&&Gx(zr(a),n.scrollTrigger),a}var t=e.prototype;return t.to=function(r,a,l){return wl(0,arguments,this),this},t.from=function(r,a,l){return wl(1,arguments,this),this},t.fromTo=function(r,a,l,c){return wl(2,arguments,this),this},t.set=function(r,a,l){return a.duration=0,a.parent=this,El(a).repeatDelay||(a.repeat=0),a.immediateRender=!!a.immediateRender,new Tn(r,a,Hi(this,l),1),this},t.call=function(r,a,l){return xr(this,Tn.delayedCall(0,r,a),l)},t.staggerTo=function(r,a,l,c,f,d,p){return l.duration=a,l.stagger=l.stagger||c,l.onComplete=d,l.onCompleteParams=p,l.parent=this,new Tn(r,l,Hi(this,f)),this},t.staggerFrom=function(r,a,l,c,f,d,p){return l.runBackwards=1,El(l).immediateRender=mi(l.immediateRender),this.staggerTo(r,a,l,c,f,d,p)},t.staggerFromTo=function(r,a,l,c,f,d,p,g){return c.startAt=l,El(c).immediateRender=mi(c.immediateRender),this.staggerTo(r,a,c,f,d,p,g)},t.render=function(r,a,l){var c=this._time,f=this._dirty?this.totalDuration():this._tDur,d=this._dur,p=r<=0?0:fn(r),g=this._zTime<0!=r<0&&(this._initted||!d),_,v,E,M,x,y,C,R,T,L,D,w;if(this!==dn&&p>f&&r>=0&&(p=f),p!==this._tTime||l||g){if(c!==this._time&&d&&(p+=this._time-c,r+=this._time-c),_=p,T=this._start,R=this._ts,y=!R,g&&(d||(c=this._zTime),(r||!a)&&(this._zTime=r)),this._repeat){if(D=this._yoyo,x=d+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(x*100+r,a,l);if(_=fn(p%x),p===f?(M=this._repeat,_=d):(L=fn(p/x),M=~~L,M&&M===L&&(_=d,M--),_>d&&(_=d)),L=_a(this._tTime,x),!c&&this._tTime&&L!==M&&this._tTime-L*x-this._dur<=0&&(L=M),D&&M&1&&(_=d-_,w=1),M!==L&&!this._lock){var A=D&&L&1,O=A===(D&&M&1);if(M<L&&(A=!A),c=A?0:p%d?d:p,this._lock=1,this.render(c||(w?0:fn(M*x)),a,!d)._lock=0,this._tTime=p,!a&&this.parent&&Pi(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1,L=M),c&&c!==this._time||y!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(d=this._dur,f=this._tDur,O&&(this._lock=2,c=A?d:-1e-4,this.render(c,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!y)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(C=ER(this,fn(c),fn(_)),C&&(p-=_-(_=C._start))),this._tTime=p,this._time=_,this._act=!!R,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,c=0),!c&&p&&d&&!a&&!L&&(Pi(this,"onStart"),this._tTime!==p))return this;if(_>=c&&r>=0)for(v=this._first;v;){if(E=v._next,(v._act||_>=v._start)&&v._ts&&C!==v){if(v.parent!==this)return this.render(r,a,l);if(v.render(v._ts>0?(_-v._start)*v._ts:(v._dirty?v.totalDuration():v._tDur)+(_-v._start)*v._ts,a,l),_!==this._time||!this._ts&&!y){C=0,E&&(p+=this._zTime=-$t);break}}v=E}else{v=this._last;for(var I=r<0?r:_;v;){if(E=v._prev,(v._act||I<=v._end)&&v._ts&&C!==v){if(v.parent!==this)return this.render(r,a,l);if(v.render(v._ts>0?(I-v._start)*v._ts:(v._dirty?v.totalDuration():v._tDur)+(I-v._start)*v._ts,a,l||Wn&&cm(v)),_!==this._time||!this._ts&&!y){C=0,E&&(p+=this._zTime=I?-$t:$t);break}}v=E}}if(C&&!a&&(this.pause(),C.render(_>=c?0:-$t)._zTime=_>=c?1:-1,this._ts))return this._start=T,rf(this),this.render(r,a,l);this._onUpdate&&!a&&Pi(this,"onUpdate",!0),(p===f&&this._tTime>=this.totalDuration()||!p&&c)&&(T===this._start||Math.abs(R)!==Math.abs(this._ts))&&(this._lock||((r||!d)&&(p===f&&this._ts>0||!p&&this._ts<0)&&Ls(this,1),!a&&!(r<0&&!c)&&(p||c||!f)&&(Pi(this,p===f&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(p<f&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,a){var l=this;if(Yr(a)||(a=Hi(this,a,r)),!(r instanceof zl)){if(ei(r))return r.forEach(function(c){return l.add(c,a)}),this;if(zn(r))return this.addLabel(r,a);if(vn(r))r=Tn.delayedCall(0,r);else return this}return this!==r?xr(this,r,a):this},t.getChildren=function(r,a,l,c){r===void 0&&(r=!0),a===void 0&&(a=!0),l===void 0&&(l=!0),c===void 0&&(c=-Wi);for(var f=[],d=this._first;d;)d._start>=c&&(d instanceof Tn?a&&f.push(d):(l&&f.push(d),r&&f.push.apply(f,d.getChildren(!0,a,l)))),d=d._next;return f},t.getById=function(r){for(var a=this.getChildren(1,1,1),l=a.length;l--;)if(a[l].vars.id===r)return a[l]},t.remove=function(r){return zn(r)?this.removeLabel(r):vn(r)?this.killTweensOf(r):(r.parent===this&&nf(this,r),r===this._recent&&(this._recent=this._last),ro(this))},t.totalTime=function(r,a){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=fn(bi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),s.prototype.totalTime.call(this,r,a),this._forcing=0,this):this._tTime},t.addLabel=function(r,a){return this.labels[r]=Hi(this,a),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,a,l){var c=Tn.delayedCall(0,a||Fl,l);return c.data="isPause",this._hasPause=1,xr(this,c,Hi(this,r))},t.removePause=function(r){var a=this._first;for(r=Hi(this,r);a;)a._start===r&&a.data==="isPause"&&Ls(a),a=a._next},t.killTweensOf=function(r,a,l){for(var c=this.getTweensOf(r,l),f=c.length;f--;)Es!==c[f]&&c[f].kill(r,a);return this},t.getTweensOf=function(r,a){for(var l=[],c=Xi(r),f=this._first,d=Yr(a),p;f;)f instanceof Tn?gR(f._targets,c)&&(d?(!Es||f._initted&&f._ts)&&f.globalTime(0)<=a&&f.globalTime(f.totalDuration())>a:!a||f.isActive())&&l.push(f):(p=f.getTweensOf(c,a)).length&&l.push.apply(l,p),f=f._next;return l},t.tweenTo=function(r,a){a=a||{};var l=this,c=Hi(l,r),f=a,d=f.startAt,p=f.onStart,g=f.onStartParams,_=f.immediateRender,v,E=Tn.to(l,Ii({ease:a.ease||"none",lazy:!1,immediateRender:!1,time:c,overwrite:"auto",duration:a.duration||Math.abs((c-(d&&"time"in d?d.time:l._time))/l.timeScale())||$t,onStart:function(){if(l.pause(),!v){var x=a.duration||Math.abs((c-(d&&"time"in d?d.time:l._time))/l.timeScale());E._dur!==x&&va(E,x,0,1).render(E._time,!0,!0),v=1}p&&p.apply(E,g||[])}},a));return _?E.render(0):E},t.tweenFromTo=function(r,a,l){return this.tweenTo(a,Ii({startAt:{time:Hi(this,r)}},l))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),av(this,Hi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),av(this,Hi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+$t)},t.shiftChildren=function(r,a,l){l===void 0&&(l=0);var c=this._first,f=this.labels,d;for(r=fn(r);c;)c._start>=l&&(c._start+=r,c._end+=r),c=c._next;if(a)for(d in f)f[d]>=l&&(f[d]+=r);return ro(this)},t.invalidate=function(r){var a=this._first;for(this._lock=0;a;)a.invalidate(r),a=a._next;return s.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var a=this._first,l;a;)l=a._next,this.remove(a),a=l;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),ro(this)},t.totalDuration=function(r){var a=0,l=this,c=l._last,f=Wi,d,p,g;if(arguments.length)return l.timeScale((l._repeat<0?l.duration():l.totalDuration())/(l.reversed()?-r:r));if(l._dirty){for(g=l.parent;c;)d=c._prev,c._dirty&&c.totalDuration(),p=c._start,p>f&&l._sort&&c._ts&&!l._lock?(l._lock=1,xr(l,c,p-c._delay,1)._lock=0):f=p,p<0&&c._ts&&(a-=p,(!g&&!l._dp||g&&g.smoothChildTiming)&&(l._start+=fn(p/l._ts),l._time-=p,l._tTime-=p),l.shiftChildren(-p,!1,-1/0),f=0),c._end>a&&c._ts&&(a=c._end),c=d;va(l,l===dn&&l._time>a?l._time:a,1,1),l._dirty=0}return l._tDur},e.updateRoot=function(r){if(dn._ts&&(Ox(dn,qc(r,dn)),Ix=bi.frame),bi.frame>=iv){iv+=Ni.autoSleep||120;var a=dn._first;if((!a||!a._ts)&&Ni.autoSleep&&bi._listeners.length<2){for(;a&&!a._ts;)a=a._next;a||bi.sleep()}}},e})(zl);Ii(di.prototype,{_lock:0,_hasPause:0,_forcing:0});var zR=function(e,t,n,r,a,l,c){var f=new _i(this._pt,e,t,0,1,ay,null,a),d=0,p=0,g,_,v,E,M,x,y,C;for(f.b=n,f.e=r,n+="",r+="",(y=~r.indexOf("random("))&&(r=kl(r)),l&&(C=[n,r],l(C,e,t),n=C[0],r=C[1]),_=n.match(Sh)||[];g=Sh.exec(r);)E=g[0],M=r.substring(d,g.index),v?v=(v+1)%5:M.substr(-5)==="rgba("&&(v=1),E!==_[p++]&&(x=parseFloat(_[p-1])||0,f._pt={_next:f._pt,p:M||p===1?M:",",s:x,c:E.charAt(1)==="="?la(x,E)-x:parseFloat(E)-x,m:v&&v<4?Math.round:0},d=Sh.lastIndex);return f.c=d<r.length?r.substring(d,r.length):"",f.fp=c,(Px.test(r)||y)&&(f.e=0),this._pt=f,f},fm=function(e,t,n,r,a,l,c,f,d,p){vn(r)&&(r=r(a||0,e,l));var g=e[t],_=n!=="get"?n:vn(g)?d?e[t.indexOf("set")||!vn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](d):e[t]():g,v=vn(g)?d?XR:sy:hm,E;if(zn(r)&&(~r.indexOf("random(")&&(r=kl(r)),r.charAt(1)==="="&&(E=la(_,r)+(jn(_)||0),(E||E===0)&&(r=E))),!p||_!==r||bp)return!isNaN(_*r)&&r!==""?(E=new _i(this._pt,e,t,+_||0,r-(_||0),typeof g=="boolean"?qR:oy,0,v),d&&(E.fp=d),c&&E.modifier(c,this,e),this._pt=E):(!g&&!(t in e)&&om(t,r),zR.call(this,e,t,_,r,v,f||Ni.stringFilter,d))},GR=function(e,t,n,r,a){if(vn(e)&&(e=Tl(e,a,t,n,r)),!Tr(e)||e.style&&e.nodeType||ei(e)||Rx(e))return zn(e)?Tl(e,a,t,n,r):e;var l={},c;for(c in e)l[c]=Tl(e[c],a,t,n,r);return l},iy=function(e,t,n,r,a,l){var c,f,d,p;if(Ci[e]&&(c=new Ci[e]).init(a,c.rawVars?t[e]:GR(t[e],r,a,l,n),n,r,l)!==!1&&(n._pt=f=new _i(n._pt,a,e,0,1,c.render,c,0,c.priority),n!==sa))for(d=n._ptLookup[n._targets.indexOf(a)],p=c._props.length;p--;)d[c._props[p]]=f;return c},Es,bp,dm=function s(e,t,n){var r=e.vars,a=r.ease,l=r.startAt,c=r.immediateRender,f=r.lazy,d=r.onUpdate,p=r.runBackwards,g=r.yoyoEase,_=r.keyframes,v=r.autoRevert,E=e._dur,M=e._startAt,x=e._targets,y=e.parent,C=y&&y.data==="nested"?y.vars.targets:x,R=e._overwrite==="auto"&&!nm,T=e.timeline,L=r.easeReverse||g,D,w,A,O,I,B,H,$,k,Z,ie,V,j;if(T&&(!_||!a)&&(a="none"),e._ease=so(a,Ul.ease),e._rEase=L&&(so(L)||e._ease),e._from=!T&&!!r.runBackwards,e._from&&(e.ratio=1),!T||_&&!r.stagger){if($=x[0]?io(x[0]).harness:0,V=$&&r[$.prop],D=Yc(r,am),M&&(M._zTime<0&&M.progress(1),t<0&&p&&c&&!v?M.render(-1,!0):M.revert(p&&E?Dc:pR),M._lazy=0),l){if(Ls(e._startAt=Tn.set(x,Ii({data:"isStart",overwrite:!1,parent:y,immediateRender:!0,lazy:!M&&mi(f),startAt:null,delay:0,onUpdate:d&&function(){return Pi(e,"onUpdate")},stagger:0},l))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Wn||!c&&!v)&&e._startAt.revert(Dc),c&&E&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(p&&E&&!M){if(t&&(c=!1),A=Ii({overwrite:!1,data:"isFromStart",lazy:c&&!M&&mi(f),immediateRender:c,stagger:0,parent:y},D),V&&(A[$.prop]=V),Ls(e._startAt=Tn.set(x,A)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Wn?e._startAt.revert(Dc):e._startAt.render(-1,!0)),e._zTime=t,!c)s(e._startAt,$t,$t);else if(!t)return}for(e._pt=e._ptCache=0,f=E&&mi(f)||f&&!E,w=0;w<x.length;w++){if(I=x[w],H=I._gsap||um(x)[w]._gsap,e._ptLookup[w]=Z={},wp[H.id]&&Cs.length&&Xc(),ie=C===x?w:C.indexOf(I),$&&(k=new $).init(I,V||D,e,ie,C)!==!1&&(e._pt=O=new _i(e._pt,I,k.name,0,1,k.render,k,0,k.priority),k._props.forEach(function(W){Z[W]=O}),k.priority&&(B=1)),!$||V)for(A in D)Ci[A]&&(k=iy(A,D,e,ie,I,C))?k.priority&&(B=1):Z[A]=O=fm.call(e,I,A,"get",D[A],ie,C,0,r.stringFilter);e._op&&e._op[w]&&e.kill(I,e._op[w]),R&&e._pt&&(Es=e,dn.killTweensOf(I,Z,e.globalTime(t)),j=!e.parent,Es=0),e._pt&&f&&(wp[H.id]=1)}B&&ly(e),e._onInit&&e._onInit(e)}e._onUpdate=d,e._initted=(!e._op||e._pt)&&!j,_&&t<=0&&T.render(Wi,!0,!0)},HR=function(e,t,n,r,a,l,c,f){var d=(e._pt&&e._ptCache||(e._ptCache={}))[t],p,g,_,v;if(!d)for(d=e._ptCache[t]=[],_=e._ptLookup,v=e._targets.length;v--;){if(p=_[v][t],p&&p.d&&p.d._pt)for(p=p.d._pt;p&&p.p!==t&&p.fp!==t;)p=p._next;if(!p)return bp=1,e.vars[t]="+=0",dm(e,c),bp=0,f?Ol(t+" not eligible for reset. Try splitting into individual properties"):1;d.push(p)}for(v=d.length;v--;)g=d[v],p=g._pt||g,p.s=(r||r===0)&&!a?r:p.s+(r||0)+l*p.c,p.c=n-p.s,g.e&&(g.e=Sn(n)+jn(g.e)),g.b&&(g.b=p.s+jn(g.b))},VR=function(e,t){var n=e[0]?io(e[0]).harness:0,r=n&&n.aliases,a,l,c,f;if(!r)return t;a=ga({},t);for(l in r)if(l in a)for(f=r[l].split(","),c=f.length;c--;)a[f[c]]=a[l];return a},WR=function(e,t,n,r){var a=t.ease||r||"power1.inOut",l,c;if(ei(t))c=n[e]||(n[e]=[]),t.forEach(function(f,d){return c.push({t:d/(t.length-1)*100,v:f,e:a})});else for(l in t)c=n[l]||(n[l]=[]),l==="ease"||c.push({t:parseFloat(e),v:t[l],e:a})},Tl=function(e,t,n,r,a){return vn(e)?e.call(t,n,r,a):zn(e)&&~e.indexOf("random(")?kl(e):e},$c=lm+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",ry={};gi($c+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return ry[s]=1});$c=$c.split(",");var Tn=(function(s){Ax(e,s);function e(n,r,a,l){var c;typeof r=="number"&&(a.duration=r,r=a,a=null),c=s.call(this,l?r:El(r))||this;var f=c.vars,d=f.duration,p=f.delay,g=f.immediateRender,_=f.stagger,v=f.overwrite,E=f.keyframes,M=f.defaults,x=f.scrollTrigger,y=r.parent||dn,C=(ei(n)||Rx(n)?Yr(n[0]):"length"in r)?[n]:Xi(n),R,T,L,D,w,A,O,I;if(c._targets=C.length?um(C):Ol("GSAP target "+n+" not found. https://gsap.com",!Ni.nullTargetWarn)||[],c._ptLookup=[],c._overwrite=v,E||_||wc(d)||wc(p)){r=c.vars;var B=r.easeReverse||r.yoyoEase;if(R=c.timeline=new di({data:"nested",defaults:M||{},targets:y&&y.data==="nested"?y.vars.targets:C}),R.kill(),R.parent=R._dp=zr(c),R._start=0,_||wc(d)||wc(p)){if(D=C.length,O=_&&Xx(_),Tr(_))for(w in _)~$c.indexOf(w)&&(I||(I={}),I[w]=_[w]);for(T=0;T<D;T++)L=Yc(r,ry),L.stagger=0,B&&(L.easeReverse=B),I&&ga(L,I),A=C[T],L.duration=+Tl(d,zr(c),T,A,C),L.delay=(+Tl(p,zr(c),T,A,C)||0)-c._delay,!_&&D===1&&L.delay&&(c._delay=p=L.delay,c._start+=p,L.delay=0),R.to(A,L,O?O(T,A,C):0),R._ease=Bt.none;R.duration()?d=p=0:c.timeline=0}else if(E){El(Ii(R.vars.defaults,{ease:"none"})),R._ease=so(E.ease||r.ease||"none");var H=0,$,k,Z;if(ei(E))E.forEach(function(ie){return R.to(C,ie,">")}),R.duration();else{L={};for(w in E)w==="ease"||w==="easeEach"||WR(w,E[w],L,E.easeEach);for(w in L)for($=L[w].sort(function(ie,V){return ie.t-V.t}),H=0,T=0;T<$.length;T++)k=$[T],Z={ease:k.e,duration:(k.t-(T?$[T-1].t:0))/100*d},Z[w]=k.v,R.to(C,Z,H),H+=Z.duration;R.duration()<d&&R.to({},{duration:d-R.duration()})}}d||c.duration(d=R.duration())}else c.timeline=0;return v===!0&&!nm&&(Es=zr(c),dn.killTweensOf(C),Es=0),xr(y,zr(c),a),r.reversed&&c.reverse(),r.paused&&c.paused(!0),(g||!d&&!E&&c._start===fn(y._time)&&mi(g)&&yR(zr(c))&&y.data!=="nested")&&(c._tTime=-$t,c.render(Math.max(0,-p)||0)),x&&Gx(zr(c),x),c}var t=e.prototype;return t.render=function(r,a,l){var c=this._time,f=this._tDur,d=this._dur,p=r<0,g=r>f-$t&&!p?f:r<$t?0:r,_,v,E,M,x,y,C,R;if(!d)MR(this,r,a,l);else if(g!==this._tTime||!r||l||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==p||this._lazy){if(_=g,R=this.timeline,this._repeat){if(M=d+this._rDelay,this._repeat<-1&&p)return this.totalTime(M*100+r,a,l);if(_=fn(g%M),g===f?(E=this._repeat,_=d):(x=fn(g/M),E=~~x,E&&E===x?(_=d,E--):_>d&&(_=d)),y=this._yoyo&&E&1,y&&(_=d-_),x=_a(this._tTime,M),_===c&&!l&&this._initted&&E===x)return this._tTime=g,this;E!==x&&this.vars.repeatRefresh&&!y&&!this._lock&&_!==M&&this._initted&&(this._lock=l=1,this.render(fn(M*E),!0).invalidate()._lock=0)}if(!this._initted){if(Hx(this,p?r:_,l,a,g))return this._tTime=0,this;if(c!==this._time&&!(l&&this.vars.repeatRefresh&&E!==x))return this;if(d!==this._dur)return this.render(r,a,l)}if(this._rEase){var T=_<c;if(T!==this._inv){var L=T?c:d-c;this._inv=T,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=c,this._invRecip=L?(T?-1:1)/L:0,this._invScale=T?-this.ratio:1-this.ratio,this._invEase=T?this._rEase:this._ease}this.ratio=C=this._invRatio+this._invScale*this._invEase((_-this._invTime)*this._invRecip)}else this.ratio=C=this._ease(_/d);if(this._from&&(this.ratio=C=1-C),this._tTime=g,this._time=_,!this._act&&this._ts&&(this._act=1,this._lazy=0),!c&&g&&!a&&!x&&(Pi(this,"onStart"),this._tTime!==g))return this;for(v=this._pt;v;)v.r(C,v.d),v=v._next;R&&R.render(r<0?r:R._dur*R._ease(_/this._dur),a,l)||this._startAt&&(this._zTime=r),this._onUpdate&&!a&&(p&&Tp(this,r,a,l),Pi(this,"onUpdate")),this._repeat&&E!==x&&this.vars.onRepeat&&!a&&this.parent&&Pi(this,"onRepeat"),(g===this._tDur||!g)&&this._tTime===g&&(p&&!this._onUpdate&&Tp(this,r,!0,!0),(r||!d)&&(g===this._tDur&&this._ts>0||!g&&this._ts<0)&&Ls(this,1),!a&&!(p&&!c)&&(g||c||y)&&(Pi(this,g===f?"onComplete":"onReverseComplete",!0),this._prom&&!(g<f&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),s.prototype.invalidate.call(this,r)},t.resetTo=function(r,a,l,c,f){Bl||bi.wake(),this._ts||this.play();var d=Math.min(this._dur,(this._dp._time-this._start)*this._ts),p;return this._initted||dm(this,d),p=this._ease(d/this._dur),HR(this,r,a,l,c,p,d,f)?this.resetTo(r,a,l,c,1):(sf(this,0),this.parent||Bx(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,a){if(a===void 0&&(a="all"),!r&&(!a||a==="all"))return this._lazy=this._pt=0,this.parent?_l(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Wn),this;if(this.timeline){var l=this.timeline.totalDuration();return this.timeline.killTweensOf(r,a,Es&&Es.vars.overwrite!==!0)._first||_l(this),this.parent&&l!==this.timeline.totalDuration()&&va(this,this._dur*this.timeline._tDur/l,0,1),this}var c=this._targets,f=r?Xi(r):c,d=this._ptLookup,p=this._pt,g,_,v,E,M,x,y;if((!a||a==="all")&&vR(c,f))return a==="all"&&(this._pt=0),_l(this);for(g=this._op=this._op||[],a!=="all"&&(zn(a)&&(M={},gi(a,function(C){return M[C]=1}),a=M),a=VR(c,a)),y=c.length;y--;)if(~f.indexOf(c[y])){_=d[y],a==="all"?(g[y]=a,E=_,v={}):(v=g[y]=g[y]||{},E=a);for(M in E)x=_&&_[M],x&&((!("kill"in x.d)||x.d.kill(M)===!0)&&nf(this,x,"_pt"),delete _[M]),v!=="all"&&(v[M]=1)}return this._initted&&!this._pt&&p&&_l(this),this},e.to=function(r,a){return new e(r,a,arguments[2])},e.from=function(r,a){return wl(1,arguments)},e.delayedCall=function(r,a,l,c){return new e(a,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:a,onReverseComplete:a,onCompleteParams:l,onReverseCompleteParams:l,callbackScope:c})},e.fromTo=function(r,a,l){return wl(2,arguments)},e.set=function(r,a){return a.duration=0,a.repeatDelay||(a.repeat=0),new e(r,a)},e.killTweensOf=function(r,a,l){return dn.killTweensOf(r,a,l)},e})(zl);Ii(Tn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});gi("staggerTo,staggerFrom,staggerFromTo",function(s){Tn[s]=function(){var e=new di,t=Ap.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var hm=function(e,t,n){return e[t]=n},sy=function(e,t,n){return e[t](n)},XR=function(e,t,n,r){return e[t](r.fp,n)},YR=function(e,t,n){return e.setAttribute(t,n)},pm=function(e,t){return vn(e[t])?sy:im(e[t])&&e.setAttribute?YR:hm},oy=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},qR=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},ay=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},mm=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},KR=function(e,t,n,r){for(var a=this._pt,l;a;)l=a._next,a.p===r&&a.modifier(e,t,n),a=l},$R=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?nf(this,t,"_pt"):t.dep||(n=1),t=r;return!n},JR=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},ly=function(e){for(var t=e._pt,n,r,a,l;t;){for(n=t._next,r=a;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:l)?t._prev._next=t:a=t,(t._next=r)?r._prev=t:l=t,t=n}e._pt=a},_i=(function(){function s(t,n,r,a,l,c,f,d,p){this.t=n,this.s=a,this.c=l,this.p=r,this.r=c||oy,this.d=f||this,this.set=d||hm,this.pr=p||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,r,a){this.mSet=this.mSet||this.set,this.set=JR,this.m=n,this.mt=a,this.tween=r},s})();gi(lm+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return am[s]=1});Di.TweenMax=Di.TweenLite=Tn;Di.TimelineLite=Di.TimelineMax=di;dn=new di({sortChildren:!1,defaults:Ul,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ni.stringFilter=ey;var oo=[],Uc={},ZR=[],uv=0,jR=0,Ah=function(e){return(Uc[e]||ZR).map(function(t){return t()})},Gl=function(){var e=Date.now(),t=[];e-uv>2&&(Ah("matchMediaInit"),oo.forEach(function(n){var r=n.queries,a=n.conditions,l,c,f,d;for(c in r)l=_r.matchMedia(r[c]).matches,l&&(f=1),l!==a[c]&&(a[c]=l,d=1);d&&(n.revert(),f&&t.push(n))}),Ah("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),uv=e,Ah("matchMedia"))},uy=(function(){function s(t,n){this.selector=n&&Cp(n),this.data=[],this._r=[],this.isReverted=!1,this.id=jR++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,r,a){vn(n)&&(a=r,r=n,n=vn);var l=this,c=function(){var d=an,p=l.selector,g;return d&&d!==l&&d.data.push(l),a&&(l.selector=Cp(a)),an=l,g=r.apply(l,arguments),vn(g)&&l._r.push(g),an=d,l.selector=p,l.isReverted=!1,g};return l.last=c,n===vn?c(l,function(f){return l.add(null,f)}):n?l[n]=c:c},e.ignore=function(n){var r=an;an=null,n(this),an=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof s?n.push.apply(n,r.getTweens()):r instanceof Tn&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var a=this;if(n?(function(){for(var c=a.getTweens(),f=a.data.length,d;f--;)d=a.data[f],d.data==="isFlip"&&(d.revert(),d.getChildren(!0,!0,!1).forEach(function(p){return c.splice(c.indexOf(p),1)}));for(c.map(function(p){return{g:p._dur||p._delay||p._sat&&!p._sat.vars.immediateRender?p.globalTime(0):-1/0,t:p}}).sort(function(p,g){return g.g-p.g||-1/0}).forEach(function(p){return p.t.revert(n)}),f=a.data.length;f--;)d=a.data[f],d instanceof di?d.data!=="nested"&&(d.scrollTrigger&&d.scrollTrigger.revert(),d.kill()):!(d instanceof Tn)&&d.revert&&d.revert(n);a._r.forEach(function(p){return p(n,a)}),a.isReverted=!0})():this.data.forEach(function(c){return c.kill&&c.kill()}),this.clear(),r){for(var l=oo.length;l--;)oo[l].id===this.id&&oo.splice(l,1);this._mqs&&this._mqs.forEach(function(c){return c.removeListener?c.removeListener(Gl):c.removeEventListener("change",Gl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),QR=(function(){function s(t){this.contexts=[],this.scope=t,an&&an.data.push(this)}var e=s.prototype;return e.add=function(n,r,a){Tr(n)||(n={matches:n});var l=new uy(0,a||this.scope),c=l.conditions={},f,d,p;an&&!l.selector&&(l.selector=an.selector),this.contexts.push(l),r=l.add("onMatch",r),l.queries=n;for(d in n)d==="all"?p=1:(f=_r.matchMedia(n[d]),f&&(oo.indexOf(l)<0&&oo.push(l),(c[d]=f.matches)&&(p=1),f.addListener?f.addListener(Gl):f.addEventListener("change",Gl),(l._mqs||(l._mqs=[])).push(f)));return p&&r(l,function(g){return l.add(null,g)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},s})(),Jc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return Zx(r)})},timeline:function(e){return new di(e)},getTweensOf:function(e,t){return dn.getTweensOf(e,t)},getProperty:function(e,t,n,r){zn(e)&&(e=Xi(e)[0]);var a=io(e||{}).get,l=n?kx:Fx;return n==="native"&&(n=""),e&&(t?l((Ci[t]&&Ci[t].get||a)(e,t,n,r)):function(c,f,d){return l((Ci[c]&&Ci[c].get||a)(e,c,f,d))})},quickSetter:function(e,t,n){if(e=Xi(e),e.length>1){var r=e.map(function(p){return xi.quickSetter(p,t,n)}),a=r.length;return function(p){for(var g=a;g--;)r[g](p)}}e=e[0]||{};var l=Ci[t],c=io(e),f=c.harness&&(c.harness.aliases||{})[t]||t,d=l?function(p){var g=new l;sa._pt=0,g.init(e,n?p+n:p,sa,0,[e]),g.render(1,g),sa._pt&&mm(1,sa)}:c.set(e,f);return l?d:function(p){return d(e,f,n?p+n:p,c,1)}},quickTo:function(e,t,n){var r,a=xi.to(e,Ii((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),l=function(f,d,p){return a.resetTo(t,f,d,p)};return l.tween=a,l},isTweening:function(e){return dn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=so(e.ease,Ul.ease)),rv(Ul,e||{})},config:function(e){return rv(Ni,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,a=e.defaults,l=e.extendTimeline;(r||"").split(",").forEach(function(c){return c&&!Ci[c]&&!Di[c]&&Ol(t+" effect requires "+c+" plugin.")}),Mh[t]=function(c,f,d){return n(Xi(c),Ii(f||{},a),d)},l&&(di.prototype[t]=function(c,f,d){return this.add(Mh[t](c,Tr(f)?f:(d=f)&&{},this),d)})},registerEase:function(e,t){Bt[e]=so(t)},parseEase:function(e,t){return arguments.length?so(e,t):Bt},getById:function(e){return dn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new di(e),r,a;for(n.smoothChildTiming=mi(e.smoothChildTiming),dn.remove(n),n._dp=0,n._time=n._tTime=dn._time,r=dn._first;r;)a=r._next,(t||!(!r._dur&&r instanceof Tn&&r.vars.onComplete===r._targets[0]))&&xr(n,r,r._start-r._delay),r=a;return xr(dn,n,0),n},context:function(e,t){return e?new uy(e,t):an},matchMedia:function(e){return new QR(e)},matchMediaRefresh:function(){return oo.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Gl()},addEventListener:function(e,t){var n=Uc[e]||(Uc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Uc[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:PR,wrapYoyo:LR,distribute:Xx,random:qx,snap:Yx,normalize:bR,getUnit:jn,clamp:TR,splitColor:jx,toArray:Xi,selector:Cp,mapRange:$x,pipe:CR,unitize:RR,interpolate:NR,shuffle:Wx},install:Nx,effects:Mh,ticker:bi,updateRoot:di.updateRoot,plugins:Ci,globalTimeline:dn,core:{PropTween:_i,globals:Dx,Tween:Tn,Timeline:di,Animation:zl,getCache:io,_removeLinkedListItem:nf,reverting:function(){return Wn},context:function(e){return e&&an&&(an.data.push(e),e._ctx=an),an},suppressOverwrites:function(e){return nm=e}}};gi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Jc[s]=Tn[s]});bi.add(di.updateRoot);sa=Jc.to({},{duration:0});var e2=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},t2=function(e,t){var n=e._targets,r,a,l;for(r in t)for(a=n.length;a--;)l=e._ptLookup[a][r],l&&(l=l.d)&&(l._pt&&(l=e2(l,r)),l&&l.modifier&&l.modifier(t[r],e,n[a],r))},Ch=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,a,l){l._onInit=function(c){var f,d;if(zn(a)&&(f={},gi(a,function(p){return f[p]=1}),a=f),t){f={};for(d in a)f[d]=t(a[d]);a=f}t2(c,a)}}}},xi=Jc.registerPlugin({name:"attr",init:function(e,t,n,r,a){var l,c,f;this.tween=n;for(l in t)f=e.getAttribute(l)||"",c=this.add(e,"setAttribute",(f||0)+"",t[l],r,a,0,0,l),c.op=l,c.b=f,this._props.push(l)},render:function(e,t){for(var n=t._pt;n;)Wn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Ch("roundProps",Rp),Ch("modifiers"),Ch("snap",Yx))||Jc;Tn.version=di.version=xi.version="3.15.1";Lx=1;rm()&&xa();Bt.Power0;Bt.Power1;Bt.Power2;Bt.Power3;Bt.Power4;Bt.Linear;Bt.Quad;Bt.Cubic;Bt.Quart;Bt.Quint;Bt.Strong;Bt.Elastic;Bt.Back;Bt.SteppedEase;Bt.Bounce;Bt.Sine;Bt.Expo;Bt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var cv,ws,ua,gm,no,fv,_m,n2=function(){return typeof window<"u"},qr={},to=180/Math.PI,ca=Math.PI/180,Qo=Math.atan2,dv=1e8,vm=/([A-Z])/g,i2=/(left|right|width|margin|padding|x)/i,r2=/[\s,\(]\S/,Sr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Pp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},s2=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},o2=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},a2=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},l2=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},cy=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},fy=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},u2=function(e,t,n){return e.style[t]=n},c2=function(e,t,n){return e.style.setProperty(t,n)},f2=function(e,t,n){return e._gsap[t]=n},d2=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},h2=function(e,t,n,r,a){var l=e._gsap;l.scaleX=l.scaleY=n,l.renderTransform(a,l)},p2=function(e,t,n,r,a){var l=e._gsap;l[t]=n,l.renderTransform(a,l)},mn="transform",vi=mn+"Origin",m2=function s(e,t){var n=this,r=this.target,a=r.style,l=r._gsap;if(e in qr&&a){if(this.tfm=this.tfm||{},e!=="transform")e=Sr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(c){return n.tfm[c]=Gr(r,c)}):this.tfm[e]=l.x?l[e]:Gr(r,e),e===vi&&(this.tfm.zOrigin=l.zOrigin);else return Sr.transform.split(",").forEach(function(c){return s.call(n,c,t)});if(this.props.indexOf(mn)>=0)return;l.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(vi,t,"")),e=mn}(a||t)&&this.props.push(e,t,a[e])},dy=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},g2=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,a,l;for(a=0;a<e.length;a+=3)e[a+1]?e[a+1]===2?t[e[a]](e[a+2]):t[e[a]]=e[a+2]:e[a+2]?n[e[a]]=e[a+2]:n.removeProperty(e[a].substr(0,2)==="--"?e[a]:e[a].replace(vm,"-$1").toLowerCase());if(this.tfm){for(l in this.tfm)r[l]=this.tfm[l];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),a=_m(),(!a||!a.isStart)&&!n[mn]&&(dy(n),r.zOrigin&&n[vi]&&(n[vi]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},hy=function(e,t){var n={target:e,props:[],revert:g2,save:m2};return e._gsap||xi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},py,Lp=function(e,t){var n=ws.createElementNS?ws.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ws.createElement(e);return n&&n.style?n:ws.createElement(e)},Li=function s(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(vm,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&s(e,ya(t)||t,1)||""},hv="O,Moz,ms,Ms,Webkit".split(","),ya=function(e,t,n){var r=t||no,a=r.style,l=5;if(e in a&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);l--&&!(hv[l]+e in a););return l<0?null:(l===3?"ms":l>=0?hv[l]:"")+e},Np=function(){n2()&&window.document&&(cv=window,ws=cv.document,ua=ws.documentElement,no=Lp("div")||{style:{}},Lp("div"),mn=ya(mn),vi=mn+"Origin",no.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",py=!!ya("perspective"),_m=xi.core.reverting,gm=1)},pv=function(e){var t=e.ownerSVGElement,n=Lp("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),a;r.style.display="block",n.appendChild(r),ua.appendChild(n);try{a=r.getBBox()}catch{}return n.removeChild(r),ua.removeChild(n),a},mv=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},my=function(e){var t,n;try{t=e.getBBox()}catch{t=pv(e),n=1}return t&&(t.width||t.height)||n||(t=pv(e)),t&&!t.width&&!t.x&&!t.y?{x:+mv(e,["x","cx","x1"])||0,y:+mv(e,["y","cy","y1"])||0,width:0,height:0}:t},gy=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&my(e))},Ns=function(e,t){if(t){var n=e.style,r;t in qr&&t!==vi&&(t=mn),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(vm,"-$1").toLowerCase())):n.removeAttribute(t)}},Ts=function(e,t,n,r,a,l){var c=new _i(e._pt,t,n,0,1,l?fy:cy);return e._pt=c,c.b=r,c.e=a,e._props.push(n),c},gv={deg:1,rad:1,turn:1},_2={grid:1,flex:1},Ds=function s(e,t,n,r){var a=parseFloat(n)||0,l=(n+"").trim().substr((a+"").length)||"px",c=no.style,f=i2.test(t),d=e.tagName.toLowerCase()==="svg",p=(d?"client":"offset")+(f?"Width":"Height"),g=100,_=r==="px",v=r==="%",E,M,x,y;if(r===l||!a||gv[r]||gv[l])return a;if(l!=="px"&&!_&&(a=s(e,t,n,"px")),y=e.getCTM&&gy(e),(v||l==="%")&&(qr[t]||~t.indexOf("adius")))return E=y?e.getBBox()[f?"width":"height"]:e[p],Sn(v?a/E*g:a/100*E);if(c[f?"width":"height"]=g+(_?l:r),M=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!d?e:e.parentNode,y&&(M=(e.ownerSVGElement||{}).parentNode),(!M||M===ws||!M.appendChild)&&(M=ws.body),x=M._gsap,x&&v&&x.width&&f&&x.time===bi.time&&!x.uncache)return Sn(a/x.width*g);if(v&&(t==="height"||t==="width")){var C=e.style[t];e.style[t]=g+r,E=e[p],C?e.style[t]=C:Ns(e,t)}else(v||l==="%")&&!_2[Li(M,"display")]&&(c.position=Li(e,"position")),M===e&&(c.position="static"),M.appendChild(no),E=no[p],M.removeChild(no),c.position="absolute";return f&&v&&(x=io(M),x.time=bi.time,x.width=M[p]),Sn(_?E*a/g:E&&a?g/E*a:0)},Gr=function(e,t,n,r){var a;return gm||Np(),t in Sr&&t!=="transform"&&(t=Sr[t],~t.indexOf(",")&&(t=t.split(",")[0])),qr[t]&&t!=="transform"?(a=Vl(e,r),a=t!=="transformOrigin"?a[t]:a.svg?a.origin:jc(Li(e,vi))+" "+a.zOrigin+"px"):(a=e.style[t],(!a||a==="auto"||r||~(a+"").indexOf("calc("))&&(a=Zc[t]&&Zc[t](e,t,n)||Li(e,t)||Ux(e,t)||(t==="opacity"?1:0))),n&&!~(a+"").trim().indexOf(" ")?Ds(e,t,a,n)+n:a},v2=function(e,t,n,r){if(!n||n==="none"){var a=ya(t,e,1),l=a&&Li(e,a,1);l&&l!==n?(t=a,n=l):t==="borderColor"&&(n=Li(e,"borderTopColor"))}var c=new _i(this._pt,e.style,t,0,1,ay),f=0,d=0,p,g,_,v,E,M,x,y,C,R,T,L;if(c.b=n,c.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=Li(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(M=e.style[t],e.style[t]=r,r=Li(e,t)||r,M?e.style[t]=M:Ns(e,t)),p=[n,r],ey(p),n=p[0],r=p[1],_=n.match(ra)||[],L=r.match(ra)||[],L.length){for(;g=ra.exec(r);)x=g[0],C=r.substring(f,g.index),E?E=(E+1)%5:(C.substr(-5)==="rgba("||C.substr(-5)==="hsla(")&&(E=1),x!==(M=_[d++]||"")&&(v=parseFloat(M)||0,T=M.substr((v+"").length),x.charAt(1)==="="&&(x=la(v,x)+T),y=parseFloat(x),R=x.substr((y+"").length),f=ra.lastIndex-R.length,R||(R=R||Ni.units[t]||T,f===r.length&&(r+=R,c.e+=R)),T!==R&&(v=Ds(e,t,M,R)||0),c._pt={_next:c._pt,p:C||d===1?C:",",s:v,c:y-v,m:E&&E<4||t==="zIndex"?Math.round:0});c.c=f<r.length?r.substring(f,r.length):""}else c.r=t==="display"&&r==="none"?fy:cy;return Px.test(r)&&(c.e=0),this._pt=c,c},_v={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},x2=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=_v[n]||n,t[1]=_v[r]||r,t.join(" ")},y2=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,a=t.u,l=n._gsap,c,f,d;if(a==="all"||a===!0)r.cssText="",f=1;else for(a=a.split(","),d=a.length;--d>-1;)c=a[d],qr[c]&&(f=1,c=c==="transformOrigin"?vi:mn),Ns(n,c);f&&(Ns(n,mn),l&&(l.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Vl(n,1),l.uncache=1,dy(r)))}},Zc={clearProps:function(e,t,n,r,a){if(a.data!=="isFromStart"){var l=e._pt=new _i(e._pt,t,n,0,0,y2);return l.u=r,l.pr=-10,l.tween=a,e._props.push(n),1}}},Hl=[1,0,0,1,0,0],_y={},vy=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},vv=function(e){var t=Li(e,mn);return vy(t)?Hl:t.substr(7).match(bx).map(Sn)},xm=function(e,t){var n=e._gsap||io(e),r=e.style,a=vv(e),l,c,f,d;return n.svg&&e.getAttribute("transform")?(f=e.transform.baseVal.consolidate().matrix,a=[f.a,f.b,f.c,f.d,f.e,f.f],a.join(",")==="1,0,0,1,0,0"?Hl:a):(a===Hl&&!e.offsetParent&&e!==ua&&!n.svg&&(f=r.display,r.display="block",l=e.parentNode,(!l||!e.offsetParent&&!e.getBoundingClientRect().width)&&(d=1,c=e.nextElementSibling,ua.appendChild(e)),a=vv(e),f?r.display=f:Ns(e,"display"),d&&(c?l.insertBefore(e,c):l?l.appendChild(e):ua.removeChild(e))),t&&a.length>6?[a[0],a[1],a[4],a[5],a[12],a[13]]:a)},Dp=function(e,t,n,r,a,l){var c=e._gsap,f=a||xm(e,!0),d=c.xOrigin||0,p=c.yOrigin||0,g=c.xOffset||0,_=c.yOffset||0,v=f[0],E=f[1],M=f[2],x=f[3],y=f[4],C=f[5],R=t.split(" "),T=parseFloat(R[0])||0,L=parseFloat(R[1])||0,D,w,A,O;n?f!==Hl&&(w=v*x-E*M)&&(A=T*(x/w)+L*(-M/w)+(M*C-x*y)/w,O=T*(-E/w)+L*(v/w)-(v*C-E*y)/w,T=A,L=O):(D=my(e),T=D.x+(~R[0].indexOf("%")?T/100*D.width:T),L=D.y+(~(R[1]||R[0]).indexOf("%")?L/100*D.height:L)),r||r!==!1&&c.smooth?(y=T-d,C=L-p,c.xOffset=g+(y*v+C*M)-y,c.yOffset=_+(y*E+C*x)-C):c.xOffset=c.yOffset=0,c.xOrigin=T,c.yOrigin=L,c.smooth=!!r,c.origin=t,c.originIsAbsolute=!!n,e.style[vi]="0px 0px",l&&(Ts(l,c,"xOrigin",d,T),Ts(l,c,"yOrigin",p,L),Ts(l,c,"xOffset",g,c.xOffset),Ts(l,c,"yOffset",_,c.yOffset)),e.setAttribute("data-svg-origin",T+" "+L)},Vl=function(e,t){var n=e._gsap||new ny(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,a=n.scaleX<0,l="px",c="deg",f=getComputedStyle(e),d=Li(e,vi)||"0",p,g,_,v,E,M,x,y,C,R,T,L,D,w,A,O,I,B,H,$,k,Z,ie,V,j,W,J,U,ee,be,te,we;return p=g=_=M=x=y=C=R=T=0,v=E=1,n.svg=!!(e.getCTM&&gy(e)),f.translate&&((f.translate!=="none"||f.scale!=="none"||f.rotate!=="none")&&(r[mn]=(f.translate!=="none"?"translate3d("+(f.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(f.rotate!=="none"?"rotate("+f.rotate+") ":"")+(f.scale!=="none"?"scale("+f.scale.split(" ").join(",")+") ":"")+(f[mn]!=="none"?f[mn]:"")),r.scale=r.rotate=r.translate="none"),w=xm(e,n.svg),n.svg&&(n.uncache?(j=e.getBBox(),d=n.xOrigin-j.x+"px "+(n.yOrigin-j.y)+"px",V=""):V=!t&&e.getAttribute("data-svg-origin"),Dp(e,V||d,!!V||n.originIsAbsolute,n.smooth!==!1,w)),L=n.xOrigin||0,D=n.yOrigin||0,w!==Hl&&(B=w[0],H=w[1],$=w[2],k=w[3],p=Z=w[4],g=ie=w[5],w.length===6?(v=Math.sqrt(B*B+H*H),E=Math.sqrt(k*k+$*$),M=B||H?Qo(H,B)*to:0,C=$||k?Qo($,k)*to+M:0,C&&(E*=Math.abs(Math.cos(C*ca))),n.svg&&(p-=L-(L*B+D*$),g-=D-(L*H+D*k))):(we=w[6],be=w[7],J=w[8],U=w[9],ee=w[10],te=w[11],p=w[12],g=w[13],_=w[14],A=Qo(we,ee),x=A*to,A&&(O=Math.cos(-A),I=Math.sin(-A),V=Z*O+J*I,j=ie*O+U*I,W=we*O+ee*I,J=Z*-I+J*O,U=ie*-I+U*O,ee=we*-I+ee*O,te=be*-I+te*O,Z=V,ie=j,we=W),A=Qo(-$,ee),y=A*to,A&&(O=Math.cos(-A),I=Math.sin(-A),V=B*O-J*I,j=H*O-U*I,W=$*O-ee*I,te=k*I+te*O,B=V,H=j,$=W),A=Qo(H,B),M=A*to,A&&(O=Math.cos(A),I=Math.sin(A),V=B*O+H*I,j=Z*O+ie*I,H=H*O-B*I,ie=ie*O-Z*I,B=V,Z=j),x&&Math.abs(x)+Math.abs(M)>359.9&&(x=M=0,y=180-y),v=Sn(Math.sqrt(B*B+H*H+$*$)),E=Sn(Math.sqrt(ie*ie+we*we)),A=Qo(Z,ie),C=Math.abs(A)>2e-4?A*to:0,T=te?1/(te<0?-te:te):0),n.svg&&(V=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!vy(Li(e,mn)),V&&e.setAttribute("transform",V))),Math.abs(C)>90&&Math.abs(C)<270&&(a?(v*=-1,C+=M<=0?180:-180,M+=M<=0?180:-180):(E*=-1,C+=C<=0?180:-180)),t=t||n.uncache,n.x=p-((n.xPercent=p&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-p)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+l,n.y=g-((n.yPercent=g&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-g)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+l,n.z=_+l,n.scaleX=Sn(v),n.scaleY=Sn(E),n.rotation=Sn(M)+c,n.rotationX=Sn(x)+c,n.rotationY=Sn(y)+c,n.skewX=C+c,n.skewY=R+c,n.transformPerspective=T+l,(n.zOrigin=parseFloat(d.split(" ")[2])||!t&&n.zOrigin||0)&&(r[vi]=jc(d)),n.xOffset=n.yOffset=0,n.force3D=Ni.force3D,n.renderTransform=n.svg?M2:py?xy:S2,n.uncache=0,n},jc=function(e){return(e=e.split(" "))[0]+" "+e[1]},Rh=function(e,t,n){var r=jn(t);return Sn(parseFloat(t)+parseFloat(Ds(e,"x",n+"px",r)))+r},S2=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,xy(e,t)},Qs="0deg",hl="0px",eo=") ",xy=function(e,t){var n=t||this,r=n.xPercent,a=n.yPercent,l=n.x,c=n.y,f=n.z,d=n.rotation,p=n.rotationY,g=n.rotationX,_=n.skewX,v=n.skewY,E=n.scaleX,M=n.scaleY,x=n.transformPerspective,y=n.force3D,C=n.target,R=n.zOrigin,T="",L=y==="auto"&&e&&e!==1||y===!0;if(R&&(g!==Qs||p!==Qs)){var D=parseFloat(p)*ca,w=Math.sin(D),A=Math.cos(D),O;D=parseFloat(g)*ca,O=Math.cos(D),l=Rh(C,l,w*O*-R),c=Rh(C,c,-Math.sin(D)*-R),f=Rh(C,f,A*O*-R+R)}x!==hl&&(T+="perspective("+x+eo),(r||a)&&(T+="translate("+r+"%, "+a+"%) "),(L||l!==hl||c!==hl||f!==hl)&&(T+=f!==hl||L?"translate3d("+l+", "+c+", "+f+") ":"translate("+l+", "+c+eo),d!==Qs&&(T+="rotate("+d+eo),p!==Qs&&(T+="rotateY("+p+eo),g!==Qs&&(T+="rotateX("+g+eo),(_!==Qs||v!==Qs)&&(T+="skew("+_+", "+v+eo),(E!==1||M!==1)&&(T+="scale("+E+", "+M+eo),C.style[mn]=T||"translate(0, 0)"},M2=function(e,t){var n=t||this,r=n.xPercent,a=n.yPercent,l=n.x,c=n.y,f=n.rotation,d=n.skewX,p=n.skewY,g=n.scaleX,_=n.scaleY,v=n.target,E=n.xOrigin,M=n.yOrigin,x=n.xOffset,y=n.yOffset,C=n.forceCSS,R=parseFloat(l),T=parseFloat(c),L,D,w,A,O;f=parseFloat(f),d=parseFloat(d),p=parseFloat(p),p&&(p=parseFloat(p),d+=p,f+=p),f||d?(f*=ca,d*=ca,L=Math.cos(f)*g,D=Math.sin(f)*g,w=Math.sin(f-d)*-_,A=Math.cos(f-d)*_,d&&(p*=ca,O=Math.tan(d-p),O=Math.sqrt(1+O*O),w*=O,A*=O,p&&(O=Math.tan(p),O=Math.sqrt(1+O*O),L*=O,D*=O)),L=Sn(L),D=Sn(D),w=Sn(w),A=Sn(A)):(L=g,A=_,D=w=0),(R&&!~(l+"").indexOf("px")||T&&!~(c+"").indexOf("px"))&&(R=Ds(v,"x",l,"px"),T=Ds(v,"y",c,"px")),(E||M||x||y)&&(R=Sn(R+E-(E*L+M*w)+x),T=Sn(T+M-(E*D+M*A)+y)),(r||a)&&(O=v.getBBox(),R=Sn(R+r/100*O.width),T=Sn(T+a/100*O.height)),O="matrix("+L+","+D+","+w+","+A+","+R+","+T+")",v.setAttribute("transform",O),C&&(v.style[mn]=O)},E2=function(e,t,n,r,a){var l=360,c=zn(a),f=parseFloat(a)*(c&&~a.indexOf("rad")?to:1),d=f-r,p=r+d+"deg",g,_;return c&&(g=a.split("_")[1],g==="short"&&(d%=l,d!==d%(l/2)&&(d+=d<0?l:-l)),g==="cw"&&d<0?d=(d+l*dv)%l-~~(d/l)*l:g==="ccw"&&d>0&&(d=(d-l*dv)%l-~~(d/l)*l)),e._pt=_=new _i(e._pt,t,n,r,d,s2),_.e=p,_.u="deg",e._props.push(n),_},xv=function(e,t){for(var n in t)e[n]=t[n];return e},w2=function(e,t,n){var r=xv({},n._gsap),a="perspective,force3D,transformOrigin,svgOrigin",l=n.style,c,f,d,p,g,_,v,E;r.svg?(d=n.getAttribute("transform"),n.setAttribute("transform",""),l[mn]=t,c=Vl(n,1),Ns(n,mn),n.setAttribute("transform",d)):(d=getComputedStyle(n)[mn],l[mn]=t,c=Vl(n,1),l[mn]=d);for(f in qr)d=r[f],p=c[f],d!==p&&a.indexOf(f)<0&&(v=jn(d),E=jn(p),g=v!==E?Ds(n,f,d,E):parseFloat(d),_=parseFloat(p),e._pt=new _i(e._pt,c,f,g,_-g,Pp),e._pt.u=E||0,e._props.push(f));xv(c,r)};gi("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",r="Bottom",a="Left",l=(e<3?[t,n,r,a]:[t+a,t+n,r+n,r+a]).map(function(c){return e<2?s+c:"border"+c+s});Zc[e>1?"border"+s:s]=function(c,f,d,p,g){var _,v;if(arguments.length<4)return _=l.map(function(E){return Gr(c,E,d)}),v=_.join(" "),v.split(_[0]).length===5?_[0]:v;_=(p+"").split(" "),v={},l.forEach(function(E,M){return v[E]=_[M]=_[M]||_[(M-1)/2|0]}),c.init(f,v,g)}});var yy={name:"css",register:Np,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,a){var l=this._props,c=e.style,f=n.vars.startAt,d,p,g,_,v,E,M,x,y,C,R,T,L,D,w,A,O;gm||Np(),this.styles=this.styles||hy(e),A=this.styles.props,this.tween=n;for(M in t)if(M!=="autoRound"&&(p=t[M],!(Ci[M]&&iy(M,t,n,r,e,a)))){if(v=typeof p,E=Zc[M],v==="function"&&(p=p.call(n,r,e,a),v=typeof p),v==="string"&&~p.indexOf("random(")&&(p=kl(p)),E)E(this,e,M,p,n)&&(w=1);else if(M.substr(0,2)==="--")d=(getComputedStyle(e).getPropertyValue(M)+"").trim(),p+="",Rs.lastIndex=0,Rs.test(d)||(x=jn(d),y=jn(p),y?x!==y&&(d=Ds(e,M,d,y)+y):x&&(p+=x)),this.add(c,"setProperty",d,p,r,a,0,0,M),l.push(M),A.push(M,0,c[M]);else if(v!=="undefined"){if(f&&M in f?(d=typeof f[M]=="function"?f[M].call(n,r,e,a):f[M],zn(d)&&~d.indexOf("random(")&&(d=kl(d)),jn(d+"")||d==="auto"||(d+=Ni.units[M]||jn(Gr(e,M))||""),(d+"").charAt(1)==="="&&(d=Gr(e,M))):d=Gr(e,M),_=parseFloat(d),C=v==="string"&&p.charAt(1)==="="&&p.substr(0,2),C&&(p=p.substr(2)),g=parseFloat(p),M in Sr&&(M==="autoAlpha"&&(_===1&&Gr(e,"visibility")==="hidden"&&g&&(_=0),A.push("visibility",0,c.visibility),Ts(this,c,"visibility",_?"inherit":"hidden",g?"inherit":"hidden",!g)),M!=="scale"&&M!=="transform"&&(M=Sr[M],~M.indexOf(",")&&(M=M.split(",")[0]))),R=M in qr,R){if(this.styles.save(M),O=p,v==="string"&&p.substring(0,6)==="var(--"){if(p=Li(e,p.substring(4,p.indexOf(")"))),p.substring(0,5)==="calc("){var I=e.style.perspective;e.style.perspective=p,p=Li(e,"perspective"),I?e.style.perspective=I:Ns(e,"perspective")}g=parseFloat(p)}if(T||(L=e._gsap,L.renderTransform&&!t.parseTransform||Vl(e,t.parseTransform),D=t.smoothOrigin!==!1&&L.smooth,T=this._pt=new _i(this._pt,c,mn,0,1,L.renderTransform,L,0,-1),T.dep=1),M==="scale")this._pt=new _i(this._pt,L,"scaleY",L.scaleY,(C?la(L.scaleY,C+g):g)-L.scaleY||0,Pp),this._pt.u=0,l.push("scaleY",M),M+="X";else if(M==="transformOrigin"){A.push(vi,0,c[vi]),p=x2(p),L.svg?Dp(e,p,0,D,0,this):(y=parseFloat(p.split(" ")[2])||0,y!==L.zOrigin&&Ts(this,L,"zOrigin",L.zOrigin,y),Ts(this,c,M,jc(d),jc(p)));continue}else if(M==="svgOrigin"){Dp(e,p,1,D,0,this);continue}else if(M in _y){E2(this,L,M,_,C?la(_,C+p):p);continue}else if(M==="smoothOrigin"){Ts(this,L,"smooth",L.smooth,p);continue}else if(M==="force3D"){L[M]=p;continue}else if(M==="transform"){w2(this,p,e);continue}}else M in c||(M=ya(M)||M);if(R||(g||g===0)&&(_||_===0)&&!r2.test(p)&&M in c)x=(d+"").substr((_+"").length),g||(g=0),y=jn(p)||(M in Ni.units?Ni.units[M]:x),x!==y&&(_=Ds(e,M,d,y)),this._pt=new _i(this._pt,R?L:c,M,_,(C?la(_,C+g):g)-_,!R&&(y==="px"||M==="zIndex")&&t.autoRound!==!1?l2:Pp),this._pt.u=y||0,R&&O!==p?(this._pt.b=d,this._pt.e=O,this._pt.r=a2):x!==y&&y!=="%"&&(this._pt.b=d,this._pt.r=o2);else if(M in c)v2.call(this,e,M,d,C?C+p:p);else if(M in e)this.add(e,M,d||e[M],C?C+p:p,r,a);else if(M!=="parseTransform"){om(M,p);continue}R||(M in c?A.push(M,0,c[M]):typeof e[M]=="function"?A.push(M,2,e[M]()):A.push(M,1,d||e[M])),l.push(M)}}w&&ly(this)},render:function(e,t){if(t.tween._time||!_m())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Gr,aliases:Sr,getSetter:function(e,t,n){var r=Sr[t];return r&&r.indexOf(",")<0&&(t=r),t in qr&&t!==vi&&(e._gsap.x||Gr(e,"x"))?n&&fv===n?t==="scale"?d2:f2:(fv=n||{})&&(t==="scale"?h2:p2):e.style&&!im(e.style[t])?u2:~t.indexOf("-")?c2:pm(e,t)},core:{_removeProperty:Ns,_getMatrix:xm}};xi.utils.checkPrefix=ya;xi.core.getStyleSaver=hy;(function(s,e,t,n){var r=gi(s+","+e+","+t,function(a){qr[a]=1});gi(e,function(a){Ni.units[a]="deg",_y[a]=1}),Sr[r[13]]=s+","+e,gi(n,function(a){var l=a.split(":");Sr[l[1]]=r[l[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");gi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Ni.units[s]="px"});xi.registerPlugin(yy);var Ip=xi.registerPlugin(yy)||xi;Ip.core.Tween;function T2(){return{fr4:new Ot({color:2371616,roughness:.86,metalness:.04}),solderMask:new Ot({color:1132838,roughness:.68,metalness:.06}),solderMaskTrace:new Ot({color:1663796,roughness:.52,metalness:.14}),copper:new Ot({color:13663815,roughness:.24,metalness:.94}),gold:new Ot({color:14659914,roughness:.19,metalness:.96}),solder:new Ot({color:13225942,roughness:.22,metalness:.92}),icEpoxy:new Ot({color:1776929,roughness:.62,metalness:.08}),siliconDie:new Ot({color:1854010,roughness:.18,metalness:.86}),bgaSubstrate:new Ot({color:1523246,roughness:.55,metalness:.1}),bgaDie:new Ot({color:3093565,roughness:.24,metalness:.82}),leadMetal:new Ot({color:12765391,roughness:.23,metalness:.92}),usbSteel:new Ot({color:11647169,roughness:.28,metalness:.91}),ceramicRes:new Ot({color:14867920,roughness:.54,metalness:.04}),resFilm:new Ot({color:1908772,roughness:.5,metalness:.1}),ceramicCap:new Ot({color:10384459,roughness:.42,metalness:.06}),electrolyticSleeve:new Ot({color:1256271,roughness:.48,metalness:.08}),electrolyticStripe:new Ot({color:13818078,roughness:.45,metalness:.12}),aluminumTop:new Ot({color:13686235,roughness:.26,metalness:.9}),ferrite:new Ot({color:2829617,roughness:.78,metalness:.12}),enamelCopper:new Ot({color:12870444,roughness:.26,metalness:.92}),plasticBlack:new Ot({color:1382170,roughness:.65,metalness:.05}),terminalGreen:new Ot({color:1861178,roughness:.58,metalness:.04}),brass:new Ot({color:13149259,roughness:.25,metalness:.9}),diodeBody:new Ot({color:1579550,roughness:.56,metalness:.08}),diodeBand:new Ot({color:14278114,roughness:.52,metalness:.1}),ledGreen:new Ot({color:2271316,emissive:1207090,emissiveIntensity:.45,roughness:.28,metalness:.05}),ledAmber:new Ot({color:14258718,emissive:9066504,emissiveIntensity:.4,roughness:.28,metalness:.05}),viaBore:new Ot({color:592649,roughness:.95,metalness:0})}}const Be={width:16,depth:10,thickness:.16,cornerRadius:.35,maskThickness:.005,copperThickness:.008,edgeTabWidth:4.6,edgeTabDepth:.72,edgeFingerCount:16,mountingHoleRadius:.16,mountingRingOuter:.3,boardTopY:.08,boardBotY:-.08,maskTopY:.085,maskBotY:-.085},Oc=[[-7.35,-4.35],[7.35,-4.35],[-7.35,4.35],[7.35,4.35]],vs=[{id:"U1",designator:"U1",label:"ARM Cortex-M7 SoC",packageName:"TQFP-64 (14×14×1.4mm)",specs:"480MHz Core • 64 Gull-Wing Leads • Exposed Silicon Cavity",sectionKey:"about",sectionTitle:"ABOUT ME",shortNavLabel:"ABOUT",isPrimaryNav:!0,position:[.4,Be.boardTopY,-.4],calloutHeight:.42,focusOffset:[2.1,1.85,2.3]},{id:"U2",designator:"U2",label:"Artix-7 FPGA / DSP",packageName:"FBGA-256 (13×13×1.8mm)",specs:"10×10 Visible Solder Ball Grid • Technical Skill Matrix",sectionKey:"skills",sectionTitle:"SKILLS",shortNavLabel:"SKILLS",isPrimaryNav:!0,position:[-3.1,Be.boardTopY,-1.2],calloutHeight:.44,focusOffset:[1.9,1.55,2.2]},{id:"U3",designator:"U3",label:"74HC00 Quad NAND Gate",packageName:"SOIC-14 (9.5×4.4×1.75mm)",specs:"Interactive CMOS Logic Core • Live PCB Indicator Sync",sectionKey:"logic",sectionTitle:"LOGIC SIMULATOR",shortNavLabel:"LOGIC",isPrimaryNav:!0,position:[-.3,Be.boardTopY,2.3],calloutHeight:.36,focusOffset:[1.6,1.4,2]},{id:"U4",designator:"U4",label:"nRF52840 Wireless RF",packageName:"QFN-24 (5.5×5.5×0.85mm)",specs:"2.4GHz Transceiver + Meander Antenna • Clubs & Chapters",sectionKey:"clubs",sectionTitle:"CLUBS & CHAPTERS",shortNavLabel:"CLUBS",isPrimaryNav:!0,position:[4.6,Be.boardTopY,-2.4],calloutHeight:.34,focusOffset:[1.8,1.55,2]},{id:"L1",designator:"L1",label:"Power Management Stage",packageName:"10µH Shielded Buck Inductor",specs:"High-Current DC-DC Rail • Hardware & Embedded Projects",sectionKey:"projects",sectionTitle:"PROJECTS",shortNavLabel:"PROJECTS",isPrimaryNav:!0,position:[-5.5,Be.boardTopY,.2],calloutHeight:.65,focusOffset:[2,1.7,2.2]},{id:"U5",designator:"U5",label:"W25Q128 SPI Flash Memory",packageName:"SOIC-8 (6.0×4.8×1.75mm)",specs:"128Mb Firmware Storage • Verified Certifications",sectionKey:"certs",sectionTitle:"CERTIFICATIONS",shortNavLabel:"CERTS",isPrimaryNav:!0,position:[2.45,Be.boardTopY,1.35],calloutHeight:.36,focusOffset:[1.5,1.35,1.8]},{id:"L2",designator:"L2",label:"SiC Inverter EMI Filter",packageName:"Toroidal Copper-Wound Choke",specs:"14-Turn Ferrite Core • Parasitic Inductance Research",sectionKey:"research",sectionTitle:"RESEARCH",shortNavLabel:"RESEARCH",isPrimaryNav:!0,position:[-5.7,Be.boardTopY,-2.5],calloutHeight:.68,focusOffset:[2,1.7,2.1]},{id:"J3",designator:"J3",label:"USB 3.1 Debug Interface",packageName:"Type-C Stainless Receptacle",specs:"Direct Serial & Contact Channel • Email, LinkedIn, GitHub",sectionKey:"contact",sectionTitle:"CONTACT",shortNavLabel:"CONTACT",isPrimaryNav:!0,position:[7.35,Be.boardTopY,.7],calloutHeight:.52,focusOffset:[2.3,1.5,1.9]},{id:"J1",designator:"J1",label:"SWD / JTAG Header",packageName:"2×5 Pin Header (2.54mm)",specs:"Gold-Plated Debug Bus • Contact & Interface",sectionKey:"contact",sectionTitle:"CONTACT",shortNavLabel:"DEBUG",position:[4.6,Be.boardTopY,2.7],calloutHeight:.95,focusOffset:[1.8,1.8,2.1]},{id:"J2",designator:"J2",label:"24V Power Input Terminal",packageName:"3-Pin Screw Terminal Block",specs:"Brass Captive Screws • Power Entry",sectionKey:"projects",sectionTitle:"PROJECTS",shortNavLabel:"PWR IN",position:[-6.5,Be.boardTopY,2.8],calloutHeight:1.05,focusOffset:[2,1.9,2.2]},{id:"Q1",designator:"Q1",label:"SiC Power MOSFET",packageName:"TO-252 / DPAK",specs:"Low-Inductance Switching Stage • SiC Research",sectionKey:"research",sectionTitle:"RESEARCH",shortNavLabel:"SiC FET",position:[-3.3,Be.boardTopY,1.45],calloutHeight:.4,focusOffset:[1.6,1.4,1.8]},{id:"Q2",designator:"Q2",label:"Synchronous Buck MOSFET",packageName:"TO-252 / DPAK",specs:"Kelvin Source Sense • Power Projects",sectionKey:"projects",sectionTitle:"PROJECTS",shortNavLabel:"BUCK FET",position:[-3.3,Be.boardTopY,2.85],calloutHeight:.4,focusOffset:[1.6,1.4,1.8]},{id:"C9",designator:"C9",label:"470µF Bulk Capacitor",packageName:"Radial Electrolytic (8×10mm)",specs:"Brushed Aluminum Can • Power Filtering",sectionKey:"projects",sectionTitle:"PROJECTS",shortNavLabel:"CAP",position:[-6.8,Be.boardTopY,-.9],calloutHeight:1.1,focusOffset:[1.8,1.9,2.1]},{id:"C10",designator:"C10",label:"220µF Output Filter Cap",packageName:"Radial Electrolytic (6.5×8mm)",specs:"Low-ESR Polymer Aluminum • Certifications Bank",sectionKey:"certs",sectionTitle:"CERTIFICATIONS",shortNavLabel:"CAP",position:[-4.1,Be.boardTopY,-3.3],calloutHeight:.9,focusOffset:[1.7,1.7,1.9]},{id:"Y1",designator:"Y1",label:"25.000MHz Crystal Oscillator",packageName:"HC-49/SMD Hermetic Can",specs:"±10ppm Reference Clock • Logic & Timing",sectionKey:"logic",sectionTitle:"LOGIC SIMULATOR",shortNavLabel:"XTAL",position:[2.25,Be.boardTopY,-.4],calloutHeight:.34,focusOffset:[1.4,1.25,1.6]},{id:"R1",designator:"R1",label:"0.05Ω Kelvin Sense Shunt",packageName:"SMD 1206 Precision Resistor",specs:"Current-Sense Feedback • CrackCellA Hardware",sectionKey:"projects",sectionTitle:"PROJECTS",shortNavLabel:"SHUNT",position:[-1.85,Be.boardTopY,2.1],calloutHeight:.25,focusOffset:[1.3,1.1,1.5]},{id:"D1",designator:"D1",label:"Schottky Power Diode",packageName:"SMA (DO-214AC)",specs:"Reverse Polarity Protection • Power Stage",sectionKey:"projects",sectionTitle:"PROJECTS",shortNavLabel:"DIODE",position:[-5.1,Be.boardTopY,1.75],calloutHeight:.3,focusOffset:[1.3,1.1,1.5]}];vs.filter(s=>s.isPrimaryNav);function A2(s,e=!1){const t=e?.65:0,n=new ne(s.position[0]+t,s.position[1]+.22,s.position[2]);return{cameraPos:new ne(s.position[0]+s.focusOffset[0]+t*.5,s.position[1]+s.focusOffset[1],s.position[2]+s.focusOffset[2]),targetPos:n}}const C2=[{points:[[-1.6,5.2],[-1.6,3.8],[-.9,3.1],[-.9,2.65]],width:.055,layer:"top",bareCopper:!0,sections:["logic","about"],pulse:!0,pulseColor:"emerald"},{points:[[-1.3,5.2],[-1.3,3.65],[-.7,3.05],[-.7,2.65]],width:.055,layer:"top",bareCopper:!0,sections:["logic"]},{points:[[-1,5.2],[-1,3.5],[-.5,3],[-.5,2.65]],width:.055,layer:"top",bareCopper:!0,sections:["logic"]},{points:[[-.4,5.2],[-.4,3.45],[-.1,3.15],[-.1,2.65]],width:.055,layer:"top",bareCopper:!0,sections:["logic"]},{points:[[.2,5.2],[.2,3.3],[.5,3],[.5,1],[.4,.5]],width:.06,layer:"top",bareCopper:!0,sections:["about"],pulse:!0,pulseColor:"copper"},{points:[[.5,5.2],[.5,3.45],[.85,3.1],[.85,.9],[.6,.5]],width:.06,layer:"top",bareCopper:!0,sections:["about"]},{points:[[.8,5.2],[.8,3.6],[1.15,3.25],[1.15,.7],[.8,.5]],width:.06,layer:"top",bareCopper:!0,sections:["about"]},{points:[[1.1,5.2],[1.1,3.75],[1.45,3.4],[1.45,.55],[1,.45]],width:.06,layer:"top",bareCopper:!0,sections:["about"]},{points:[[-.5,1.95],[-.5,1.2],[.1,.6],[.1,.45]],width:.05,layer:"top",sections:["logic","about"]},{points:[[-.1,1.95],[-.1,1.15],[.3,.75],[.3,.45]],width:.05,layer:"top",sections:["logic","about"]},{points:[[-.95,2.25],[-1.45,2.25],[-1.65,2.1]],width:.06,layer:"top",bareCopper:!0,sections:["logic","projects"]},{points:[[-6.5,2.45],[-6.5,1.85],[-5.3,1.85],[-5.1,1.75]],width:.14,layer:"top",bareCopper:!0,sections:["projects"],pulse:!0,pulseColor:"copper"},{points:[[-4.9,1.75],[-4.2,1.75],[-3.8,1.45]],width:.14,layer:"top",bareCopper:!0,sections:["projects","research"]},{points:[[-3.3,1.8],[-3.3,2.55]],width:.14,layer:"top",bareCopper:!0,sections:["projects","research"]},{points:[[-3.8,1.45],[-4.5,1.45],[-5,.95],[-5,.3]],width:.15,layer:"top",bareCopper:!0,sections:["projects"]},{points:[[-5.9,.2],[-6.4,.2],[-6.8,-.2],[-6.8,-.7]],width:.14,layer:"top",bareCopper:!0,sections:["projects"]},{points:[[-5.7,-.35],[-5.7,-1.9]],width:.14,layer:"top",bareCopper:!0,sections:["projects","research"],pulse:!0,pulseColor:"copper"},{points:[[-5.1,-2.5],[-4.5,-2.5],[-4.1,-2.9],[-4.1,-3.2]],width:.12,layer:"top",bareCopper:!0,sections:["research","certs"]},{points:[[-2.25,-1.55],[-1.45,-1.55],[-.95,-1.05],[-.5,-1.05]],width:.045,layer:"top",bareCopper:!0,sections:["skills","about"],pulse:!0,pulseColor:"emerald"},{points:[[-2.25,-1.35],[-1.35,-1.35],[-.9,-.9],[-.5,-.9]],width:.045,layer:"top",bareCopper:!0,sections:["skills","about"]},{points:[[-2.25,-1.15],[-1.25,-1.15],[-.85,-.75],[-.5,-.75]],width:.045,layer:"top",bareCopper:!0,sections:["skills","about"]},{points:[[-2.25,-.95],[-1.15,-.95],[-.8,-.6],[-.5,-.6]],width:.045,layer:"top",bareCopper:!0,sections:["skills","about"]},{points:[[-2.25,-.75],[-1.05,-.75],[-.75,-.45],[-.5,-.45]],width:.045,layer:"top",bareCopper:!0,sections:["skills","about"]},{points:[[1.3,-.52],[1.95,-.52]],width:.045,layer:"top",bareCopper:!0,sections:["about","logic"],pulse:!0,pulseColor:"emerald"},{points:[[1.3,-.28],[1.95,-.28]],width:.045,layer:"top",bareCopper:!0,sections:["about","logic"]},{points:[[1.25,.55],[1.75,.95],[2.15,.95],[2.15,1.2]],width:.045,layer:"top",bareCopper:!0,sections:["about","certs"],pulse:!0,pulseColor:"emerald"},{points:[[1.05,.65],[1.65,1.15],[2.35,1.15],[2.35,1.2]],width:.045,layer:"top",bareCopper:!0,sections:["about","certs"]},{points:[[.9,.75],[1.55,1.35],[2.55,1.35],[2.55,1.2]],width:.045,layer:"top",sections:["certs"]},{points:[[1.05,-1.3],[1.05,-2.1],[1.5,-2.55],[4.25,-2.55]],width:.045,layer:"top",sections:["clubs","about"],pulse:!0,pulseColor:"emerald"},{points:[[1.25,-1.3],[1.25,-1.95],[1.65,-2.35],[4.25,-2.35]],width:.045,layer:"top",sections:["clubs"]},{points:[[.85,-1.3],[.85,-2.25],[1.35,-2.75],[4.25,-2.75]],width:.045,layer:"top",sections:["clubs"]},{points:[[4.95,-2.4],[5.55,-2.4],[5.55,-3.55],[5.85,-3.55],[5.85,-2.65],[6.15,-2.65],[6.15,-3.55],[6.45,-3.55],[6.45,-2.65],[6.75,-2.65],[6.75,-3.55]],width:.075,layer:"top",bareCopper:!0,sections:["clubs"],pulse:!0,pulseColor:"copper"},{points:[[1.35,.25],[3.6,.25],[4,.65],[6.65,.65]],width:.042,layer:"top",bareCopper:!0,sections:["contact","about"],pulse:!0,pulseColor:"emerald"},{points:[[1.35,.37],[3.55,.37],[3.95,.77],[6.65,.77]],width:.042,layer:"top",bareCopper:!0,sections:["contact","about"]},{points:[[1.35,.05],[2.8,.05],[4.1,1.35],[4.1,2.55]],width:.05,layer:"top",sections:["contact"]},{points:[[1.35,-.08],[2.95,-.08],[4.35,1.32],[4.35,2.55]],width:.05,layer:"top",sections:["contact"]},{points:[[1.15,.55],[2.4,1.8],[4.6,1.8],[4.6,2.55]],width:.05,layer:"top",sections:["contact"]},{points:[[.95,.55],[2.2,1.95],[4.85,1.95],[4.85,2.55]],width:.05,layer:"top",sections:["contact"]},{points:[[-2.05,2.1],[-2.55,2.1],[-2.9,1.75]],width:.05,layer:"top",bareCopper:!0,sections:["projects","research"]},{points:[[-2.05,2.3],[-2.55,2.3],[-2.9,2.65]],width:.05,layer:"top",bareCopper:!0,sections:["projects"]}],R2=[{points:[[-1.6,5.2],[-1.6,3.1],[-3.1,1.6],[-3.1,-.4]],width:.07,layer:"bottom",bareCopper:!0,sections:["skills"]},{points:[[-1.1,5.2],[-1.1,2.9],[-2.7,1.3],[-2.7,-.4]],width:.07,layer:"bottom",bareCopper:!0,sections:["skills"]},{points:[[.4,5.2],[.4,2.4],[2,.8],[6.4,.8]],width:.07,layer:"bottom",bareCopper:!0,sections:["contact"]},{points:[[1.2,5.2],[1.2,3],[4.6,3],[4.6,2.6]],width:.07,layer:"bottom",bareCopper:!0,sections:["contact"]},{points:[[-6.5,2.8],[-6.5,-.9],[-4.1,-3.3],[.4,-3.3],[.4,-.9]],width:.14,layer:"bottom",bareCopper:!0,sections:["projects","about"]},{points:[[-5.7,-2.5],[-3.1,-2.5],[-1.2,-.6],[4.6,-2.4]],width:.1,layer:"bottom",bareCopper:!0,sections:["research","clubs"]}],Tc=[[-6.8,-.9],[-6.5,2.8],[-5.7,-2.5],[-4.1,-3.3],[-5.2,1.1],[-3.8,1.9],[-3.8,2.4],[-2.5,1.5],[-2.2,2.5],[-1.8,3.5],[-1.2,3.9],[-.6,3.9],[0,3.9],[.6,3.9],[1.2,3.9],[-2.6,-2.2],[-2,-2.2],[-1.4,-2.2],[-.8,-2.2],[-.2,-2.2],[.4,-2.2],[1,-2.2],[1.6,-2.2],[2.2,-2.2],[2.8,-2.2],[-2.2,-.2],[-1.6,-.2],[-1,.2],[-.8,1.2],[.2,1.4],[1.6,.9],[2.2,.9],[2.8,.9],[3.4,.9],[4,.9],[4.8,.9],[5.4,.9],[6,.9],[6.2,1.6],[5.4,2],[3.6,2.1],[3.6,3.3],[5.6,3.3],[6.4,-.8],[5.8,-1.6],[4,-1.5],[3.2,-1.5],[2.6,-.9],[2.6,.1],[-4.8,-1.2],[-4.8,-.4],[-6.2,1.4],[-6.2,-1.8],[-3.1,-3.8],[2,-3.8]];function yv(s,e,t,n,r){const a=s/2,l=e/2,c=t,f=Be.edgeTabWidth/2,d=Be.edgeTabDepth,p=new Qp;return p.moveTo(-a+c,-l),n&&(p.lineTo(-f-.15,-l),p.lineTo(-f,-l-.15),p.lineTo(-f,-l-d),p.lineTo(f,-l-d),p.lineTo(f,-l-.15),p.lineTo(f+.15,-l)),p.lineTo(a-c,-l),p.quadraticCurveTo(a,-l,a,-l+c),p.lineTo(a,l-c),p.quadraticCurveTo(a,l,a-c,l),p.lineTo(-a+c,l),p.quadraticCurveTo(-a,l,-a,l-c),p.lineTo(-a,-l+c),p.quadraticCurveTo(-a,-l,-a+c,-l),Oc.forEach(([g,_])=>{const v=new Hc;v.absarc(g,-_,Be.mountingHoleRadius,0,Math.PI*2,!0),p.holes.push(v)}),p}function b2(s,e,t){const n=s.length,r=e*.5,a=[],l=[];for(let R=0;R<n;R++){const[T,L]=s[R];let D=0,w=0;if(R===0){const A=s[1][0]-T,O=s[1][1]-L,I=Math.hypot(A,O)||1;D=O/I,w=-A/I}else if(R===n-1){const A=T-s[R-1][0],O=L-s[R-1][1],I=Math.hypot(A,O)||1;D=O/I,w=-A/I}else{const A=T-s[R-1][0],O=L-s[R-1][1],I=Math.hypot(A,O)||1,B=O/I,H=-A/I,$=s[R+1][0]-T,k=s[R+1][1]-L,Z=Math.hypot($,k)||1,ie=k/Z,V=-$/Z,j=B+ie,W=H+V,J=Math.hypot(j,W)||1,U=j/J,ee=W/J,te=1/Math.max(.45,U*B+ee*H);D=U*te,w=ee*te}a.push([T+D*r,L+w*r]),l.push([T-D*r,L-w*r])}const c=[],f=(R,T,L)=>{c.push(R[0],R[1],R[2],T[0],T[1],T[2],L[0],L[1],L[2])};for(let R=0;R<n-1;R++){const T=[a[R][0],t,a[R][1]],L=[l[R][0],t,l[R][1]],D=[a[R+1][0],t,a[R+1][1]],w=[l[R+1][0],t,l[R+1][1]],A=[a[R][0],0,a[R][1]],O=[l[R][0],0,l[R][1]],I=[a[R+1][0],0,a[R+1][1]],B=[l[R+1][0],0,l[R+1][1]];f(T,w,D),f(T,L,w),f(A,I,B),f(A,B,O),f(T,D,I),f(T,I,A),f(L,O,B),f(L,B,w)}const d=[a[0][0],t,a[0][1]],p=[l[0][0],t,l[0][1]],g=[a[0][0],0,a[0][1]],_=[l[0][0],0,l[0][1]];f(d,g,_),f(d,_,p);const v=n-1,E=[a[v][0],t,a[v][1]],M=[l[v][0],t,l[v][1]],x=[a[v][0],0,a[v][1]],y=[l[v][0],0,l[v][1]];f(E,M,y),f(E,y,x);const C=new Yi;return C.setAttribute("position",new Mn(c,3)),C.computeVertexNormals(),C}function P2(s){const e=document.createElement("canvas");e.width=2048,e.height=1280;const t=e.getContext("2d");t.clearRect(0,0,e.width,e.height);const n=d=>(d+Be.width/2)/Be.width*e.width,r=d=>(d+Be.depth/2)/Be.depth*e.height;t.strokeStyle="rgba(235, 242, 232, 0.85)",t.fillStyle="rgba(235, 242, 232, 0.90)",t.lineWidth=2.5,t.strokeRect(n(-7.75),r(-4.75),n(7.75)-n(-7.75),r(4.75)-r(-4.75));const a=(d,p,g,_=22)=>{t.font=`700 ${_}px "Share Tech Mono", monospace`,t.fillText(d,n(p),r(g))},l=(d,p,g,_)=>{const v=n(d-g/2),E=r(p-_/2),M=n(d+g/2)-v,x=r(p+_/2)-E;t.strokeRect(v,E,M,x)},c=(d,p)=>{t.beginPath(),t.arc(n(d),r(p),5,0,Math.PI*2),t.fill()};l(.4,-.4,2,2),c(-.68,-1.48),a("U1  STM32H743  [ABOUT]",-.5,-1.62,20),l(-3.1,-1.2,1.55,1.55),c(-3.95,-2.05),a("U2  XC7A35T  [SKILLS]",-3.9,-2.18,19),l(-.3,2.3,1.2,.85),c(-1,1.85),a("U3  74HC00  [LOGIC]",-.95,1.72,18),l(4.6,-2.4,.85,.85),c(4.1,-2.9),a("U4  nRF52840  [CLUBS]",4.1,-3.05,18),a("ANT1 2.4GHz",5.55,-3.85,17),l(2.45,1.35,.9,.7),c(1.92,.98),a("U5  W25Q128  [CERTS]",1.82,.88,17),a("J1  SWD/JTAG",3.95,3.45,19),a("J2  +24V IN",-7.25,3.72,19),a("J3  USB-C [CONTACT]",5.75,1.52,18),a("L1  10uH [PROJECTS]",-6.25,1.15,18),a("L2  CHOKE [RESEARCH]",-6.45,-3.45,18),a("Q1",-3.55,.92,19),a("Q2",-3.55,2.32,19),a("C9 +",-7.35,-1.55,19),a("C10 +",-4.55,-3.95,19),a("Y1 25MHz",1.85,-.95,17),a("R1 0R05",-2.25,1.75,17),a("D1",-5.4,1.38,17),t.font='700 28px "Orbitron", monospace',t.fillText("AADITYA GELANI // ECE-MB REV 2.1",n(.9),r(-4.22)),t.font='600 18px "Share Tech Mono", monospace',t.fillStyle="rgba(235, 242, 232, 0.72)",t.fillText("FR4 1.6MM • 4-LAYER ENIG • 160x100MM",n(.9),r(-3.82)),t.fillText("PCIe / EXPANSION EDGE BUS",n(-1.8),r(4.65));for(let d=-70;d<=70;d+=10){const p=n(d/10),g=d%20===0?16:9;t.beginPath(),t.moveTo(p,r(-4.75)),t.lineTo(p,r(-4.75)+g),t.stroke()}const f=new Qv(e);return f.colorSpace=ri,f.anisotropy=Math.min(8,s),f.needsUpdate=!0,f}function L2(s,e){const t=new Xt;t.name="PCB_SUBSTRATE_AND_LAYERS";const n=yv(Be.width,Be.depth,Be.cornerRadius,!0),r=.012,a=Be.thickness-r*2,l=new Ml(n,{depth:a,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:16});l.rotateX(-Math.PI/2),l.translate(0,-a/2,0);const c=new Ce(l,s.fr4);c.castShadow=!0,c.receiveShadow=!0,t.add(c);const f=yv(Be.width-.04,Be.depth-.04,Be.cornerRadius-.02,!1),d=new Ml(f,{depth:Be.maskThickness,bevelEnabled:!1,curveSegments:16});d.rotateX(-Math.PI/2);const p=new Ce(d,s.solderMask);p.position.y=Be.boardTopY,p.receiveShadow=!0,t.add(p);const g=new Ce(d,s.solderMask);g.position.y=Be.boardBotY-Be.maskThickness,g.receiveShadow=!0,t.add(g);const _=new Ze(.16,.012,.62),v=Be.edgeFingerCount,E=new Bn(_,s.gold,v*2);E.castShadow=!0,E.receiveShadow=!0;const M=new Cn;let x=0;for(let Te=0;Te<v;Te++){const Ne=-2+Te*(4/(v-1));M.position.set(Ne,Be.boardTopY+.006,Be.depth/2+.36),M.updateMatrix(),E.setMatrixAt(x++,M.matrix),M.position.set(Ne,Be.boardBotY-.006,Be.depth/2+.36),M.updateMatrix(),E.setMatrixAt(x++,M.matrix)}E.instanceMatrix.needsUpdate=!0,t.add(E);const y=new An(Be.mountingHoleRadius+.015,Be.mountingHoleRadius+.015,Be.thickness+.018,24,1,!0),C=new Bn(y,s.copper,Oc.length),R=new Qp;R.absarc(0,0,Be.mountingRingOuter,0,Math.PI*2,!1);const T=new Hc;T.absarc(0,0,Be.mountingHoleRadius,0,Math.PI*2,!0),R.holes.push(T);const L=new Ml(R,{depth:.01,bevelEnabled:!1,curveSegments:24});L.rotateX(-Math.PI/2);const D=new Bn(L,s.gold,Oc.length*2);D.receiveShadow=!0;let w=0;Oc.forEach(([Te,Ne],ye)=>{M.position.set(Te,Be.maskTopY,Ne),M.updateMatrix(),D.setMatrixAt(w++,M.matrix),M.position.set(Te,Be.maskBotY-.01,Ne),M.updateMatrix(),D.setMatrixAt(w++,M.matrix),M.position.set(Te,0,Ne),M.updateMatrix(),C.setMatrixAt(ye,M.matrix)}),D.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0,t.add(D,C);const A=new Ze(5.6,.006,2.2),O=new Ce(A,s.copper);O.position.set(-1.5,Be.maskBotY-.003,-.5),t.add(O);const I=new Map,B=(Te,Ne)=>{const ye=I.get(Te);ye?ye.push(Ne):I.set(Te,[Ne])},H=[];let $=0;const k=(Te,Ne)=>{Te.forEach(ye=>{const Xe=b2(ye.points,ye.width,Be.copperThickness),nt=(ye.bareCopper?s.copper:s.solderMaskTrace).clone();nt.userData.baseEmissive=nt.emissive.clone(),nt.userData.baseIntensity=nt.emissiveIntensity,ye.sections.forEach(he=>B(he,nt));const xt=new Ce(Xe,nt);if(xt.position.y=Ne,xt.receiveShadow=!0,t.add(xt),ye.pulse){const he=ye.points.map(([le,ve])=>new ne(le,Be.maskTopY+Be.copperThickness+.006,ve));H.push({curve:new nx(he,!1,"catmullrom",.08),color:ye.pulseColor??"emerald",speed:.18+$%3*.045,phase:$*.17%1}),$++}})};k(C2,Be.maskTopY),k(R2,Be.maskBotY-Be.copperThickness);const Z=new An(.085,.085,.012,14),ie=new An(.048,.048,Be.thickness+.024,12),V=new An(.032,.032,Be.thickness+.028,10),j=new Bn(Z,s.gold,Tc.length*2),W=new Bn(ie,s.copper,Tc.length),J=new Bn(V,s.viaBore,Tc.length);let U=0;Tc.forEach(([Te,Ne],ye)=>{M.position.set(Te,Be.maskTopY+.003,Ne),M.updateMatrix(),j.setMatrixAt(U++,M.matrix),M.position.set(Te,Be.maskBotY-.003,Ne),M.updateMatrix(),j.setMatrixAt(U++,M.matrix),M.position.set(Te,0,Ne),M.updateMatrix(),W.setMatrixAt(ye,M.matrix),J.setMatrixAt(ye,M.matrix)}),j.instanceMatrix.needsUpdate=!0,W.instanceMatrix.needsUpdate=!0,J.instanceMatrix.needsUpdate=!0,t.add(j,W,J);const ee=P2(e),be=new Ot({map:ee,transparent:!0,alphaTest:.08,roughness:.7,metalness:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),te=new Kr(Be.width,Be.depth);te.rotateX(-Math.PI/2);const we=new Ce(te,be);return we.position.y=Be.maskTopY+.003,t.add(we),{boardGroup:t,sectionTraceMats:I,pulseCurves:H}}function si(s,e){return s.userData.componentId=e,s.traverse(t=>{t.userData.componentId=e,t instanceof Ce&&(t.castShadow=!0,t.receiveShadow=!0)}),s}function of(s,e){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");n.clearRect(0,0,512,512),n.fillStyle="rgba(200, 210, 200, 0.35)",n.beginPath(),n.arc(64,64,20,0,Math.PI*2),n.fill(),n.fillStyle="rgba(218, 224, 218, 0.72)",n.font='700 44px "Share Tech Mono", monospace',n.textAlign="center",n.fillText(s,256,232),n.fillStyle="rgba(180, 190, 180, 0.55)",n.font='600 28px "Share Tech Mono", monospace',n.fillText(e,256,286);const r=new Qv(t);return r.colorSpace=ri,r}function N2(s,e){const t=new Xt;t.position.set(.4,Be.maskTopY,-.4);const n=new Ce(new Ze(1.36,.075,1.36),s.icEpoxy);n.position.y=.052,t.add(n);const r=new Ce(new Ze(.95,.012,.95),s.gold);r.position.y=.095,t.add(r);const a=new Ce(new Ze(.62,.025,.62),s.siliconDie);a.position.y=.11,t.add(a);const l=new Xt;l.position.y=.125;const c=new Ce(new Ze(1.4,.06,1.4),s.icEpoxy);l.add(c);const f=new Ce(new Ze(1.32,.025,1.32),s.icEpoxy);f.position.y=.04,l.add(f);const d=of("STM32H7","ARM CM7 • ABOUT"),p=new Ot({map:d,transparent:!0,roughness:.7,depthWrite:!1}),g=new Kr(1.24,1.24);g.rotateX(-Math.PI/2);const _=new Ce(g,p);_.position.y=.055,l.add(_),t.add(l),e.set("U1",{lid:l,closedY:.125,openY:.62});const v=16,E=v*4,M=new Ze(.042,.01,.13),x=new Ze(.034,.022,.11),y=new Ze(.034,.02,.09),C=new qi(.026,8,6),R=new Bn(M,s.gold,E),T=new Bn(x,s.leadMetal,E),L=new Bn(y,s.leadMetal,E),D=new Bn(C,s.solder,E),w=new Cn;w.rotation.order="YXZ";let A=0;const O=1.2/(v-1);for(let I=0;I<4;I++){const B=I*Math.PI/2;for(let H=0;H<v;H++){const $=-.6+H*O,k=Math.cos(B),Z=Math.sin(B),ie=(V,j,W,J=0,U=1)=>{const ee=V*k+W*Z,be=-V*Z+W*k;w.position.set(ee,j,be),w.rotation.set(J,B,0),w.scale.set(1,U,1),w.updateMatrix()};ie($,.005,.84),R.setMatrixAt(A,w.matrix),ie($,.055,.74,.52),T.setMatrixAt(A,w.matrix),ie($,.02,.84),L.setMatrixAt(A,w.matrix),ie($,.018,.85,0,.65),D.setMatrixAt(A,w.matrix),A++}}return[R,T,L,D].forEach(I=>{I.instanceMatrix.needsUpdate=!0,t.add(I)}),si(t,"U1")}function D2(s,e){const t=new Xt;t.position.set(-3.1,Be.maskTopY,-1.2);const n=10,r=new qi(.032,8,8),a=new An(.04,.04,.008,10),l=new Bn(r,s.solder,n*n),c=new Bn(a,s.gold,n*n),f=new Cn;let d=0;for(let C=0;C<n;C++)for(let R=0;R<n;R++){const T=-.54+C*(1.08/(n-1)),L=-.54+R*(1.08/(n-1));f.position.set(T,.004,L),f.updateMatrix(),c.setMatrixAt(d,f.matrix),f.position.set(T,.036,L),f.updateMatrix(),l.setMatrixAt(d,f.matrix),d++}c.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,t.add(c,l);const p=new Ce(new Ze(1.32,.055,1.32),s.bgaSubstrate);p.position.y=.088,t.add(p);const g=new Ce(new Ze(.72,.025,.72),s.siliconDie);g.position.y=.125,t.add(g);const _=new Xt;_.position.y=.16;const v=new Ce(new Ze(1.06,.095,1.06),s.bgaDie);_.add(v);const E=of("XC7A35T","FPGA • SKILLS"),M=new Ot({map:E,transparent:!0,roughness:.65,depthWrite:!1}),x=new Kr(.95,.95);x.rotateX(-Math.PI/2);const y=new Ce(x,M);return y.position.y=.05,_.add(y),t.add(_),e.set("U2",{lid:_,closedY:.16,openY:.58}),si(t,"U2")}function I2(s,e){const t=new Xt;t.position.set(-.3,Be.maskTopY,2.3);const n=new Ce(new Ze(.9,.085,.42),s.icEpoxy);n.position.y=.065,t.add(n);const r=new Ce(new Ze(.45,.02,.24),s.siliconDie);r.position.y=.115,t.add(r);const a=new Xt;a.position.y=.138;const l=new Ce(new Ze(.92,.055,.44),s.icEpoxy);a.add(l);const c=of("74HC00","NAND • LOGIC"),f=new Ot({map:c,transparent:!0,roughness:.7,depthWrite:!1}),d=new Kr(.84,.38);d.rotateX(-Math.PI/2);const p=new Ce(d,f);p.position.y=.03,a.add(p),t.add(a),e.set("U3",{lid:a,closedY:.138,openY:.48});const g=new Ze(.055,.01,.14),_=new Ze(.044,.022,.15),v=new qi(.03,8,6);for(const E of[-1,1])for(let M=0;M<7;M++){const x=-.38+M*.12666666666666668,y=new Ce(g,s.gold);y.position.set(x,.005,E*.32),t.add(y);const C=new Ce(_,s.leadMetal);C.position.set(x,.042,E*.27),C.rotation.x=E*.45,t.add(C);const R=new Ce(v,s.solder);R.position.set(x,.02,E*.32),R.scale.set(1,.6,1.3),t.add(R)}return si(t,"U3")}function U2(s,e){const t=new Xt;t.position.set(4.6,Be.maskTopY,-2.4);const n=new Ce(new Ze(.36,.01,.36),s.gold);n.position.y=.005,t.add(n);const r=new Ce(new Ze(.32,.025,.32),s.siliconDie);r.position.y=.03,t.add(r);const a=new Xt;a.position.y=.055;const l=new Ce(new Ze(.55,.075,.55),s.icEpoxy);a.add(l),t.add(a),e.set("U4",{lid:a,closedY:.055,openY:.42});const c=new Ze(.04,.014,.1),f=new Ze(.042,.022,.06);for(let d=0;d<4;d++){const p=d*Math.PI/2;for(let g=0;g<6;g++){const _=-.2+g*.08,v=_*Math.cos(p)+.28*Math.sin(p),E=-_*Math.sin(p)+.28*Math.cos(p),M=new Ce(c,s.gold);M.position.set(v,.007,E),M.rotation.y=p,t.add(M);const x=new Ce(f,s.solder);x.position.set(v*1.03,.015,E*1.03),x.rotation.y=p,t.add(x)}}return si(t,"U4")}function O2(s,e){const t=new Xt;t.position.set(2.45,Be.maskTopY,1.35);const n=new Ce(new Ze(.58,.08,.4),s.icEpoxy);n.position.y=.06,t.add(n);const r=new Ce(new Ze(.32,.02,.22),s.siliconDie);r.position.y=.11,t.add(r);const a=new Xt;a.position.y=.132;const l=new Ce(new Ze(.6,.055,.42),s.icEpoxy);a.add(l);const c=of("W25Q128","FLASH • CERTS"),f=new Ot({map:c,transparent:!0,roughness:.7,depthWrite:!1}),d=new Kr(.54,.36);d.rotateX(-Math.PI/2);const p=new Ce(d,f);p.position.y=.03,a.add(p),t.add(a),e.set("U5",{lid:a,closedY:.132,openY:.46});const g=new Ze(.058,.01,.14),_=new Ze(.045,.022,.15),v=new qi(.03,8,6);for(const E of[-1,1])for(let M=0;M<4;M++){const x=-.2+M*.13333333333333333,y=new Ce(g,s.gold);y.position.set(x,.005,E*.29),t.add(y);const C=new Ce(_,s.leadMetal);C.position.set(x,.042,E*.25),C.rotation.x=E*.45,t.add(C);const R=new Ce(v,s.solder);R.position.set(x,.02,E*.29),R.scale.set(1,.6,1.3),t.add(R)}return si(t,"U5")}function F2(s,e){const t=new Xt;t.position.set(7.35,Be.maskTopY,.7);const n=.92,r=.32,a=.92,l=.035,c=new Ce(new Ze(.55,.06,.64),s.plasticBlack);c.position.set(.12,r/2,0),t.add(c);for(let E=0;E<8;E++){const M=-.24+E*.06857142857142857,x=new Ce(new Ze(.45,.012,.025),s.gold);x.position.set(.15,r/2+.034,M),t.add(x)}const f=new Xt;f.position.y=0;const d=new Ce(new Ze(n,l,a),s.usbSteel);d.position.y=r;const p=new Ce(new Ze(n,l,a),s.usbSteel);p.position.y=l/2;const g=new Ce(new Ze(n,r,l),s.usbSteel);g.position.set(0,r/2,-a/2+l/2);const _=new Ce(new Ze(n,r,l),s.usbSteel);_.position.set(0,r/2,a/2-l/2);const v=new Ce(new Ze(l,r,a),s.usbSteel);v.position.set(-n/2+l/2,r/2,0),f.add(d,p,g,_,v),t.add(f),e.set("J3",{lid:f,closedY:0,openY:.42});for(const E of[-a/2-.04,a/2+.04])for(const M of[-.25,.2]){const x=new Ce(new Ze(.18,.012,.14),s.gold);x.position.set(M,.006,E);const y=new Ce(new qi(.06,8,6),s.solder);y.position.set(M,.035,E),y.scale.set(1.2,.7,.8),t.add(x,y)}return si(t,"J3")}function k2(s){const e=new Xt;e.position.set(4.6,Be.maskTopY,2.7);const t=new Ce(new Ze(1.42,.26,.64),s.plasticBlack);t.position.y=.13,e.add(t);const n=new Ze(.064,.86,.064),r=new An(.085,.085,.012,12),a=new Jp(.072,.11,10);for(let l=0;l<2;l++)for(let c=0;c<5;c++){const f=-.5+c*.254,d=-.127+l*.254,p=new Ce(n,s.gold);p.position.set(f,.36,d),e.add(p);const g=new Ce(r,s.gold);g.position.set(f,.006,d),e.add(g);const _=new Ce(a,s.solder);_.rotation.x=Math.PI,_.position.set(f,-.16-.05,d),e.add(_)}return si(e,"J1")}function B2(s){const e=new Xt;e.position.set(-6.5,Be.maskTopY,2.8);const t=new Ce(new Ze(1.55,.95,.82),s.terminalGreen);t.position.y=.475,e.add(t);for(let n=0;n<3;n++){const r=-.5+n*.5,a=new Ce(new An(.14,.14,.08,16),s.brass);a.position.set(r,.94,.08),e.add(a);const l=new Ce(new Ze(.28,.28,.18),s.plasticBlack);l.position.set(r,.36,.36),e.add(l);const c=new Ce(new An(.045,.045,.26,8),s.leadMetal);c.position.set(r,-.16/2-.06,0),e.add(c)}return si(e,"J2")}function z2(s,e){const t=new Xt;t.position.set(-5.5,Be.maskTopY,.2);const n=new Ce(new An(.28,.28,.32,20),s.ferrite);n.position.y=.17,t.add(n);for(let c=0;c<4;c++){const f=new Ce(new Il(.32,.032,8,22),s.enamelCopper);f.rotation.x=Math.PI/2,f.position.y=.08+c*.07,t.add(f)}const r=new Xt;r.position.y=.24;const a=new Ce(new Ze(1.02,.44,1.02),s.ferrite),l=new Ce(new An(.32,.32,.015,24),s.ferrite);l.position.y=.228,r.add(a,l),t.add(r),e.set("L1",{lid:r,closedY:.24,openY:.72});for(const c of[-.52,.52]){const f=new Ce(new Ze(.22,.012,.78),s.copper);f.position.set(c,.006,0);const d=new Ce(new Ze(.12,.22,.65),s.leadMetal);d.position.set(c*.95,.11,0);const p=new Ce(new Ze(.14,.07,.68),s.solder);p.position.set(c*1.03,.038,0),t.add(f,d,p)}return si(t,"L1")}function G2(s,e){const t=new Xt;t.position.set(-5.7,Be.maskTopY,-2.5);const n=new Xt;n.position.y=.26;const r=new Ce(new Il(.42,.16,14,28),s.ferrite);r.rotation.x=Math.PI/2,n.add(r);const a=14,l=new Il(.19,.032,8,16);for(let c=0;c<a;c++){const f=c/a*Math.PI*2,d=new Ce(l,s.enamelCopper);d.position.set(Math.cos(f)*.42,0,Math.sin(f)*.42),d.rotation.y=-f,n.add(d)}t.add(n),e.set("L2",{lid:n,closedY:.26,openY:.56});for(const c of[-.42,.42]){const f=new Ce(new An(.1,.1,.012,12),s.gold);f.position.set(c,.006,0);const d=new Ce(new An(.032,.032,.22,8),s.enamelCopper);d.position.set(c,.11,0);const p=new Ce(new qi(.06,8,6),s.solder);p.position.set(c,.025,0),t.add(f,d,p)}return si(t,"L2")}function Sv(s,e,t){const n=new Xt;n.position.set(e[0],Be.maskTopY,e[2]);const r=new Ce(new Ze(.76,.01,.72),t.copper);r.position.set(0,.005,-.08),n.add(r);const a=new Ce(new Ze(.56,.045,.56),t.leadMetal);a.position.set(0,.032,-.08),n.add(a);const l=new Ce(new Ze(.64,.2,.54),t.icEpoxy);l.position.set(0,.13,.02),n.add(l);for(const c of[-.22,.22]){const f=new Ce(new Ze(.11,.01,.22),t.gold);f.position.set(c,.005,.44);const d=new Ce(new Ze(.07,.035,.26),t.leadMetal);d.position.set(c,.055,.36),d.rotation.x=.25;const p=new Ce(new qi(.045,8,6),t.solder);p.position.set(c,.025,.45),n.add(f,d,p)}return si(n,s)}function Mv(s,e,t,n,r){const a=new Xt;a.position.set(e[0],Be.maskTopY,e[2]);const l=new Ce(new An(t,t,n-.04,24),r.electrolyticSleeve);l.position.y=n/2+.02,a.add(l);const c=new Ce(new An(t+.004,t+.004,n-.08,12,1,!0,-.32,.64),r.electrolyticStripe);c.position.y=n/2+.02,a.add(c);const f=new Ce(new An(t*.94,t*.94,.04,24),r.aluminumTop);f.position.y=n+.01,a.add(f);for(const d of[-t*.42,t*.42]){const p=new Ce(new An(.075,.075,.012,12),r.gold);p.position.set(d,.006,0);const g=new Ce(new An(.026,.026,.24,8),r.leadMetal);g.position.set(d,-.16/2-.05,0),a.add(p,g)}return si(a,s)}function H2(s){const e=new Xt;e.position.set(2.25,Be.maskTopY,-.4);const t=new Ce(new Ze(.56,.045,.38),s.ceramicRes);t.position.y=.026;const n=new Ce(new Ze(.48,.14,.3),s.aluminumTop);n.position.y=.11,e.add(t,n);for(const r of[-.22,.22])for(const a of[-.14,.14]){const l=new Ce(new Ze(.11,.01,.09),s.gold);l.position.set(r,.005,a);const c=new Ce(new qi(.032,8,6),s.solder);c.position.set(r,.02,a),e.add(l,c)}return si(e,"Y1")}function V2(s){const e=new Xt;e.position.set(-1.85,Be.maskTopY,2.1);const t=new Ce(new Ze(.28,.08,.18),s.ceramicRes);t.position.y=.045;const n=new Ce(new Ze(.2,.015,.16),s.resFilm);n.position.y=.088,e.add(t,n);for(const r of[-.15,.15]){const a=new Ce(new Ze(.075,.088,.186),s.leadMetal);a.position.set(r,.046,0);const l=new Ce(new Ze(.11,.01,.21),s.gold);l.position.set(r*1.06,.005,0);const c=new Ce(new Ze(.07,.036,.19),s.solder);c.position.set(r*1.15,.022,0),e.add(a,l,c)}return si(e,"R1")}function W2(s){const e=new Xt;e.position.set(-5.1,Be.maskTopY,1.75);const t=new Ce(new Ze(.38,.14,.24),s.diodeBody);t.position.y=.08;const n=new Ce(new Ze(.07,.144,.244),s.diodeBand);n.position.set(-.12,.08,0),e.add(t,n);for(const r of[-.22,.22]){const a=new Ce(new Ze(.1,.028,.14),s.leadMetal);a.position.set(r,.02,0);const l=new Ce(new Ze(.14,.01,.18),s.gold);l.position.set(r*1.05,.005,0);const c=new Ce(new qi(.04,8,6),s.solder);c.position.set(r*1.08,.024,0),e.add(a,l,c)}return si(e,"D1")}function X2(s){const e=new Xt;e.name="INSTANCED_PASSIVES";const t=[[-2.15,2.45,0],[-1.6,2.55,Math.PI/2],[-1.35,1.85,0],[1.65,-.85,0],[1.65,.05,0],[2.85,-1.75,Math.PI/2],[3.85,-2.05,0],[4.15,-3.15,Math.PI/2],[3.2,2.25,0],[5.8,1.55,Math.PI/2]],n=[[-.75,-1.55,0],[1.45,-1.55,0],[-.75,.75,0],[1.45,.75,0],[-2.05,-.35,Math.PI/2],[-4.15,-.55,Math.PI/2],[2.7,-.4,Math.PI/2],[5.25,-1.85,0],[-1.4,2.95,0],[-4.6,.75,0]],r=new Cn,a=new Ze(.22,.065,.13),l=new Ze(.15,.01,.115),c=new Ze(.055,.072,.134),f=new Ze(.085,.008,.16),d=new Bn(a,s.ceramicRes,t.length),p=new Bn(l,s.resFilm,t.length),g=new Bn(c,s.leadMetal,t.length*2),_=new Bn(f,s.gold,t.length*2);let v=0;t.forEach(([A,O,I],B)=>{r.position.set(A,Be.maskTopY+.036,O),r.rotation.set(0,I,0),r.updateMatrix(),d.setMatrixAt(B,r.matrix),r.position.set(A,Be.maskTopY+.072,O),r.updateMatrix(),p.setMatrixAt(B,r.matrix);const H=Math.cos(I),$=Math.sin(I);for(const k of[-.115,.115])r.position.set(A+k*H,Be.maskTopY+.038,O-k*$),r.rotation.set(0,I,0),r.updateMatrix(),g.setMatrixAt(v,r.matrix),r.position.set(A+k*1.06*H,Be.maskTopY+.004,O-k*1.06*$),r.updateMatrix(),_.setMatrixAt(v,r.matrix),v++}),[d,p,g,_].forEach(A=>{A.castShadow=!0,A.receiveShadow=!0,A.instanceMatrix.needsUpdate=!0,e.add(A)});const E=new Ze(.21,.085,.13),M=new Ze(.055,.09,.134),x=new Bn(E,s.ceramicCap,n.length),y=new Bn(M,s.solder,n.length*2);let C=0;n.forEach(([A,O,I],B)=>{r.position.set(A,Be.maskTopY+.046,O),r.rotation.set(0,I,0),r.updateMatrix(),x.setMatrixAt(B,r.matrix);const H=Math.cos(I),$=Math.sin(I);for(const k of[-.105,.105])r.position.set(A+k*H,Be.maskTopY+.048,O-k*$),r.updateMatrix(),y.setMatrixAt(C++,r.matrix)}),x.castShadow=!0,x.receiveShadow=!0,y.castShadow=!0,x.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,e.add(x,y);const R=new Ce(new Ze(.14,.07,.09),s.ledGreen);R.position.set(-4.65,Be.maskTopY+.035,2.25);const T=s.ledGreen.clone(),L=new Ce(new Ze(.14,.07,.09),T);L.position.set(.35,Be.maskTopY+.035,2.3);const D=s.ledAmber.clone(),w=new Ce(new Ze(.14,.07,.09),D);return w.position.set(5.1,Be.maskTopY+.035,-1.95),e.add(R,L,w),{group:e,logicLedMat:T,rfLedMat:D}}function Y2(s){const e=new Xt;e.name="PCB_COMPONENTS";const t=new Map,n=[N2(s,t),D2(s,t),I2(s,t),U2(s,t),O2(s,t),F2(s,t),k2(s),B2(s),z2(s,t),G2(s,t),Sv("Q1",[-3.3,Be.boardTopY,1.45],s),Sv("Q2",[-3.3,Be.boardTopY,2.85],s),Mv("C9",[-6.8,Be.boardTopY,-.9],.42,1.05,s),Mv("C10",[-4.1,Be.boardTopY,-3.3],.33,.85,s),H2(s),V2(s),W2(s)],r=new Map;n.forEach(l=>{const c=l.userData.componentId;r.set(c,l),e.add(l)});const a=X2(s);return e.add(a.group),{componentsGroup:e,interactiveGroups:r,openableParts:t,logicLedMat:a.logicLedMat,rfLedMat:a.rfLedMat}}function q2(s){return 1-Math.pow(1-s,3)}function K2(s){return 1+2.70158*Math.pow(s-1,3)+1.70158*Math.pow(s-1,2)}const ea=new ne(0,10.5,12.5),ta=new ne(0,0,0),$2=({active:s,onSelectSection:e,onCloseSection:t,activeSectionKey:n,onBeginSelect:r,logicOutput:a})=>{var xt;const l=je.useRef(null),c=je.useRef(null),f=je.useRef(null),d=je.useRef(null),p=je.useRef(null),g=je.useRef(null),_=je.useRef(0),v=je.useRef(new Map),E=je.useRef(new Map),M=je.useRef(new Map),x=je.useRef(null),y=je.useRef(null),C=je.useRef([]),R=je.useRef(null),T=je.useRef(null),L=je.useRef(null),D=je.useRef(!1),w=je.useRef({x:0,y:0}),A=je.useRef(null),O=je.useRef(new ne(0,0,0)),I=je.useRef(!1),B=je.useRef({x:0,y:0}),H=je.useRef({theta:0,phi:Math.PI/3}),$=je.useRef(13.5),k=je.useRef(null),Z=je.useRef([]),ie=je.useRef(new fE),V=je.useRef(new $e),j=je.useRef([]),W=je.useCallback(he=>{v.current.forEach(ve=>{ve.traverse(ge=>{var xe;if(ge instanceof Ce){const Se=ge.material;((xe=Se.userData)==null?void 0:xe.baseEmissiveIntensity)!==void 0&&(Se.emissiveIntensity=Se.userData.baseEmissiveIntensity)}})}),M.current.forEach(ve=>{ve.forEach(ge=>{ge.emissiveIntensity=ge.userData.baseEmissiveIntensity??0})});const le=T.current;if(le){const ve=v.current.get(le);ve==null||ve.traverse(xe=>{if(xe instanceof Ce){const Se=xe.material;Se.emissiveIntensity=.4}});const ge=vs.find(xe=>xe.id===le);if(ge){const xe=M.current.get(ge.sectionKey);xe==null||xe.forEach(Se=>{Se.emissiveIntensity=.22})}}if(he&&he!==le){const ve=v.current.get(he);ve==null||ve.traverse(xe=>{if(xe instanceof Ce){const Se=xe.material;Se.emissive.setHex(2067020),Se.emissiveIntensity=.55}});const ge=vs.find(xe=>xe.id===he);if(ge){const xe=M.current.get(ge.sectionKey);xe==null||xe.forEach(Se=>{Se.emissive.setHex(1731130),Se.emissiveIntensity=.18})}}},[]),J=je.useCallback((he,le,ve=850,ge)=>{const xe=g.current;xe&&(A.current={active:!0,startPos:xe.position.clone(),endPos:he.clone(),startTarget:O.current.clone(),endTarget:le.clone(),elapsed:0,duration:ve,onComplete:ge})},[]),U=je.useCallback(he=>{var Se;if((Se=A.current)!=null&&Se.active||T.current===he.id)return;const le=T.current;if(le){const Ye=E.current.get(le);Ye&&(Ip.killTweensOf(Ye.lid.position),Ip.to(Ye.lid.position,{y:Ye.closedY,duration:.5,ease:"power2.out"}))}r==null||r(),T.current=he.id,L.current=he.sectionKey,W(null);const{cameraPos:ve,targetPos:ge}=A2(he,!0),xe=E.current.get(he.id);xe&&(k.current={id:he.id,startY:xe.closedY,endY:xe.openY,elapsed:0,duration:600}),J(ve,ge,850,()=>{e(he.sectionKey,he)})},[J,W,e,r]),ee=je.useCallback(()=>{const he=T.current;if(he){const le=E.current.get(he);le&&(k.current={id:he,startY:le.openY,endY:le.closedY,elapsed:0,duration:500})}T.current=null,L.current=null,W(null),J(ea.clone(),ta.clone(),750),t()},[J,W,t]);je.useEffect(()=>{if(L.current=n,!n&&T.current){const he=E.current.get(T.current);he&&(k.current={id:T.current,startY:he.openY,endY:he.closedY,elapsed:0,duration:500}),T.current=null,W(null),J(ea.clone(),ta.clone(),750)}},[n,J,W]),je.useEffect(()=>{const he=x.current;he&&(he.emissiveIntensity=a===!1?.05:.45)},[a,s]),je.useEffect(()=>{if(!s||!l.current)return;const he=l.current,le=window.innerWidth<768,ve=new sR({canvas:he,antialias:!le,alpha:!1,powerPreference:"high-performance"});ve.setPixelRatio(le?1:Math.min(window.devicePixelRatio,2)),ve.setSize(window.innerWidth,window.innerHeight),ve.shadowMap.enabled=!0,ve.shadowMap.type=Tv,ve.toneMapping=Fp,ve.toneMappingExposure=1.1,ve.outputColorSpace=ri,p.current=ve;const ge=new c1;ge.background=new kt(658954),ge.fog=new Kp(658954,28,52),d.current=ge;const xe=new Vi(42,window.innerWidth/window.innerHeight,.05,80);xe.position.copy(ea),xe.lookAt(ta),g.current=xe;const Se=ea.x-ta.x,Ye=ea.y-ta.y,Ge=ea.z-ta.z;$.current=Math.sqrt(Se*Se+Ye*Ye+Ge*Ge),H.current.theta=Math.atan2(Se,Ge),H.current.phi=Math.acos(Math.max(-1,Math.min(1,Ye/$.current)));const ht=new uE(1715738,.55);ge.add(ht);const lt=new vh(16775408,1.6);lt.position.set(6,14,8),lt.castShadow=!0,lt.shadow.mapSize.set(2048,2048),lt.shadow.camera.near=.5,lt.shadow.camera.far=40,lt.shadow.camera.left=-12,lt.shadow.camera.right=12,lt.shadow.camera.top=10,lt.shadow.camera.bottom=-10,lt.shadow.bias=-5e-4,ge.add(lt);const bt=new vh(13691135,.45);bt.position.set(-8,6,-4),ge.add(bt);const K=new vh(8437920,.3);K.position.set(0,-4,-10),ge.add(K);const Qt=new aE(4259712,.8,18,2);Qt.position.set(2,4,2),ge.add(Qt);const Et=T2();Object.values(Et).forEach(Ee=>{Ee instanceof Ot&&(Ee.userData.baseEmissiveIntensity=Ee.emissiveIntensity)});const Nt=L2(Et,ve.capabilities.getMaxAnisotropy());ge.add(Nt.boardGroup),M.current=Nt.sectionTraceMats,C.current=Nt.pulseCurves,Nt.sectionTraceMats.forEach(Ee=>{Ee.forEach(pe=>{pe.userData.baseEmissiveIntensity=pe.emissiveIntensity??0})});const Oe=Y2(Et);ge.add(Oe.componentsGroup),v.current=Oe.interactiveGroups,E.current=Oe.openableParts,x.current=Oe.logicLedMat,y.current=Oe.rfLedMat,Oe.interactiveGroups.forEach(Ee=>{Ee.traverse(pe=>{if(pe instanceof Ce){const Ae=pe.material;Ae.userData.baseEmissiveIntensity=Ae.emissiveIntensity??0}})});const Kt=[];Oe.interactiveGroups.forEach(Ee=>{Ee.traverse(pe=>{pe instanceof Ce&&Kt.push(pe)})}),j.current=Kt,window.matchMedia("(prefers-reduced-motion: reduce)").matches||Nt.pulseCurves.forEach((Ee,pe)=>{const Ae=new qi(.025,6,6),Ie=Ee.color==="emerald",me=new Ot({color:Ie?51296:13663815,emissive:Ie?27440:9058842,emissiveIntensity:.9,roughness:.2,metalness:.3,transparent:!0,opacity:.9}),fe=new Ce(Ae,me);if(fe.castShadow=!1,fe.receiveShadow=!1,ge.add(fe),Z.current.push({mesh:fe,curve:Ee.curve,color:Ee.color,speed:Ee.speed,t:Ee.phase,phase:Ee.phase}),pe%2===0){const Pe=new Ce(Ae,me.clone());Pe.castShadow=!1,ge.add(Pe),Z.current.push({mesh:Pe,curve:Ee.curve,color:Ee.color,speed:Ee.speed,t:(Ee.phase+.5)%1,phase:(Ee.phase+.5)%1})}});let mt=0;const F={t:0},b=Ee=>{var me;_.current=requestAnimationFrame(b);const pe=Math.min((Ee-mt)/1e3,.05);mt=Ee;const Ae=A.current;if(Ae!=null&&Ae.active){Ae.elapsed+=pe*1e3;const fe=Math.min(Ae.elapsed/Ae.duration,1),Pe=q2(fe);xe.position.lerpVectors(Ae.startPos,Ae.endPos,Pe),O.current.lerpVectors(Ae.startTarget,Ae.endTarget,Pe),xe.lookAt(O.current),fe>=1&&(Ae.active=!1,(me=Ae.onComplete)==null||me.call(Ae))}const Ie=k.current;if(Ie){Ie.elapsed+=pe*1e3;const fe=Math.min(Ie.elapsed/Ie.duration,1),Pe=K2(fe),G=E.current.get(Ie.id);G&&(G.lid.position.y=Ie.startY+(Ie.endY-Ie.startY)*Pe),fe>=1&&(k.current=null)}Z.current.forEach(fe=>{fe.t=(fe.t+fe.speed*pe)%1;const Pe=fe.curve.getPointAt(fe.t);fe.mesh.position.copy(Pe);const G=fe.t<.08?fe.t/.08:fe.t>.92?(1-fe.t)/.08:1;fe.mesh.material.opacity=G*.9}),F.t+=pe,y.current&&(y.current.emissiveIntensity=.35+.45*(.5+.5*Math.sin(F.t*(Math.PI*2/2.4)))),ve.render(ge,xe)};_.current=requestAnimationFrame(b);const se=()=>{xe.aspect=window.innerWidth/window.innerHeight,xe.updateProjectionMatrix(),ve.setSize(window.innerWidth,window.innerHeight)};return window.addEventListener("resize",se),()=>{cancelAnimationFrame(_.current),window.removeEventListener("resize",se),ve.dispose(),ge.clear(),Z.current.forEach(Ee=>Ee.mesh.geometry.dispose()),Z.current=[]}},[s]);const be=je.useCallback(he=>{var ge;const le=g.current;if(!le)return;if(V.current.set(he.clientX/window.innerWidth*2-1,-(he.clientY/window.innerHeight)*2+1),c.current&&(c.current.style.left=`${he.clientX+16}px`,c.current.style.top=`${he.clientY-10}px`),I.current&&!((ge=A.current)!=null&&ge.active)){const xe=he.clientX-B.current.x,Se=he.clientY-B.current.y;B.current={x:he.clientX,y:he.clientY},H.current.theta-=xe*.008,H.current.phi=Math.max(.15,Math.min(Math.PI/2.1,H.current.phi+Se*.006));const Ye=$.current,{theta:Ge,phi:ht}=H.current,lt=O.current;le.position.set(lt.x+Ye*Math.sin(ht)*Math.sin(Ge),lt.y+Ye*Math.cos(ht),lt.z+Ye*Math.sin(ht)*Math.cos(Ge)),le.lookAt(lt),D.current=!0;return}ie.current.setFromCamera(V.current,le);const ve=ie.current.intersectObjects(j.current,!1);if(ve.length>0){const Se=ve[0].object.userData.componentId;if(Se&&Se!==R.current){R.current=Se;const Ye=vs.find(Ge=>Ge.id===Se);W(Se),c.current&&Ye&&(c.current.innerHTML=`<span class="tt-desig">${Ye.designator}</span> <span class="tt-title">${Ye.sectionTitle}</span><br/><span class="tt-hint">CLICK TO OPEN</span>`,c.current.style.display="block"),l.current.style.cursor="pointer"}}else R.current&&(R.current=null,W(null),c.current&&(c.current.style.display="none"),l.current.style.cursor=I.current?"grabbing":"grab")},[W]),te=je.useCallback(()=>{R.current&&(R.current=null,W(null),c.current&&(c.current.style.display="none"))},[W]),we=je.useCallback(he=>{I.current=!0,D.current=!1,B.current={x:he.clientX,y:he.clientY},w.current={x:he.clientX,y:he.clientY},l.current.style.cursor="grabbing",he.target.setPointerCapture(he.pointerId)},[]),Te=je.useCallback(he=>{var ve;if(I.current=!1,l.current.style.cursor="grab",Math.abs(he.clientX-w.current.x)+Math.abs(he.clientY-w.current.y)<6&&!((ve=A.current)!=null&&ve.active)){const ge=g.current;if(!ge)return;V.current.set(he.clientX/window.innerWidth*2-1,-(he.clientY/window.innerHeight)*2+1),ie.current.setFromCamera(V.current,ge);const xe=ie.current.intersectObjects(j.current,!1);if(xe.length>0){const Se=xe[0].object.userData.componentId;if(Se){const Ye=vs.find(Ge=>Ge.id===Se);Ye&&U(Ye)}}}},[U]),Ne=je.useCallback(he=>{var Ye;if((Ye=A.current)!=null&&Ye.active)return;$.current=Math.max(1.5,Math.min(28,$.current+he.deltaY*.01));const le=$.current,{theta:ve,phi:ge}=H.current,xe=O.current,Se=g.current;Se&&(Se.position.set(xe.x+le*Math.sin(ge)*Math.sin(ve),xe.y+le*Math.cos(ge),xe.z+le*Math.sin(ge)*Math.cos(ve)),Se.lookAt(xe))},[]),ye=je.useRef(null),Xe=je.useCallback(he=>{if(he.touches.length===1&&(I.current=!0,D.current=!1,B.current={x:he.touches[0].clientX,y:he.touches[0].clientY},w.current={x:he.touches[0].clientX,y:he.touches[0].clientY}),he.touches.length===2){const le=he.touches[0].clientX-he.touches[1].clientX,ve=he.touches[0].clientY-he.touches[1].clientY;ye.current=Math.sqrt(le*le+ve*ve)}},[]),At=je.useCallback(he=>{var le;if(he.preventDefault(),he.touches.length===1&&I.current&&!((le=A.current)!=null&&le.active)){const ve=he.touches[0].clientX-B.current.x,ge=he.touches[0].clientY-B.current.y;B.current={x:he.touches[0].clientX,y:he.touches[0].clientY},H.current.theta-=ve*.008,H.current.phi=Math.max(.15,Math.min(Math.PI/2.1,H.current.phi+ge*.006));const xe=$.current,{theta:Se,phi:Ye}=H.current,Ge=O.current,ht=g.current;ht&&(ht.position.set(Ge.x+xe*Math.sin(Ye)*Math.sin(Se),Ge.y+xe*Math.cos(Ye),Ge.z+xe*Math.sin(Ye)*Math.cos(Se)),ht.lookAt(Ge)),D.current=!0}if(he.touches.length===2&&ye.current!==null){const ve=he.touches[0].clientX-he.touches[1].clientX,ge=he.touches[0].clientY-he.touches[1].clientY,xe=Math.sqrt(ve*ve+ge*ge);$.current=Math.max(1.5,Math.min(28,$.current-(xe-ye.current)*.04)),ye.current=xe;const Se=$.current,{theta:Ye,phi:Ge}=H.current,ht=O.current,lt=g.current;lt&&(lt.position.set(ht.x+Se*Math.sin(Ge)*Math.sin(Ye),ht.y+Se*Math.cos(Ge),ht.z+Se*Math.sin(Ge)*Math.cos(Ye)),lt.lookAt(ht))}},[]),nt=je.useCallback(he=>{var le;if(he.touches.length===0&&(I.current=!1,ye.current=null,Math.abs(he.changedTouches[0].clientX-w.current.x)+Math.abs(he.changedTouches[0].clientY-w.current.y)<10&&!((le=A.current)!=null&&le.active))){const ge=g.current;if(!ge)return;V.current.set(he.changedTouches[0].clientX/window.innerWidth*2-1,-(he.changedTouches[0].clientY/window.innerHeight)*2+1),ie.current.setFromCamera(V.current,ge);const xe=ie.current.intersectObjects(j.current,!1);if(xe.length>0){const Se=xe[0].object.userData.componentId;if(Se){const Ye=vs.find(Ge=>Ge.id===Se);Ye&&U(Ye)}}}},[U]);return s?Y.jsxs("div",{className:`pcb-world-container${n?" panel-open":""}`,children:[Y.jsx("canvas",{ref:l,className:"pcb-world-canvas",onPointerMove:be,onPointerDown:we,onPointerUp:Te,onPointerLeave:te,onWheel:Ne,onTouchStart:Xe,onTouchMove:At,onTouchEnd:nt,style:{cursor:"grab"}}),Y.jsx("div",{ref:c,className:"pcb-tooltip",style:{display:"none"}}),Y.jsx("div",{ref:f,className:"pcb-hud-label",children:n?((xt=vs.find(he=>he.sectionKey===n&&he.isPrimaryNav))==null?void 0:xt.sectionTitle)??"PCB VIEW":"EXPLORE THE BOARD"}),Y.jsx("div",{className:"pcb-hud-ident",children:"AG-ECE // REV 2.1"}),n&&Y.jsx("button",{className:"pcb-hud-overview-btn",onClick:ee,children:"◉ OVERVIEW"}),Y.jsx("nav",{className:"pcb-hud-nav","aria-label":"PCB sections",children:vs.filter(he=>he.isPrimaryNav).map(he=>Y.jsxs("button",{className:`pcb-nav-pill${n===he.sectionKey?" active":""}`,onClick:()=>U(he),title:he.sectionTitle,children:[Y.jsx("span",{className:"pcb-nav-pill-desig",children:he.designator}),Y.jsx("span",{className:"pcb-nav-pill-label",children:he.shortNavLabel})]},he.id))})]}):null},J2=[{title:"Hardware Design",items:[{name:"PCB Design (KiCad)",pct:88},{name:"3D - Design (CAD)",pct:82},{name:"UPDI programming",pct:75},{name:"FPGA (Verilog/VHDL)",pct:70}]},{title:"Embedded Systems",items:[{name:"Arduino / ESP32",pct:85},{name:"ARM Cortex-M (STM32) (Learning)",pct:70},{name:"Raspberry Pi / Linux (Learning)",pct:60},{name:"RTOS / FreeRTOS (Learning)",pct:68}]},{title:"Software & DSP",items:[{name:"Python",pct:85},{name:"JAVA",pct:78},{name:"C / C++ Embedded (Learning)",pct:65},{name:"Frontend development",pct:60}]}],Z2=[{id:"pnm-0",addr:"MOD_01",name:"Chhattisgarh Association",role:"Club Manager",desc:"Managed club's activities, and made club go on new heights.",strength:4,wavePoints:"0,12 10,12 13,4 17,20 20,12 30,12 33,4 37,20 40,12 50,12 53,4 57,20 60,12 80,12"},{id:"pnm-1",addr:"MOD_02",name:"IEI Student Chapter",role:"Treasurer",desc:"Building a strong financial ground for the club.",strength:5,wavePoints:"0,12 8,12 10,2 14,22 17,12 25,12 27,2 31,22 34,12 42,12 44,2 48,22 51,12 80,12"},{id:"pnm-2",addr:"MOD_03",name:"Space Exploration and Development Society",role:"Core Member - Hardware Wing",desc:"Working under Hardware Wing of the SEDS.",strength:5,wavePoints:"0,12 12,12 15,6 19,18 22,12 34,12 37,6 41,18 44,12 56,12 59,6 63,18 66,12 80,12"}],Ev=[{ref:"IC — 001",titleLines:["DermaVisage","Patch"],tags:["KiCAD","UPDI","NFC"],leftPins:["VCC","GND","CLK","RST"],rightPins:["OUT","EN","INT","PWR"],barTitle:"IC_001 // DermaVisage",desc:"Built an NFC-powered, single-use dermal analysis patch featuring a custom 30mm circular PCB, ATTiny MCU, on-skin sensor electrodes, and smartphone-triggered data readout via web interface.",stack:["KiCAD","UPDI (ATTiny202)","NFC(STV25)"],githubUrl:"https://github.com/aadigelani/dermasense",demoUrl:"#"},{ref:"IC — 002",titleLines:["CrackCellA","Device"],tags:["ESP32","KiCAD","AutoFusion"],leftPins:["VCC","GND","SDA","SCL"],rightPins:["TX","RX","ADC","PWM"],barTitle:"IC_002 // CrackCellA",desc:"Developed an ESP32-based battery analyzer implementing high-side Kelvin current sensing and MOSFET-controlled load profiling.",stack:["ESP32","Power Management","KiCAD","AutoFusion"],githubUrl:"#",demoUrl:"#"},{ref:"IC — 003",titleLines:["MINT","Monitoring Irregularities in Navigation Terrain"],tags:["Frontend","Integration","Leadership"],leftPins:["VCC","GND","CLK","RST"],rightPins:["OUT","EN","INT","PWR"],barTitle:"IC_003 // MINT",desc:"Led and engineered MINT, a real-time kinetic tracking system—building the Frontend on HTML, JS, CSS and integrating hardware, frontend, and cloud into a cohesive product.",stack:["Firebase","Python","Frontend","Team Leader"],githubUrl:"https://github.com/aadigelani/kineticroadhealth",demoUrl:"https://youtube.com/shorts/Yp9ctYSXIss?si=oOgECw_GbyLYfXlP"}],j2=[{slot:"01",version:"v3.11",name:"Python Fundamentals",issuer:"Cisco / PCEP",tags:["Python","OOP","DSA"]},{slot:"02",version:"v9.4",name:"MATLAB Onramp",issuer:"MathWorks",tags:["MATLAB","Signal Processing","Simulation"]},{slot:"03",version:"v1.0",name:"Networking Essentials",issuer:"Cisco / NDG",tags:["TCP/IP","Protocols","IoT Networking"]},{slot:"04",version:"v2.3",name:"PCB Design — KiCad",issuer:"KiCad Foundation",tags:["Schematic","Layout","DRC"]}],wv=[{id:"PAPER_01",year:"currently working",title:"Impact of Parasitic Inductance Distribution (Not Magnitude) on Switching Transient and EMI in 3-Phased SiC Inverter Modules",abstract:"Developing a distribution-aware parasitic inductance model to analyze switching transients and EMI in 3-phase SiC inverter modules.",pdfUrl:"#",doiUrl:"#"}],Q2=()=>Y.jsxs("div",{className:"sp-about",children:[Y.jsxs("div",{className:"sp-ident-row",children:[Y.jsx("div",{className:"sp-ident-badge",children:"AG"}),Y.jsxs("div",{children:[Y.jsx("div",{className:"sp-name",children:"AADITYA GELANI"}),Y.jsx("div",{className:"sp-title-line",children:"ECE UNDERGRADUATE · EMBEDDED SYSTEMS"})]})]}),Y.jsx("div",{className:"sp-rule"}),Y.jsx("p",{className:"sp-bio",children:"Electronics and Communication Engineering student with a focus on hardware design, embedded firmware, and power electronics. Building real devices from schematic to assembled board — PCB layout, MOSFET drive circuits, sensor interfaces, and wireless connectivity."}),Y.jsx("p",{className:"sp-bio",children:"Interested in the intersection of silicon, firmware, and system architecture. Currently exploring SiC switching converters, parasitic inductance modelling, and FPGA-based digital signal processing."}),Y.jsxs("div",{className:"sp-stats-row",children:[Y.jsxs("div",{className:"sp-stat",children:[Y.jsx("span",{className:"sp-stat-num",children:"3"}),Y.jsxs("span",{className:"sp-stat-label",children:["HARDWARE",Y.jsx("br",{}),"PROJECTS"]})]}),Y.jsxs("div",{className:"sp-stat",children:[Y.jsx("span",{className:"sp-stat-num",children:"1"}),Y.jsxs("span",{className:"sp-stat-label",children:["RESEARCH",Y.jsx("br",{}),"PAPER"]})]}),Y.jsxs("div",{className:"sp-stat",children:[Y.jsx("span",{className:"sp-stat-num",children:"4"}),Y.jsxs("span",{className:"sp-stat-label",children:["VERIFIED",Y.jsx("br",{}),"CERTS"]})]}),Y.jsxs("div",{className:"sp-stat",children:[Y.jsx("span",{className:"sp-stat-num",children:"3"}),Y.jsxs("span",{className:"sp-stat-label",children:["ACTIVE",Y.jsx("br",{}),"CLUBS"]})]})]}),Y.jsx("div",{className:"sp-rule"}),Y.jsxs("div",{className:"sp-field-row",children:[Y.jsx("span",{className:"sp-field-label",children:"FIELD"}),Y.jsx("span",{className:"sp-field-val",children:"Electronics & Communication Engineering"})]}),Y.jsxs("div",{className:"sp-field-row",children:[Y.jsx("span",{className:"sp-field-label",children:"FOCUS"}),Y.jsx("span",{className:"sp-field-val",children:"PCB Design · Embedded Firmware · Power Electronics"})]}),Y.jsxs("div",{className:"sp-field-row",children:[Y.jsx("span",{className:"sp-field-label",children:"TOOLS"}),Y.jsx("span",{className:"sp-field-val",children:"KiCad · STM32 · ESP32 · Verilog · Python"})]})]}),eb=()=>{const s=je.useRef(null);return je.useEffect(()=>{const e=setTimeout(()=>{var t;(t=s.current)==null||t.querySelectorAll(".sp-skill-fill").forEach(n=>{n.style.width=`${n.dataset.pct??0}%`})},120);return()=>clearTimeout(e)},[]),Y.jsx("div",{className:"sp-skills",ref:s,children:J2.map(e=>Y.jsxs("div",{className:"sp-skill-mod",children:[Y.jsx("div",{className:"sp-skill-mod-title",children:e.title}),e.items.map(t=>Y.jsxs("div",{className:"sp-skill-row",children:[Y.jsx("div",{className:"sp-skill-name",children:t.name}),Y.jsxs("div",{className:"sp-skill-track",children:[Y.jsx("div",{className:"sp-skill-fill","data-pct":t.pct,style:{width:0,transitionDelay:"0.1s"}}),Y.jsxs("span",{className:"sp-skill-pct",children:[t.pct,"%"]})]})]},t.name))]},e.title))})},tb=({onOutput:s})=>{const[e,t]=je.useState(!1),[n,r]=je.useState(!1),l=!e||!n;je.useEffect(()=>{s==null||s(l)},[l,s]),je.useEffect(()=>()=>s==null?void 0:s(!0),[s]);const c=[[!1,!1,!0],[!1,!0,!0],[!0,!1,!0],[!0,!0,!1]];return Y.jsxs("div",{className:"sp-logic",children:[Y.jsx("div",{className:"sp-logic-header",children:"74HC00 QUAD NAND — INTERACTIVE SIMULATOR"}),Y.jsxs("div",{className:"sp-logic-gate-area",children:[Y.jsxs("div",{className:"sp-logic-inputs",children:[Y.jsxs("button",{className:`sp-logic-btn${e?" active":""}`,onClick:()=>t(f=>!f),"aria-pressed":e,children:["A = ",e?"1":"0"]}),Y.jsxs("button",{className:`sp-logic-btn${n?" active":""}`,onClick:()=>r(f=>!f),"aria-pressed":n,children:["B = ",n?"1":"0"]})]}),Y.jsxs("div",{className:"sp-logic-gate-symbol",children:[Y.jsxs("svg",{viewBox:"0 0 80 60",width:"80",height:"60",children:[Y.jsx("path",{d:"M10 5 L45 5 Q75 5 75 30 Q75 55 45 55 L10 55 Z",fill:"none",stroke:"var(--g)",strokeWidth:"2"}),Y.jsx("circle",{cx:"78",cy:"30",r:"4",fill:"none",stroke:"var(--g)",strokeWidth:"2"}),Y.jsx("line",{x1:"0",y1:"20",x2:"10",y2:"20",stroke:"var(--g)",strokeWidth:"2"}),Y.jsx("line",{x1:"0",y1:"40",x2:"10",y2:"40",stroke:"var(--g)",strokeWidth:"2"}),Y.jsx("line",{x1:"82",y1:"30",x2:"90",y2:"30",stroke:l?"var(--g)":"var(--red-acc)",strokeWidth:"2"})]}),Y.jsxs("div",{className:`sp-logic-output${l?" high":" low"}`,children:["OUT = ",l?"1":"0"]})]})]}),Y.jsx("div",{className:"sp-rule"}),Y.jsxs("div",{className:"sp-logic-truth-table",children:[Y.jsxs("div",{className:"sp-truth-header",children:[Y.jsx("span",{children:"A"}),Y.jsx("span",{children:"B"}),Y.jsx("span",{children:"NAND"})]}),c.map(([f,d,p],g)=>Y.jsxs("div",{className:`sp-truth-row${f===e&&d===n?" active":""}`,children:[Y.jsx("span",{children:f?"1":"0"}),Y.jsx("span",{children:d?"1":"0"}),Y.jsx("span",{className:p?"logic-hi":"logic-lo",children:p?"1":"0"})]},g))]}),Y.jsx("div",{className:"sp-rule"}),Y.jsx("div",{className:"sp-logic-note",children:"LED on U3 syncs with gate output in real-time. Click A / B to toggle inputs."})]})},nb=()=>Y.jsx("div",{className:"sp-clubs",children:Z2.map(s=>Y.jsxs("div",{className:"sp-club-card",children:[Y.jsx("div",{className:"sp-club-addr",children:s.addr}),Y.jsx("div",{className:"sp-club-name",children:s.name}),Y.jsx("div",{className:"sp-club-role",children:s.role}),Y.jsx("svg",{className:"sp-club-wave",viewBox:"0 0 80 24",preserveAspectRatio:"none",children:Y.jsx("polyline",{points:s.wavePoints,fill:"none",stroke:"var(--g)",strokeWidth:"1.5",opacity:"0.7"})}),Y.jsx("p",{className:"sp-club-desc",children:s.desc}),Y.jsxs("div",{className:"sp-club-strength",children:["▮".repeat(s.strength),"▯".repeat(5-s.strength)]})]},s.id))}),ib=()=>{var t;const[s,e]=je.useState(((t=Ev[0])==null?void 0:t.ref)??null);return Y.jsx("div",{className:"sp-projects",children:Ev.map(n=>Y.jsxs("div",{className:`sp-proj-card${s===n.ref?" open":""}`,children:[Y.jsxs("button",{className:"sp-proj-header",onClick:()=>e(s===n.ref?null:n.ref),"aria-expanded":s===n.ref,children:[Y.jsx("span",{className:"sp-proj-ref",children:n.ref}),Y.jsx("span",{className:"sp-proj-title",children:n.titleLines.join(" / ")}),Y.jsx("span",{className:"sp-proj-chevron",children:s===n.ref?"▲":"▼"})]}),Y.jsx("div",{className:"sp-proj-tags",children:n.tags.map(r=>Y.jsx("span",{className:"sp-tag",children:r},r))}),s===n.ref&&Y.jsxs("div",{className:"sp-proj-body",children:[Y.jsx("p",{className:"sp-proj-desc",children:n.desc}),Y.jsx("div",{className:"sp-proj-stack",children:n.stack.map(r=>Y.jsx("span",{className:"sp-stack-chip",children:r},r))}),Y.jsxs("div",{className:"sp-proj-links",children:[n.githubUrl!=="#"&&Y.jsx("a",{href:n.githubUrl,target:"_blank",rel:"noopener noreferrer",className:"sp-link",children:"⟨/⟩ GITHUB"}),n.demoUrl!=="#"&&Y.jsx("a",{href:n.demoUrl,target:"_blank",rel:"noopener noreferrer",className:"sp-link",children:"▶ DEMO"})]})]})]},n.ref))})},rb=()=>Y.jsxs("div",{className:"sp-certs",children:[Y.jsx("div",{className:"sp-certs-header",children:"FIRMWARE STORAGE — VERIFIED CERTIFICATES"}),j2.map(s=>Y.jsxs("div",{className:"sp-cert-card",children:[Y.jsxs("div",{className:"sp-cert-slot-row",children:[Y.jsxs("span",{className:"sp-cert-slot",children:["SLOT ",s.slot]}),Y.jsx("span",{className:"sp-cert-ver",children:s.version})]}),Y.jsx("div",{className:"sp-cert-name",children:s.name}),Y.jsx("div",{className:"sp-cert-issuer",children:s.issuer}),Y.jsx("div",{className:"sp-cert-tags",children:s.tags.map(e=>Y.jsx("span",{className:"sp-tag",children:e},e))}),Y.jsxs("div",{className:"sp-cert-status",children:[Y.jsx("span",{className:"sp-cert-dot"})," VERIFIED"]})]},s.slot))]}),sb=()=>{var t;const[s,e]=je.useState(((t=wv[0])==null?void 0:t.id)??null);return Y.jsx("div",{className:"sp-research",children:wv.map(n=>Y.jsxs("div",{className:"sp-paper-card",children:[Y.jsxs("button",{className:"sp-paper-header",onClick:()=>e(s===n.id?null:n.id),"aria-expanded":s===n.id,children:[Y.jsx("span",{className:"sp-paper-id",children:n.id}),Y.jsx("span",{className:"sp-paper-year",children:n.year})]}),Y.jsx("div",{className:"sp-paper-title",children:n.title}),s===n.id&&Y.jsxs("div",{className:"sp-paper-body",children:[Y.jsx("p",{className:"sp-paper-abstract",children:n.abstract}),Y.jsxs("div",{className:"sp-paper-links",children:[n.pdfUrl!=="#"&&Y.jsx("a",{href:n.pdfUrl,className:"sp-link",target:"_blank",rel:"noopener noreferrer",children:"⬇ PDF"}),n.doiUrl!=="#"&&Y.jsx("a",{href:n.doiUrl,className:"sp-link",target:"_blank",rel:"noopener noreferrer",children:"DOI"})]})]})]},n.id))})},ob=()=>Y.jsxs("div",{className:"sp-contact",children:[Y.jsx("div",{className:"sp-terminal-label",children:"// OPEN SERIAL CHANNEL"}),Y.jsxs("div",{className:"sp-contact-links",children:[Y.jsxs("a",{href:"mailto:aadigelani@gmail.com",className:"sp-contact-link",children:[Y.jsx("span",{className:"sp-contact-icon",children:"◎"}),Y.jsx("span",{className:"sp-contact-addr",children:"aadigelani@gmail.com"}),Y.jsx("span",{className:"sp-contact-proto",children:"SMTP"})]}),Y.jsxs("a",{href:"https://linkedin.com/in/aadigelani",target:"_blank",rel:"noopener noreferrer",className:"sp-contact-link",children:[Y.jsx("span",{className:"sp-contact-icon",children:"◈"}),Y.jsx("span",{className:"sp-contact-addr",children:"linkedin.com/in/aadigelani"}),Y.jsx("span",{className:"sp-contact-proto",children:"HTTPS"})]}),Y.jsxs("a",{href:"https://github.com/aadigelani",target:"_blank",rel:"noopener noreferrer",className:"sp-contact-link",children:[Y.jsx("span",{className:"sp-contact-icon",children:"⟨/⟩"}),Y.jsx("span",{className:"sp-contact-addr",children:"github.com/aadigelani"}),Y.jsx("span",{className:"sp-contact-proto",children:"SSH"})]})]}),Y.jsx("div",{className:"sp-rule"}),Y.jsxs("div",{className:"sp-terminal-block",children:[Y.jsxs("div",{className:"sp-term-line",children:[Y.jsx("span",{className:"sp-term-prompt",children:"$"}),Y.jsx("span",{className:"sp-term-cmd",children:"ping aadigelani --proto=email"})]}),Y.jsx("div",{className:"sp-term-line sp-term-out",children:"PONG — connection established"}),Y.jsx("div",{className:"sp-term-line sp-term-out",children:"latency: usually within 24h"}),Y.jsxs("div",{className:"sp-term-line",children:[Y.jsx("span",{className:"sp-term-prompt",children:"$"}),Y.jsx("span",{className:"sp-term-cursor",children:"▌"})]})]})]}),ab={about:()=>Y.jsx(Q2,{}),skills:()=>Y.jsx(eb,{}),logic:({onLogicOutput:s})=>Y.jsx(tb,{onOutput:s}),clubs:()=>Y.jsx(nb,{}),projects:()=>Y.jsx(ib,{}),certs:()=>Y.jsx(rb,{}),research:()=>Y.jsx(sb,{}),contact:()=>Y.jsx(ob,{})},lb=({meta:s,sectionKey:e,switching:t=!1,onClose:n,onLogicOutput:r})=>{const a=s!==null&&e!==null,[l,c]=je.useState(!1),f=je.useRef(null);s&&e&&(f.current={meta:s,sectionKey:e});const d=a?{meta:s,sectionKey:e}:f.current;je.useEffect(()=>{c(!1)},[s==null?void 0:s.id]),je.useEffect(()=>{const g=_=>{_.key==="Escape"&&a&&n()};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[a,n]);const p=d?ab[d.sectionKey]:null;return Y.jsxs("aside",{className:"schematic-panel"+(a?" open":"")+(t?" switching":"")+(l?" folded":""),role:"complementary","aria-label":"Component datasheet","aria-hidden":!a,"data-section":d==null?void 0:d.sectionKey,children:[Y.jsx("div",{className:"sp-edge","aria-hidden":"true",children:Y.jsx("span",{className:"sp-edge-via"})}),Y.jsxs("div",{className:"sp-topbar",children:[Y.jsxs("div",{className:"sp-topbar-left",children:[Y.jsx("span",{className:"sp-designator",children:(d==null?void 0:d.meta.designator)??"—"}),Y.jsx("span",{className:"sp-package",children:(d==null?void 0:d.meta.packageName)??""})]}),Y.jsxs("div",{className:"sp-topbar-actions",children:[Y.jsx("button",{className:"sp-fold-btn",onClick:()=>c(g=>!g),"aria-label":l?"Expand panel":"Collapse panel to view the board","aria-expanded":!l,tabIndex:a?0:-1,children:l?"▲":"▼"}),Y.jsx("button",{className:"sp-close-btn",onClick:n,"aria-label":"Close panel and return to board overview",title:"Close (Esc)",tabIndex:a?0:-1,children:"×"})]})]}),Y.jsx("div",{className:"sp-section-title",children:(d==null?void 0:d.meta.sectionTitle)??""}),Y.jsx("div",{className:"sp-component-label",children:(d==null?void 0:d.meta.label)??""}),Y.jsx("div",{className:"sp-specs-line",children:(d==null?void 0:d.meta.specs)??""}),Y.jsx("div",{className:"sp-panel-rule"}),Y.jsx("div",{className:"sp-content-scroll",children:p?Y.jsx(p,{onLogicOutput:r}):null},(d==null?void 0:d.meta.id)??"none"),Y.jsxs("div",{className:"sp-footer",children:[Y.jsx("span",{className:"sp-footer-ident",children:"AG-ECE // REV 2.1"}),Y.jsx("span",{className:"sp-footer-ref",children:(d==null?void 0:d.meta.id)??""})]})]})},ub=()=>{const[s,e]=je.useState(!1),[t,n]=je.useState(null),[r,a]=je.useState(null),[l,c]=je.useState(!0),[f,d]=je.useState(!1),p=je.useCallback(()=>{e(!0)},[]),g=je.useCallback((M,x)=>{n(M),a(x),d(!1)},[]),_=je.useCallback(()=>{n(null),a(null),d(!1)},[]),v=je.useCallback(()=>d(!0),[]),E=je.useCallback(M=>{c(M)},[]);return Y.jsxs(Y.Fragment,{children:[!s&&Y.jsx(cM,{onComplete:p}),s&&Y.jsxs(Y.Fragment,{children:[Y.jsx($2,{active:s,onSelectSection:g,onCloseSection:_,activeSectionKey:t,onBeginSelect:v,logicOutput:l}),Y.jsx(lb,{meta:r,sectionKey:t,switching:f,onClose:_,onLogicOutput:E})]})]})};aM.createRoot(document.getElementById("root")).render(Y.jsx(je.StrictMode,{children:Y.jsx(ub,{})}));
